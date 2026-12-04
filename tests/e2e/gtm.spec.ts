import { expect, test, type Page } from '@playwright/test';

// The test server is built with NEXT_PUBLIC_GTM_ID=GTM-TEST000 (playwright.config.ts).
// Requests to Google are aborted so tests never send real hits.
const GTM = /googletagmanager\.com\/gtm\.js\?id=GTM-TEST000/;

async function blockGoogle(page: Page) {
  await page.route(/googletagmanager\.com/, (route) => route.abort());
}
const gtmScripts = (page: Page) => page.locator('script[src*="googletagmanager.com/gtm.js"]');
const gtmStarts = (page: Page) =>
  page.evaluate(() => ((window as unknown as { dataLayer?: { event?: string }[] }).dataLayer ?? []).filter((e) => e.event === 'gtm.js').length);

for (const path of ['/', '/vi']) {
  test(`GTM container loads once on ${path}`, async ({ page }) => {
    await blockGoogle(page);
    await page.goto(path);
    await expect(gtmScripts(page)).toHaveCount(1);
    await expect(gtmScripts(page)).toHaveAttribute('src', GTM);
    await expect.poll(() => gtmStarts(page)).toBe(1);
  });
}

test('GTM is not re-initialised on client-side navigation', async ({ page }) => {
  await blockGoogle(page);
  await page.goto('/');
  await expect.poll(() => gtmStarts(page)).toBe(1);
  await page.evaluate(() => ((window as unknown as { __kept: boolean }).__kept = true)); // proves no full reload
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Resume' }).click();
  await expect(page).toHaveURL(/\/resume$/);
  expect(await page.evaluate(() => (window as unknown as { __kept?: boolean }).__kept)).toBe(true);
  await expect(gtmScripts(page)).toHaveCount(1);
  expect(await gtmStarts(page)).toBe(1);
});

test('GTM does not touch SEO metadata', async ({ page }) => {
  await blockGoogle(page);
  await page.goto('/');
  await expect(page).toHaveTitle('Nguyen Ngoc Thach | Software Engineer');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
});
