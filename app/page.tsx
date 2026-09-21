import Link from "next/link"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProPlayersSection } from "@/components/pro-players-section"
import { WeaponShowcase } from "@/components/weapon-showcase"
import { TournamentSection } from "@/components/tournament-section"
import { FeaturesSection } from "@/components/features-section"
import { CommunitySection } from "@/components/community-section"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Sparkles, Smartphone, Gamepad2, Zap, ArrowRight, Crosshair, ShieldCheck, Cpu } from "lucide-react"
import SpotlightCard from "@/components/reactbits/SpotlightCard"
import ShinyText from "@/components/reactbits/ShinyText"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#07090E] text-slate-100 selection:bg-amber-500/30 selection:text-amber-300">
      <Header />
      <HeroSection />

      {/* Pro Players Sensitivity Quick Presets */}
      <ProPlayersSection />

      {/* AI & Optimization Tools Spotlight Section */}
      <section className="w-full bg-[#07090E] py-24 relative overflow-hidden border-b border-white/[0.06]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-amber-500/5 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="tactical-badge mb-4">
              <Cpu className="h-3.5 w-3.5 text-amber-400" />
              <ShinyText text="NEXT-GEN AI CALIBRATION SUITE" color="#FFB800" shineColor="#FFFFFF" speed={3} />
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
              Optimize Your <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">Combat Gameplay</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Battlegrounds Mobile India requires razor-sharp responsiveness. Choose between verified pro player baseline setups or customized Gemini 2.0 AI device calibrations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Tool 1: Settings Advisor */}
            <SpotlightCard
              spotlightColor="rgba(255, 184, 0, 0.2)"
              className="glass-panel group !p-0 rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_15px_35px_-10px_rgba(255,184,0,0.2)] hover:-translate-y-1"
            >
              <div className="p-7 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-white/5 border border-white/10 text-slate-300">
                    DEVICE-OPTIMIZED PRO PRESETS
                  </span>
                  <span className="text-xs font-mono text-amber-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    20+ Brands
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white mb-3 group-hover:text-amber-300 transition-colors flex items-center gap-2">
                  <Smartphone className="h-6 w-6 text-amber-400" />
                  Player Settings Advisor
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  Select your exact smartphone model (iPhone, Samsung, OnePlus, iQOO, ROG, Xiaomi) and playstyle to match against tournament-tested configurations.
                </p>

                <div className="space-y-3 mb-8 text-xs text-slate-300 font-mono">
                  <div className="flex items-center gap-3 bg-[#07090F]/80 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Smartphone className="h-4 w-4" />
                    </div>
                    <div>
                      <strong className="text-white block font-sans font-semibold">Touch Sampling & Refresh Calibration</strong>
                      <span className="text-slate-400 text-[11px]">Adapts to 60Hz, 90Hz, and 120Hz displays</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#07090F]/80 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <strong className="text-white block font-sans font-semibold">Graphics & Thermal Balance</strong>
                      <span className="text-slate-400 text-[11px]">Prevents frame drops during chaotic end-game circles</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#07090F]/80 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                      <Gamepad2 className="h-4 w-4" />
                    </div>
                    <div>
                      <strong className="text-white block font-sans font-semibold">Claw & Finger Customizer</strong>
                      <span className="text-slate-400 text-[11px]">Tailored layouts for 2, 3, 4, and 5 finger claw setups</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-8 pt-0">
                <Link href="/settings-advisor" className="block w-full">
                  <Button className="w-full bg-white/10 hover:bg-amber-500 text-white hover:text-black font-extrabold text-xs uppercase tracking-wider h-12 rounded-xl transition-all border border-white/10 hover:border-amber-400">
                    Open Settings Advisor
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </SpotlightCard>

            {/* Tool 2: AI Sensitivity Generator */}
            <SpotlightCard
              spotlightColor="rgba(255, 190, 0, 0.28)"
              className="glass-panel group !p-0 rounded-2xl overflow-hidden border border-amber-500/30 hover:border-amber-400 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_15px_40px_-10px_rgba(255,184,0,0.3)] hover:-translate-y-1 relative bg-gradient-to-br from-[#0E1424] via-[#0A0E18] to-amber-950/20"
            >
              <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-yellow-400 text-black text-[10px] font-mono font-extrabold px-3 py-1 rounded-bl-xl shadow-md z-10">
                <ShinyText text="POWERED BY GEMINI 2.0" color="#000000" shineColor="#FFFFFF" speed={2} />
              </div>

              <div className="p-7 sm:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300">
                    DEEP HEURISTIC AI ENGINE
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white mb-3 group-hover:text-amber-300 transition-colors flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-amber-400 animate-pulse" />
                  AI Sensitivity Generator
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                  Experience instant zero-recoil calculation. Powered by Google Gemini 2.0 Flash, this neural optimizer factors in your screen size, DPI, gyro preference, and primary weapons.
                </p>

                <div className="space-y-3 mb-8 text-xs text-slate-300 font-mono">
                  <div className="flex items-center gap-3 bg-[#07090F]/80 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Crosshair className="h-4 w-4" />
                    </div>
                    <div>
                      <strong className="text-white block font-sans font-semibold">Scope-by-Scope Dynamic Recoil</strong>
                      <span className="text-slate-400 text-[11px]">Individual calibration for Red Dot, 2x, 3x, 4x, 6x, 8x</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#07090F]/80 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div>
                      <strong className="text-white block font-sans font-semibold">Gyroscope Micro-Adjustment</strong>
                      <span className="text-slate-400 text-[11px]">Calculates tilt sensitivity for precision tracking</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#07090F]/80 p-3 rounded-xl border border-white/5">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <strong className="text-white block font-sans font-semibold">Instant Shareable Cloud Code</strong>
                      <span className="text-slate-400 text-[11px]">Ready to copy and paste directly into in-game settings</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-7 sm:p-8 pt-0">
                <Link href="/ai-sensitivity" className="block w-full">
                  <Button className="w-full bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 hover:from-amber-400 hover:to-yellow-400 text-black font-extrabold text-xs uppercase tracking-wider h-12 rounded-xl shadow-[0_0_25px_rgba(255,184,0,0.4)] transition-all">
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate AI Sensitivity Now
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Weapon Showcase */}
      <WeaponShowcase />

      {/* Esports Tournament Circuit */}
      <TournamentSection />

      {/* Features & Cultural Integration */}
      <FeaturesSection />

      {/* Community Clan Hub & Diaries */}
      <CommunitySection />

      <Footer />
    </main>
  )
}
