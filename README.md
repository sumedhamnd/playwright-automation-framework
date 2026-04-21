# 🎭 Playwright Automation Framework
### E-Commerce Application | JavaScript | Page Object Model | CI/CD

[![Playwright Tests](https://github.com/sumedhamnd/playwright-automation-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/sumedhamnd/playwright-automation-framework/actions)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Playwright](https://img.shields.io/badge/Playwright-45ba4b?logo=playwright&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)

---

## 🚀 About This Framework

Production-grade end-to-end automation framework built using **Playwright with JavaScript**, following **Page Object Model (POM)** design pattern. Covers UI, API, and Network Interception testing on a real Angular SPA e-commerce application.

**Application Under Test:** rahulshettyacademy.com/client (Angular-based e-commerce)

---

## 🏗️ Framework Architecture

```
playwright-automation-framework/
│
├── tests/
│   ├── e2e/
│   │   └── orderFlow.spec.js       → Full checkout E2E flow
│   ├── ui/
│   │   └── login.spec.js           → Authentication tests
│   ├── api/
│   │   └── orderAPI.spec.js        → REST API + UI/API hybrid
│   └── network/
│       └── networkIntercept.spec.js → page.route() mocking
│
├── pages/                           → Page Object Model classes
│   ├── LoginPage.js                 → Login locators + actions
│   ├── DashboardPage.js             → Product listing + cart
│   └── CartPage.js                  → Checkout + order flow
│
├── test-data/
│   └── testData.json                → External test data (no hardcoding)
│
├── .github/
│   └── workflows/
│       └── playwright.yml           → GitHub Actions CI/CD
│
├── playwright.config.js             → Centralised configuration
└── package.json
```

---

## ✅ Test Coverage

### 🖥️ UI Tests
| Test | Description |
|------|-------------|
| Valid Login | Credentials → Dashboard redirect |
| Invalid Login | Error message validation |
| Empty Credentials | Form validation |
| Add Product to Cart | Dynamic product selection with hover |
| Complete Checkout | End-to-end order placement |
| Order Verification | My Orders — order ID matching |

### 🌐 API Tests
| Test | Description |
|------|-------------|
| POST Create Order | Direct API order creation |
| GET Retrieve Orders | Fetch order history via API |
| UI + API Hybrid | Bypass login via API token injection |

### 🔀 Network Interception
| Test | Description |
|------|-------------|
| Mock Empty Product List | Simulate no products scenario |
| Simulate 500 Error | Error state testing without backend |
| Block Third Party Scripts | Faster test execution |
| Modify Request Headers | Custom header injection |

### 🌍 Cross-Browser
- ✅ Chromium (Chrome/Edge)
- ✅ Firefox
- ✅ WebKit (Safari)

---

## ⚙️ Setup

```bash
# Clone repository
git clone https://github.com/sumedhamnd/playwright-automation-framework.git
cd playwright-automation-framework

# Install dependencies
npm install

# Install browsers
npx playwright install

# Run all tests
npx playwright test

# Run headed (visible browser)
npx playwright test --headed

# Run specific file
npx playwright test tests/e2e/orderFlow.spec.js

# Run specific browser
npx playwright test --project=chromium

# Debug mode
npx playwright test --debug

# View report
npx playwright show-report
```

---

## 🔧 Key Framework Features

| Feature | Implementation |
|---------|---------------|
| **Auto-wait** | No explicit sleeps — Playwright handles all timing |
| **Retry logic** | `retries: 2` in config — flaky test protection |
| **Parallel execution** | `workers: 2` — faster suite execution |
| **Network mocking** | `page.route()` — environment-independent tests |
| **Screenshot on failure** | Automatic capture — never miss a failure |
| **Video on failure** | Full recording retained for debugging |
| **Trace viewer** | Step-by-step replay of every test action |
| **External test data** | JSON file — no hardcoded values in tests |
| **POM pattern** | Separate page classes — maintainable & scalable |
| **API + UI hybrid** | Create data via API, validate via UI |

---

## 🔁 CI/CD Pipeline

Integrated with **GitHub Actions** — auto-runs on every push to main.

Pipeline stages:
1. ✅ Checkout code
2. ✅ Setup Node.js 18
3. ✅ Install dependencies
4. ✅ Install Playwright browsers
5. ✅ Run tests on Chromium
6. ✅ Publish HTML report as artefact

---

## 💡 Design Decisions

**Why POM?**
Centralises locators and actions. When UI changes, update one class — all tests adapt automatically.

**Why external test data?**
Separation of concerns. Tests remain readable. Data can change without touching test logic.

**Why page.route() for API mocking?**
Enables testing in isolation — no backend dependency. Tests run reliably in any environment.

**Why hover() before Add To Cart?**
The button is hidden until mouse hover — common Angular pattern. Explicit hover makes tests stable.

---

## 👩‍💻 Author

**Sumedha Munde** — QA Automation Lead
10+ years | BFSI | E-Commerce | Playwright | JavaScript | CI/CD

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sumedha-munde-047b80141)
