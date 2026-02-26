import { type Locator, type Page } from "@playwright/test";

/**
 * Page Object Model for Login/Signup Page
 */

export class LoginPage {
  readonly nameSignUpInput: Locator;
  readonly emailSignUpInput: Locator;

  readonly signUpButton: Locator;
  readonly loginButton: Locator;

  readonly signupHeading: Locator;
  readonly loginHeading: Locator;

  readonly emailLoginInput: Locator;
  readonly passwordLoginInput: Locator;

  readonly errorMessage: Locator;

  constructor(readonly page: Page) {
    this.nameSignUpInput = this.page.getByTestId("signup-name");
    this.emailSignUpInput = this.page.getByTestId("signup-email");
    this.signUpButton = this.page.getByTestId("signup-button");
    this.signupHeading = this.page.locator(".signup-form h2");

    this.loginHeading = this.page.locator(".login-form h2");
    this.emailLoginInput = this.page.getByTestId("login-email");
    this.passwordLoginInput = this.page.getByTestId("login-password");
    this.loginButton = this.page.getByTestId("login-button");

    this.errorMessage = this.page.locator("p[style*='color: red']");
  }

  /**
   * Perform signup with name and email
   * @param name - User's name
   * @param email - User's email
   */
  async signUp(name: string, email: string) {
    await this.nameSignUpInput.fill(name);
    await this.emailSignUpInput.fill(email);
    await this.signUpButton.click();
  }

  /**
   * Perform login with email and password
   * @param email - User's email
   * @param password - User's password
   */
  async login(email: string, password: string) {
    await this.emailLoginInput.fill(email);
    await this.passwordLoginInput.fill(password);
    await this.loginButton.click();
  }
}
