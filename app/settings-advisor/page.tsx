import type { Metadata } from "next"
import { SettingsAdvisor } from "@/components/settings-advisor"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Settings Advisor | BGMI Device & Pro Sensitivity Matcher",
  description: "Generate customized BGMI sensitivity and graphics settings tailored to your specific smartphone hardware and grip layout.",
}

export default function SettingsAdvisorPage() {
  return (
    <main className="min-h-screen bg-[#07090E] text-slate-100">
      <Header />
      <div className="pt-24 md:pt-28 pb-16">
        <SettingsAdvisor />
      </div>
      <Footer />
    </main>
  )
}
