import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * Custom Playwright Fixtures
 * Automatically instantiates and injects all Page Objects into tests.
 *
 * Instead of manually writing:
 *   const loginPage = new LoginPage(page);
 *   const productsPage = new ProductsPage(page);
 *
 * You simply declare them in the test signature:
 *   test('my test', async ({ loginPage, productsPage }) => { ... })
 */

// Define the shape of our custom fixtures
type PageFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

// Extend the base test with our custom fixtures
export const test = base.extend<PageFixtures>({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

});

// Re-export expect so tests only need to import from fixtures
export { expect } from '@playwright/test';
