const { expect } = require('@playwright/test');

/**
 * LoginPage - Page Object Model
 * Encapsulates all login page locators and actions
 * Demonstrates: POM pattern, constructor injection, action methods
 */
class LoginPage {

  constructor(page) {
    this.page = page;

    // Locators — defined in constructor for reusability
    this.emailInput    = page.locator('#userEmail');
    this.passwordInput = page.locator('#userPassword');
    this.loginButton   = page.locator('[name="login"]');
    this.errorMessage  = page.locator('[class*="invalid"]').first();
    this.pageTitle     = page.locator('.login-wrapper h1');
  }

  /**
   * Navigate to login page
   */
  async goto() {
    await this.page.goto('/client/#/auth/login');
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Perform complete login action
   * @param {string} email - User email
   * @param {string} password - User password
   */
  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Assert error message text
   * @param {string} expectedMessage
   */
  async assertErrorMessage(expectedMessage) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Assert login page is loaded
   */
  async assertPageLoaded() {
    await expect(this.loginButton).toBeVisible();
    await expect(this.emailInput).toBeEnabled();
  }
}

module.exports = { LoginPage };
