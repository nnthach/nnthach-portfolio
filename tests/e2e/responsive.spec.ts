import { expect, test } from '@playwright/test';

test.skip(({ isMobile }) => isMobile, 'widths are set explicitly');

for (const width of [360, 390, 768, 1024, 1280, 1440]) {
  for (const path of ['/', '/portfolio']) {
    test(`${path} has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(sw).toBeLessThanOrEqual(cw);
    });
  }
}

for (const width of [360, 390]) {
  test(`bottom nav does not cover the last content at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(300);
    const mainBottom = await page.getByRole('main').evaluate((el) => el.getBoundingClientRect().bottom);
    const navTop = await page.getByRole('navigation', { name: 'Main' }).evaluate((el) => el.getBoundingClientRect().top);
    expect(mainBottom).toBeLessThanOrEqual(navTop);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('page content still becomes visible (entrance does not wait for hydration)', async ({ page }) => {
    await page.goto('/');
    const intro = page.getByRole('main').locator('p').first();
    await expect.poll(() => intro.evaluate((el) => {
      let o = 1;
      for (let n: Element | null = el; n; n = n.parentElement) o *= Number(getComputedStyle(n).opacity);
      return o;
    })).toBe(1);
  });

  test('portfolio grid is in the server HTML', async ({ page }) => {
    await page.goto('/portfolio');
    await expect(page.getByRole('list', { name: 'Projects' }).getByRole('link')).toHaveCount(4);
  });
});
