import { expect, test } from '@playwright/test';

test('artle bakeshop detail page', async ({ page }) => {
  await page.goto('/projects/artle-bakeshop');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('Artle Bakeshop');
  await expect(main.getByText('Client', { exact: true }).first()).toBeVisible();
  await expect(main.getByText('2026', { exact: true })).toBeVisible();
  await expect(main.getByRole('link', { name: 'Live demo' })).toHaveAttribute('href', 'https://artlebake-shop.vercel.app/');
  await expect(main.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/nnthach/artlebake-shop');
  await expect(main.getByRole('heading', { name: 'Problem' })).toBeVisible();
  await expect(main.getByRole('list', { name: 'Highlights' }).getByRole('listitem')).toHaveCount(6);
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
});

test('ev battery swap has GitHub only', async ({ page }) => {
  await page.goto('/projects/ev-battery-swap');
  const main = page.getByRole('main');
  await expect(main.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/nnthach/EV-Battery-Swap-Mobile');
  await expect(main.getByRole('link', { name: 'Live demo' })).toHaveCount(0);
});

test('buddy verse shows the rebuilt note', async ({ page }) => {
  await page.goto('/projects/buddy-verse');
  await expect(page.getByRole('main').getByText(
    "This early version called the AI APIs directly from the app. If I rebuilt it today, I'd move those calls behind a backend proxy so API keys never ship inside the app.",
  )).toBeVisible();
});

test('next project link', async ({ page }) => {
  await page.goto('/projects/artle-bakeshop');
  await page.getByRole('link', { name: /Next project/ }).click();
  await expect(page).toHaveURL((u) => u.pathname === '/projects/ecommerce-bakery');
});

test('unknown project is a 404 inside the shell', async ({ page }) => {
  const res = await page.goto('/projects/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('complementary')).toBeVisible();
});

test('vietnamese detail page', async ({ page }) => {
  await page.goto('/vi/projects/buddy-verse');
  await expect(page.getByRole('main').getByText('Phiên bản đầu này gọi API AI trực tiếp từ ứng dụng.', { exact: false })).toBeVisible();
});

test('buddy verse labels the team backend separately', async ({ page }) => {
  await page.goto('/projects/buddy-verse');
  const team = page.getByRole('list', { name: 'Team backend' });
  await expect(team).toContainText('.NET');
  await expect(team).toContainText('MySQL');
  await expect(page.getByRole('list', { name: 'Tech stack' })).not.toContainText('.NET');
});

test('detail stack uses the same brand-coloured skill chips, no icons on the hero cover', async ({ page }) => {
  await page.goto('/projects/buddy-verse');
  const main = page.getByRole('main');
  const chip = main.getByRole('list', { name: 'Tech stack' }).getByRole('listitem').first();
  await expect(chip).toHaveClass(/skill-chip/);
  await expect(main.locator('.cover-img svg')).toHaveCount(0);
});
