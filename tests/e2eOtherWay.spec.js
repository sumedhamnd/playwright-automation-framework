const {test, expect} = require('@playwright/test')


test('e2e execution', async({browser})=>{

  

  const context = await browser.newContext();
  const page = await context.newPage();
   
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  const titles = page.locator('.card-body b');
  const products = page.locator('.card-body');
  const productName = 'ZARA COAT 3';
  const email = 'sumedhamnd@gmail.com';

  await page.getByPlaceholder('email@example.com').fill(email);
  await page.getByPlaceholder('enter your passsword').fill('Stan@1653');
  await page.getByRole('button', {name: 'login'}).click();
  await page.waitForLoadState('networkidle');

  await titles.first().waitFor(); //wait atleast first card is loaded successfully
  await products.filter({hasText: 'ZARA COAT 3'}).getByRole('button', {name: 'Add to Cart'}).click();

  await page.getByRole('listitem').getByRole('button', {name: 'Cart'}).click();

  await page.locator('div li').first().waitFor();
  await expect(page.getByText('ZARA COAT 3')).toBeVisible();
  await page.getByRole('button', {name :'Checkout'}).click();
  await page.getByPlaceholder('Select Country').pressSequentially('ind', {delay: 100});
  await page.waitForLoadState('networkidle');

  await page.getByRole('button',{name: 'India'}).nth(1).click();
  await page.getByText('PLACE ORDER ').click();

expect (page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
const orderID = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
console.log(orderID);



// const myOrdersID = page.locator('li [routerlink="/dashboard/myorders"]');
// await myOrdersID.click();
// await page.locator("tbody").waitFor(); //let this page load
// const rows =  page.locator("tbody tr");

// for(let i=0; i<await rows.count(); ++i)
// {
//   const rowOrderID = await rows.nth(i).locator('th').textContent();
//   if(orderID.includes(rowOrderID))
//   {
//         await rows.nth(i).locator("button").first().click();
//         break;


//   }  
// }

//    const orderIdDetails = await page.locator(".col-text").textContent();
//    expect(orderID.includes(orderIdDetails)).toBeTruthy();





await page.pause();
   


  
})