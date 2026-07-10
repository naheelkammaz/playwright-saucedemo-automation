import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';
import { ProductsPage } from '../../src/pages/ProductsPage';
import { CartPage } from '../../src/pages/CartPage';
import { CheckoutPage } from '../../src/pages/CheckoutPage';
import testData from '../data/testData.json';

// ─────────────────────────────────────────────────────────────────────────────
// TC_UI_003 — End-to-End Checkout Flow
// ─────────────────────────────────────────────────────────────────────────────
test.describe('TC_UI_003 — End-to-End Checkout Flow', () => {
  test('should add the two most expensive products and complete checkout', async ({ page }) => {
    const loginPage    = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage     = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Step 1: Login with valid credentials
    await loginPage.navigate();
    await loginPage.login(
      testData.ui.validUser.username,
      testData.ui.validUser.password
    );

    // Step 2: Verify successful navigation to the Products page
    expect(productsPage.getUrl()).toContain('inventory');
    const title = await productsPage.getTitle();
    expect(title).toBe('Products');

    // Step 3: Dynamically find and add the two most expensive products
    // Get all product names and prices from the page
    const nameElements  = await productsPage.getProductNames().allTextContents();
    const priceElements = await productsPage.getProductPrices().allTextContents();

    // Parse prices from "$xx.xx" strings to numbers and pair with names
    const products = nameElements.map((name, index) => ({
      name,
      price: parseFloat(priceElements[index].replace('$', '')),
    }));

    // Sort by price descending and take the top 2
    const topTwo = products.sort((a, b) => b.price - a.price).slice(0, 2);
    console.log(`Top 2 products: ${topTwo.map(p => `${p.name} ($${p.price})`).join(', ')}`);

    // Add both to cart
    for (const product of topTwo) {
      await productsPage.getAddToCartButtonByName(product.name).click();
    }

    // Step 4: Navigate to cart and proceed to checkout
    await productsPage.goToCart();
    expect(page.url()).toContain('cart');

    // Step 5: Fill out the checkout information form
    await cartPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo(
      testData.ui.checkout.firstName,
      testData.ui.checkout.lastName,
      testData.ui.checkout.postalCode
    );
    await checkoutPage.clickContinue();

    // Step 6: Verify the Items total is mathematically correct
    const expectedTotal = parseFloat(
      (topTwo[0].price + topTwo[1].price).toFixed(2)
    );
    const actualTotal = await checkoutPage.getItemsTotal();
    console.log(`Expected total: $${expectedTotal} | Actual total: $${actualTotal}`);
    expect(actualTotal).toBe(expectedTotal);

    // Step 7: Click Finish and assert the final order confirmation messages
    await checkoutPage.clickFinish();

    const completeHeader = await checkoutPage.getCompleteHeader();
    const completeText   = await checkoutPage.getCompleteText();

    expect(completeHeader).toContain('Thank you for your order');
    expect(completeText).toContain('Your order has been dispatched');
  });
});
