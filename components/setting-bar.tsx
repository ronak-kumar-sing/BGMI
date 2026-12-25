import { maxFor, SETTING_LABELS, type SettingKey } from "@/lib/advisor"

export function SettingBar({ settingKey, value }: { settingKey: SettingKey; value: string }) {
  const percentOfMax = Math.min((Number.parseInt(value, 10) / maxFor(settingKey)) * 100, 100)

  return (
    <div className="bg-black/40 p-3 rounded-md border border-yellow-500/10">
      <div className="flex justify-between mb-1">
        <span className="text-gray-400 text-sm">{SETTING_LABELS[settingKey]}</span>
        <span className="text-yellow-500">{value}</span>
      </div>
      <div aria-hidden="true" className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-full"
          style={{ width: `${percentOfMax}%` }}
        />
      </div>
    </div>
  )
}
