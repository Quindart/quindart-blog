import { test, expect, type APIRequestContext } from '@playwright/test';

// Creates drafts and projects under a name of its own and removes them again,
// because the database behind `pnpm dev` may be a shared one.
const SLUG = 'playwright-tam';

const signIn = (request: APIRequestContext) =>
  request.post('/api/auth/login', { data: { email: 'test@admin.local', password: 'TestPass123!' } });

const removeLeftovers = async (request: APIRequestContext) => {
  for (const slug of [SLUG, `${SLUG}-2`, 'bài-tạm']) {
    await request.delete(`/api/blogs/${encodeURIComponent(slug)}`);
    const project = await request.get(`/api/projects?slug=${slug}`);
    if (project.ok()) await request.delete(`/api/projects?id=${(await project.json()).id}`);
  }
};

const post = {
  title: 'Bài tạm',
  slug: SLUG,
  content: '<p>Nội dung</p>',
  excerpt: 'Tóm tắt',
  status: 'draft',
  category: null,
  seo: { metaTitle: 'SEO tạm', metaDescription: '', keywords: ['a', 'b'] },
};
const project = {
  title: 'Dự án tạm',
  slug: SLUG,
  description: 'Mô tả',
  images: ['/assets/projects/ricky.webp'],
  links: ['https://example.com'],
  category: null,
};

test.describe('Writing content as admin', () => {
  test.beforeEach(async ({ request }) => {
    await signIn(request);
    await removeLeftovers(request);
  });
  test.afterEach(async ({ request }) => removeLeftovers(request));

  test('a post can be created, edited under a new slug, and deleted', async ({ request }) => {
    const created = await request.post('/api/blogs', { data: post });
    expect(created.status()).toBe(201);
    expect(await created.json()).toMatchObject({ slug: SLUG, status: 'draft', author: { name: expect.any(String) } });

    const updated = await request.put(`/api/blogs/${SLUG}`, {
      data: { ...post, title: 'Bài đã sửa', slug: `${SLUG}-2`, excerpt: null, seo: { ...post.seo, keywords: ['c'] } },
    });
    expect(updated.status()).toBe(200);
    const stored = await (await request.get(`/api/blogs/${SLUG}-2`)).json();
    expect(stored).toMatchObject({ title: 'Bài đã sửa', excerpt: null, seo: { keywords: ['c'] } });
    expect((await request.get(`/api/blogs/${SLUG}`)).status()).toBe(404);

    expect((await request.delete(`/api/blogs/${SLUG}-2`)).status()).toBe(200);
    expect((await request.get(`/api/blogs/${SLUG}-2`)).status()).toBe(404);
  });

  test('a post gets SEO data on edit when it had none', async ({ request }) => {
    await request.post('/api/blogs', { data: { ...post, seo: undefined } });
    const updated = await request.put(`/api/blogs/${SLUG}`, { data: post });
    expect((await updated.json()).seo).toMatchObject({ metaTitle: 'SEO tạm' });
  });

  for (const [problem, change] of [
    ['no title', { title: '  ' }],
    ['a slug with spaces', { slug: 'có dấu cách' }],
    ['an unknown status', { status: 'live' }],
    ['no content', { content: '' }],
    ['a cover image the site cannot load', { featuredImage: 'http://example.com/a.png' }],
  ] as const) {
    test(`a post with ${problem} is refused with a reason`, async ({ request }) => {
      const res = await request.post('/api/blogs', { data: { ...post, ...change } });
      expect(res.status()).toBe(400);
      expect((await res.json()).error).toBeTruthy();
    });
  }

  test('a post whose slug has Vietnamese letters can be opened and edited', async ({ request }) => {
    const data = { ...post, slug: 'bài-tạm' };
    expect((await request.post('/api/blogs', { data })).status()).toBe(201);
    const url = `/api/blogs/${encodeURIComponent('bài-tạm')}`;
    expect((await request.get(url)).status()).toBe(200);
    expect((await request.put(url, { data })).status()).toBe(200);
  });

  test('two posts cannot share a slug', async ({ request }) => {
    await request.post('/api/blogs', { data: post });
    const second = await request.post('/api/blogs', { data: post });
    expect(second.status()).toBe(409);
    expect((await second.json()).error).toContain('slug');
  });

  test('a project can be created, edited and deleted', async ({ request }) => {
    const created = await request.post('/api/projects', { data: project });
    expect(created.status()).toBe(201);
    const { id } = await created.json();

    const updated = await request.put('/api/projects', { data: { ...project, id, title: 'Dự án đã sửa', links: [] } });
    expect(updated.status()).toBe(200);
    expect(await updated.json()).toMatchObject({ title: 'Dự án đã sửa', links: [] });

    expect((await request.delete(`/api/projects?id=${id}`)).status()).toBe(200);
    expect((await request.get(`/api/projects?slug=${SLUG}`)).status()).toBe(404);
  });

  test('a project link that would run a script is refused', async ({ request }) => {
    const res = await request.post('/api/projects', { data: { ...project, links: ['javascript:alert(1)'] } });
    expect(res.status()).toBe(400);
  });

  test('editing or deleting something that is gone answers 404', async ({ request }) => {
    expect((await request.put('/api/blogs/khong-co', { data: post })).status()).toBe(404);
    expect((await request.delete('/api/blogs/khong-co')).status()).toBe(404);
    expect((await request.put('/api/projects', { data: { ...project, id: 999999 } })).status()).toBe(404);
    expect((await request.delete('/api/projects?id=999999')).status()).toBe(404);
  });
});

