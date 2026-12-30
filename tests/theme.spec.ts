import { test, expect, type Page } from '@playwright/test';
import { THEMES } from '../lib/theme';

// Seeded by scripts/seed-test-user.js. The theme is stored in the shared database,
// so every test that changes it puts monochrome back afterwards.
async function signIn(page: Page) {
  await page.goto('/admin/login');
  await page.getByLabel('Email').fill('test@admin.local');
  await page.getByLabel('Password', { exact: true }).fill('TestPass123!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
}

const pageBackground = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);

test.describe('Site theme', () => {
  test.afterEach(async ({ page }) => {
    await page.request.put('/api/settings/theme', { data: { theme: 'monochrome' } });
  });

  test('a theme picked in the admin recolors the public site for visitors', async ({ page, browser }) => {
    await signIn(page);
    await page.goto('/admin/dashboard/theme');
    await page.getByRole('button', { name: /Warm paper/ }).click();
    await expect(page.getByRole('button', { name: /Warm paper/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'warm');

    const visitor = await browser.newPage();
    await visitor.goto('/');
    await expect(visitor.locator('html')).toHaveAttribute('data-theme', 'warm');
    expect(await pageBackground(visitor)).not.toBe('rgb(255, 255, 255)');
    await visitor.close();
  });

  test('the dark theme darkens light sections and keeps dark sections as they were', async ({ page }) => {
    await signIn(page);
    const color = (selector: string, property: 'color' | 'backgroundColor') =>
      page.locator(selector).first().evaluate((el, prop) => getComputedStyle(el)[prop], property);
    // Average of the RGB channels: 0 is black, 255 is white.
    const brightness = async (selector: string, property: 'color' | 'backgroundColor') => {
      const [r, g, b] = (await color(selector, property)).match(/\d+/g)!.map(Number);
      return (r + g + b) / 3;
    };

    await page.goto('/');
    const heroTitleInMonochrome = await color('#hero-title', 'color');

    await page.request.put('/api/settings/theme', { data: { theme: 'dark' } });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    expect(await brightness('body', 'backgroundColor')).toBeLessThan(20);
    expect(await brightness('#work-title', 'color')).toBeGreaterThan(200);
    expect(await color('#hero-title', 'color')).toBe(heroTitleInMonochrome);
    expect(await brightness('footer', 'backgroundColor')).toBeLessThan(30);

    // Scrolling swaps the header background for a translucent one.
    await page.goto('/blog');
    await page.mouse.wheel(0, 400);
    await expect(page.locator('header.glass')).toBeVisible();
    await page.locator('header.glass').evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished)));
    expect(await brightness('header.glass', 'backgroundColor')).toBeLessThan(30);
  });

  test('every theme in lib/theme.ts has its own palette in the CSS', async ({ page }) => {
    await page.goto('/');
    const palettes = await page.evaluate((ids) => {
      const swatch = (themeEl: HTMLElement, variable: string) => {
        const el = document.createElement('div');
        el.style.background = `hsl(var(--${variable}))`;
        themeEl.append(el);
        return getComputedStyle(el).backgroundColor;
      };
      return ids.map((id) => {
        const themeEl = document.createElement('div');
        themeEl.dataset.theme = id;
        document.body.append(themeEl);
        return [id, ['white', 'neutral-500', 'neutral-950'].map((v) => swatch(themeEl, v)).join(' ')];
      });
    }, THEMES.map((theme) => theme.id));

    for (const [id, colors] of palettes) {
      // An undefined variable makes the color invalid, which computes to transparent.
      expect(colors, id).not.toContain('rgba(0, 0, 0, 0)');
    }
    expect(new Set(palettes.map(([, colors]) => colors)).size).toBe(THEMES.length);
  });

  test('only a signed-in admin can change the theme, and only to a known theme', async ({ page }) => {
    const anonymous = await page.request.put('/api/settings/theme', { data: { theme: 'warm' } });
    expect(anonymous.status()).toBe(401);

    await signIn(page);
    const unknown = await page.request.put('/api/settings/theme', { data: { theme: 'neon' } });
    expect(unknown.status()).toBe(400);

    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'monochrome');
    expect(await pageBackground(page)).toBe('rgb(255, 255, 255)');
  });
});
