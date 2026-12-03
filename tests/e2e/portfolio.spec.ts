import { expect, test } from '@playwright/test';

const titles = (page: import('@playwright/test').Page) =>
  page.getByRole('main').getByRole('list', { name: 'Projects' }).getByRole('heading');

test('shows four projects in spec order', async ({ page }) => {
  await page.goto('/portfolio');
  await expect(page.getByRole('main').getByRole('heading', { level: 1 })).toHaveText('Portfolio');
  await expect(titles(page)).toHaveText(['Artle Bakeshop', 'Ecommerce Bakery', 'EV Battery Swap Management System', 'Buddy Verse']);
});

test('AI filter updates the URL and the grid', async ({ page }) => {
  await page.goto('/portfolio');
  await page.getByRole('button', { name: 'AI', exact: true }).click();
  await expect(page).toHaveURL((u) => u.searchParams.get('filter') === 'ai');
  await expect(titles(page)).toHaveText(['Ecommerce Bakery', 'Buddy Verse']);
});

test('filter is read from the URL', async ({ page }) => {
  await page.goto('/portfolio?filter=mobile');
  await expect(titles(page)).toHaveText(['EV Battery Swap Management System', 'Buddy Verse']);
  await expect(page.getByRole('button', { name: 'Mobile', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('unknown filter falls back to all', async ({ page }) => {
  await page.goto('/portfolio?filter=foo');
  await expect(titles(page)).toHaveCount(4);
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('cards link to detail pages and reveal View Project on hover', async ({ page }, info) => {
  await page.goto('/portfolio');
  const card = page.getByRole('link', { name: /Artle Bakeshop/ });
  await expect(card).toHaveAttribute('href', '/portfolio/artle-bakeshop');
  test.skip(info.project.name !== 'desktop');
  await card.hover();
  await expect(card.getByText('View Project')).toBeVisible();
});
