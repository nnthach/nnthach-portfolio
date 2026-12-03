import { expect, test } from '@playwright/test';
test('home responds', async ({ request }) => {
  expect((await request.get('/')).status()).toBe(200);
});
