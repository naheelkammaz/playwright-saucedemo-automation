# Playwright SauceDemo & Books API Automation

## 1. Project Description

A Playwright automation framework built with TypeScript and the Page Object Model (POM) design pattern, covering end-to-end UI tests for [SauceDemo](https://www.saucedemo.com) and API tests for the [Simple Books API](https://simple-books-api.click).

---

## 2. Prerequisites

Make sure the following are installed on your machine before proceeding:

| Tool | Version |
|------|---------|
| Node.js | >= 18.x |
| npm | >= 9.x |

To check your versions:
```bash
node --version
npm --version
```

---

## 3. Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/naheelkammaz/playwright-saucedemo-automation.git

# 2. Navigate into the project folder
cd playwright-saucedemo-automation

# 3. Install project dependencies
npm install

# 4. Install Playwright browsers (Chrome, Firefox)
npx playwright install
```

---

## 4. Running Tests

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests (UI + API) on all projects |
| `npm run test:ui` | Run UI tests only |
| `npm run test:api` | Run API tests only |
| `npm run test:headed` | Run all tests in headed mode (browser visible) |
| `npm run test:chrome` | Run tests on Chrome only |
| `npm run test:firefox` | Run tests on Firefox only |
| `npm run report` | Open the last HTML test report |

---

## 5. Architecture

```
playwright-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml        # CI/CD pipeline (GitHub Actions)
│
├── src/
│   ├── api/
│   │   └── booksApiClient.ts     # API client wrapper for Simple Books API
│   │
│   ├── fixtures/
│   │   └── index.ts              # Custom Playwright fixtures (auto-inject page objects)
│   │
│   ├── locators/
│   │   ├── loginLocators.ts      # Selectors for the login page
│   │   ├── productsLocators.ts   # Selectors for the products page
│   │   ├── cartLocators.ts       # Selectors for the cart page
│   │   └── checkoutLocators.ts   # Selectors for the checkout pages
│   │
│   ├── pages/
│   │   ├── LoginPage.ts          # Page object — login actions
│   │   ├── ProductsPage.ts       # Page object — products/inventory actions
│   │   ├── CartPage.ts           # Page object — cart actions
│   │   └── CheckoutPage.ts       # Page object — checkout form and confirmation
│   │
│   └── utils/
│       └── helpers.ts            # Utility functions: randomEmail, randomString, etc.
│
├── tests/
│   ├── api/
│   │   └── orders.spec.ts        # TC_API_001 and TC_API_002
│   │
│   ├── data/
│   │   └── testData.json         # External test data (credentials, checkout info, API config)
│   │
│   └── ui/
│       ├── login.spec.ts         # TC_UI_001 and TC_UI_002
│       └── checkout.spec.ts      # TC_UI_003
│
├── reports/                      # HTML test reports (auto-generated)
├── global-setup.ts               # Logs suite start timestamp to console
├── global-teardown.ts            # Logs suite end timestamp to console
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Project dependencies and npm scripts
└── .gitignore                    # Excluded files and folders
```

---

## 6. Test Scenarios

### UI Tests — SauceDemo (https://www.saucedemo.com)

| TC ID | Module | Test Name | Description |
|-------|--------|-----------|-------------|
| TC_UI_001 | Login | Valid Login | Logs in with valid credentials and asserts navigation to Products page |
| TC_UI_002 | Login | Invalid Login Validation | Data-driven test covering 3 scenarios: no username, no password, wrong credentials |
| TC_UI_003 | Checkout | End-to-End Checkout Flow | Dynamically finds the 2 most expensive products, adds them to cart, completes checkout, and verifies the items total is mathematically correct |

### API Tests — Simple Books API (https://simple-books-api.click)

| TC ID | Module | Test Name | Description |
|-------|--------|-----------|-------------|
| TC_API_001 | Auth & Orders | POST Create New Book Order | Registers a client with a dynamic email, gets a Bearer token, creates an order, and asserts 201 status with a valid orderId |
| TC_API_002 | Orders | GET Fetch Created Order | Fetches the order created in TC_API_001, asserts 200 status, and verifies the response payload matches submitted data |

---

## 7. Viewing Reports

After running any test command, an HTML report is automatically generated.

To open the report:
```bash
npm run report
```

Or directly:
```bash
npx playwright show-report reports
```

The report opens in your browser and shows:
- Pass/fail status for each test
- Test duration
- Screenshots on failure
- Video recordings
- Trace viewer for debugging

---

## 8. CI/CD Pipeline

This project includes a GitHub Actions workflow (`.github/workflows/playwright.yml`) that:

- **Runs automatically** when code is merged to the `main` branch
- **Runs on a daily schedule** at 3:00 AM Jordan Time
- Installs dependencies, installs browsers, and runs the full test suite headlessly
- Uploads the HTML report as a downloadable artifact (retained for 30 days)
