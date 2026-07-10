import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Root directory for test files
  testDir: './tests',

  // Run tests in files in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry on CI only
  retries: process.env.CI ? 1 : 0,

  // Number of workers
  workers: process.env.CI ? 1 : undefined,

  // Global setup and teardown for suite-level logging
  globalSetup: require.resolve('./global-setup'),
  globalTeardown: require.resolve('./global-teardown'),

  // Reporter configuration — HTML report saved to /reports
  reporter: [
    ['html', { outputFolder: 'reports', open: 'never' }],
    ['list'],
  ],

  // Shared settings for all tests
  use: {
    // Base URL for UI tests
    baseURL: 'https://www.saucedemo.com',

    // SauceDemo uses data-test="..." not data-testid="..."
    testIdAttribute: 'data-test',

    // Collect traces on first retry
    trace: 'on-first-retry',

    // Take screenshot on failure
    screenshot: 'only-on-failure',
video: 'on',

    // Maximized window
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
    },
  },

  projects: [
    // UI tests — run on Chrome and Firefox
    {
      name: 'chromium',
      testMatch: 'tests/ui/**/*.spec.ts',
      use: {
        browserName: 'chromium',
        viewport: null,
        launchOptions: {
          args: ['--start-maximized'],
        },
      },
    },
    {
      name: 'firefox',
      testMatch: 'tests/ui/**/*.spec.ts',
      use: {
        browserName: 'firefox',
        viewport: null,
        launchOptions: {
          args: ['-width', '1920', '-height', '1080'],
        },
      },
    },

    // API tests — browser-agnostic, run once on chromium
    {
      name: 'api',
      testMatch: 'tests/api/**/*.spec.ts',
      use: {
        baseURL: 'https://simple-books-api.click',
      },
    },
  ],

  // Output folder for test artifacts (screenshots, videos, traces)
  outputDir: 'test-results',
});
