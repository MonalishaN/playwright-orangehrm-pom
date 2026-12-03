# 🎭 Playwright TypeScript POM Framework - OrangeHRM + OpenCart E2E

[![Playwright Tests](https://github.com/MonalishaN/playwright-orangehrm-pom/actions/workflows/playwright.yml/badge.svg)](https://github.com/MonalishaN/playwright-orangehrm-pom/actions/workflows/playwright.yml) 

> Enterprise-grade E2E automation framework built with Playwright + TypeScript + Page Object Model. Demonstrates real-world scenarios: HRM + E-Commerce + API.

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=Playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![E2E PASS](https://img.shields.io/badge/OpenCart%20E2E-10%20PASSED-brightgreen?style=for-the-badge)

## Playwright Automation - DemoQA

End-to-end automation for DemoQA: https://demoqa.com/ Using Playwright + TypeScript with Page Object Model (POM).

### Test Cases Covered - DemoQA (8 Tests)

| # | Test Case |
| --- | --- |
| 1 | Fill Text Box - Fill Name, Email, Address, verify output |
| 2 | Select Home Checkbox - Expand tree, check Home via `getByRole` |
| 3 | Radio Button - Select Yes, verify "You have selected Yes" |
| 4 | Add New Record in Web Tables - Add user, verify in table |
| 5 | Double Click Button - Verify "You have done a double click" |
| 6 | Right Click Button - Verify "You have done a right click" |
| 7 | Click Link Opens New Tab - Verify new tab opens |
| 8 | Validate Broken Link - Verify broken link handling |

**Run DemoQA only:**
```powershell
npx playwright test tests/demoqa/demoqa.spec.ts --workers=1

# Playwright  Automation -OpenCart 
 
End-to-end automation for Demo Site: `https://tutorialsninja.com/demo/`. Using Playwright + TypeScript + Page Object Model (POM).


# Playwright  Automation -OrangeHRM  

End-to-End Automation Framework for OrangeHRM using Playwright + TypeScript with Page Object Model, Fixtures, API Testing & HTML Reporting.

# Playwright Automation - DemoQA

End-to-end automation for [DemoQA](https://demoqa.com) using Playwright + TypeScript + Page Object Model (POM).


**Application Under Test:** https://opensource-demo.orangehrmlive.com
 
- 🛠️ Tech Stack & Best Practices:

Playwright - Modern auto-wait, web-first assertions
TypeScript - Type safety
Page Object Model - Maintainable locators;
Fixtures - Custom base.fixture.ts for DI;
Unique Test Data - Date.now() for email to avoid duplicate user error;
Chromium Only - Fast CI/CD, no flaky cross-browser for E2E
HTML Report, Trace, Screenshot on Failure
 GitHub Actions - CI/CD
  
 
- ## Page Object Model

The framework uses the Page Object Model (POM) pattern to separate test logic from page-specific implementation details.

### How It Works

Each web page gets its own Page Object class that encapsulates:

- **Locators** — CSS selectors / Playwright getters for elements
- **Actions** — Methods that perform operations (click, fill, select)
- **Verifications** — Methods that check state (isVisible, getText)

### Available Page Objects

| Class | File | Key Methods |
| --- | --- | --- |
| LoginPage (OrangeHRM) | `pages/LoginPage.ts` | `gotoLogin()`, `login()`, `isLoginPageExists()` |
| PIMPage | `pages/PIMPage.ts` | `addEmployee()`, `searchEmployee()`, `isEmployeeExists()` |
| LoginPage (OpenCart) | `pages/opencart/LoginPage.ts` | `gotoLogin()`, `login()`, `isLoginPageExists()` |
| RegisterPage | `pages/opencart/RegisterPage.ts` | `registerUser()`, `isRegistrationSuccess()` |
| SearchPage | `pages/opencart/SearchPage.ts` | `searchProduct()`, `isProductVisible()` |
| CartPage | `pages/opencart/CartPage.ts` | `addToCart()`, `isProductInCart()` |
| FlipkartSearchPage | `pages/flipkart-search.page.ts` | `searchProduct()`, `getSearchResults()` |

## Features / Tests Covered
- Login - Valid, Invalid, Empty data
- Dashboard - Verify widgets & menus
- PIM / Employee - Add Employee with unique data, Search Employee
- Leave - Apply Leave, Verify Leave List
- Logout
- API - Fake Store API Product Validation, OrangeHRM Employee API

### 📁 Project Structure

├── fixtures/
│   ├── base.fixture.ts      # Central fixture - creates all pages
│   └── test-data.json       # URLs, credentials, search data
├── pages/
│   ├── LoginPage.ts         # OrangeHRM
│   ├── PIMPage.ts
│   └── opencart/
│       ├── RegisterPage.ts  # TutorialNinja Register
│       ├── LoginPage.ts     # TutorialNinja Login
│       ├── SearchPage.ts    # Search & Product
│       └── CartPage.ts      # Cart verification
│         │
│         │── DemoQAPage/
│          └── DemoQAPage.tss/
├── tests
│       ├── demoqa/
│   │      └── demoqa.spec.ts     # 8 DemoQA test cases
│
│   ├── api/
│   │   ├── api-product.spec.ts        # 1 API test
│   │   └── day5-extra-tests.spec.ts   # 5 API tests
│   ├── ui/
│   │   ├── day4-add-employee.spec.ts  # OrangeHRM Add Employee
│   │   └── orangehrm-login.spec.ts    # OrangeHRM Login
│   ├── ecommerce/
│   │   ├── flipkart-search02.spec.ts  # Flipkart Search
│   │   ├── opencart-e2e.spec.ts       # 11-step E2E
│   │   └── opencart-logout.spec.ts    # OpenCart Logout
│   └── utils/
│       ├── PlaywrightContextforPOM
│       ├── apitestcontext.txt
│       └── webcontext.txt
├── .gitignore
├── README.md
├── package-lock.json
├── package.json
└── playwright.config.ts     # Chromium project (optimized)

 
## Prerequisites
- Node.js 18+
- npm
- Git

## How to Run
```bash
npm install
npx playwright install
npx playwright test
npx playwright show-report
npx playwright install chromium 

## How to Run

Headed mode - watch the browser:
npx playwright test tests/ecommerce/opencart-e2e.spec.ts --project=chromium --headed --workers=1

 Fast list mode - no report server hang:
npx playwright test tests/ecommerce/opencart-e2e.spec.ts --project=chromium --reporter=list --workers=1

Other commands from package.json:
npm test                # playwright test
npm run test:e2e        # playwright test
npm run test:headed     # playwright test --headed
npm run test:ui         # playwright test --ui

## Test Cases Covered - DemoQA

| # | Test Case | Description |
| --- | --- | --- |
| 1 | Fill Text Box | Fill Full Name, Email, Current & Permanent Address, verify output |
| 2 | Select Home Checkbox | Expand tree, check Home checkbox using `getByRole` |
| 3 | Radio Button - Select Yes | Select Yes radio, verify "You have selected Yes" |
| 4 | Add New Record in Web Tables | Add new user via registration form, verify in table |
| 5 | Double Click Button | Double click, verify "You have done a double click" |
| 6 | Right Click Button | Right-click, verify "You have done a right click" |
| 7 | Click Link Opens New Tab | Click Home link, verify new tab opens |
| 8 | Validate Broken Link | Click broken link, verify 500 status / broken image |


### 🔥 Live Demo Results

**OpenCart E2E - 12 Steps: ✅ PASSED (58.7s)**
**GitHub:** https://github.com/MonalishaN/playwright-orangehrm-pom

✓ OpenCart e2e registration, login, and product purchase flow (48.8s)
10 passed
Demo Site: `https://tutorialsninja.com/demo/` (Cloudflare-free clone of OpenCart, stable for automation)

### ✅ What is Automated?

Test Scenario: Verify the complete customer registration, login, product search, add-to-cart and checkout navigation flow.

Preconditions:

- Application is accessible.
- Browser is installed.
- Unique test email is available.
- Test password is configured securely.

Test Steps and Expected Results

OpenCart Test Scenarios
1. OpenCart E2E Test
File: opencart-e2e.spec.ts
This test covers the end-to-end OpenCart workflow using the Page Object Model.
Test activities include:
Customer registration
User login
Product search
Adding products to the shopping cart
Verifying relevant application results

Step| Test Steps| Expected Result
1| Open the OpenCart demo website.| Homepage should load successfully.
2| Navigate to My Account → Register.| Registration page should be displayed.
3| Enter customer details.| All details should be accepted.
4| Accept the Privacy Policy and submit registration.| Account should be created successfully.
5| Log out from the registered account.| Account should be logged out.
6| Log in using registered credentials.| My Account page should be displayed.
7| Search for MacBook.| Matching product should be displayed.
8| Open MacBook product details.| Product details should be displayed.
9| Click Add to Cart.| Success message should be displayed.
10| Open Shopping Cart.| MacBook should be displayed in the cart.
11| Verify product details.| Product name, quantity, and price should be displayed.
12| Click Checkout.| The checkout page should be displayed.

2. OpenCart Registration, Login and Product Purchase Flow

File: opencart-registration-login-purchase.spec.ts
This test covers the registration, login, and product purchase workflow using the Page Object Model.
Test activities include:
1. Creating a new customer account using test data
2. Logging in with the registered account
3. Searching for a product
4. Opening product details
5. Adding the product to the cart
6. Verifying the expected results
7. Both test files use separate test data and are maintained as separate test scenarios.
Page Object Model (POM)
The project uses separate page classes to maintain locators and actions.
RegisterPage: Handles customer registration.
LoginPage: Handles customer login and logout.
SearchPage: Handles product searching.
CartPage: Handles shopping cart operations.
The test files call the methods from these page classes instead of repeating the same locators and actions.


#### 2. OrangeHRM - POM
- LoginPage, PIMPage, DashboardPage
- Data-driven tests with fixtures

#### 3. FakeStore API - API Testing
- Products, Categories, Cart validation using `request` fixture

#### 4. Flipkart - Search
- Search for products and verify results
 

🧪 Test Cases - All 11 Tests With Steps

API Tests - FakeStore API https://fakestoreapi.com  

Test 1: api/api-product.spec.ts - Get Single Product
Test: Validate the single-product API returns the correct product.
1. Send GET /products/1 using the request fixture.
2. Verify the response status is 200.
3. Parse the response as JSON.
4. Verify product.id is 1.
5. Verify the product has a title property.
6. Verify the product has property price.
7. Log the product title and price

Test 2: api/day5-extra-tests.spec.ts — Get All Products

Test: Should return 20 products

Steps:
1. Send GET /products
2. Verify the response status is 200.
3. Parse the response as JSON.
4. Verify the response is an array.
5. Verify the array length is 20.
6. Log total product count

Test 3: api/day5-extra-tests.spec.ts — Get Product Categories
Test: Should have electronics category
Steps:
1. Send GET /products/categories
2. Verify response status is 200.
3. Parse response as JSON.
4. Verify response contains electronics.
5. Log all categories

Test 4: api/day5-extra-tests.spec.ts — Get Products By Category
Test: Get products by category — electronics
Steps:
1. Send GET /products/category/electronics
2. Verify response status is 200.
3. Parse response as JSON.
4. Verify the response is an array and the length is> 0.
5. Verify every product has category = electronics.
6. Log the count of electronics products

Test 5: api/day5-extra-tests.spec.ts — Validate Product Price
Test: Validate product price is a positive number (product 2)
Steps:
1. Send GET /products/2
2. Verify response status is 200.
3. Parse response as JSON.
4. Verify product.price is a number.
5. Verify product. price is greater than 0 — expect(price).toBeGreaterThan(0)
6. Log product price

Test 6: api/day5-extra-tests.spec.ts — Validate User Cart API
Test: Validate user cart API (cart 1)
Steps:
1. Send GET /carts/1
2. Verify response status is 200.
3. Parse response as JSON.
4. Verify the cart has the property id.
5. Verify cart has property products. Log Cart ID: ${cart.id} has ${cart.products.length} items. UI Tests — OrangeHRM https://opensource-demo.orangehrmlive.com

Test 7: ui/orangehrm-login.spec.ts — Login Test
Test: Login with valid credentials
Steps:
1. Open OrangeHRM login page.
2. Enter username: Admin.
3. Enter password admin123.
4. Click the Login button.
5. Verify the dashboard is visible.
6 . Verify the URL contains /dashboard

Test 8: ui/day4-add-employee.spec.ts — Add Employee
Test: Add new employee + create login details
Steps:
1. Login to OrangeHRM with Admin / admin123.
2. Verify the Dashboard is visible.
3. Go to PIM menu.
4. Click Add Employee.
5. Enter First Name and Last Name (dynamic/unique).
6. Check the Create Login Details checkbox.
7.  Enter Username and Password for the new employee.
8. Click the Save button.
9. Verify the Personal Details page/success message is visible.
10. Verify the new employee name is displayed. Ecommerce Tests

Test 9: ecommerce/flipkart-search02.spec.ts — Flipkart Search
Test: Search product on Flipkart
Steps:
1. Open Flipkart homepage https://www.flipkart.com
2. Close login popup if visible.
3. Enter product name in the search box.
4. Press Enter / Click Search button.
5. Verify search results are visible.
6. Verify the first result contains the searched product name

Test 10: ecommerce/opencart-logout.spec.ts — OpenCart Logout
Test: Login → Logout
Steps:
1. Open the OpenCart login page.
2. Enter the registered Email and password.
3. Click the Login button.
4.  Verify the My Account heading is visible.
5. Click Logout.
6. Verify the Login link is visible again.
7. Verify the URL contains the logout/account page

Test 11: ecommerce/opencart-e2e.spec.ts — Full E2E (POM + Fixtures)
Test: Register → Logout → Login → Search MacBook → Add to Cart → Verify Cart
Steps:
 

Step| Test Steps| Expected Result
1| Open the OpenCart demo website.| Homepage should load successfully.
2| Navigate to My Account → Register.| Registration page should be displayed.
3| Enter customer details.| All details should be accepted.
4| Accept Privacy Policy and submit registration.| Account should be created successfully.
5| Log out from the registered account.| Account should be logged out.
6| Log in using registered credentials.| My Account page should be displayed.
7| Search for MacBook.| Matching product should be displayed.
8| Open MacBook product details.| Product details should be displayed.
9| Click Add to Cart.| Success message should be displayed.
10| Open Shopping Cart.| MacBook should be displayed in the cart.
11| Verify product details.| Product name, quantity and price should be displayed.
12| Click Checkout.| Checkout page should be displayed.


Note: This test uses Fixtures from base.fixture.ts — opencartRegisterPage, opencartLoginPage, opencartSearchPage, opencartCartPage are injected, not created with new Page().



⚙️ Playwright Config

> testDir: './tests'
> fullyParallel: true
> retries: CI ? 2 : 0, workers: CI ? 1 : undefined
> reporter: 'html'
> use: { trace: 'on-first-retry' }
> baseURL commented out - tests use full URLs
> projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }] - Chromium only

🐛 Problem Solved During Development:
 demo.opencart.com and opencart.com return a 403 bot challenge on Azure/Codespace machines. Switched to tutorialsninja.com/demo/, an identical OpenCart build with no bot protection. All 11 steps now pass consistently.

👩‍💻 Author: Monalisha N
> QA Automation Engineer
> GitHub: @MonalishaN
> Framework: playwright-orangehrm-pom.
> Focus: Playwright, TypeScript, E2E, POM

⭐ Star this repo if you are learning Playwright E2E!
