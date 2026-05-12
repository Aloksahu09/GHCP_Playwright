// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login and Product Verification', () => {
  test('should login and verify sample products are displayed', async ({ page }) => {
    try {
      // Navigate to https://practice.qabrains.com/ecommerce/login with retry logic
      await page.goto('https://practice.qabrains.com/ecommerce/login', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
      });

      // Wait for the page to be fully loaded
      await page.waitForLoadState('networkidle', { timeout: 30000 });

      // Wait for email field to be visible before filling
      await page.getByRole('textbox', { name: 'Email*' }).waitFor({ state: 'visible', timeout: 10000 });
      await page.getByRole('textbox', { name: 'Email*' }).fill('test@qabrains.com');

      // Wait for password field to be visible before filling
      await page.getByRole('textbox', { name: 'Password*' }).waitFor({ state: 'visible', timeout: 10000 });
      await page.getByRole('textbox', { name: 'Password*' }).fill('Password123');

      // Click on Login and wait for navigation
      await Promise.all([
        page.waitForLoadState('networkidle', { timeout: 30000 }),
        page.getByRole('button', { name: 'Login' }).click()
      ]);

      // Verify products are displayed with explicit waits
      await expect(page.getByText('Sample Shirt Name')).toBeVisible({ timeout: 10000 });
      await expect(page.getByRole('link', { name: 'Sample Jacket Name' }).nth(1)).toBeVisible({ timeout: 10000 });
      await expect(page.getByText('Sample Shoe Name')).toBeVisible({ timeout: 10000 });
    } catch (error) {
      // Take screenshot on error
      await page.screenshot({ path: `test-results/screenshot-error-${Date.now()}.png` });
      console.error('Test failed:', error);
      throw error;
    }
  });

});
