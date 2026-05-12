import { test, expect } from '@playwright/test';

test('navigate to google and verify title', async ({ page }) => {
  try {
    await page.goto('https://google.com');
    await expect(page).toHaveTitle(/Google/);
  } catch (error) {
    // Take screenshot on error
    await page.screenshot({ path: `test-results/screenshot-error-${Date.now()}.png` });
    console.error('Test failed:', error);
    throw error;
  }
});




