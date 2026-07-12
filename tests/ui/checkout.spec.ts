// Fixtures auto-inject all page objects — no manual `new LoginPage(page)` needed
import { test, expect } from '../../src/fixtures';
import testData from '../data/testData.json';

// ─────────────────────────────────────────────────────────────────────────────
// TC_UI_003 — End-to-End Checkout Flow
// Login is a prerequisite here, not what's being tested — so it lives in beforeEach.
// ─────────────────────────────────────────────────────────────────────────────
test.describe('TC_UI_003 — End-to-End Checkout Flow', () => {

  // Login once before the test — checkout is what we're testing, not the login
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login(
      testData.ui.validUser.username,
      testData.ui.validUser.password
    );
  });

  test('should add the two most expensive products and complete checkout', async ({ productsPage, cartPage, checkoutPage, page }) => {

    // Step 1: Verify we landed on the Products page
    expect(productsPage.getUrl()).toContain('inventory');
    const title = await productsPage.getTitle();
    expect(title).toBe('Products');

    // Step 2: Dynamically find and add the two most expensive products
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

    // Step 3: Navigate to cart and proceed to checkout
    await productsPage.goToCart();
    expect(page.url()).toContain('cart');

    // Step 4: Fill out the checkout information form
    await cartPage.clickCheckout();
    await checkoutPage.fillCheckoutInfo(
      testData.ui.checkout.firstName,
      testData.ui.checkout.lastName,
      testData.ui.checkout.postalCode
    );
    await checkoutPage.clickContinue();

    // Step 5: Verify the Items total is mathematically correct
    const expectedTotal = parseFloat(
      (topTwo[0].price + topTwo[1].price).toFixed(2)
    );
    const actualTotal = await checkoutPage.getItemsTotal();
    console.log(`Expected total: $${expectedTotal} | Actual total: $${actualTotal}`);
    expect(actualTotal).toBe(expectedTotal);

    // Step 6: Click Finish and assert the final order confirmation messages
    await checkoutPage.clickFinish();

    const completeHeader = await checkoutPage.getCompleteHeader();
    const completeText   = await checkoutPage.getCompleteText();

    expect(completeHeader).toContain('Thank you for your order');
    expect(completeText).toContain('Your order has been dispatched');
  });
});
