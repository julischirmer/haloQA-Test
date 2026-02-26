import { type Locator, type Page } from "@playwright/test";
import { UserData } from "../utils/util";

/**
 * Page Object Model for Registration Page
 */

export class RegisterPage {
  readonly mrTitleRadioButton: Locator;
  readonly mrsTitleRadioButton: Locator;

  readonly emailDisplayInput: Locator;
  readonly passwordInput: Locator;
  readonly dayOfBirthSelect: Locator;
  readonly monthOfBirthSelect: Locator;
  readonly yearOfBirthSelect: Locator;
  readonly newsletterCheckbox: Locator;
  readonly offersCheckbox: Locator;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly companyInput: Locator;
  readonly address1Input: Locator;
  readonly address2Input: Locator;
  readonly countrySelect: Locator;
  readonly stateInput: Locator;
  readonly cityInput: Locator;
  readonly zipcodeInput: Locator;
  readonly mobileNumberInput: Locator;

  readonly createAccountButton: Locator;
  readonly accountCreatedHeading: Locator;
  readonly continueButton: Locator;

  constructor(readonly page: Page) {
    this.mrTitleRadioButton = this.page.locator("#id_gender1");
    this.mrsTitleRadioButton = this.page.locator("#id_gender2");

    this.emailDisplayInput = this.page.getByTestId("email");
    this.passwordInput = this.page.getByTestId("password");
    this.dayOfBirthSelect = this.page.getByTestId("days");
    this.monthOfBirthSelect = this.page.getByTestId("months");
    this.yearOfBirthSelect = this.page.getByTestId("years");
    this.newsletterCheckbox = this.page.locator("#newsletter");
    this.offersCheckbox = this.page.locator("#optin");

    this.firstNameInput = this.page.getByTestId("first_name");
    this.lastNameInput = this.page.getByTestId("last_name");
    this.companyInput = this.page.getByTestId("company");
    this.address1Input = this.page.getByTestId("address");
    this.address2Input = this.page.getByTestId("address2");
    this.countrySelect = this.page.getByTestId("country");
    this.stateInput = this.page.getByTestId("state");
    this.cityInput = this.page.getByTestId("city");
    this.zipcodeInput = this.page.getByTestId("zipcode");
    this.mobileNumberInput = this.page.getByTestId("mobile_number");

    this.createAccountButton = this.page.getByTestId("create-account");
    this.accountCreatedHeading = this.page.getByTestId("account-created");
    this.continueButton = this.page.getByTestId("continue-button");
  }

  /**
   * Subscribe to newsletter and offers
   */
  async subscribeToNewsletterAndOffers() {
    await this.newsletterCheckbox.check();
    await this.offersCheckbox.check();
  }

  /**
   * Select country
   * @param country - Country name
   */
  async selectCountry(country: string) {
    await this.countrySelect.selectOption(country);
  }

  /**
   * Complete entire registration form
   * @param userData - User data object
   * @param gender - "Mr" or "Mrs"
   */
  async completeRegistration(userData: UserData, gender: "Mr" | "Mrs") {
    if (gender === "Mr") {
      await this.mrTitleRadioButton.click();
    } else {
      await this.mrsTitleRadioButton.click();
    }
    await this.passwordInput.fill(userData.password);
    await this.dayOfBirthSelect.selectOption("1");
    await this.monthOfBirthSelect.selectOption("January");
    await this.yearOfBirthSelect.selectOption("1990");
    await this.firstNameInput.fill(userData.firstName);
    await this.lastNameInput.fill(userData.lastName);
    await this.companyInput.fill("Halo");
    await this.address1Input.fill("55 Main Street");
    await this.address2Input.fill("Apt 101");
    await this.stateInput.fill("California");
    await this.cityInput.fill("Los Angeles");
    await this.zipcodeInput.fill("90001");
    await this.mobileNumberInput.fill("+54 25693432");
    await this.subscribeToNewsletterAndOffers();
    await this.selectCountry("United States");
  }
}
