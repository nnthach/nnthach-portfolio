import { expect, test, type Locator } from '@playwright/test';

test.skip(({ isMobile }) => isMobile, 'CSS animation checks, one viewport is enough');

const anim = (el: Locator) => el.evaluate((e) => getComputedStyle(e).animationName);
const opacity = (el: Locator) => el.evaluate((e) => getComputedStyle(e).opacity);

test('about blocks rise in as they scroll into view and end fully visible', async ({ page }) => {
  await page.goto('/');
  const backend = page.getByRole('main').locator('div.scroll-reveal').filter({ has: page.getByRole('heading', { name: 'Backend', level: 3 }) });
  expect(await anim(backend)).toBe('scroll-reveal');
  await backend.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 2000);
  await expect.poll(() => opacity(backend)).toBe('1');
});

test('service cards, skill groups and the ask-ai row reveal, and cards still lift on hover', async ({ page }) => {
  await page.goto('/');
  const main = page.getByRole('main');
  await expect(main.locator('.scroll-reveal')).toHaveCount(12); // 6 cards + 5 skill groups + ask-ai
  const card = main.getByRole('list', { name: 'What I enjoy' }).getByRole('listitem').first();
  expect(await anim(card)).toBe('scroll-reveal');
  await card.hover();
  await expect.poll(() => card.evaluate((e) => getComputedStyle(e).transform)).not.toBe('none');
});

test('page header accent bar grows in', async ({ page }) => {
  await page.goto('/resume');
  expect(await anim(page.getByRole('main').locator('header span[aria-hidden]'))).toBe('bar-grow');
});

test('project page sections reveal on scroll', async ({ page }) => {
  await page.goto('/projects/ecommerce-bakery');
  const highlights = page.getByRole('main').locator('section').filter({ has: page.getByRole('heading', { name: 'Highlights' }) });
  expect(await anim(highlights)).toBe('scroll-reveal');
});

test('next-project arrow nudges on hover', async ({ page }) => {
  await page.goto('/projects/ecommerce-bakery');
  const next = page.getByRole('navigation', { name: 'Projects' }).getByRole('link').last();
  const arrow = next.locator('svg');
  await next.hover();
  // Tailwind v4 translate-x-* sets the CSS translate property, not transform
  await expect.poll(() => arrow.evaluate((e) => getComputedStyle(e).translate)).not.toBe('none');
});

test('server HTML never hides content with opacity 0', async ({ request }) => {
  for (const path of ['/', '/vi', '/resume', '/projects/ecommerce-bakery']) {
    const html = await (await request.get(path)).text();
    expect(html, path).not.toMatch(/opacity:\s*0[;"]/);
  }
});

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('scroll reveals and the header bar are off, content fully visible', async ({ page }) => {
    await page.goto('/');
    const reveals = page.getByRole('main').locator('.scroll-reveal');
    for (const el of await reveals.all()) {
      expect(await anim(el)).toBe('none');
      expect(await opacity(el)).toBe('1');
    }
    expect(await anim(page.getByRole('main').locator('header span[aria-hidden]'))).toBe('none');
  });
});

test('accent bars use a gradient: 56px under titles, 96px over the ask-ai section', async ({ page }) => {
  const bar = (sel: string) =>
    page.getByRole('main').locator(sel).evaluate((e) => ({ w: (e as HTMLElement).offsetWidth, bg: getComputedStyle(e).backgroundImage }));
  for (const path of ['/', '/projects', '/projects/artle-bakeshop']) {
    await page.goto(path);
    const s = await bar('header .bar-grow, h1 ~ .bar-grow');
    expect(s.w, path).toBe(56);
    expect(s.bg, path).toMatch(/^linear-gradient/);
  }
  await page.goto('/');
  const ask = await bar('section:has(ul[aria-label="Ask AI"]) .bar-grow');
  expect(ask.w).toBe(96);
  expect(ask.bg).toMatch(/^linear-gradient/);
});
