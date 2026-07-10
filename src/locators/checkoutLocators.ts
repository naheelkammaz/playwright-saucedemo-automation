/**
 * checkoutLocators.ts
 * All locator selectors for the SauceDemo Checkout pages.
 * Covers: Checkout Step One (info form), Step Two (summary), and Complete pages.
 */
const CheckoutLocators = {
  // Step One — customer info form
  FIRST_NAME:      'firstName',
  LAST_NAME:       'lastName',
  POSTAL_CODE:     'postalCode',
  CONTINUE_BUTTON: 'continue',

  // Step Two — order summary
  SUBTOTAL_LABEL:  'subtotal-label',
  FINISH_BUTTON:   'finish',

  // Complete page
  COMPLETE_HEADER: 'complete-header',
  COMPLETE_TEXT:   'complete-text',
} as const;

export default CheckoutLocators;
