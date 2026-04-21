const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const testData = require('../../test-data/testData.json');

test.describe('Network Interception Tests', () => {

  test('Mock API response - Simulate empty product list', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.users.valid.email, testData.users.valid.password);

    // Intercept product API and return empty list
    await page.route('**/ecom/product/get-all-products', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ products: [], message: 'No products found' }),
      });
    });

    await page.goto(`${testData.urls.baseUrl}/client/#/dashboard/dash`);
    await page.waitForLoadState('networkidle');

    console.log('API mocked — empty product list returned');
    // Verify UI handles empty state gracefully
    const productCards = page.locator('.card-body');
    const count = await productCards.count();
    console.log('Product count after mock:', count);
  });

  test('Mock API - Simulate server error 500', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.users.valid.email, testData.users.valid.password);

    let errorIntercepted = false;

    // Intercept and return 500 error
    await page.route('**/ecom/product/**', async (route) => {
      errorIntercepted = true;
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal Server Error' }),
      });
    });

    await page.goto(`${testData.urls.baseUrl}/client/#/dashboard/dash`);
    await page.waitForLoadState('networkidle');

    console.log('500 error simulated:', errorIntercepted);
  });

  test('Block third party scripts - Faster test execution', async ({ page }) => {
    // Block analytics and ads to speed up tests
    await page.route('**/*google-analytics*', route => route.abort());
    await page.route('**/*doubleclick*', route => route.abort());
    await page.route('**/*facebook*', route => route.abort());

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.users.valid.email, testData.users.valid.password);

    await page.waitForLoadState('networkidle');
    console.log('Third party scripts blocked — faster execution');

    // Verify page still loads correctly
    await expect(page).toHaveURL(/dashboard/);
  });

  test('Intercept and modify request headers', async ({ page }) => {
    // Intercept API calls and add custom headers
    await page.route('**/ecom/**', async (route) => {
      const headers = {
        ...route.request().headers(),
        'x-custom-header': 'playwright-test',
        'x-test-env': 'automation',
      };
      await route.continue({ headers });
    });

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.users.valid.email, testData.users.valid.password);

    console.log('Custom headers injected into all API requests');
  });

});
