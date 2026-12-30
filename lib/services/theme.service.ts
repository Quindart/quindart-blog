import { unstable_cache } from "next/cache";
import { prisma } from "../prisma/prisma";
import { DEFAULT_SCENE, parseSceneSetting, sceneSettingToText, type SceneSetting } from "../scene";
import { DEFAULT_THEME, parseThemeId, type ThemeId } from "../theme";

export const THEME_CACHE_TAG = "site-theme";
export const SCENE_CACHE_TAG = "site-scene";
const SETTING_ID = 1;

// Each read selects only its own column, so a problem with one setting leaves the other alone.
const readTheme = unstable_cache(
    async () => {
        const setting = await prisma.siteSetting.findUnique({ where: { id: SETTING_ID }, select: { theme: true } });
        return parseThemeId(setting?.theme) ?? DEFAULT_THEME;
    },
    [THEME_CACHE_TAG],
    { tags: [THEME_CACHE_TAG] },
);

const readScene = unstable_cache(
    async () => {
        const setting = await prisma.siteSetting.findUnique({ where: { id: SETTING_ID }, select: { scene: true } });
        return parseSceneSetting(setting?.scene);
    },
    [SCENE_CACHE_TAG],
    { tags: [SCENE_CACHE_TAG] },
);

// Outside the cache, so a failed read is retried next time instead of caching the default.
export async function getSiteTheme(): Promise<ThemeId> {
    try {
        return await readTheme();
    } catch (error) {
        console.error("Could not read the site theme", error);
        return DEFAULT_THEME;
    }
}

export async function getSiteScene(): Promise<SceneSetting> {
    try {
        return await readScene();
    } catch (error) {
        console.error("Could not read the site scene", error);
        return DEFAULT_SCENE;
    }
}

const save = (data: { theme: string } | { scene: string }) =>
    prisma.siteSetting.upsert({
        where: { id: SETTING_ID },
        update: data,
        create: { id: SETTING_ID, ...data },
        select: { id: true },
    });

export async function setSiteTheme(theme: ThemeId) {
    await save({ theme });
}

export async function setSiteScene(setting: SceneSetting) {
    await save({ scene: sceneSettingToText(setting) });
}
