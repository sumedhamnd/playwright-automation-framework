const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({

  // Test directory
  testDir: './tests',

  // Max time per test
  timeout: 60000,

  // Retry on failure — flaky test protection
  retries: 2,

  // Parallel workers
  workers: 2,

  // Reporters
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  use: {
    // Base URL — change for different environments
    baseURL: 'https://rahulshettyacademy.com',

    // Headless for CI, headed for local debugging
    headless: true,

    // Capture screenshot only on failure
    screenshot: 'only-on-failure',

    // Retain video on failure for debugging
    video: 'retain-on-failure',

    // Trace on first retry — use with Playwright Trace Viewer
    trace: 'on-first-retry',

    // Viewport
    viewport: { width: 1280, height: 720 },

    // Timeouts
    actionTimeout: 15000,
    navigationTimeout: 30000,
  },

  // Cross-browser projects
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  // Artifacts output
  outputDir: 'test-results/',
});
