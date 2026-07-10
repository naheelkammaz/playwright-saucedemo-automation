/**
 * productsLocators.ts
 * All locator selectors for the SauceDemo Products/Inventory page.
 */
const ProductsLocators = {
  PAGE_TITLE:         'title',
  INVENTORY_ITEM:     'inventory-item',
  ITEM_NAME:          'inventory-item-name',
  ITEM_PRICE:         'inventory-item-price',
  CART_ICON:          'shopping-cart-link',
  ADD_TO_CART_BUTTON: '[data-test^="add-to-cart"]', // matches all add-to-cart buttons (product-specific slugs)
} as const;

export default ProductsLocators;
