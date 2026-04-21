const { test, expect } = require('@playwright/test');
const { login } = require('./loginHelper');

test.only('TC2: Create event, book it, verify booking and seat reduction', async ({ page }) => {
  const eventTitle = `Test Event ${Date.now()}`;

  // Helper: read seat count from a card
  const getSeatCountFromCard = async (card) => {
    const seatText = await card.getByText(/seat/i).first().innerText();
    const seatCount = parseInt(seatText.match(/\d+/)[0], 10);
    return seatCount;
  };

  // ----------------------------
  // Step 1 & 2 — Create event
  // ----------------------------
  await login(page);

  await page.locator('.relative button').first().click();
  await page.locator('a[href="/admin/events"]').first().click();
  await page.waitForLoadState('networkidle');

  await expect(page.getByText('+ New Event')).toBeVisible();

  await page.getByPlaceholder('Event title').fill(eventTitle);
  await page.getByPlaceholder('Describe the event…').fill('Test Description');
  await page.locator('#category').selectOption('Workshop');
  await page.locator('#city').fill('Pune');
  await page.locator('#venue').fill('Test Venue');
  await page.locator('input[id="event-date-&-time"]').fill('2027-04-08T10:43');

  const price = page.locator("[id='price-($)']");
  await price.click();
  await price.press('ArrowUp');
  await price.press('ArrowUp');
  await price.press('ArrowUp');

  const totalSeats = page.locator('#total-seats');
  await totalSeats.click();
  await totalSeats.press('ArrowUp');
  await totalSeats.press('ArrowUp');
  await totalSeats.press('ArrowUp');

  await page.locator('[id="image-url-(optional)"]').fill('https://google.com');

  await page.getByTestId('add-event-btn').click();

  // Optional but recommended after create
  await expect(page.getByText(/event created!/i)).toBeVisible();

  // ----------------------------
  // Step 3 — Find the event card and capture seats
  // ----------------------------
  await page.goto('/events');
  const eventCards = page.getByTestId('event-table-row');

  await expect(eventCards.first()).toBeVisible();

  const matchedEvent = eventCards.filter({hasText: eventTitle}).first();

  await expect(matchedEvent).toBeVisible({ timeout: 5000 });

  // ----------------------------
  // Step 4 — Start booking
  // ----------------------------
  await matchedEventCard.getByTestId('book-now-btn').click();

  // ----------------------------
  // Step 5 — Fill booking form
  // ----------------------------
  await expect(page.locator('#ticket-count')).toHaveText('1');

  await page.getByLabel('Full Name').fill('Sumedha Munde');
  await page.locator('#customer-email').fill('sumedhammd@gmail.com');
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');

  await page.locator('.confirm-booking-btn').click();

  // ----------------------------
  // Step 6 — Verify booking confirmation
  // ----------------------------
  const bookingRefElement = page.locator('.booking-ref').first();
  await expect(bookingRefElement).toBeVisible();

  const bookingRef = (await bookingRefElement.innerText()).trim();
  console.log('bookingRef:', bookingRef);

  // ----------------------------
  // Step 7 — Verify in My Bookings
  // ----------------------------
  await page.getByRole('link', { name: 'View My Bookings' }).click();

  await expect(page).toHaveURL(/\/bookings$/);

  const bookingCards = page.locator('#booking-card');
  await expect(bookingCards.first()).toBeVisible();

  const matchedBookingCard = bookingCards
    .filter({
      has: page.locator('.booking-ref', { hasText: bookingRef })
    })
    .first();

  await expect(matchedBookingCard).toBeVisible();
  await expect(matchedBookingCard).toContainText(eventTitle);

  // ----------------------------
  // Step 8 — Verify seat reduction
  // ----------------------------
  await page.goto('/events');

  await expect(eventCards.first()).toBeVisible();

  const updatedMatchedEventCard = eventCards.filter({ hasText: eventTitle }).first();
  await expect(updatedMatchedEventCard).toBeVisible();

  const seatsAfterBooking = await getSeatCountFromCard(updatedMatchedEventCard);
  console.log('seatsAfterBooking:', seatsAfterBooking);

  await expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
});