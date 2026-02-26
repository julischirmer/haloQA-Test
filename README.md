# Halo QA Test  - Automation Exercise

Repo Created by: Julian Schirmer

**Test Site:** https://automationexercise.com/

---

## 📋 Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running Tests](#running-tests)
- [Test Scenarios](#test-scenarios)
- [Key Features](#key-features)

---

## 🛠 Tech Stack

- **Framework:** Playwright Test
- **Language:** TypeScript
- **Design Pattern:** Page Object Model (POM)
- **Node Version:** v18+

### Why Playwright?

While WebdriverIO + Cucumber was suggested, Playwright with TypeScript offers:

- ✅ Faster execution with auto-waiting
- ✅ Superior debugging (trace viewer, time-travel)
- ✅ First-class TypeScript support
- ✅ Modern, actively maintained by Microsoft
- ✅ Ideal for pure UI testing and API Testing

## 📁 Project Structure

```
halo-qaTest/
├── api/                        # API Testing (Service Pattern)
│   ├── services/              # API service classes (POM for APIs)
│   │   └── products-api.service.ts
│   └── schemas/               # API response schemas/interfaces
│       └── products.schema.ts
│       └── productsListSchema.json
├── fixtures/
│   └── pages.fixture.ts       # Page Object fixtures (dependency injection)
├── pages/                      # Page Object Models (UI)
│   ├── home.page.ts           # Home page
│   ├── login.page.ts          # Login/Signup page
│   ├── register.page.ts       # Registration page
│   ├── products.page.ts       # Products page
│   ├── cart.page.ts           # Shopping cart page
│   ├── checkout.page.ts       # Checkout page
│   └── payment.page.ts        # Payment page
├── tests/                      # Test specifications
│   ├── api/                   # API tests (separate from UI)
│   │   └── products-api.spec.ts
│   ├── login.spec.ts          # UI: Scenario 1 - Registration & Login
│   └── purchase.spec.ts       # UI: Scenario 2 - End-to-End Purchase
├── utils/
│   └── util.ts                # Utilities (data generators)
│   └── schemaValidator.ts     # Utilities (schemaValidator)
├── playwright.config.ts        # Playwright configuration
└── package.json               # Dependencies
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js v18 or higher
- npm or yarn

### Installation

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

That's it! You're ready to run tests.

## ▶️ Running Tests

### Basic Commands

```bash
# Run all tests (UI + API)
npm test

# Run in UI mode (recommended - interactive mode)
npm run test --ui

# Run specific UI scenarios
npm run test:login      # UI Scenario 1
npm run test:purchase   # UI Scenario 2

# Run API tests
npm run test:api              # All API tests
npm run test:api:products     # Products API test

# View test report
npm run report
```

### Additional Options

```bash
# Debug mode
npx playwright test --debug

# Specific browser
npx playwright test --project=chromium

# Generate HTML report
npx playwright show-report
```

---

## 🎯 Test Scenarios

### UI Scenarios

#### Scenario 1: User Registration & Login Flow

**File:** `tests/login.spec.ts`

**What it tests:**

- New user registration with dynamic data
- Form validation and account creation
- Login with created credentials
- Session persistence across pages
- Logout functionality
- Invalid login attempt (negative test)

**Why it matters:** Authentication is critical - users can't access features without working login.

---

#### Scenario 2: End-to-End Product Purchase Journey

**File:** `tests/purchase.spec.ts`

**What it tests:**

- Complete user registration
- Product browsing
- Adding multiple products to cart
- Cart calculations validation
- Checkout with address verification
- Payment processing
- Order confirmation

**Why it matters:** This is the revenue-generating flow - the core business transaction.

---

### API Scenarios

#### API Scenario: Product List Endpoint Validation

**File:** `tests/api/products-api.spec.ts`

**What it tests:**

- GET `/api/productsList` endpoint
- HTTP 200 status code validation
- Response schema validation
- Non-empty products array
- Individual product structure (id, name, price, brand, category)
- API consistency across multiple calls

**Why it matters:** Validates API data integrity that feeds the UI and ensures the backend is functioning correctly.

**Technical Implementation:**

- Follows Service Pattern (POM for APIs)
- Separate from UI tests for maintainability
- Uses TypeScript interfaces for type safety
- Leverages baseURL from playwright.config.ts

---

## ✨ Key Features

### 1. Page Object Model (POM)

All pages use POM for maintainability and reusability:

```typescript
// Example: LoginPage
export class LoginPage {
  readonly emailLoginInput: Locator;
  readonly passwordLoginInput: Locator;

  async login(email: string, password: string) {
    await this.emailLoginInput.fill(email);
    await this.passwordLoginInput.fill(password);
    await this.loginButton.click();
  }
}
```

### 2. Diverse Locator Strategies

Framework demonstrates proficiency with various selectors:

- `getByTestId()` - Data-qa attributes
- CSS Selectors - `.class`, `#id`
- Attribute Selectors - `[href="/login"]`
- Text Selectors - `text=Logout`
- XPath - `//u[text()="View Cart"]`

### 3. Fixtures Pattern

Custom fixtures for automatic page initialization:

```typescript
// Usage in tests
test("example", async ({ loginPage, homePage }) => {
  // Pages are auto-initialized and ready to use
  await loginPage.login("user@test.com", "password");
});
```

### 4. Dynamic Test Data

Random data generation ensures test isolation:

```typescript
const userData = generateRandomUserData();
// Generates: firstName, lastName, email, password
```

### 6. Test Isolation

- Each test generates unique data (no conflicts)
- Independent test execution
- Proper cleanup and session management

---

## 📊 Understanding the Framework

### How Fixtures Work

Fixtures in `fixtures/pages.fixture.ts` provide automatic dependency injection:

```typescript
// pages.fixture.ts defines all pages
export const test = base.extend<PageFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  // ... other pages
});

// Tests automatically receive pages
test("example", async ({ homePage, cartPage }) => {
  // Pages ready to use, no manual initialization needed
});
```

### Test Data Flow

1. `generateRandomUserData()` creates unique user
2. Data used across registration → login → checkout
3. Ensures no test data conflicts between runs

### Page Object Structure

Each page contains:

- **Locators** - Element selectors (readonly properties)
- **Actions** - User interactions
- **Validations** - Helper methods for assertions

---

## 🎓 Best Practices Demonstrated

✅ **Test Isolation** - Independent, repeatable tests
✅ **Dynamic Data** - No hard-coded test data
✅ **Type Safety** - Full TypeScript typing
✅ **Clear Naming** - Descriptive test and method names
✅ **Error Handling** - Graceful failure with meaningful messages
✅ **Failure Message** - Comprehensive failure message
✅ **Multiple Assertions** - Soft and hard assertions

---

## 📝 Configuration

**File:** `playwright.config.ts`

Key settings:

- **Base URL:** `https://automationexercise.com/`
- **Test ID Attribute:** `data-qa`
- **Viewport:** 1920x1080
- **Retries:** 2 (in CI), 0 (local)
- **Reporter:** HTML with screenshots/traces on failure
- **Timeout:** 30s per test

---

## 🐛 Debugging

### View test traces:

```bash
npx playwright show-trace trace.zip
```

### Use Playwright Inspector:

```bash
npx playwright test --debug
```
