# QA Automation Assessment

This repository contains two automation solutions built with **Playwright** and **JavaScript**, strictly adhering to the Page Object Model (POM) for scalability and maintainability.

## Solutions Included
 **UI Automation**: A mobile-emulated test for Twitch search and video playback capabilities.


## Prerequisites
- Node.js (v16 or higher recommended)

## Setup Instructions

1. Install project dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers (Specifically Chromium/Chrome for the mobile emulator):
   ```bash
   npx playwright install --with-deps
   ```

## Running the Tests

To run the entire test suite (UI + API):
```bash
npm run test
```

To run the UI Web App Test:
```bash
npm run test:
```

## Viewing the Report
Playwright automatically generates a detailed HTML report. To view it, run:
```bash
npm run report
```

## Project Structure
```text
├── pages/                  # Page Object Models
│   ├── TwitchHomePage.js   # Locators and methods for the landing page
│   └── SearchPage.js       # Locators and methods for search & scrolling
├── tests/
│   ├── ui.spec.js          # Web App UI test cases
├── playwright.config.js    # Playwright runner configuration & Mobile Emulation
├── package.json            # Node.js dependencies and scripts
└── README.md
```

## Framework Design Decisions
* **Auto-Waiting vs Explicit Waits**: Leveraged Playwright's built-in auto-waiting mechanism, removing the flakiness and `TimeoutExceptions` common in legacy frameworks. 
* **Mobile Emulation**: Configured via `playwright.config.js` using the standard `devices['Pixel 5']` profile to enforce mobile DOM structures.
* **Banner Handling**: Integrated soft-waits in the Page Object to gracefully handle intercepting cookie banners without failing tests.
