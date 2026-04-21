const{test, expect} = require('@playwright/test')

test('popup validations', async({page})=>{

await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
// await page.goto('https://www.google.com/');
// await page.goBack();
// await page.goForward();
await expect(page.locator('[id="displayed-text"]')).toBeVisible();
await page.locator('[id="hide-textbox"]').click();
await expect(page.locator('[id="displayed-text"]')).toBeHidden();
//await page.pause();
page.on('dialog', dialog => dialog.accept());
await page.locator('#confirmbtn').click();
await page.locator('#mousehover').hover();


});