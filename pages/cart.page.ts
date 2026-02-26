import { type Locator, type Page } from "@playwright/test";
import { parseCurrency } from "../utils/util";

/**
 * Page Object Model for Cart Page
 */

export class CartPage {
  readonly pageHeading: Locator;
  readonly cartItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productQuantities: Locator;
  readonly productTotalPrices: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(readonly page: Page) {
    this.pageHeading = this.page.locator(".breadcrumb");

    this.cartItems = this.page.locator("#cart_info tbody tr");
    this.productNames = this.page.locator(".cart_description h4 a");
    this.productPrices = this.page.locator(".cart_price p");
    this.productQuantities = this.page.locator(".cart_quantity button");
    this.productTotalPrices = this.page.locator(".cart_total_price");

    this.proceedToCheckoutButton = this.page.locator(".btn-default.check_out");
  }

  /**
   * Get product price by index
   * @param index - Index of the product (0-based)
   */
  async getProductPriceByIndex(index: number): Promise<number> {
    const priceText = await this.productPrices.nth(index).textContent();
    return parseCurrency(priceText || "0");
  }

  /**
   * Get product quantity by index
   * @param index - Index of the product (0-based)
   */
  async getProductQuantityByIndex(index: number): Promise<number> {
    const qtyText = await this.productQuantities.nth(index).textContent();
    return parseInt(qtyText || "0", 10);
  }

  /**
   * Get product total price by index
   * @param index - Index of the product (0-based)
   */
  async getProductTotalPriceByIndex(index: number): Promise<number> {
    const totalText = await this.productTotalPrices.nth(index).textContent();
    return parseCurrency(totalText || "0");
  }


  /**
   * Verify cart item calculation is correct
   * @param index - Index of the product to verify
   */
  async isCartItemCalculationCorrect(index: number): Promise<boolean> {
    const price = await this.getProductPriceByIndex(index);
    const quantity = await this.getProductQuantityByIndex(index);
    const total = await this.getProductTotalPriceByIndex(index);
    const expectedTotal = price * quantity;
    return Math.abs(total - expectedTotal) < 0.01;
  }
}
