// Choices and limits shared by the form, the API route and the tests.
// Keep this file free of server-only code: the browser bundle imports it.

export const PLAY_STYLES = ["aggressive", "sniper", "balanced", "close-range", "support"] as const
export const CONTROL_SETUPS = ["2-finger", "3-finger", "4-finger", "5-finger", "6-finger"] as const
export const GYRO_MODES = ["always-on", "scope-on", "off"] as const
export const PROMPT_TYPES = ["simple", "technical"] as const

export const TEXT_LIMITS = {
  device: 120,
  currentSettings: 1000,
  gameplayIssues: 1000,
  fpsAndPing: 100,
  preferredScopesWeapons: 300,
} as const

// Highest value each BGMI sensitivity slider accepts, in percent.
export const CAMERA_MAX = 300
export const GYRO_MAX = 400

export const SCOPES = [
  ["noScope", "No Scope"],
  ["redDot", "Red Dot"],
  ["twoX", "2x Scope"],
  ["threeX", "3x Scope"],
  ["fourX", "4x Scope"],
  ["sixX", "6x Scope"],
  ["eightX", "8x Scope"],
] as const

export const SCOPES_WITH_FREE_LOOK = [["freeLook", "Free Look"], ...SCOPES] as const
