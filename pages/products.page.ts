import { type Locator, type Page } from "@playwright/test";

/**
 * Page Object Model for Products Page
 */

export class ProductsPage {
  readonly productNames: Locator;
  readonly productInfoBoxes: Locator;
  readonly productPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartLink: Locator;

  constructor(readonly page: Page) {
    this.productInfoBoxes = this.page.locator(".productinfo");
    this.productNames = this.page.locator(".productinfo p");
    this.productPrices = this.page.locator(".productinfo h2");
    this.addToCartButtons = this.page.locator(".productinfo .add-to-cart");

    this.continueShoppingButton = this.page.locator(".btn-success");
    this.viewCartLink = this.page.locator('//u[text()="View Cart"]');
  }

  /**
   * Add product to cart by index
   * @param index - Index of the product (0-based)
   * @param continueShopping - Whether to continue shopping after adding
   */
  async addProductToCartByIndex(index: number, continueShopping: boolean) {
    await this.addToCartButtons.nth(index).scrollIntoViewIfNeeded();
    await this.addToCartButtons.nth(index).click();

    await this.continueShoppingButton.waitFor({ state: "visible" });

    if (continueShopping) {
      await this.continueShoppingButton.click();
    } else {
      await this.viewCartLink.click();
    }
  }
}
