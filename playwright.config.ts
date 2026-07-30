import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: 1,

  timeout: 120000,

  expect: {
    timeout: 10000,
  },

  reporter: [
    ['html'],
    ['list']
  ],

  use: {

    baseURL: process.env.APP_URL,

    browserName: 'chromium',

    headless: false,

    storageState: 'playwright/.auth/auth.json',

    // Open browser maximized
    viewport: null,

    launchOptions: {
      args: ['--start-maximized'],
      slowMo: 500      // Medium execution speed
    },

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    trace: 'retain-on-failure',

    ignoreHTTPSErrors: true,

    actionTimeout: 30000,

    navigationTimeout: 60000,

  }

});