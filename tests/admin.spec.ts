import { test, expect, type Page } from '@playwright/test';

// Seeded by scripts/seed-test-user.js.
const EMAIL = 'test@admin.local';
const PASSWORD = 'TestPass123!';
const LOGIN_URL = /\/admin\/dashboard\/login$/;

async function signIn(page: Page, password: string) {
  await page.getByLabel('Email').fill(EMAIL);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

test.describe('Admin login flow', () => {
  test('sends signed-out visitors from /admin and /admin/login to login', async ({ page }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(LOGIN_URL);
    await page.goto('/admin/login');
    await expect(page).toHaveURL(LOGIN_URL);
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
    await expect(page.getByRole('heading', { name: 'Admin Dashboard' })).toBeVisible();

    await page.goto('/api/auth/logout');
    await expect(page).toHaveURL(LOGIN_URL);
    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(LOGIN_URL);
  });
});
