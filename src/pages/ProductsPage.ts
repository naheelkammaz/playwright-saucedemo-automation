import { Page, Locator } from '@playwright/test';
import ProductsLocators from '../locators/productsLocators';

/**
 * ProductsPage — Page Object Model for the SauceDemo inventory/products page.
 * Locators are imported from src/locators/productsLocators.ts
 */
export class ProductsPage {
  // All locators defined consistently as class properties
  private readonly pageTitle: Locator;
  private readonly cartIcon: Locator;
  private readonly inventoryItems: Locator;
  private readonly itemNames: Locator;
  private readonly itemPrices: Locator;

  constructor(private page: Page) {
    this.pageTitle      = page.getByTestId(ProductsLocators.PAGE_TITLE);
    this.cartIcon       = page.getByTestId(ProductsLocators.CART_ICON);
    this.inventoryItems = page.getByTestId(ProductsLocators.INVENTORY_ITEM);
    this.itemNames      = page.getByTestId(ProductsLocators.ITEM_NAME);
    this.itemPrices     = page.getByTestId(ProductsLocators.ITEM_PRICE);
  }

  /** Returns the page title text — assertion happens in the test */
  async getTitle(): Promise<string> {
    await this.pageTitle.waitFor({ state: 'visible' });
    return (await this.pageTitle.textContent()) ?? '';
  }

  /** Returns the current page URL */
  getUrl(): string {
    return this.page.url();
  }

  /** Returns all product name elements on the page */
  getProductNames(): Locator {
    return this.itemNames;
  }

  /** Returns all product price elements on the page */
  getProductPrices(): Locator {
    return this.itemPrices;
  }

  /** Returns the add-to-cart button for a specific product by its name */
  getAddToCartButtonByName(productName: string): Locator {
    return this.inventoryItems
      .filter({ hasText: productName })
      .locator(ProductsLocators.ADD_TO_CART_BUTTON);
  }

  /** Navigate to the shopping cart */
  async goToCart(): Promise<void> {
    await this.cartIcon.click();
  }
}
