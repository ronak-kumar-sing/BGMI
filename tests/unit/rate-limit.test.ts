import { beforeEach, expect, it } from "vitest"
import { REQUESTS_PER_WINDOW, resetRateLimit, takeToken } from "@/lib/rate-limit"

beforeEach(resetRateLimit)

it("blocks after the limit and allows again once the window has passed", () => {
  for (let i = 0; i < REQUESTS_PER_WINDOW; i++) expect(takeToken("a", 1_000)).toBe(0)
  expect(takeToken("a", 31_000)).toBe(30)
  expect(takeToken("a", 61_000)).toBe(0)
})
