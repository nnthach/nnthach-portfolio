import { expect, test } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });
test.skip(({ isMobile }) => isMobile, 'CSS media query check, one viewport is enough');

test('lightbox opens without a scale animation', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'View photo' }).click();
  await expect(page.locator('dialog.lightbox')).toHaveJSProperty('open', true);
  expect(await page.locator('dialog.lightbox').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
});

test('project cover does not zoom on hover', async ({ page }) => {
  await page.goto('/portfolio');
  const card = page.getByRole('list', { name: 'Projects' }).getByRole('link').first();
  await card.hover();
  await page.waitForTimeout(400);
  expect(await card.locator('.cover-img').first().evaluate((el) => getComputedStyle(el).transform)).toBe('none');
});

test('motion components see the reduced-motion preference', async ({ page }) => {
  await page.goto('/portfolio');
  await page.getByRole('button', { name: 'Web', exact: true }).click();
  // with MotionConfig reducedMotion="user" the pill swaps instantly instead of sliding a transform
  const pill = page.getByRole('button', { name: 'Web', exact: true }).locator('span[aria-hidden]');
  await page.waitForTimeout(50);
  expect(await pill.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
});
