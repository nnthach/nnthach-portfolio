import { expect, test } from '@playwright/test';

test('sitemap lists 20 urls', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  expect(xml.match(/<loc>/g)?.length).toBe(20);
  expect(xml).toContain('/vi/projects/toyshelf');
  expect(xml).toContain('/vi/projects/ask-thach');
  expect(xml).toContain('/vi/projects/artle-bakeshop');
});

test('robots allows all and points to sitemap', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).toMatch(/Allow: \//);
  expect(txt).toMatch(/Sitemap: .*\/sitemap\.xml/);
});

test('home has hreflang and a ProfilePage/Person/WebSite graph', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="alternate"][hreflang="vi"]')).toHaveCount(1);
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  const person = ld['@graph'].find((n: { '@type': string }) => n['@type'] === 'Person');
  expect(ld['@graph'].map((n: { '@type': string }) => n['@type']).sort()).toEqual(['Person', 'ProfilePage', 'WebSite']);
  expect(person.name).toBe('Nguyen Ngoc Thach');
  expect(person.sameAs).toEqual(expect.arrayContaining(['https://github.com/nnthach', 'https://www.linkedin.com/in/nnthach/']));
  expect(person.alumniOf.name).toBe('FPT University');
  await expect(page).toHaveTitle('Nguyen Ngoc Thach | Software Engineer');
});

test('vi home describes the same Person entity', async ({ page }) => {
  await page.goto('/vi');
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  const byType = Object.fromEntries(ld['@graph'].map((n: { '@type': string }) => [n['@type'], n]));
  expect(byType.Person['@id']).toMatch(/\/#person$/);
  expect(byType.ProfilePage.inLanguage).toBe('vi');
  expect(byType.ProfilePage.url).toMatch(/\/vi$/);
});

test('llms.txt is served as plain text with links to every project', async ({ request }) => {
  const res = await request.get('/llms.txt');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('text/plain');
  const txt = await res.text();
  expect(txt).toMatch(/^# Nguyen Ngoc Thach/);
  expect(txt).toContain('/projects/ecommerce-bakery)');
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

test('home meta description names the nnthach handle in both locales', async ({ page }) => {
  for (const path of ['/', '/vi']) {
    await page.goto(path);
    const d = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
    expect(d, path).toContain('(nnthach)');
    expect(d.length, path).toBeLessThanOrEqual(160);
  }
});

test('every inner page ships JSON-LD tied to the same Person', async ({ request }) => {
  const cases: [string, string][] = [['/resume', 'ProfilePage'], ['/projects', 'CollectionPage'], ['/projects/artle-bakeshop', 'CreativeWork'], ['/vi/projects/toyshelf', 'CreativeWork'], ['/contact', 'ContactPage']];
  for (const [path, type] of cases) {
    const html = await (await request.get(path)).text();
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1] ?? '');
    expect(blocks.length, path).toBe(1);
    expect(blocks[0], path).toContain(`"@type":"${type}"`);
    expect(blocks[0], path).toContain('/#person');
  }
});
