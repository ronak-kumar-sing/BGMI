import { proPlayerSettings } from "@/data/pro-player-settings"
import { CAMERA_MAX, GYRO_MAX } from "./sensitivity-options"

export type PresetName = keyof typeof proPlayerSettings
export type Preset = Omit<(typeof proPlayerSettings)[PresetName], "sensitivityCode">

export const ADVISOR_PLAYSTYLES = {
  "gyro-aggressive": "Gyro - Aggressive",
  "gyro-sniper": "Gyro - Sniper",
  "non-gyro-aggressive": "Non-Gyro - Aggressive",
  "non-gyro-sniper": "Non-Gyro - Sniper",
} as const

export type Playstyle = keyof typeof ADVISOR_PLAYSTYLES
export type SkillLevel = "beginner" | "intermediate" | "advanced"

export const SETTING_GROUPS = [
  { title: "Camera and overall ADS", keys: ["camera_sensitivity", "ADS_sensitivity"] },
  { title: "ADS Sensitivity", keys: ["ADS_red_dot", "ADS_2x", "ADS_3x", "ADS_4x", "ADS_6x", "ADS_8x"] },
  { title: "Gyroscope Sensitivity", keys: ["gyro_red_dot", "gyro_2x", "gyro_3x", "gyro_4x", "gyro_6x", "gyro_8x"] },
] as const

export type SettingKey = (typeof SETTING_GROUPS)[number]["keys"][number]

export const SETTING_LABELS: Record<SettingKey, string> = {
  camera_sensitivity: "Camera Sensitivity",
  ADS_sensitivity: "ADS Sensitivity",
  ADS_red_dot: "Red Dot / Holographic",
  ADS_2x: "2x Scope",
  ADS_3x: "3x Scope",
  ADS_4x: "4x Scope",
  ADS_6x: "6x Scope",
  ADS_8x: "8x Scope",
  gyro_red_dot: "Red Dot / Holographic",
  gyro_2x: "2x Scope",
  gyro_3x: "3x Scope",
  gyro_4x: "4x Scope",
  gyro_6x: "6x Scope",
  gyro_8x: "8x Scope",
}

export const maxFor = (key: SettingKey) => (key.startsWith("gyro_") ? GYRO_MAX : CAMERA_MAX)

export const usesGyro = (settings: Preset) => settings.gyroScope !== "Off" && settings.gyroScope !== "Disabled"

/** The gyroscope group is hidden when the gyroscope is not in use. */
export const visibleGroups = (settings: Preset) =>
  SETTING_GROUPS.filter((group) => group.title !== "Gyroscope Sensitivity" || usesGyro(settings))

const PLAYSTYLE_CHANGES: Record<Playstyle, Partial<Record<SettingKey, number>>> = {
  "gyro-aggressive": { gyro_4x: 20, gyro_red_dot: 30 },
  "gyro-sniper": { gyro_6x: 10, gyro_8x: 15 },
  "non-gyro-aggressive": { camera_sensitivity: 15, ADS_red_dot: 20 },
  "non-gyro-sniper": { ADS_6x: -5, ADS_8x: -10 },
}

const SKILL_CHANGES: Record<SkillLevel, number> = { beginner: -10, intermediate: 0, advanced: 5 }

/** Starts from a player's preset and adjusts it for the play style and skill level. */
export function adjustSettings(player: PresetName, playstyle: Playstyle, skill: SkillLevel): Preset {
  const { sensitivityCode: _, ...preset } = proPlayerSettings[player]
  // Some players use no gyroscope, so their preset has no gyroscope values to adjust.
  const presetHasGyro = usesGyro(preset)
  const adjusted: Preset = { ...preset }

  if (playstyle.startsWith("non-gyro")) adjusted.gyroScope = "Off"
  else if (presetHasGyro) adjusted.gyroScope = playstyle === "gyro-sniper" ? "Scope On" : "Always On"

  for (const { keys } of SETTING_GROUPS) {
    for (const key of keys) {
      const value = Number.parseInt(preset[key], 10)
      if (value === 0) continue

      const skillChange = key === "camera_sensitivity" ? 0 : SKILL_CHANGES[skill]
      const changed = value + (PLAYSTYLE_CHANGES[playstyle][key] ?? 0) + skillChange
      adjusted[key] = `${Math.min(Math.max(changed, 1), maxFor(key))}%`
    }
  }

  return adjusted
}

/** Plain text for the copy button. */
export function formatAdvisorSettings(settings: Preset): string {
  return visibleGroups(settings)
    .map(({ title, keys }) =>
      [title, ...keys.map((key) => `  ${SETTING_LABELS[key]}: ${settings[key]}`)].join("\n"),
    )
    .join("\n\n")
}