test.describe('Writing content in the browser', () => {
  test.beforeEach(async ({ page }) => {
    await signIn(page.request);
    await removeLeftovers(page.request);
  });
  test.afterEach(async ({ page }) => removeLeftovers(page.request));

  test('write a draft, change it, then delete it', async ({ page }) => {
    await page.goto('/admin/dashboard/posts/new');
    await page.getByLabel('Title', { exact: true }).fill('Playwright tạm');
    // The slug follows the title until it is edited by hand.
    await expect(page.getByLabel('Slug')).toHaveValue(SLUG);
    await page.getByLabel('Content').fill('<h2>Mục một</h2>');
    await page.getByRole('tab', { name: 'Preview' }).click();
    await expect(page.getByRole('heading', { name: 'Mục một' })).toBeVisible();
    await page.getByRole('button', { name: 'Create post' }).click();

    const row = page.getByRole('row', { name: /Playwright tạm/ });
    await expect(row).toContainText('Draft');
    await row.getByRole('link', { name: 'Playwright tạm' }).click();
    await page.getByLabel('Title', { exact: true }).fill('Playwright tạm 2');
    // Editing keeps the address, so old links go on working.
    await expect(page.getByLabel('Slug')).toHaveValue(SLUG);
    await page.getByRole('button', { name: 'Save changes' }).click();
    await expect(page.getByText('Post saved')).toBeVisible();

    await page.goto('/admin/dashboard/posts');
    await page.getByRole('row', { name: /Playwright tạm 2/ }).getByRole('button', { name: /Actions/ }).click();
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByRole('row', { name: /Playwright tạm/ })).toHaveCount(0);
  });

  test('a refused save shows the reason and keeps what was typed', async ({ page }) => {
    await page.request.post('/api/projects', { data: project });
    await page.goto('/admin/dashboard/projects/new');
    await page.getByLabel('Title', { exact: true }).fill('Playwright tạm');
    await page.getByLabel('Description').fill('Mô tả dài');
    await page.getByRole('button', { name: 'Create project' }).click();
    await expect(page.getByRole('alert').filter({ hasText: 'already uses this slug' })).toBeVisible();
    await expect(page.getByLabel('Description')).toHaveValue('Mô tả dài');
  });
});
