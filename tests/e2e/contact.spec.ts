import { expect, test, type Page } from '@playwright/test';

async function fill(page: Page) {
  await page.getByLabel('Full name').fill('Nguyễn Văn Ă');
  await page.getByLabel('Email', { exact: true }).fill('recruiter@example.com');
  await page.getByLabel('Message').fill('Hello Thach, let us talk about a role.');
}

test('empty submit shows field errors', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send Message' }).click();
  const name = page.getByLabel('Full name');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  const describedBy = await name.getAttribute('aria-describedby');
  await expect(page.locator(`#${describedBy}`)).not.toBeEmpty();
});

test('valid submit sends once, disables the button and shows success', async ({ page }) => {
  let calls = 0;
  await page.route('**/api/contact', async (route) => {
    calls++;
    await new Promise((r) => setTimeout(r, 400));
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.goto('/contact');
  await fill(page);
  const btn = page.getByRole('button', { name: /Send Message|Sending/ });
  await btn.dblclick();
  await expect(btn).toBeDisabled();
  await expect(page.getByRole('main').getByText('Thanks! Your message is on its way.')).toBeVisible();
  await expect(page.getByRole('status')).toContainText('Thanks!');
  expect(calls).toBe(1);
});

test('server error shows the fallback email', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 502, json: { ok: false } }));
  await page.goto('/contact');
  await fill(page);
  await page.getByRole('button', { name: 'Send Message' }).click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText('nguyenngocthach2301@gmail.com');
});

test('no quick-contact row (sidebar has them) and hidden honeypot', async ({ page }) => {
  await page.goto('/contact');
  const main = page.getByRole('main');
  await expect(main.getByRole('list', { name: 'Quick contacts' })).toHaveCount(0);
  await expect(main.getByRole('link', { name: 'Download CV' })).toHaveCount(0);
  const trap = page.locator('input[name="company"]');
  await expect(trap).toBeHidden();
  await expect(trap).toHaveAttribute('tabindex', '-1');
  await expect(trap).toHaveAttribute('autocomplete', 'off');
});

test('contact page says in plain text who the email belongs to (EN and VI)', async ({ page }) => {
  const cases = [
    { path: '/contact', text: 'You can also email Nguyen Ngoc Thach, a Software Engineer in Vietnam, directly at nguyenngocthach2301@gmail.com.' },
    { path: '/vi/contact', text: 'Bạn cũng có thể email trực tiếp cho Nguyễn Ngọc Thạch, Software Engineer tại Việt Nam, qua nguyenngocthach2301@gmail.com.' },
  ];
  for (const { path, text } of cases) {
    await page.goto(path);
    const main = page.getByRole('main');
    await expect(main.getByText(text, { exact: true })).toBeVisible();
    await expect(main.getByRole('link', { name: 'nguyenngocthach2301@gmail.com' })).toHaveAttribute('href', 'mailto:nguyenngocthach2301@gmail.com');
  }
});
