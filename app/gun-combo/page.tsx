import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WeaponComboSelector } from "@/components/weapon-combo-selector"
import { Crosshair } from "lucide-react"

export const metadata: Metadata = {
  title: "Weapon Combo Selector | BGMI Competitive Arsenal",
  description: "Find the ideal primary and secondary weapon synergy for Erangel, Miramar, Sanhok, and Livik based on your combat role.",
}

export default function GunComboPage() {
  return (
    <main className="min-h-screen bg-[#07090E] text-slate-100">
      <Header />
      <div className="pt-24 md:pt-28 pb-16">
        <div className="container mx-auto px-4 py-6 md:py-10">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="tactical-badge mb-4">
              <Crosshair className="h-3.5 w-3.5 text-amber-400" />
              <span>COMPETITIVE COMBAT SYNERGIES</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
              BGMI <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Weapon Combo</span> Selector
            </h1>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Find the perfect primary and secondary combination based on your map, playstyle, and preferred engagement range.
            </p>
          </div>

          <WeaponComboSelector />
        </div>
      </div>
      <Footer />
    </main>
  )
}
