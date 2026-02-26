/**
 * @file Contains fixtures for all Page Objects used in the test files.
 * Each new page object must be added here to be accessible in tests.
 *
 * @usage
 * To use these page object fixtures in your spec files:
 *
 * ```typescript
 * import { test, expect } from "../fixtures/pages.fixture";
 * ```
 *
 * You can then access the page object fixtures directly in your test functions.
 *
 * @example
 * test('valid login', async ({ loginPage }) => {
 *   await loginPage.login('valid_user', 'valid_password');
 *   await expect(loginPage.page).toHaveURL('https://example.com/dashboard');
 * });
 */

import { test as base } from "@playwright/test";
import { HomePage } from "../pages/home.page";
import { LoginPage } from "../pages/login.page";
import { RegisterPage } from "../pages/register.page";
import { ProductsPage } from "../pages/products.page";
import { CartPage } from "../pages/cart.page";
import { CheckoutPage } from "../pages/checkout.page";
import { PaymentPage } from "../pages/payment.page";

type PageFixtures = {
  homePage: HomePage;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
};

export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },

  productsPage: async ({ page }, use) => {
    const productsPage = new ProductsPage(page);
    await use(productsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  paymentPage: async ({ page }, use) => {
    const paymentPage = new PaymentPage(page);
    await use(paymentPage);
  },
});

export { expect } from "@playwright/test";
