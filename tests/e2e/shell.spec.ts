import { expect, test } from '@playwright/test';

const isMobile = (name: string) => name === 'mobile';

test('sidebar shows profile, contacts, clock, links and CV', async ({ page, request }, info) => {
  await page.goto('/');
  const side = page.getByRole('complementary');
  await expect(side.getByRole('heading', { name: 'Nguyen Ngoc Thach' })).toBeVisible();
  await expect(side.getByText('Software Engineer', { exact: true })).toBeVisible();
  if (isMobile(info.project.name)) await side.getByRole('button', { name: 'Show contacts' }).click();
  await expect(side.getByText('nguyenngocthach2301@gmail.com')).toBeVisible();
  await expect(side.getByText('0903 532 335')).toBeVisible();
  await expect(side.getByText('Vietnam', { exact: true })).toBeVisible();
  await expect(side.getByText(/\d{2}:\d{2} \(UTC\+7\)/)).toBeVisible();
  await expect(side.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/nnthach');
  await expect(side.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/nnthach/');
  const cv = side.getByRole('link', { name: 'Download CV' });
  await expect(cv).toHaveAttribute('href', '/cv/Nguyen-Ngoc-Thach-CV.pdf');
  expect((await request.get('/cv/Nguyen-Ngoc-Thach-CV.pdf')).status()).toBe(200);
});

test('tab nav switches routes without remounting the sidebar', async ({ page }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link')).toHaveText(['About', 'Resume', 'Portfolio', 'Contact']);
  await expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('complementary').evaluate((el) => ((el as HTMLElement).dataset.marker = 'kept'));
  await nav.getByRole('link', { name: 'Resume' }).click();
  await expect(page).toHaveURL(/\/resume$/);
  await expect(nav.getByRole('link', { name: 'Resume' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('complementary')).toHaveAttribute('data-marker', 'kept');
});

test('locale switch keeps the current page', async ({ page }, info) => {
  await page.goto('/resume');
  const side = page.getByRole('complementary');
  if (isMobile(info.project.name)) await side.getByRole('button', { name: 'Show contacts' }).click();
  await side.getByRole('link', { name: 'VI', exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === '/vi/resume');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Hồ sơ' })).toBeVisible();
  if (isMobile(info.project.name)) await side.getByRole('button', { name: 'Hiện liên hệ' }).click();
  await side.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL((url) => url.pathname === '/resume');
});

test('mobile: bottom tab bar and collapsible contacts', async ({ page }, info) => {
  test.skip(!isMobile(info.project.name));
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  expect(await nav.evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
  const box = await nav.boundingBox();
  expect(Math.round((box?.y ?? 0) + (box?.height ?? 0))).toBe(page.viewportSize()?.height);
  const toggle = page.getByRole('button', { name: 'Show contacts' });
  await expect(page.getByText('0903 532 335')).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByText('0903 532 335')).toBeVisible();
});

test('avatar lightbox opens and closes with Escape', async ({ page }) => {
  await page.goto('/');
  const avatar = page.getByRole('button', { name: 'View photo' });
  await expect(avatar.getByRole('img', { name: 'Nguyen Ngoc Thach' })).toBeVisible();
  await avatar.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  const photo = page.getByRole('dialog').getByRole('img', { name: 'Nguyen Ngoc Thach' });
  await expect(photo).toBeVisible();
  expect(await photo.evaluate((el: HTMLImageElement) => el.naturalHeight > el.naturalWidth)).toBe(true); // full portrait, not the square crop
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(avatar).toBeFocused();
});

test('unknown route renders 404 inside the shell', async ({ page }) => {
  const res = await page.goto('/does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('complementary')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to About' })).toBeVisible();
});

test('sidebar email is fully visible and copies on click', async ({ page, context }, info) => {
  test.skip(info.project.name !== 'desktop', 'sidebar contacts are collapsed on mobile');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const aside = page.getByRole('complementary');
  await expect(aside.getByRole('button', { name: 'Copy email', exact: true })).toHaveCount(0);
  const email = aside.getByRole('button', { name: /nguyenngocthach2301@gmail\.com/ });
  expect(await email.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  await email.click();
  await expect(page.getByRole('status')).toContainText('Email copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('nguyenngocthach2301@gmail.com');
});
