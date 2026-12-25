import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AISensitivityGenerator } from "@/components/ai-sensitivity-generator"

export const metadata: Metadata = {
  title: "AI Sensitivity Generator | BGMI Settings Advisor",
  description: "Get AI-optimized sensitivity settings tailored to your device, playstyle, and preferences using Google Gemini.",
}

export default function AISensitivityPage() {
  return (
    <main className="min-h-screen bg-[#07090E] text-slate-100">
      <Header />
      <div className="pt-24 md:pt-28 pb-16">
        <AISensitivityGenerator />
      </div>
      <Footer />
    </main>
  )
}
