const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');
const { CartPage } = require('../../pages/CartPage');
const testData = require('../../test-data/testData.json');

test.describe('E2E - Complete Order Flow', () => {

  test('User can login, add product to cart and place order', async ({ page }) => {

    // STEP 1: Login
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.users.valid.email, testData.users.valid.password);

    // STEP 2: Dashboard — verify products load and add to cart
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForLoad();
    const titles = await dashboardPage.getAllTitles();
    console.log('Products on dashboard:', titles);
    expect(titles.length).toBeGreaterThan(0);

    await dashboardPage.addToCart(testData.products.targetProduct);
    await dashboardPage.goToCart();

    // STEP 3: Cart — verify product and checkout
    const cartPage = new CartPage(page);
    await cartPage.waitForLoad();
    await cartPage.assertProductInCart(testData.products.targetProduct);
    await cartPage.checkout();

    // STEP 4: Place order
    await cartPage.selectCountry(testData.products.country);
    const orderId = await cartPage.placeOrder();
    console.log('Order placed successfully. Order ID:', orderId);
    expect(orderId).toBeTruthy();
  });

  test('User can verify order in My Orders', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(testData.users.valid.email, testData.users.valid.password);

    const dashboardPage = new DashboardPage(page);
    await dashboardPage.waitForLoad();
    await dashboardPage.addToCart(testData.products.targetProduct);
    await dashboardPage.goToCart();

    const cartPage = new CartPage(page);
    await cartPage.waitForLoad();
    await cartPage.checkout();
    await cartPage.selectCountry(testData.products.country);
    const orderId = await cartPage.placeOrder();

    // Navigate to My Orders
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator('tbody').waitFor();
    const rows = page.locator('tbody tr');

    // Find matching order
    let orderFound = false;
    for (let i = 0; i < await rows.count(); i++) {
      const rowOrderId = await rows.nth(i).locator('th').textContent();
      if (orderId.includes(rowOrderId.trim())) {
        await rows.nth(i).locator('button').first().click();
        orderFound = true;
        break;
      }
    }

    expect(orderFound).toBeTruthy();
    const orderIdDetails = await page.locator('.col-text').textContent();
    expect(orderId.includes(orderIdDetails.trim())).toBeTruthy();
  });

});
