import { test, expect } from '@playwright/test';

test('Login and add product to cart', async ({ page }) => {

  // 1. Open website
  await page.goto('https://www.saucedemo.com/');

  // 2. Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Verify login success
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');

  // 4. Add product to cart
  await page.click('#add-to-cart-sauce-labs-backpack');

  // 5. Verify cart badge shows 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // 6. Go to cart and verify product
  await page.click('.shopping_cart_link');
  await expect(page.locator('.inventory_item_name'))
    .toHaveText('Sauce Labs Backpack');
});
