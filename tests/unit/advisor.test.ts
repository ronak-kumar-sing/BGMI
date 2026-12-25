import { describe, expect, it } from "vitest"

import { proPlayerSettings } from "@/data/pro-player-settings"
import {
  adjustSettings,
  ADVISOR_PLAYSTYLES,
  formatAdvisorSettings,
  maxFor,
  SETTING_GROUPS,
  visibleGroups,
  type Playstyle,
  type PresetName,
  type SkillLevel,
} from "@/lib/advisor"

const players = Object.keys(proPlayerSettings) as PresetName[]
const playstyles = Object.keys(ADVISOR_PLAYSTYLES) as Playstyle[]
const skills: SkillLevel[] = ["beginner", "intermediate", "advanced"]
const keys = SETTING_GROUPS.flatMap((group) => [...group.keys])

const combinations = players.flatMap((player) =>
  playstyles.flatMap((playstyle) => skills.map((skill) => ({ player, playstyle, skill }))),
)

describe("adjustSettings", () => {
  it("returns the same values for the same answers", () => {
    expect(adjustSettings("Jonathan", "gyro-aggressive", "beginner")).toEqual(
      adjustSettings("Jonathan", "gyro-aggressive", "beginner"),
    )
  })

  it("never returns a share code", () => {
    expect(adjustSettings("Jonathan", "gyro-sniper", "advanced")).not.toHaveProperty("sensitivityCode")
  })

  it("keeps every value inside the range of its slider", () => {
    for (const { player, playstyle, skill } of combinations) {
      const settings = adjustSettings(player, playstyle, skill)
      for (const key of keys) {
        const value = Number.parseInt(settings[key], 10)
        expect(value, `${player} ${playstyle} ${skill} ${key}`).toBeGreaterThanOrEqual(0)
        expect(value, `${player} ${playstyle} ${skill} ${key}`).toBeLessThanOrEqual(maxFor(key))
      }
    }
  })

  it("never invents a value the preset does not have", () => {
    for (const { player, playstyle, skill } of combinations) {
      const settings = adjustSettings(player, playstyle, skill)
      for (const key of keys) {
        if (proPlayerSettings[player][key] === "0%") expect(settings[key]).toBe("0%")
      }
    }
  })

  it("does not switch on a gyroscope for a preset that does not use one", () => {
    const settings = adjustSettings("Kith", "gyro-aggressive", "beginner")

    expect(settings.gyroScope).toBe("Disabled")
    expect(settings.gyro_red_dot).toBe("0%")
    expect(visibleGroups(settings).map((group) => group.title)).not.toContain("Gyroscope Sensitivity")
  })

  it("switches the gyroscope off for a non-gyro play style", () => {
    const settings = adjustSettings("Jonathan", "non-gyro-aggressive", "intermediate")

    expect(settings.gyroScope).toBe("Off")
    expect(formatAdvisorSettings(settings)).not.toContain("Gyroscope")
  })

  it("sets the gyroscope mode from the play style", () => {
    expect(adjustSettings("Jonathan", "gyro-aggressive", "intermediate").gyroScope).toBe("Always On")
    expect(adjustSettings("Jonathan", "gyro-sniper", "intermediate").gyroScope).toBe("Scope On")
  })

  it("adds the play style and skill changes to the preset", () => {
    const base = Number.parseInt(proPlayerSettings.Jonathan.ADS_red_dot, 10)
    const settings = adjustSettings("Jonathan", "non-gyro-aggressive", "beginner")

    expect(settings.ADS_red_dot).toBe(`${base + 20 - 10}%`)
  })
})

describe("formatAdvisorSettings", () => {
  it("lists every visible value with its label", () => {
    const settings = adjustSettings("Jonathan", "gyro-aggressive", "intermediate")
    const text = formatAdvisorSettings(settings)

    expect(text).toContain(`Camera Sensitivity: ${settings.camera_sensitivity}`)
    expect(text).toContain("Gyroscope Sensitivity")
    expect(text).toContain(`8x Scope: ${settings.gyro_8x}`)
  })
})
