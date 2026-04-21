  /*
  #id 
  .class 
  [attribute= 'value']
  parentTagName >> childTagName   
  text=''                     
  */


const{test, expect} = require('@playwright/test')

test('grab first card title', async({page}) => {

  // const context = await browser.newContext();
  // const page = await context.newPage();
  const userEmail = page.locator('#userEmail');
  const userPass = page.locator('#userPassword');
  const loginBtn = page.locator('#login');
  const cardTitles = page.locator('.card-body b')

  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await userEmail.fill('sumedhamnd@gmail.com');
  await userPass.fill('Stan@1653');
  await loginBtn.click();
  console.log('loggedin successfully');
  //console.log(await page.locator('.card-body b').nth(1).textContent());
  //await page.waitForLoadState('networkidle')

  //alternate way to use waitForLoadState() method as it can be flaky sometimes so discouraged
  await page.locator('.card-body b').first().waitFor();     //wait until element is visible

  const allTitles = await cardTitles.allTextContents();
  console.log(allTitles);


});