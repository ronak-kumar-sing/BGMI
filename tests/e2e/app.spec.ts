import { expect, test, type Page } from "@playwright/test"

import { FAIL_MARKER } from "./fake-gemini"

// Each test counts as its own visitor, so the per-visitor rate limit cannot fail an unrelated test.
test.beforeEach(async ({ page }, testInfo) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `${testInfo.testId}-${testInfo.retry}` })
})

async function choose(page: Page, label: string, option: string) {
  await page.getByLabel(label).click()
  await page.getByRole("option", { name: option, exact: true }).click()
}

async function fillAiBasics(page: Page, device: string, gyro = "Always On") {
  await page.goto("/ai-sensitivity")
  await page.getByLabel("Device Model").fill(device)
  await choose(page, "Playing Style", "Balanced")
  await choose(page, "Control Setup", "4-Finger Claw")
  await choose(page, "Gyroscope Usage", gyro)
}

test.describe("AI generator", () => {
  test("Enter moves to step 2 and the result shows the model's values", async ({ page }) => {
    await fillAiBasics(page, "Pixel 9")
    await page.getByLabel("Device Model").press("Enter")
    await page.getByRole("button", { name: "Generate Settings" }).click()

    await expect(page.getByText("AI-Generated Sensitivity Settings")).toBeVisible()
    await expect(page.getByText("Gyroscope Sensitivity", { exact: true })).toBeVisible()
    await expect(page.getByText("120%", { exact: true })).toBeVisible()

    await page.getByRole("button", { name: "Copy" }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Free Look: 120%")
  })

  test("shows no gyroscope values when the gyroscope is off", async ({ page }) => {
    await fillAiBasics(page, "Pixel 9", "Off")
    await page.getByRole("button", { name: "Continue" }).click()
    await page.getByRole("button", { name: "Generate Settings" }).click()

    await expect(page.getByText("Camera Sensitivity")).toBeVisible()
    await expect(page.getByText("Gyroscope Sensitivity")).toHaveCount(0)
  })

  test("tells the user when generation fails", async ({ page }) => {
    await fillAiBasics(page, FAIL_MARKER)
    await page.getByRole("button", { name: "Continue" }).click()
    await page.getByRole("button", { name: "Generate Settings" }).click()

    await expect(page.getByRole("alert").filter({ hasText: "AI service" })).toBeVisible()
  })
})

test.describe("settings advisor", () => {
  async function generate(page: Page, player: string) {
    await page.goto("/settings-advisor")
    await page.getByLabel("Device Model").click()
    await page.getByRole("option", { name: "iPhone 15", exact: true }).click()
    await choose(page, "Playstyle", "Gyro - Aggressive")
    await page.getByLabel("Beginner").click()
    await page.getByRole("button", { name: `Select pro player ${player}` }).click()
    await page.getByRole("button", { name: "Generate Settings" }).click()
  }

  test("adjusts a preset and copies the values", async ({ page }) => {
    await generate(page, "Jonathan")

    await expect(page.getByRole("heading", { name: "Gyroscope Sensitivity" })).toBeVisible()
    await expect(page.getByText("Control Code")).toHaveCount(0)

    await page.getByRole("button", { name: "Copy all values" }).click()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain("Camera Sensitivity:")
  })

  test("explains why a preset without a gyroscope has no gyroscope values", async ({ page }) => {
    await generate(page, "Kith")

    await expect(page.getByText("preset does not use the gyroscope")).toBeVisible()
    await expect(page.getByRole("heading", { name: "Gyroscope Sensitivity" })).toHaveCount(0)
  })
})

test("the combo selector filters by map and can be reset", async ({ page }) => {
  await page.goto("/gun-combo")
  const results = page.getByRole("heading", { name: /^Results/ })
  const all = await results.textContent()

  await choose(page, "Battle Map", "Sanhok")
  await expect(results).not.toHaveText(all!)

  await page.getByRole("button", { name: "Reset Filters" }).click()
  await expect(results).toHaveText(all!)
})

test("the health check reports the AI service", async ({ request }) => {
  const response = await request.get("/api/health")

  expect(response.status()).toBe(200)
  expect(await response.json()).toMatchObject({ ai: "ok" })
})

const PAGES = ["/", "/ai-sensitivity", "/settings-advisor", "/gun-combo"]

test("every page loads without errors and fits a phone screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()))

  for (const path of PAGES) {
    await page.goto(path)
    await page.waitForLoadState("networkidle")
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, `${path} scrolls sideways`).toBeLessThanOrEqual(0)
  }
  expect(errors).toEqual([])
})

test("every link to a home page section has a target", async ({ page }) => {
  await page.goto("/")
  const targets = await page.locator('a[href^="/#"]').evaluateAll((links) => [
    ...new Set(links.map((link) => link.getAttribute("href")!.slice(2))),
  ])

  expect(targets.length).toBeGreaterThan(0)
  for (const id of targets) await expect(page.locator(`[id="${id}"]`), `#${id}`).toHaveCount(1)
})
