const{test, expect} = require('@playwright/test');
const{login} = require('./loginHelper');


test('TC1: login', async({page})=>{

  await login(page);
});

test.only('TC2: Create a new event', async({page})=>{

  const eventTitle = `Test Event ${Date.now()}`;

  await login(page);
  await page.locator('.relative button').first().click();
  //await page.getByRole('link', {name : 'Manage Events'}).click();
  await page.locator('a[href="/admin/events"]').first().click();
  await page.waitForLoadState('networkidle');
  await expect(page.getByText('+ New Event')).toBeVisible();

  await page.getByPlaceholder('Event title').fill(eventTitle);
  const updatedeventTitle = await page.getByPlaceholder('Event title').inputValue();
  console.log(updatedeventTitle);
  await page.waitForLoadState('networkidle');
  await page.getByPlaceholder('Describe the event…').fill('Test Description');
  await page.locator('select[id="category"]').selectOption('Workshop');
  await page.locator('input[id="city"]').fill('Pune');
  await page.locator('input[id="venue"]').fill('Test Venue');
  await page.locator('input[id="event-date-&-time"]').fill('2027-04-08T10:43');
  const price = page.locator("[id='price-($)']");
  await price.click();
  await price.press('ArrowUp');
  await price.press('ArrowUp');
  await price.press('ArrowUp');
  const updatedPrice = await page.locator("[id='price-($)']").inputValue();
  console.log(updatedPrice);
  /* 
  await page.locator('')
  */
  const totalSeats =  page.locator('#total-seats');
  await totalSeats.press('ArrowUp');
  await totalSeats.press('ArrowUp');
  await totalSeats.press('ArrowUp');

  const updatedTotalSeats =  await page.locator('#total-seats').inputValue();
  console.log(updatedTotalSeats);
  await page.locator('[id="image-url-(optional)"]').fill('https://google.com')
  await page.getByTestId('add-event-btn').click();
  await expect(page.getByText('Event created!')).toBeVisible();





})