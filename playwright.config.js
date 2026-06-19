const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: { timeout: 10000 },
  fullyParallel: true,
  retries: 1,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    // screenshot: 'only-on-failure',
    screenshot: 'on',
  },
  projects: [
    {
      name: 'Mobile Chrome',
      use: { 
        ...devices['Pixel 5'],
        channel: 'chrome',
        baseURL: 'https://www.twitch.tv', 
      },
    }
  ],
});