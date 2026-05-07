import { defineConfig } from "@playwright/test";
import envConfig from './src/config/env';

export default defineConfig({
  testDir: "./src/tests",
  timeout: 60_000,
  retries: 0,
  use: {
    baseURL: envConfig.baseURL,
    headless: true,
    video: 'retain-on-failure',
    trace: "on-first-retry",
    screenshot: "only-on-failure"
  },
  reporter: [
    ["list"],
    ["allure-playwright", { outputFolder: "allure-results", detail: true }],
    ["html", { open: "never" }],
  ],
});