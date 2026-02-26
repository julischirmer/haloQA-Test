import { test, expect } from "../../fixtures/pages.fixture";
import { generateRandomUserData } from "../../utils/util";

/**
 * SCENARIO 1: Complete User Registration & Login Flow
 *
 * Validates that a new user can:
 * - Successfully register with a unique email
 * - See account creation confirmation
 * - Be automatically logged in after registration
 * - Log out successfully
 * - Log back in with the created credentials
 * - Maintain proper session state (UI reflects logged-in user)
 *
 * Ensures the core authentication flow works end-to-end.
 */

test.describe("Scenario 1: User Registration and Login Flow", () => {
  const userData = generateRandomUserData();

  test.beforeEach(async ({ page, homePage }) => {
    await homePage.goto();
    await expect(
      page,
      "Fail: Did not navigate to home page on initial load",
    ).toHaveURL("/");
  });

  test("Should complete full user registrationm, logout and login cycle", async ({
    page,
    homePage,
    loginPage,
    registerPage,
  }) => {
    await homePage.topNavigation.signUpLoginButton.click();
    await expect(
      page,
      "Fail: Did not navigate to login page after clicking Sign Up/Login",
    ).toHaveURL("/login");
    await expect(
      loginPage.signupHeading,
      "Fail: Signup heading not visible on login page",
    ).toBeVisible();

    await expect(
      loginPage.loginHeading,
      "Fail: Login heading not visible on login page",
    ).toBeVisible();

    await loginPage.signUp(userData.firstName, userData.email);
    await expect(
      page,
      "Fail: Did not navigate to signup page after completing signup form",
    ).toHaveURL("/signup");

    await expect(
      registerPage.passwordInput,
      "Fail: Password input not visible on registration page",
    ).toBeVisible();

    await expect(
      registerPage.emailDisplayInput,
      "Fail: Email input not visible on registration page",
    ).toBeVisible();

    await expect(
      registerPage.emailDisplayInput,
      "Fail: Email input not pre-filled on registration page",
    ).toHaveValue(userData.email);

    await expect(
      registerPage.emailDisplayInput,
      "Fail: Email input not disabled on registration page",
    ).toBeDisabled();

    await registerPage.completeRegistration(userData, "Mr");

    await registerPage.createAccountButton.click();

    await expect(
      registerPage.accountCreatedHeading,
      "Fail: Account created confirmation not visible after registration",
    ).toBeVisible({
      timeout: 10000,
    });

    await expect(
      registerPage.accountCreatedHeading,
      "Fail: Account created confirmation text incorrect",
    ).toHaveText("Account Created!");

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

    await homePage.topNavigation.logoutButton.click();
    await expect(page).toHaveURL("/login");

    await expect(
      homePage.topNavigation.logoutButton,
      "Fail: Logout button still visible after logout",
    ).toBeHidden();

    await expect(
      loginPage.loginHeading,
      "Fail: Did not navigate to login page after logout",
    ).toBeVisible();

    // Perform login
    await loginPage.login(userData.email, userData.password);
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

    await expect(
      loginPage.signupHeading,
      "Fail: Signup heading not visible on login page after logout",
    ).toBeHidden();
  });

  /**
   * SCENARIO 1.1: Negative Scenario - Login with Invalid Credentials
   *
   * Validates that a new user can:
   * - Attempt to log in with invalid credentials
   * - See an appropriate error message
   * - Remain on the login page without access to authenticated areas
   *
   * Ensures that the application properly handles authentication failures and provides feedback to the user.
   */

  test("should prevent login with invalid credentials", async ({
    page,
    homePage,
    loginPage,
  }) => {
    await homePage.topNavigation.signUpLoginButton.click();
    await loginPage.login("invalid@email.com", "wrongpassword");

    await expect(
      loginPage.errorMessage,
      "Fail: Error message not visible after failed login attempt",
    ).toBeVisible();

    await expect(
      loginPage.errorMessage,
      "Fail: Error message text incorrect after failed login attempt",
    ).toHaveText("Your email or password is incorrect!");

    await expect(page).toHaveURL("/login");
  });
});
