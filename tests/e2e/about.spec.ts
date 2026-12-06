import { expect, test } from '@playwright/test';

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3100';

test('about intro (no CTA, like the reference), services, skills and ask-ai', async ({ page }, info) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('About me');
  await expect(main.getByText("Hi, I'm Thach, a Software Engineer who enjoys turning ideas into real-world products.")).toBeVisible();
  await expect(main.getByText("Have an idea worth building? Let's make it happen.")).toBeVisible();
  await expect(main.getByRole('link', { name: "Let's Work Together" })).toHaveCount(0);

  const services = main.getByRole('list', { name: 'What I enjoy' }).getByRole('heading');
  await expect(services).toHaveText(['Web Development', 'Mobile Apps', 'AI Solutions', 'Workflow Automation', 'Building Real Products', 'Problem Solving']);

  await expect(main.getByRole('heading', { level: 3 })).toContainText(['Frontend & Mobile', 'Backend', 'Database', 'AI & Automation', 'DevOps & Tools']);
  await expect(main.getByText('Multi-Agent Workflows')).toBeVisible();

  const ask = main.getByRole('list', { name: 'Ask AI' }).getByRole('link');
  await expect(ask).toHaveCount(3);
  for (const a of await ask.all()) {
    await expect(a).toHaveAttribute('target', '_blank');
    await expect(a).toHaveAttribute('rel', /noopener/);
  }
  await expect(ask.first()).toHaveAttribute('href', /^https:\/\/chat\.openai\.com\/\?q=/);
  expect(decodeURIComponent((await ask.first().getAttribute('href')) ?? '')).toContain(SITE);

  const cards = main.getByRole('list', { name: 'What I enjoy' }).getByRole('listitem');
  const [a, b] = [await cards.nth(0).boundingBox(), await cards.nth(1).boundingBox()];
  if (info.project.name === 'desktop') expect(Math.abs(a!.y - b!.y)).toBeLessThan(8); // 2 columns
  else expect(b!.y).toBeGreaterThan(a!.y); // 1 column
});

test('resume timeline matches the CV', async ({ page }) => {
  await page.goto('/resume');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText('Resume');
  await expect(main.getByRole('link', { name: 'Download CV' })).toHaveCount(0); // CV stays in the sidebar
  await expect(main.getByText('FPT University')).toBeVisible();
  await expect(main.getByText(/GPA|3\.1\/4\.0/)).toHaveCount(0);
  const companies = main.getByRole('list', { name: 'Experience' }).getByTestId('company');
  await expect(companies).toHaveText(['Tiximax Logistic', 'DuoTech', 'Amazing Tech']);
  await expect(main.getByRole('list', { name: 'Experience' }).getByTestId('period').first()).toHaveText('May 2026 → Oct 2026 • 6 mo');
  await expect(main.getByText('Vietnam', { exact: true })).toHaveCount(0);
});

test('resume in vietnamese formats dates', async ({ page }) => {
  await page.goto('/vi/resume');
  await expect(page.getByRole('main').getByTestId('period').nth(1)).toHaveText('Tháng 5/2026 → Tháng 10/2026 • 6 tháng');
});

test('skill chips: brand-coloured logos and a corner-only gradient border', async ({ page }) => {
  await page.goto('/');
  const react = page.getByRole('main').getByRole('listitem').filter({ hasText: /^React$/ });
  expect(await react.locator('svg').evaluate((el) => getComputedStyle(el).fill)).toBe('rgb(97, 218, 251)'); // #61DAFB
  // brands whose colour is near-black would vanish on the dark card, so they fall back to the text colour
  const next = page.getByRole('main').getByRole('listitem').filter({ hasText: /^Next\.js$/ });
  expect(await next.locator('svg').evaluate((el) => getComputedStyle(el).fill)).not.toBe('rgb(0, 0, 0)');
  await expect(react).toHaveCSS('background-image', /^linear-gradient/);
  await expect(react).toHaveCSS('border-top-width', '0px');
});

test('what-I-enjoy cards use the same corner-lit border as the skill chips', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('list', { name: 'What I enjoy' }).getByRole('listitem').first();
  await expect(card).toHaveCSS('background-image', /^linear-gradient/);
  await expect(card).toHaveCSS('border-top-width', '0px');
});

test('quick answers are server-rendered questions with links to project evidence', async ({ page }) => {
  await page.goto('/');
  const qa = page.getByRole('region', { name: 'Quick answers' });
  await expect(qa.getByRole('heading', { level: 3 }).first()).toHaveText('Who is Nguyen Ngoc Thach?');
  await expect(qa.getByRole('heading', { level: 3 })).toHaveCount(5);
  await expect(qa.getByRole('link', { name: 'Ecommerce Bakery' }).first()).toHaveAttribute('href', '/projects/ecommerce-bakery');
  await page.goto('/vi');
  const vi = page.getByRole('region', { name: 'Hỏi nhanh' });
  await expect(vi.getByRole('heading', { level: 3 }).first()).toHaveText('Nguyễn Ngọc Thạch là ai?');
  await expect(vi.getByRole('link', { name: 'Ecommerce Bakery' }).first()).toHaveAttribute('href', '/vi/projects/ecommerce-bakery');
});
