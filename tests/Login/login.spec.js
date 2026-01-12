import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
//Login ด้วย password ผิด
test('Login fails with invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'wrong_password');

  await expect(loginPage.errorMessage)
    .toHaveText(/Username and password do not match/i);
});

//ล็อกอินไม่ได้
test('Locked out user cannot login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(loginPage.errorMessage)
    .toHaveText(/Sorry, this user has been locked out/i);
});
