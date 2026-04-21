import{test, expect} from '@playwright/test';

test('playwright special locators', async({page})=>{

  await page.goto('https://rahulshettyacademy.com/angularpractice/');

  await page.getByLabel('Check me out if you Love IceCreams!').click();
  await page.getByLabel('Employed').click();
  await page.getByLabel('Gender').selectOption('Female');
  await page.getByPlaceholder('Password').fill('Stan@1653');
  await page.locator('[name="email"]').fill('sumedhamnd@gmail.com');
  await page.getByRole('button', {name: 'Submit'}).click();
  await page.getByText(' The Form has been submitted successfully!.').isVisible();
 
//navigate to Shop link  
  await page.getByRole('link', {name: 'Shop'}).click();
  await page.waitForLoadState('networkidle'); // wait for shop page to load

//add to Cart
  const addToCart = page.locator('app-card').filter({hasText: 'Samsung Note 8'}).getByRole('button');
  await expect(addToCart).toBeVisible();
  await addToCart.click();
//back to homePage link
  await page.getByRole('link', {name: 'Home', exact: 'true'}).click();
  await page.waitForLoadState('networkidle'); // wait for shop page to load

});