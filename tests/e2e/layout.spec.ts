import { expect, test, type Page } from '@playwright/test';

// widths measured on the reference site (aakashrajbanshi.com.np) at the same viewports
test.skip(({ isMobile }) => isMobile, 'widths are set explicitly');

const box = (page: Page, sel: string) => page.locator(sel).first().evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { x: r.x, w: r.width };
});

test('desktop 1440: 1280 container, 330 sidebar, 25 gap, full-width text', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const aside = await box(page, 'aside');
  const main = await box(page, 'main');
  expect(aside.w).toBe(330);
  expect(main.x - (aside.x + aside.w)).toBe(25);
  expect(main.x + main.w - aside.x).toBe(1280);
  const p = await box(page, 'main p');
  expect(p.w).toBeGreaterThan(main.w - 2 * 30 - 2 - 1); // only the card padding and border, no ch cap
});

for (const [width, column] of [[1024, 950], [768, 700]] as const) {
  test(`stacked ${width}: ${column}px column`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    expect((await box(page, 'aside')).w).toBe(column);
    expect((await box(page, 'main')).w).toBe(column);
  });
}

test('language toggle matches the social buttons in height', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const aside = page.getByRole('complementary');
  const social = await aside.getByRole('link', { name: 'GitHub' }).boundingBox();
  const toggle = await aside.getByRole('group', { name: 'Language' }).boundingBox();
  expect(toggle!.height).toBe(social!.height);
});
