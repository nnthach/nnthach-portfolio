import { expect, test } from '@playwright/test';

test('english is served at / with lang=en', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('vietnamese is served at /vi with lang=vi', async ({ page }) => {
  await page.goto('/vi');
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
});

test('browser language never redirects / to /vi', async ({ browser }) => {
  const ctx = await browser.newContext({ extraHTTPHeaders: { 'Accept-Language': 'vi' } });
  const page = await ctx.newPage();
  const res = await page.goto('/');
  expect(res?.request().redirectedFrom()).toBeNull();
  expect(new URL(page.url()).pathname).toBe('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await ctx.close();
});

test('ice/sky background token is applied', async ({ page }) => {
  await page.goto('/');
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(11, 15, 20)');
});
