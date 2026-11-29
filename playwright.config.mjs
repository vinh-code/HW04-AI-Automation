import { defineConfig, devices } from '@playwright/test';

const report = process.env.HW04_REPORT;
const start = process.env.HW04_STARTED_AT ?? new Date().toISOString();
const webkitExecutable = process.env.HW04_WEBKIT_EXECUTABLE;

export default defineConfig({
  testDir: './tests',
  workers: 1,
  retries: 0,
  timeout: 20_000,
  expect: { timeout: 3_000 },
  metadata: {
    'Run by': '23120202',
    'Started at (ISO)': start,
    Feature: process.env.HW04_FEATURE ?? 'Selected tests',
    Browser: process.env.HW04_BROWSER ?? 'Selected projects',
  },
  reporter: report ? [
    ['line'],
    ['html', { outputFolder: report, open: 'never', title: 'HW04 · Run by: 23120202' }],
    ['json', { outputFile: process.env.HW04_RESULT }],
  ] : [['list']],
  use: {
    baseURL: 'http://localhost:5173',
    screenshot: 'only-on-failure',
    actionTimeout: 5_000,
    navigationTimeout: 8_000,
    locale: 'en-US',
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        launchOptions: webkitExecutable ? { executablePath: webkitExecutable } : {},
      },
    },
  ],
});
