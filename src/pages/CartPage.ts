import { Page, Locator } from '@playwright/test';
import CartLocators from '../locators/cartLocators';

/**
 * CartPage — Page Object Model for the SauceDemo Cart page.
 * Locators are imported from src/locators/cartLocators.ts
 */
export class CartPage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;

  constructor(private page: Page) {
    this.cartItems      = page.getByTestId(CartLocators.CART_ITEM);
    this.checkoutButton = page.getByTestId(CartLocators.CHECKOUT_BUTTON);
  }

  /** Returns all cart item elements */
  getCartItems(): Locator {
    return this.cartItems;
  }

  /** Returns the names of all items currently in the cart */
  getCartItemNames(): Locator {
    return this.page.getByTestId(CartLocators.ITEM_NAME);
  }

  /** Clicks the Checkout button to proceed to checkout */
  async clickCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
