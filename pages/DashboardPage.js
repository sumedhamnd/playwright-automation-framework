const { expect } = require('@playwright/test');

/**
 * DashboardPage - Page Object Model
 * Covers product listing, search, and add to cart
 * Demonstrates: dynamic locators, loops, nth(), filter(), hover()
 */
class DashboardPage {

  constructor(page) {
    this.page = page;

    // Locators
    this.productCards   = page.locator('.card-body');
    this.productTitles  = page.locator('.card-body b');
    this.cartIcon       = page.locator('[routerlink*="cart"]');
    this.searchInput    = page.locator('[placeholder="search"]');
    this.searchButton   = page.locator('[type="submit"]');
    this.signOutButton  = page.getByRole('button', { name: 'Sign Out' });
  }

  /**
   * Wait for dashboard to fully load
   * Uses attached state — works even if elements are not visible yet
   */
  async waitForLoad() {
    await this.productTitles.first().waitFor({ state: 'attached', timeout: 60000 });
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get all product titles as array
   * @returns {Promise<string[]>}
   */
  async getAllTitles() {
    return await this.productTitles.allTextContents();
  }

  /**
   * Get count of products on page
   * @returns {Promise<number>}
   */
  async getProductCount() {
    return await this.productCards.count();
  }

  /**
   * Add product to cart by name
   * Uses hover() to reveal Add To Cart button — common pattern for hover-dependent UI
   * @param {string} productName
   */
  async addToCart(productName) {
    const count = await this.productCards.count();

    for (let i = 0; i < count; i++) {
      const title = await this.productCards.nth(i).locator('b').textContent();

      if (title.trim() === productName) {
        // Hover first — button is hidden until hover
        await this.productCards.nth(i).hover();

        // Wait for button to be visible after hover
        await this.productCards.nth(i)
          .locator('text=Add To Cart')
          .waitFor({ state: 'visible' });

        await this.productCards.nth(i).locator('text=Add To Cart').click();
        console.log(`Added to cart: ${productName}`);
        break;
      }
    }
  }

  /**
   * Search for a product
   * @param {string} keyword
   */
  async searchProduct(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Navigate to cart
   */
  async goToCart() {
    await this.cartIcon.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Assert product exists on dashboard
   * @param {string} productName
   */
  async assertProductExists(productName) {
    const titles = await this.getAllTitles();
    expect(titles.some(t => t.trim() === productName)).toBeTruthy();
  }
}

module.exports = { DashboardPage };
