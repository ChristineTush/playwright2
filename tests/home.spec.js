const { test, expect } = require('@playwright/test');

test('homepage has correct title', async ({ page }) => {
  await page.goto('http://127.0.0.1:8080');

  const title = page.locator('#title');

  await expect(title).toHaveText('Hello Playwright');
});