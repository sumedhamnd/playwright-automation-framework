const {test, expect} = require('@playwright/test');

test('Browser Context-Validating Error Login', async({browser})=>{

//fixtures are nothing but global variables which are available across the project

//to open chrome browser as a new window which does not include previous plugins, bookmarks etc
const context = await browser.newContext();
const page = await context.newPage();
const userName = page.locator('#username');
const signIn = page.locator('#signInBtn');
const cardTitles = page.locator('.card-body a');

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
//CSS
await userName.fill('rahulshetty');
await page.locator('[type="password"]').fill('Learning@830$3mK2');
await signIn.click();
console.log(await page.locator('[style*="block"]').textContent());
await expect(page.locator('[style*="block"]')).toContainText("Incorrect username/password.");
//fill method
await userName.fill("");  //wipe out existing values
await userName.fill("rahulshettyacademy");
await signIn.click();
console.log(await page.locator('.card-body a').first().textContent());
// console.log(await page.locator('.card-body a').nth(0).textContent());

// console.log(await page.locator('.card-body a').nth(2).textContent());
// console.log(await page.locator('.card-body a').nth(3).textContent());

//grab all card titles

const allTitles = await cardTitles.allTextContents();
console.log(allTitles);


});

test('UI Controls', async({page}) =>{

  const userName = page.locator('#username');
  const signIn = page.locator('#signInBtn');
  const dropDown = page.locator('select.form-control');
  const user = page.locator('.radiotextsty');
  const okayBtn = page.locator('#okayBtn');
  const termsConditions = page.locator('#terms');
  const documentLink = page.locator("[href*='qasummit']");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await userName.fill('rahulshetty');
  await page.locator('[type="password"]').fill('Learning@830$3mK2');
  await signIn.click();
  //get title - assertion 
  console.log(await page.title());
  await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy');
  await dropDown.selectOption('consult');
  await user.last().click();
  // expect (user.last()).toBeChecked();
  const isUserChecked = await (page.locator('.radiotextsty').last()).isChecked();
  console.log(isUserChecked);
  await okayBtn.click();

  //checkbox

  await termsConditions.click();
  await expect (termsConditions).toBeChecked();
  await termsConditions.uncheck();
  expect (await (termsConditions).isChecked()).toBeFalsy();
  //blibking text
  await expect(documentLink).toHaveAttribute('class', 'blinkingText');




  // assertion 
  //await page.pause();



});



test('child windows handle', async({browser}) =>{

  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator('#username');

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const documentLink = page.locator("[href*='documents-request']");

 const [newPage] = await Promise.all([
  context.waitForEvent('page'), //listen for any new pages to pending, rejected, fullfilled
   documentLink.click(),
  ]) //new page is opened
  const text = await newPage.locator('.red').textContent();
  const arrayText = text.split('@');
  const domain = arrayText[1].split(' ')['0']
  console.log(text);
  console.log(domain);
  await userName.fill(domain);
  //await page.pause();
  console.log(await userName.inputValue());

 

});
  /*
  #id     OR    TagName#id
  .class  OR    TagName.class
  [attribute= 'value']
  parentTagName >> childTagName    -------css with traversing parent to child
  text=''                        ------- if needs to write the locator based on text
  */
  /*
  #id 
  .class 
  [attribute= 'value']
  parentTagName >> childTagName   
  text=''                     
  */