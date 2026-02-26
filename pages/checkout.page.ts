import { type Locator, type Page } from "@playwright/test";

/**
 * Page Object Model for Checkout Page
 */
export class CheckoutPage {
  readonly pageHeading: Locator;

  readonly deliveryAddressSection: Locator;
  readonly billingAddressSection: Locator;

  readonly productRows: Locator;
  readonly commentTextarea: Locator;
  readonly placeOrderButton: Locator;

  constructor(readonly page: Page) {
    this.pageHeading = this.page.locator(".step-one h2");

    this.deliveryAddressSection = this.page.locator("#address_delivery");
    this.billingAddressSection = this.page.locator("#address_invoice");
    this.productRows = this.page.locator(".cart_info tbody tr .cart_product");
    this.commentTextarea = this.page.locator('textarea[name="message"]');
    this.placeOrderButton = this.page.locator("a.check_out");
  }

  /**
   * Get delivery address text
   */

  async getDeliveryAddress(): Promise<string> {
    return (await this.deliveryAddressSection.textContent()) || "";
  }
}
