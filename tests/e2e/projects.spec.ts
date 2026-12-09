import { expect, test } from '@playwright/test';

const titles = (page: import('@playwright/test').Page) =>
  page.getByRole('main').getByRole('list', { name: 'Projects' }).getByRole('heading');

test('shows six projects in order', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText('Projects');
  await expect(titles(page)).toHaveText(['Artle Bakeshop', 'Ask Thach', 'EV Battery Swap Management System', 'Ecommerce Bakery', 'Buddy Verse', 'ToyShelf']);
});

test('AI filter updates the URL and the grid', async ({ page }) => {
  await page.goto('/projects');
  await page.getByRole('button', { name: 'AI', exact: true }).click();
  await expect(page).toHaveURL((u) => u.searchParams.get('filter') === 'ai');
  await expect(titles(page)).toHaveText(['Ask Thach', 'Ecommerce Bakery', 'Buddy Verse']);
});

test('filter is read from the URL', async ({ page }) => {
  await page.goto('/projects?filter=mobile');
  await expect(titles(page)).toHaveText(['EV Battery Swap Management System', 'Buddy Verse', 'ToyShelf']);
  await expect(page.getByRole('button', { name: 'Mobile', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('unknown filter falls back to all', async ({ page }) => {
  await page.goto('/projects?filter=foo');
  await expect(titles(page)).toHaveCount(6);
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('cards link to detail pages and reveal View Project on hover', async ({ page }, info) => {
  await page.goto('/projects');
  const card = page.getByRole('link', { name: /Artle Bakeshop/ });
  await expect(card).toHaveAttribute('href', '/projects/artle-bakeshop');
  test.skip(info.project.name !== 'desktop');
  await card.hover();
  await expect(card.getByText('View Project')).toBeVisible();
});

test('every project card shows its screenshot as the cover', async ({ page }) => {
  await page.goto('/projects');
  const imgs = page.getByRole('main').getByRole('list', { name: 'Projects' }).locator('img');
  await expect(imgs).toHaveCount(6);
  for (const img of await imgs.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((e: HTMLImageElement) => e.complete && e.naturalWidth > 0)).toBe(true);
  }
});

test('old /portfolio links redirect to /projects', async ({ page }) => {
  await page.goto('/portfolio/buddy-verse');
  await expect(page).toHaveURL((u) => u.pathname === '/projects/buddy-verse');
  await page.goto('/vi/portfolio');
  await expect(page).toHaveURL((u) => u.pathname === '/vi/projects');
});

test('project card is one framed box: cover and info share a corner-lit border and fill', async ({ page }) => {
  await page.goto('/projects');
  const card = page.getByRole('main').getByRole('link', { name: /Buddy Verse/ }).first();
  await expect(card).toHaveCSS('background-image', /^linear-gradient/); // retries until the stylesheet has loaded
  const s = await card.evaluate((el) => ({ pad: parseFloat(getComputedStyle(el).paddingTop), fill: getComputedStyle(el, '::after').backgroundColor }));
  expect(s.pad).toBeGreaterThanOrEqual(8);
  expect(s.fill).not.toBe('rgba(0, 0, 0, 0)');
});

test('card: no tech icons on the cover, stack tags have a visible background', async ({ page }) => {
  await page.goto('/projects');
  const card = page.getByRole('main').getByRole('link', { name: /Buddy Verse/ }).first();
  await expect(card.locator('svg[role="img"]')).toHaveCount(0);
  const tag = card.getByRole('listitem').first();
  await expect(card).toHaveCSS('background-image', /^linear-gradient/);
  const [tagBg, fill] = await tag.evaluate((el) => [getComputedStyle(el).backgroundColor, getComputedStyle(el.closest('a')!, '::after').backgroundColor]);
  expect(tagBg).not.toBe('rgba(0, 0, 0, 0)');
  expect(tagBg).not.toBe(fill); // must stand out from the card fill
});
