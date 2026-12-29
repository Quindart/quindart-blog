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
