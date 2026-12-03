import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Jahan aapki saari .spec.js test files rakhi hain
  testDir: './tests',

  // Har test ke liye maximum time (30 seconds)
  timeout: 30 * 1000,

  // Assertions (expect) ke liye wait time (5 seconds)
  expect: {
    timeout: 5000,
  },

  // Tests ko ek-ek karke chalane ke liye parallel mode off
  fullyParallel: false,

  // GitHub Actions (CI) par test.only chhoot jaane par build fail karega
  forbidOnly: !!process.env.CI,

  // GitHub (CI) par fail hone par 2 retries, local laptop par 0
  retries: process.env.CI ? 2 : 0,

  // Hamesha sirf 1 hi browser open hoga
  workers: 1,

  // HTML test report generate karne ke liye
  reporter: 'html',

  // Saare tests ke liye common browser settings
  use: {
    // Local laptop par browser screen par dikhega, GitHub par background (headless) mein chalega
    headless: process.env.CI ? true : false,

    // Browser window ka standard size
    viewport: { width: 1280, height: 720 },

    // Agar koi test fail ho toh screenshot aur trace save karega
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  // Sirf Chromium (Chrome) browser par tests chalane ke liye
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
