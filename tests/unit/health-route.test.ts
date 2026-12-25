import { expect, it, vi } from "vitest"

async function health() {
  // A fresh module each time, so the cached result of another test is not reused.
  vi.resetModules()
  const { GET } = await import("@/app/api/health/route")
  return GET()
}

it("is healthy when the model exists", async () => {
  vi.stubEnv("GEMINI_API_KEY", "test-key")
  vi.stubGlobal("fetch", async () => Response.json({}))
  const response = await health()
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ai: "ok", model: "gemini-3.8-flash" })
})

it("says when the model is gone or the key is missing", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {})
  vi.stubEnv("GEMINI_API_KEY", "test-key")
  vi.stubGlobal("fetch", async () => new Response(null, { status: 404 }))
  expect((await (await health()).json()).ai).toBe("unavailable")

  vi.stubEnv("GEMINI_API_KEY", "")
  const response = await health()
  expect(response.status).toBe(503)
  expect((await response.json()).ai).toBe("not-configured")
})
