// spec: user_query
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Login and Product Verification', () => {
  test('should add products to cart and complete checkout', async ({ page }) => {
    try {
      // Navigate to login page
      await page.goto('https://practice.qabrains.com/ecommerce/login');
      // Wait for email field to be visible
      await expect(page.getByRole('textbox', { name: 'Email*' })).toBeVisible();
      // Enter Email as "test@qabrains.com"
      await page.getByRole('textbox', { name: 'Email*' }).fill('test@qabrains.com');
      // Enter Password as "Password123"
      await page.getByRole('textbox', { name: 'Password*' }).fill('Password123');
      // Click on Login
      await page.getByRole('button', { name: 'Login' }).click();
      // Click on Add to cart for Sample Shirt Name
      await page.getByRole('button', { name: 'Add to cart' }).first().click();
      // Click on Add to cart for Sample Jacket Name
      await page.getByRole('button', { name: 'Add to cart' }).nth(1).click();
      // Click on Add to cart for Sample Shoe Name
      await page.getByRole('button', { name: 'Add to cart' }).first().click();
      // Click on the cart icon present in the top right corner
      await page.getByRole('button', { name: '3' }).click();
      // Click on Checkout
      await page.getByRole('button', { name: 'Checkout' }).click();
      // Provide FirstName as "Alok"
      await page.getByRole('textbox', { name: 'Ex. John' }).fill('Alok');
      // Provide LastName as "Sahu"
      await page.getByRole('textbox', { name: 'Ex. Doe' }).fill('Sahu');
      // Click on Continue
      await page.getByRole('button', { name: 'Continue' }).click();
      // Get the Total: from Price Total:
      await page.getByText('Total : $281.91').evaluate('(element) => element.textContent');
      // Click on Finish
      await page.getByRole('button', { name: 'Finish' }).click();
      // Verify the message "THANK YOU FOR THE ORDER!"
      await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    } catch (error) {
      // Take screenshot on error
      await page.screenshot({ path: `test-results/screenshot-error-${Date.now()}.png` });
      console.error('Test failed:', error);
      throw error;
    }
  });
});