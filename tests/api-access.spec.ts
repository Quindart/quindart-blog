import { test, expect } from '@playwright/test';

// The write requests below carry no usable data, so they change nothing even if a guard is missing.
test.describe('API access without signing in', () => {
  for (const path of ['/api/users', '/api/users/1']) {
    test(`GET ${path} is refused`, async ({ request }) => {
      expect((await request.get(path)).status()).toBe(401);
    });
  }

  for (const [method, path] of [
    ['POST', '/api/projects'],
    ['PUT', '/api/projects'],
    ['DELETE', '/api/projects'],
    ['POST', '/api/blogs'],
    ['PUT', '/api/blogs/any'],
    ['DELETE', '/api/blogs/any'],
  ]) {
    test(`${method} ${path} is refused`, async ({ request }) => {
      expect((await request.fetch(path, { method, data: {} })).status()).toBe(401);
    });
  }

  test('public lists show an author by id and name only, and no drafts', async ({ request }) => {
    const posts = await (await request.get('/api/blogs')).json();
    const projects = await (await request.get('/api/projects')).json();
    for (const { author } of [...posts, ...projects]) {
      expect(Object.keys(author).sort()).toEqual(['id', 'name']);
    }
    expect(posts.filter((post: { status: string }) => post.status !== 'published')).toEqual([]);
  });
});

test('signed in, the user list has no password hashes', async ({ request }) => {
  await request.post('/api/auth/login', { data: { email: 'test@admin.local', password: 'TestPass123!' } });
  const users = await (await request.get('/api/users')).json();
  expect(users.length).toBeGreaterThan(0);
  for (const user of users) expect(user).not.toHaveProperty('password');
});
