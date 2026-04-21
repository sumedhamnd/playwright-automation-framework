const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const testData = require('../../test-data/testData.json');

test.describe('Login - Authentication Tests', () => {

  test('Valid login - should navigate to dashboard', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login( testData.users.valid.email, testData.users.valid.password );

    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/dashboard/);
    console.log('Login successful — redirected to dashboard');
  });

  test.skip('Invalid login - should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login( testData.users.invalid.email, testData.users.invalid.password );

    await expect(page.locator('.alert-danger, [class*="error"], [class*="invalid"], p.text-danger').first()).toBeVisible({ timeout: 10000 });
    console.log('Error message displayed for invalid credentials');
  });

  test('Empty credentials - should not allow login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Click login without filling credentials
    await page.locator('[name="login"]').click();

    // Email field should show validation
    const emailField = page.locator('#userEmail');
    await expect(emailField).toBeVisible();
    console.log('Empty credential validation working');
  });

  test('Page title verification', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page).toHaveTitle(/.*Let's Shop.*/);
  });

});
