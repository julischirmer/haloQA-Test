import { type Locator, type Page } from "@playwright/test";

/**
 * Page Object Model for Home Page
 */
export class HomePage {
  readonly topNavigation: {
    readonly signUpLoginButton: Locator;
    readonly productsButton: Locator;
    readonly cartButton: Locator;
    readonly logoutButton: Locator;
    readonly loggedUserLabel: Locator;
  };

  constructor(readonly page: Page) {
    this.topNavigation = {
      signUpLoginButton: this.page.locator('a[href="/login"]'),
      productsButton: this.page.locator('a[href="/products"]'),
      cartButton: this.page.locator('a[href="/view_cart"]'),
      logoutButton: this.page.locator("text=Logout"),
      loggedUserLabel: this.page.locator("li", { hasText: "Logged in as" }),
    };
  }

  /**
   * Navigate to home page
   */
  async goto() {
    await this.page.goto("/");
  }
}
