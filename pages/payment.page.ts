import { type Locator, type Page } from "@playwright/test";

/**
 * Page Object Model for Payment Page
 */

export class PaymentPage {
  readonly cardNameInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;

  readonly payAndConfirmButton: Locator;
  readonly orderPlacedMessage: Locator;

  constructor(readonly page: Page) {
    this.cardNameInput = this.page.locator('input[name="name_on_card"]');
    this.cardNumberInput = this.page.locator('input[name="card_number"]');
    this.cvcInput = this.page.locator('input[name="cvc"]');
    this.expiryMonthInput = this.page.locator('input[name="expiry_month"]');
    this.expiryYearInput = this.page.locator('input[name="expiry_year"]');

    this.payAndConfirmButton = this.page.locator("#submit");

    this.orderPlacedMessage = this.page.getByTestId("order-placed");
  }

  /**
   * Complete payment with card details
   * @param cardName - Name on card
   * @param cardNumber - Card number (default: test card)
   * @param cvc - CVC code (default: 311)
   * @param expiryMonth - Expiry month (default: 12)
   * @param expiryYear - Expiry year (default: 2027)
   */
  async completePayment(
    cardName: string,
    cardNumber: string = "4532015112830366",
    cvc: string = "311",
    expiryMonth: string = "12",
    expiryYear: string = "2027",
  ) {
    await this.cardNameInput.fill(cardName);
    await this.cardNumberInput.fill(cardNumber);
    await this.cvcInput.fill(cvc);
    await this.expiryMonthInput.fill(expiryMonth);
    await this.expiryYearInput.fill(expiryYear);
    await this.payAndConfirmButton.click();
  }
}
