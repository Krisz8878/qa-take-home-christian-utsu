const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 15_000 },
  workers: 1, // be gentle with the shared public demo
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://parabank.parasoft.com/parabank/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
