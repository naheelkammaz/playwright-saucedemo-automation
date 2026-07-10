import { Page, Locator } from '@playwright/test';
import CheckoutLocators from '../locators/checkoutLocators';

/**
 * CheckoutPage — Page Object Model for the SauceDemo Checkout pages.
 * Covers Step One (info form), Step Two (order summary), and Complete page.
 * Locators are imported from src/locators/checkoutLocators.ts
 */
export class CheckoutPage {
  // Step One locators
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly postalCodeField: Locator;
  private readonly continueButton: Locator;

  // Step Two locators
  private readonly subtotalLabel: Locator;
  private readonly finishButton: Locator;

  // Complete page locators
  private readonly completeHeader: Locator;
  private readonly completeText: Locator;

  constructor(private page: Page) {
    this.firstNameField  = page.getByTestId(CheckoutLocators.FIRST_NAME);
    this.lastNameField   = page.getByTestId(CheckoutLocators.LAST_NAME);
    this.postalCodeField = page.getByTestId(CheckoutLocators.POSTAL_CODE);
    this.continueButton  = page.getByTestId(CheckoutLocators.CONTINUE_BUTTON);
    this.subtotalLabel   = page.getByTestId(CheckoutLocators.SUBTOTAL_LABEL);
    this.finishButton    = page.getByTestId(CheckoutLocators.FINISH_BUTTON);
    this.completeHeader  = page.getByTestId(CheckoutLocators.COMPLETE_HEADER);
    this.completeText    = page.getByTestId(CheckoutLocators.COMPLETE_TEXT);
  }

  /** Fills the checkout info form with customer details */
  async fillCheckoutInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.postalCodeField.fill(postalCode);
  }

  /** Clicks the Continue button to proceed to the order summary */
  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Reads the subtotal text and extracts the numeric value.
   * The label reads: "Item total: $xx.xx"
   */
  async getItemsTotal(): Promise<number> {
    await this.subtotalLabel.waitFor({ state: 'visible' });
    const text = (await this.subtotalLabel.textContent()) ?? '';
    const match = text.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  }

  /** Clicks the Finish button to place the order */
  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }

  /** Returns the completion header text e.g. "Thank you for your order!" */
  async getCompleteHeader(): Promise<string> {
    await this.completeHeader.waitFor({ state: 'visible' });
    return (await this.completeHeader.textContent()) ?? '';
  }

  /** Returns the completion body text */
  async getCompleteText(): Promise<string> {
    await this.completeText.waitFor({ state: 'visible' });
    return (await this.completeText.textContent()) ?? '';
  }
}
