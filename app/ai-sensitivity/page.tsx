import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AISensitivityGenerator } from "@/components/ai-sensitivity-generator"
import { ToastProvider } from "@/components/ui/use-toast"

export const metadata: Metadata = {
  title: "AI Sensitivity Generator | Gemini 2.0 Recoil Optimizer",
  description: "Get AI-optimized sensitivity settings tailored to your device, playstyle, and preferences using Gemini 2.0 Flash.",
}

export default function AISensitivityPage() {
  return (
    <main className="min-h-screen bg-[#07090E] text-slate-100">
      <ToastProvider>
        <Header />
        <div className="pt-24 md:pt-28 pb-16">
          <AISensitivityGenerator />
        </div>
        <Footer />
      </ToastProvider>
    </main>
  )
}
