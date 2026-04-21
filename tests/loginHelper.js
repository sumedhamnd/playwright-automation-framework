const { expect } = require('@playwright/test'); 

async function login(page) {

    await page.goto('https://eventhub.rahulshettyacademy.com');
    await page.locator('input[type="email"]').fill('sumedhamnd@gmail.com');
    await page.locator('input[type="password"]').fill('Stan@1653')
    await page.locator('button[type="submit"]').click();
    await page.waitForLoadState('networkidle');
  
    await expect(page.getByText('Amazing Events')).toBeVisible();
}

module.exports = {login};