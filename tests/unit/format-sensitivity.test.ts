import { expect, it } from "vitest"
import { formatSensitivity } from "@/lib/format-sensitivity"
import { modelReply } from "../model-reply"

it("lists every group, and no gyroscope lines when there is no gyro", () => {
  const { explanation: _, ...settings } = modelReply(false)
  const text = formatSensitivity(settings)
  expect(text).toContain("Camera\n  Free Look: 120%\n  No Scope: 100%")
  expect(text).toContain("ADS\n  No Scope: 60%")
  expect(text).not.toContain("Gyroscope")
})
