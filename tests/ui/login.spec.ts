import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { ProductsPage } from '../../src/pages/ProductsPage';
import testData from '../data/testData.json';

// ─────────────────────────────────────────────────────────────────────────────
// TC_UI_001 — Valid Login
// ─────────────────────────────────────────────────────────────────────────────
test.describe('TC_UI_001 — Valid Login', () => {
  test('should login successfully with valid credentials and land on Products page', async ({ page }) => {
    const loginPage    = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // Step 1: Navigate to SauceDemo
    await loginPage.navigate();

    // Step 2: Enter valid credentials
    await loginPage.login(
      testData.ui.validUser.username,
      testData.ui.validUser.password
    );

    // Step 3: Assert successful navigation to the Products page
    expect(productsPage.getUrl()).toContain('inventory');
    const title = await productsPage.getTitle();
    expect(title).toBe('Products');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// TC_UI_002 — Data-Driven Invalid Login Validation
// ─────────────────────────────────────────────────────────────────────────────
test.describe('TC_UI_002 — Invalid Login Validation', () => {
  // Loop over the 3 scenarios defined in testData.json
  for (const scenario of testData.ui.invalidLoginScenarios) {
    test(`should show error for scenario: ${scenario.scenario}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      // Step 1: Navigate to SauceDemo
      await loginPage.navigate();

      // Step 2: Enter credentials for this scenario (may be empty string)
      await loginPage.fillUsername(scenario.username);
      await loginPage.fillPassword(scenario.password);
      await loginPage.clickLogin();

      // Step 3: Verify the validation error message is displayed
      const errorText = await loginPage.getErrorMessage();
      expect(errorText).toContain(scenario.expectedError);
    });
  }
});
