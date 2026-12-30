import { test, expect, type Page } from '@playwright/test';
import { THEMES } from '../lib/theme';
import { SCENES, holidayOn, nextHoliday, parseSceneSetting, sceneOn, sceneSettingToText } from '../lib/scene';

const day = (text: string) => new Date(`${text}T05:00:00Z`); // noon in Vietnam

test('no scene shares its name with a color theme', () => {
  const themes = THEMES.map((theme) => theme.label as string);
  expect(SCENES.filter((scene) => themes.includes(scene.label))).toEqual([]);
});

test.describe('Holiday calendar', () => {
  // Lunar dates checked against the published Vietnamese calendar.
  for (const [date, scene] of [
    ['2026-12-14', null],
    ['2026-12-15', 'christmas'],
    ['2026-12-26', 'christmas'],
    ['2026-12-27', null],
    ['2025-01-29', 'tet'], // Lunar New Year 2025
    ['2026-02-17', 'tet'], // Lunar New Year 2026
    ['2027-02-06', 'tet'], // Lunar New Year 2027
    ['2027-01-20', null],
    ['2027-03-01', null],
    ['2025-10-06', 'midautumn'], // the year has a leap sixth month
    ['2026-09-25', 'midautumn'],
    ['2026-08-26', null], // full moon of the month before
  ] as const) {
    test(`${date} is ${scene ?? 'an ordinary day'}`, () => {
      expect(holidayOn(day(date))?.scene ?? null).toBe(scene);
    });
  }

  test('the day changes at midnight in Vietnam', () => {
    expect(holidayOn(new Date('2026-12-14T16:59:00Z'))).toBeNull();
    expect(holidayOn(new Date('2026-12-14T17:01:00Z'))?.scene).toBe('christmas');
  });

  test('automatic mode returns to the picked scene after the holiday', () => {
    const auto = { scene: 'nature', auto: true } as const;
    expect(sceneOn(auto, day('2026-12-24'))).toBe('christmas');
    expect(sceneOn(auto, day('2026-12-28'))).toBe('nature');
    expect(sceneOn({ ...auto, auto: false }, day('2026-12-24'))).toBe('nature');
  });

  test('the next holiday is found across the new year', () => {
    const next = nextHoliday(day('2026-12-30'));
    expect(next.scene).toBe('tet');
    expect(next.from.getTime()).toBeGreaterThan(day('2027-01-20').getTime());
    expect(next.from.getTime()).toBeLessThan(day('2027-02-06').getTime());
  });

  test('a stored setting survives a round trip, and nonsense becomes the default', () => {
    for (const { id } of SCENES)
      for (const auto of [true, false])
        expect(parseSceneSetting(sceneSettingToText({ scene: id, auto }))).toEqual({ scene: id, auto });
    expect(parseSceneSetting('auto:lava')).toEqual({ scene: 'bubbles', auto: false });
    expect(parseSceneSetting(undefined)).toEqual({ scene: 'bubbles', auto: false });
  });
});

const setScene = (page: Page, scene: string, auto = false) =>
  page.request.put('/api/settings/scene', { data: { scene, auto } });

test.describe('Site background', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.post('/api/auth/login', { data: { email: 'test@admin.local', password: 'TestPass123!' } });
  });
  test.afterEach(async ({ page }) => {
    await setScene(page, 'bubbles');
  });

  test('only a signed-in admin can change it, and only to a known scene', async ({ page, playwright, baseURL }) => {
    const visitor = await playwright.request.newContext({ baseURL });
    expect((await visitor.put('/api/settings/scene', { data: { scene: 'tet', auto: false } })).status()).toBe(401);
    await visitor.dispose();
    expect((await setScene(page, 'lava')).status()).toBe(400);
  });

  test('a scene picked in the admin reaches visitors', async ({ page, browser }) => {
    await page.goto('/admin/dashboard/theme');
    await page.getByRole('button', { name: /^Tết/ }).click();
    await expect(page.getByRole('button', { name: /^Tết/ })).toHaveAttribute('aria-pressed', 'true');
    // The admin itself stays calm.
    await expect(page.locator('[data-scene-overlay="tet"]')).toHaveCount(0);

    const visitor = await browser.newPage();
    await visitor.goto('/blog');
    await expect(visitor.locator('html')).toHaveAttribute('data-scene', 'tet');
    await expect(visitor.locator('[data-scene-overlay="tet"]')).toBeVisible();
    await visitor.close();
  });

  test('the automatic switch is kept', async ({ page }) => {
    await page.goto('/admin/dashboard/theme');
    const auto = page.getByRole('switch', { name: 'Change for holidays' });
    await expect(auto).not.toBeChecked();
    await auto.click();
    await expect(auto).toBeChecked();
    await page.reload();
    await expect(auto).toBeChecked();
  });

  test('every scene draws something, lets clicks through and never widens the page', async ({ page }) => {
    test.slow();
    for (const { id } of SCENES) {
      await setScene(page, id);
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-scene', id);
      const plain = id === 'none' || id === 'bubbles';
      await expect(page.locator('[data-scene-overlay]'), id).toHaveCount(plain ? 0 : 1);
      await expect(page.locator('main .scenery').first(), id).toBeAttached({ attached: !plain });
      await expect(page.locator('main .bubble').first(), id).toBeAttached({ attached: id === 'bubbles' });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id).toBe(true);
      expect(
        await page.evaluate(() => !!document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('[data-scene-overlay]')),
        id,
      ).toBe(false);
    }
  });

  test('nothing falls for people who asked for less motion', async ({ page, browser }) => {
    await setScene(page, 'christmas');
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const calm = await context.newPage();
    await calm.goto('/');
    await expect(calm.locator('[data-scene-overlay]')).toBeHidden();
    await expect(calm.locator('main .scenery').first()).toBeVisible();
    await context.close();
  });
});
