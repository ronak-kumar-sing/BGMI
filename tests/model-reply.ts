// A valid model answer, shared by the unit and browser tests.
const scopes = (value: number) => ({
  noScope: value,
  redDot: value,
  twoX: value,
  threeX: value,
  fourX: value,
  sixX: value,
  eightX: value,
})

export function modelReply(hasGyro: boolean) {
  return {
    camera: { freeLook: 120, ...scopes(100) },
    ads: scopes(60),
    ...(hasGyro ? { gyro: { freeLook: 300, ...scopes(300) }, gyroAds: scopes(250) } : {}),
    explanation: "Test explanation.",
  }
}
