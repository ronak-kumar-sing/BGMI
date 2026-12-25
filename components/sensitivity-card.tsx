import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SensitivityCardProps<Key extends string> {
  title: string
  rows: readonly (readonly [Key, string])[]
  values: Record<Key, number>
  /** The slider's highest value, so that the bar shows a true proportion. */
  max: number
}

export function SensitivityCard<Key extends string>({ title, rows, values, max }: SensitivityCardProps<Key>) {
  return (
    <Card className="bg-black/40 border-yellow-500/20 hover:border-yellow-500/40 transition-colors">
      <CardHeader className="pb-2 px-3 md:px-6">
        <CardTitle className="text-base md:text-lg text-yellow-500">{title}</CardTitle>
      </CardHeader>
      <CardContent className="px-3 md:px-6">
        <dl className="space-y-3">
          {rows.map(([key, label]) => (
            <div key={key}>
              <div className="flex justify-between items-center mb-1">
                <dt className="text-gray-300">{label}</dt>
                <dd className="font-bold text-white">{values[key]}%</dd>
              </div>
              <div aria-hidden="true" className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 rounded-full"
                  style={{ width: `${Math.min((values[key] / max) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  )
}
