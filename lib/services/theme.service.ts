import { unstable_cache } from "next/cache";
import { prisma } from "../prisma/prisma";
import { DEFAULT_THEME, parseThemeId, type ThemeId } from "../theme";

export const THEME_CACHE_TAG = "site-theme";
const SETTING_ID = 1;

const readTheme = unstable_cache(
    async () => {
        const setting = await prisma.siteSetting.findUnique({ where: { id: SETTING_ID } });
        return parseThemeId(setting?.theme) ?? DEFAULT_THEME;
    },
    [THEME_CACHE_TAG],
    { tags: [THEME_CACHE_TAG] },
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

export async function setSiteTheme(theme: ThemeId) {
    await prisma.siteSetting.upsert({
        where: { id: SETTING_ID },
        update: { theme },
        create: { id: SETTING_ID, theme },
    });
}
