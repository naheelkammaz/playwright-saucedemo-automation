/**
 * cartLocators.ts
 * All locator selectors for the SauceDemo Cart page.
 */
const CartLocators = {
  CART_ITEM:       'cart-item',
  ITEM_NAME:       'inventory-item-name',
  ITEM_PRICE:      'inventory-item-price',
  CHECKOUT_BUTTON: 'checkout',
  CONTINUE_SHOPPING: 'continue-shopping',
} as const;

export default CartLocators;
