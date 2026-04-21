const {test, expect} = require('@playwright/test')


test('e2e execution', async({browser})=>{

  

  const context = await browser.newContext();
  const page = await context.newPage();
   
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  //const username =  page.locator('#userEmail');
  const username = page.getByRole('textbox', { name: 'email@example.com' }); //locator selected by playwright debugging
  //const password =  page.locator('#userPassword');
  const password =  page.getByRole('textbox', { name: 'enter your passsword' });
  const loginBtn =  page.locator('[name="login"]');
  const titles = page.locator('.card-body b');
  //const titles = page.getByText('ADIDAS ORIGINAL')
  const products = page.locator('.card-body');
  const productName = 'ZARA COAT 3';
  const email = 'sumedhamnd@gmail.com';

  await username.fill(email);
  await password.fill('Stan@1653');
  await loginBtn.click();

  await page.waitForLoadState('networkidle');
  //await titles.first().waitFor(); //wait atleast first card is loaded successfully
  await titles.first().waitFor({state: 'attached', timeout: 60000});
  const allTitles = await titles.allTextContents();
  console.log(allTitles);
  const count = await products.count();
  console.log(count);

  for(let i=0; i<count; ++i ){
    if (await products.nth(i).locator('b').textContent() === productName)
      // **So it works like this:**
      //products.nth(0).locator("b") → ADIDAS ORIGINAL
      //products.nth(1).locator("b") → product 2 title
      //products.nth(2).locator("b") → product 3 title
      {
        //add product to cart only if condition matches
        await products.nth(i).hover();
        await products.nth(i).locator('text=Add To Cart').click();
        break;

      }
  }

  await page.locator('[routerlink="/dashboard/cart"]').click();
  //await page.locator('text=Buy Now').click();
  await page.waitForLoadState('networkidle');
  //await page.pause();
  //const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible(); //psuedo class
  const bool = await page.getByText('ZARA COAT 3').isVisible(); 
  expect(bool).toBeTruthy();

//Updated and modern approach suggested by playwright docs
  // await page.getByRole('link', {name: 'cart'}).click();
  // await page.getByText('Buy Now').click();
  // page.locator(h3).filter({hasText:'ZARA COAT 3'});

await page.locator('div li').first().waitFor();
await page.locator('text=Checkout').click();
await page.locator('[placeholder="Select Country"]').pressSequentially('ind', {delay: 100});
const dropdown = page.locator('.ta-results');
await dropdown.waitFor();
const optionsCount = await dropdown.locator("button").count();

for(let i=0; i<optionsCount; ++i)
{
  const optionText = await dropdown.locator("button").nth(i).textContent();
  if(optionText == ' India')
  {
    await dropdown.locator("button").nth(i).click();
    break;
  }

}

expect (page.locator('.user__name [type="text"]').first()).toHaveText(email);
await page.locator('.action__submit').click();
expect (page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
const orderID = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
console.log(orderID);



const myOrdersID = page.locator('li [routerlink="/dashboard/myorders"]');
await myOrdersID.click();
await page.locator("tbody").waitFor(); //let this page load
const rows =  page.locator("tbody tr");

for(let i=0; i<await rows.count(); ++i)
{
  const rowOrderID = await rows.nth(i).locator('th').textContent();
  if(orderID.includes(rowOrderID))
  {
        await rows.nth(i).locator("button").first().click();
        break;


  }  
}

   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderID.includes(orderIdDetails)).toBeTruthy();





//await page.pause();
   


  
})