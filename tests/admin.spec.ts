import { test, expect, type Page } from '@playwright/test';

// Seeded by scripts/seed-test-user.js.
const EMAIL = 'test@admin.local';
const PASSWORD = 'TestPass123!';
const LOGIN_URL = /\/admin\/login$/;

async function signIn(page: Page, password: string) {
  await page.getByLabel('Email').fill(EMAIL);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

test.describe('Admin login flow', () => {
  test('sends signed-out visitors to a login page of its own', async ({ page }) => {
    for (const path of ['/admin', '/admin/dashboard', '/admin/dashboard/posts/new', '/admin/dashboard/login']) {
      await page.goto(path);
      await expect(page, path).toHaveURL(LOGIN_URL);
    }
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByRole('complementary')).toHaveCount(0);
    await expect(page.getByRole('link', { name: 'Posts' })).toHaveCount(0);
  });

  test('shows and hides the password', async ({ page }) => {
    await page.goto('/admin/login');
    const password = page.getByLabel('Password', { exact: true });
    await expect(password).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Show password' }).click();
    await expect(password).toHaveAttribute('type', 'text');
  });

  test('rejects a wrong password', async ({ page }) => {
    await page.goto('/admin');
    await signIn(page, 'wrong-password');
    await expect(page.getByText('Invalid credentials')).toBeVisible();
    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('signs in, then logging out locks the dashboard again', async ({ page }) => {
    await page.goto('/admin');
    await signIn(page, PASSWORD);
    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1 })).toBeVisible();
    await page.goto('/admin/login');
    await expect(page).toHaveURL(/\/admin\/dashboard$/);

    await page.goto('/api/auth/logout');
    await expect(page).toHaveURL(LOGIN_URL);
    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(LOGIN_URL);
  });
});

test.describe('Admin pages', () => {
  test.beforeEach(async ({ page }) => {
    await page.request.post('/api/auth/login', { data: { email: EMAIL, password: PASSWORD } });
  });

  test('the sidebar marks the open page and stays collapsed after a reload', async ({ page }) => {
    await page.goto('/admin/dashboard/posts');
    const sidebar = page.getByRole('complementary');
    await expect(sidebar.getByRole('link', { name: 'Posts' })).toHaveAttribute('aria-current', 'page');
    await expect(sidebar.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute('aria-current', 'page');
    const width = async () => (await sidebar.boundingBox())!.width;
    const wide = await width();
    await page.getByRole('button', { name: 'Collapse sidebar' }).click();
    await expect.poll(width).toBeLessThan(wide / 2);
    await page.reload();
    expect(await width()).toBeLessThan(wide / 2);
    await expect(sidebar.getByRole('link', { name: 'Posts' })).toBeVisible();
  });

  test('on a phone the menu opens as a drawer and no page scrolls sideways', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 750 });
    for (const path of ['', '/posts', '/posts/new', '/projects', '/projects/new', '/users', '/theme']) {
      await page.goto(`/admin/dashboard${path}`);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path).toBe(true);
    }
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('dialog').getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });
});
