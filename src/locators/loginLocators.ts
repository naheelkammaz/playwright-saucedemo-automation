/**
 * loginLocators.ts
 * All locator selectors for the SauceDemo Login page.
 * These match the data-test attributes on https://www.saucedemo.com
 */
const LoginLocators = {
  USERNAME_FIELD:  'username',
  PASSWORD_FIELD:  'password',
  LOGIN_BUTTON:    'login-button',
  ERROR_MESSAGE:   'error',
} as const;

export default LoginLocators;
