const { expect } = require('@playwright/test');

/**
 * CartPage - Page Object Model
 * Covers cart verification, checkout, country selection, order placement
 * Demonstrates: waitFor, pressSequentially, dynamic dropdown handling
 */
class CartPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.cartItems      = page.locator('div li');
    this.checkoutButton = page.locator('text=Checkout');
    this.countryInput   = page.locator('[placeholder*="Country"]');
    this.countryDropdown = page.locator('.ta-results');
    this.placeOrderBtn  = page.locator('.action__submit');
    this.successMessage = page.locator('.hero-primary');
    this.orderIdText    = page.locator('.em-spacer-1 .ng-star-inserted');
    this.emailOnOrder   = page.locator('.user__name [type="text"]').first();
  }

  /**
   * Wait for cart items to load
   */
  async waitForLoad() {
    await this.cartItems.first().waitFor({ timeout: 30000 });
  }

  /**
   * Assert product is in cart
   * @param {string} productName
   */
  async assertProductInCart(productName) {
    await expect(this.page.getByText(productName)).toBeVisible();
    console.log(`Verified in cart: ${productName}`);
  }

  /**
   * Click checkout button
   */
  async checkout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Select country from autocomplete dropdown
   * Uses pressSequentially with delay for realistic typing simulation
   * @param {string} country - Full country name e.g. 'India'
   */
  async selectCountry(country) {
    // Type first 3 characters to trigger dropdown
    await this.countryInput.pressSequentially(
      country.substring(0, 3),
      { delay: 150 }
    );

    // Wait for dropdown to appear
    await this.countryDropdown.waitFor({ timeout: 10000 });

    // Find and click the matching country
    const options = await this.countryDropdown.locator('button').count();

    for (let i = 0; i < options; i++) {
      const text = await this.countryDropdown.locator('button').nth(i).textContent();
      if (text.trim() === country) {
        await this.countryDropdown.locator('button').nth(i).click();
        console.log(`Country selected: ${country}`);
        break;
      }
    }
  }

  /**
   * Assert email on order summary
   * @param {string} expectedEmail
   */
  async assertEmailOnOrder(expectedEmail) {
    await expect(this.emailOnOrder).toHaveText(expectedEmail);
  }

  /**
   * Place order and return order ID
   * @returns {Promise<string>} orderId
   */
  async placeOrder() {
    await this.placeOrderBtn.click();
    await expect(this.successMessage).toHaveText(' Thankyou for the order. ', { timeout: 15000 });
    const orderId = await this.orderIdText.textContent();
    console.log('Order placed. ID:', orderId.trim());
    return orderId.trim();
  }
}

module.exports = { CartPage };
