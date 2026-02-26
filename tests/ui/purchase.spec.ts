import { test, expect } from "../../fixtures/pages.fixture";
import { generateRandomUserData } from "../../utils/util";

/**
 * SCENARIO 2: End-to-End Product Purchase Journey
 *
 * Validates that a new user can successfully:
 * - Register and log in
 * - Browse products
 * - Add 2 items to the cart
 * - Validate cart totals
 * - Complete checkout with correct address details
 * - Submit payment
 * - Receive order confirmation ("Order Placed!")
 *
 * Ensures the full revenue-critical customer flow works from
 * account creation to successful order completion.
 */

test.describe("Scenario 2: End-to-End Product Purchase Journey", () => {
  const userData = generateRandomUserData();

  test.beforeEach(async ({ page, homePage, loginPage, registerPage }) => {
    await homePage.goto();
    await homePage.topNavigation.signUpLoginButton.click();
    await expect(page).toHaveURL("/login");

    await loginPage.signUp(userData.firstName, userData.email);
    await expect(page).toHaveURL("/signup");

    await registerPage.completeRegistration(userData, "Mr");
    await registerPage.createAccountButton.click();
    await expect(
      registerPage.accountCreatedHeading,
      "Fail: Account created heading not visible after registration",
    ).toBeVisible({
      timeout: 10000,
    });

    await registerPage.continueButton.click();
    await page.waitForURL("/", { timeout: 10000 });

    await expect(
      homePage.topNavigation.logoutButton,
      "Fail: Logout button not visible after registration and login",
    ).toBeVisible();

    await expect(
      homePage.topNavigation.loggedUserLabel,
      "Fail: Logged in user label not visible in navigation after login",
    ).toBeVisible();

    await expect(
      homePage.topNavigation.loggedUserLabel,
      "Fail: Logged in user label does not contain username after login",
    ).toContainText(`Logged in as ${userData.firstName}`);
  });

  test("should complete full purchase journey from registration to order confirmation", async ({
    page,
    homePage,
    productsPage,
    cartPage,
    checkoutPage,
    paymentPage,
  }) => {
    await homePage.topNavigation.productsButton.click();
    await expect(page).toHaveURL("/products");

    const productCount = await productsPage.productInfoBoxes.count();
    expect(productCount).toBeGreaterThan(0);

    for (let i = 0; i < productCount; i++) {
      await expect(
        productsPage.productInfoBoxes.nth(i),
        "Fail: Product info box not visible for product index " + i,
      ).toBeVisible({
        timeout: 5000,
      });
    }

    await productsPage.addProductToCartByIndex(0, true);
    await productsPage.addProductToCartByIndex(1, false);

    await expect(page).toHaveURL("/view_cart");

    const cartItemCount = await cartPage.cartItems.count();
    expect(
      cartItemCount,
      "Fail: Cart item count does not match expected after adding products",
    ).toBe(2);

    const productsInCart = await cartPage.productNames.allTextContents();

    expect
      .soft(
        productsInCart,
        "Fail: First product not found in cart after adding",
      )
      .toHaveLength(2);

    const isFirstItemCalculationCorrect =
      await cartPage.isCartItemCalculationCorrect(0);
    const isSecondItemCalculationCorrect =
      await cartPage.isCartItemCalculationCorrect(1);

    expect(
      isFirstItemCalculationCorrect,
      "Fail: First cart item total price calculation is incorrect",
    ).toBe(true);
    expect(
      isSecondItemCalculationCorrect,
      "Fail: Second cart item total price calculation is incorrect",
    ).toBe(true);

    await cartPage.proceedToCheckoutButton.click();

    await expect(
      checkoutPage.deliveryAddressSection,
      "Fail: Delivery address section not visible on checkout page",
    ).toBeVisible();

    await expect(
      checkoutPage.billingAddressSection,
      "Fail: Billing address section not visible on checkout page",
    ).toBeVisible();

    const deliveryAddress = await checkoutPage.getDeliveryAddress();
    expect
      .soft(deliveryAddress)
      .toContain(`${userData.firstName} ${userData.lastName}`);
    expect.soft(deliveryAddress).toContain("55 Main Street");
    expect.soft(deliveryAddress).toContain("Apt 101");
    expect.soft(deliveryAddress).toContain("Los Angeles");
    expect.soft(deliveryAddress).toContain("California");

    const productInOrderCount = await checkoutPage.productRows.count();
    expect(
      productInOrderCount,
      "Fail: Product count in order review does not match expected after proceeding to checkout",
    ).toBe(2);

    const orderComment =
      "Please handle with care. This is an automated test order.";
    await checkoutPage.commentTextarea.fill(orderComment);

    await checkoutPage.placeOrderButton.click();

    await expect(
      paymentPage.cardNameInput,
      "Fail: Card name input not visible on payment page after completing checkout",
    ).toBeVisible({ timeout: 5000 });

    const cardName = `${userData.firstName} ${userData.lastName}`;
    await paymentPage.completePayment(
      cardName,
      "00001205112930321",
      "311",
      "07",
      "2029",
    );

    await expect(
      paymentPage.orderPlacedMessage,
      "Fail: Order placed message not visible after completing payment",
    ).toBeVisible({
      timeout: 10000,
    });

    await expect(
      paymentPage.orderPlacedMessage,
      "Fail: Order placed message does not contain expected text after completing payment",
    ).toContainText("Order Placed!");

    const currentUrl = page.url();
    expect(currentUrl).toMatch(/payment_done|download_invoice/);
  });
});
