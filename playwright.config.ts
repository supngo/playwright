import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const PORT = 3000;

// playwright-bdd turns the Gherkin files in features/ into Playwright tests (in .features-gen/),
// matching each step to a step definition in steps/. Run `npx bddgen` to regenerate them.
const testDir = defineBddConfig({
  features: 'features/*.feature',
  steps: ['fixtures/test.ts', 'steps/*.ts'],
});

export default defineConfig({
  testDir,
  // The demo app keeps todos in memory, so tests run one at a time to stay independent.
  // With a real app that isolates data per test, you can turn this on and raise `workers`.
  fullyParallel: false,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  // Starts the demo app before the tests run. Point this at your own app's start command later.
  webServer: {
    command: 'node demo-app/server.js',
    url: `http://localhost:${PORT}/login`,
    reuseExistingServer: !process.env.CI,
  },
});
