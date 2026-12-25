import type { SensitivitySettings } from "./sensitivity"
import { SCOPES_WITH_FREE_LOOK } from "./sensitivity-options"

const GROUPS = [
  ["camera", "Camera"],
  ["ads", "ADS"],
  ["gyro", "Gyroscope"],
  ["gyroAds", "Gyroscope ADS"],
] as const

/** Turns settings into the plain text used by the copy and download buttons. */
export function formatSensitivity(settings: SensitivitySettings): string {
  return GROUPS.flatMap(([group, title]) => {
    const values: Partial<Record<string, number>> | undefined = settings[group]
    if (!values) return []
    const lines = SCOPES_WITH_FREE_LOOK.filter(([key]) => values[key] !== undefined).map(
      ([key, label]) => `  ${label}: ${values[key]}%`,
    )
    return [[title, ...lines].join("\n")]
  }).join("\n\n")
}
