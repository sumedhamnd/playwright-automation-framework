const{test, expect} = require("@playwright/test");

test('Calendar Validations', async({page})=>{

  const monthNumber = '6';
  const date = '15';
  const year = '2027';
  const expectedList = [monthNumber, date, year]; 

await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
await page.locator('.react-date-picker__inputGroup').click();
await page.locator('.react-calendar__navigation__label__labelText').click();
await page.locator('.react-calendar__navigation__label__labelText').click();
await page.getByText('2027').click();
//await page.getByText('June').click();
await page.locator('.react-calendar__year-view__months__month').nth(Number(monthNumber)-1).click()
//nth(number(monthNumber-1))     ------   number(n-1) gives number instead string
await page.locator('//abbr[text()="'+date+'"]').click()

const inputs = page.locator('.react-date-picker__inputGroup input');

const count = await inputs.count();
console.log('Total inputs found: ', count);



for(let i=0; i<expectedList.length; i++)
{
  const value = await inputs.nth(i+1).inputValue();
  expect(value).toEqual(expectedList[i]);
}







});