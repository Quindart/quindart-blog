import { test, expect, type Page } from '@playwright/test';

// Seeded by scripts/seed-test-user.js. The theme is stored in the shared database,
// so every test that changes it puts monochrome back afterwards.
async function signIn(page: Page) {
  await page.goto('/admin/dashboard/login');
  await page.getByLabel('Email').fill('test@admin.local');
  await page.getByLabel('Password').fill('TestPass123!');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: 'Admin Dashboard' })).toBeVisible();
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
