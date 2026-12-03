import { expect, test } from '@playwright/test';

test('sitemap lists 16 urls', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml.match(/<loc>/g)?.length).toBe(16);
  expect(xml).toContain('/vi/portfolio/artle-bakeshop');
});

test('robots allows all and points to sitemap', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).toMatch(/Allow: \//);
  expect(txt).toMatch(/Sitemap: .*\/sitemap\.xml/);
});

test('home has hreflang and Person json-ld', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="alternate"][hreflang="vi"]')).toHaveCount(1);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(ld['@type']).toBe('Person');
  expect(ld.name).toBe('Nguyen Ngoc Thach');
  expect(ld.sameAs).toEqual(expect.arrayContaining(['https://github.com/nnthach', 'https://www.linkedin.com/in/nnthach/']));
  expect(ld.alumniOf.name).toBe('FPT University');
  await expect(page).toHaveTitle('About | Nguyen Ngoc Thach');
});

test('og image renders and project pages reference it', async ({ page, request }) => {
  const res = await request.get('/opengraph-image');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
  await page.goto('/portfolio/artle-bakeshop');
  const og = await page.locator('meta[property="og:image"]').first().getAttribute('content');
  expect(og).toBeTruthy();
  expect((await request.get(og!)).status()).toBe(200);
});

test('favicon is the avatar, not the default Next icon', async ({ page, request }) => {
  await page.goto('/');
  const icon = await page.locator('link[rel="icon"]').first().getAttribute('href');
  expect(icon).toMatch(/\/icon\.png/);
  expect((await request.get(icon!)).headers()['content-type']).toContain('image/png');
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute('href', /\/apple-icon\.png/);
  await expect(page.locator('link[rel="icon"][href*="favicon.ico"]')).toHaveCount(0);
});
