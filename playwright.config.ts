import { defineConfig, devices } from "@playwright/test"

const APP_PORT = 3100
// The app talks to this stand-in instead of Google, so the tests need no API key and no network.
export const FAKE_GEMINI_PORT = 4010

export default defineConfig({
  testDir: "tests/e2e",
  globalSetup: "./tests/e2e/fake-gemini.ts",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${APP_PORT}`,
    trace: "retain-on-failure",
    permissions: ["clipboard-read", "clipboard-write"],
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Needs a production build: run "npm run build" first.
  webServer: {
    command: `npm run start -- --port ${APP_PORT}`,
    url: `http://localhost:${APP_PORT}`,
    reuseExistingServer: false,
    env: {
      GEMINI_API_KEY: "test-key",
      GEMINI_API_BASE: `http://127.0.0.1:${FAKE_GEMINI_PORT}/v1beta`,
      GEMINI_MODEL: "",
    },
  },
})
