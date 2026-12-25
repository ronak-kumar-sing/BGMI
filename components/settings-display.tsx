"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { SettingBar } from "@/components/setting-bar"
import { ADVISOR_PLAYSTYLES, formatAdvisorSettings, usesGyro, visibleGroups, type Playstyle, type Preset } from "@/lib/advisor"
import { Copy, CheckCircle2 } from "lucide-react"
import { useState } from "react"

interface SettingsDisplayProps {
  settings: Preset
  optimizationTips: string[]
  device: string
  proPlayer: string
  playstyle: Playstyle
}

export function SettingsDisplay({ settings, optimizationTips, device, proPlayer, playstyle }: SettingsDisplayProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(formatAdvisorSettings(settings))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <Card className="bg-black/60 border-yellow-500/20">
        <CardHeader className="pb-2">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <CardTitle className="text-white text-xl md:text-2xl">
              🔫 {proPlayer}&apos;s Settings for {device}
            </CardTitle>
            <Badge variant="outline" className="border-yellow-500 text-yellow-500 self-start md:self-auto">
              {ADVISOR_PLAYSTYLES[playstyle]}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10"
              onClick={copyToClipboard}
            >
              {copied ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? "Copied" : "Copy all values"}
            </Button>
            <span className="text-gray-400">Gyroscope:</span>
            <Badge variant={usesGyro(settings) ? "default" : "destructive"} className={usesGyro(settings) ? "bg-green-600" : ""}>
              {settings.gyroScope}
            </Badge>
          </div>

          <div className="space-y-6">
            {visibleGroups(settings).map((group, index) => (
              <div key={group.title}>
                {index > 0 && <Separator className="bg-gray-800 mb-6" />}
                <h3 className="text-white font-medium mb-3">{group.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {group.keys.map((key) => (
                    <SettingBar key={key} settingKey={key} value={settings[key]} />
                  ))}
                </div>
              </div>
            ))}
            {playstyle.startsWith("gyro") && !usesGyro(settings) && (
              <p className="rounded-md border border-yellow-500/30 bg-yellow-500/10 p-3 text-sm text-gray-200">
                {proPlayer}&apos;s preset does not use the gyroscope, so it has no gyroscope values. Pick another player
                for a gyroscope setup.
              </p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-black/60 border-yellow-500/20">
        <CardHeader>
          <CardTitle className="text-white text-lg">📱 Device Optimization Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {optimizationTips.map((tip, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span className="text-gray-300">{tip}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-black/60 border-yellow-500/20 mt-6">
        <CardHeader>
          <CardTitle className="text-white text-lg">💡 Device-Specific Features</CardTitle>
        </CardHeader>
        <CardContent>
          {device.includes("ROG Phone") || device.includes("Red Magic") || device.includes("Black Shark") ? (
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-md">
              <h4 className="font-medium text-white mb-2">Gaming Phone Advantage</h4>
              <p className="text-gray-300 text-sm">
                Your gaming phone has dedicated hardware triggers and cooling systems. Configure the shoulder triggers
                for shooting and scoping in your device&apos;s gaming center for a significant competitive advantage.
              </p>
            </div>
          ) : device.includes("iPhone 15 Pro") ||
            device.includes("iPhone 14 Pro") ||
            device.includes("S24 Ultra") ||
            device.includes("S23 Ultra") ? (
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-md">
              <h4 className="font-medium text-white mb-2">Premium Device Advantage</h4>
              <p className="text-gray-300 text-sm">
                Your flagship device has superior processing power and cooling. You can enable the highest graphics
                settings while maintaining 90+ FPS. The advanced display also provides better visibility of enemies in
                dark areas.
              </p>
            </div>
          ) : device.includes("iPad") ? (
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-md">
              <h4 className="font-medium text-white mb-2">Tablet Advantage</h4>
              <p className="text-gray-300 text-sm">
                Your iPad&apos;s larger screen provides better visibility. Consider using a 5-6 finger claw setup to take
                full advantage of the screen size. Position your device on a stable surface for consistent gyro
                performance.
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span className="text-gray-300">Optimize your device&apos;s gaming mode settings specifically for BGMI</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span className="text-gray-300">
                  Clear RAM and close background apps before playing for smoother gameplay
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span className="text-gray-300">
                  Consider using a cooling pad or phone cooler for extended gaming sessions
                </span>
              </li>
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
