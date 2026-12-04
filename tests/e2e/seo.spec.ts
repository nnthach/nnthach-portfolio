import { expect, test } from '@playwright/test';

test('sitemap lists 16 urls', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml.match(/<loc>/g)?.length).toBe(16);
  expect(xml).toContain('/vi/projects/artle-bakeshop');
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
  await expect(page).toHaveTitle('Nguyen Ngoc Thach | Software Engineer');
});

test('og image renders and project pages reference it', async ({ page, request }) => {
  const res = await request.get('/opengraph-image');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('image/png');
  await page.goto('/projects/artle-bakeshop');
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

test('unknown file-like paths return 404, not a server error', async ({ request }) => {
  // single-segment paths with a dot used to match [locale] and crash the root layout with a 500
  for (const path of ['/favicon.ico', '/foo.txt', '/sitemap_index.xml', '/wp-login.php']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test('home title leads with the name and role (EN and VI), inner pages keep "Page | Name"', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Nguyen Ngoc Thach | Software Engineer');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Nguyen Ngoc Thach | Software Engineer');
  await page.goto('/vi');
  await expect(page).toHaveTitle('Nguyen Ngoc Thach | Software Engineer');
  await page.goto('/resume');
  await expect(page).toHaveTitle('Resume | Nguyen Ngoc Thach');
});

test('sidebar avatar is not lazy-loaded (it is above the fold)', async ({ page }) => {
  await page.goto('/');
  const avatar = page.getByRole('button', { name: 'View photo' }).getByRole('img');
  await expect(avatar).not.toHaveAttribute('loading', 'lazy');
});

test('EN switch links straight to the unprefixed URL (no /en redirect hop)', async ({ page }, info) => {
  await page.goto('/vi/resume');
  const side = page.getByRole('complementary');
  if (info.project.name === 'mobile') await side.getByRole('button', { name: 'Hiện liên hệ' }).click();
  await expect(side.getByRole('link', { name: 'EN', exact: true })).toHaveAttribute('href', '/resume');
  await expect(side.getByRole('link', { name: 'VI', exact: true })).toHaveAttribute('href', '/vi/resume');
});

test('old vercel.app host 308s to the custom domain, keeping the path', async ({ request }) => {
  const res = await request.get('/resume', { headers: { host: 'nnthach-portfolio.vercel.app' }, maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers().location).toBe('https://nnthach.id.vn/resume');
  const own = await request.get('/resume', { maxRedirects: 0 }); // any other host is untouched, so no loop
  expect(own.status()).toBe(200);
});
