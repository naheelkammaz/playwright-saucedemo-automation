import { Page, Locator } from '@playwright/test';
import LoginLocators from '../locators/loginLocators';

/**
 * LoginPage — Page Object Model for https://www.saucedemo.com/
 * Locators are imported from src/locators/loginLocators.ts
 */
export class LoginPage {
  private readonly usernameField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(private page: Page) {
    this.usernameField = page.getByTestId(LoginLocators.USERNAME_FIELD);
    this.passwordField = page.getByTestId(LoginLocators.PASSWORD_FIELD);
    this.loginButton   = page.getByTestId(LoginLocators.LOGIN_BUTTON);
    this.errorMessage  = page.getByTestId(LoginLocators.ERROR_MESSAGE);
  }

  /** Navigate to the SauceDemo login page */
  async navigate(): Promise<void> {
    await this.page.goto('/');
  }

  /** Type into the username field */
  async fillUsername(username: string): Promise<void> {
    await this.usernameField.fill(username);
  }

  /** Type into the password field */
  async fillPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
  }

  /** Click the Login button */
  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Full login action — fills credentials and submits.
   * Use this for happy-path tests.
   */
  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }

  /** Returns the text content of the error message container */
  async getErrorMessage(): Promise<string> {
    await this.errorMessage.waitFor({ state: 'visible' });
    return (await this.errorMessage.textContent()) ?? '';
  }
}
