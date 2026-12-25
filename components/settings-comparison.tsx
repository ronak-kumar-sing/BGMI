import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { SETTING_LABELS, visibleGroups, type Preset, type SettingKey } from "@/lib/advisor"
import { ArrowRight } from "lucide-react"

interface SettingsComparisonProps {
  optimizedSettings: Preset
  originalSettings: Preset
  proPlayer: string
}

export function SettingsComparison({ optimizedSettings, originalSettings, proPlayer }: SettingsComparisonProps) {
  const isChanged = (key: SettingKey) => optimizedSettings[key] !== originalSettings[key]

  // The increase or decrease compared with the player's own value.
  const getDifference = (key: SettingKey) => {
    const diff = Number.parseInt(optimizedSettings[key], 10) - Number.parseInt(originalSettings[key], 10)
    if (!diff) return null
    return { value: Math.abs(diff), direction: diff > 0 ? "increase" : "decrease" }
  }

  const settingGroups = visibleGroups(optimizedSettings)

  return (
    <Card className="bg-black/60 border-yellow-500/20">
      <CardHeader>
        <CardTitle className="text-white">Comparing Your Settings with {proPlayer}&apos;s Original Setup</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {settingGroups.map((group, groupIndex) => (
          <div key={groupIndex}>
            <h3 className="text-white font-medium mb-3">{group.title}</h3>
            <div className="space-y-3">
              {group.keys.map((setting, settingIndex) => {
                const difference = getDifference(setting)
                return (
                  <div
                    key={settingIndex}
                    className={`p-3 rounded-md border ${
                      isChanged(setting) ? "bg-yellow-500/5 border-yellow-500/30" : "bg-black/40 border-yellow-500/10"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <span className="text-gray-300">{SETTING_LABELS[setting]}</span>

                      <div className="flex items-center gap-3">
                        <div className="text-gray-400">{originalSettings[setting]}</div>

                        <ArrowRight className="h-4 w-4 text-gray-600" />

                        <div className="flex items-center gap-2">
                          <span className={isChanged(setting) ? "text-yellow-500 font-medium" : "text-gray-400"}>
                            {optimizedSettings[setting]}
                          </span>

                          {difference && (
                            <span
                              className={`text-xs ${
                                difference.direction === "increase" ? "text-green-500" : "text-red-500"
                              }`}
                            >
                              {difference.direction === "increase" ? "+" : "-"}
                              {difference.value}%
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {groupIndex < settingGroups.length - 1 && <Separator className="bg-gray-800 my-6" />}
          </div>
        ))}

        <p className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-md text-gray-300 text-sm">
          Changes come from fixed rules for your play style and skill level. They are a starting point: test them in the
          training ground and adjust to taste.
        </p>
      </CardContent>
    </Card>
  )
}
