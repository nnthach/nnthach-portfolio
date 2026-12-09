import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const path of ['/', '/resume', '/projects', '/projects/buddy-verse', '/contact', '/vi']) {
  test(`no serious axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForTimeout(800); // let entrance animations settle so contrast is measured at rest
    // scroll-driven reveals rest once scrolled past; at the bottom every block has fully entered
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(100);
    const { violations } = await new AxeBuilder({ page }).analyze();
    const bad = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  });
}

test('keyboard reaches nav and every form field with a visible outline', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'keyboard flow is a desktop concern');
  const reached = async (target: import('@playwright/test').Locator, max = 40) => {
    for (let i = 0; i < max; i++) {
      await page.keyboard.press('Tab');
      if (await target.evaluate((el) => el === document.activeElement)) {
        const outline = await target.evaluate((el) => getComputedStyle(el).outlineStyle);
        expect(outline).not.toBe('none');
        return;
      }
    }
    throw new Error('not reachable by Tab');
  };
  await page.goto('/');
  await reached(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Resume' }));
  await page.goto('/contact');
  for (const label of ['Full name', 'Email', 'Subject', 'Message']) {
    await reached(page.getByLabel(label, { exact: label === 'Email' }));
  }
});
