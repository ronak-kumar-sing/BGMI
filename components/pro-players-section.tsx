"use client"

import { useState } from "react"
import Link from "next/link"
import { proPlayerSettings } from "@/data/pro-player-settings"
import { Button } from "@/components/ui/button"
import { GYRO_MAX } from "@/lib/sensitivity-options"
import { Copy, Check, Sliders, Flame, Shield, Compass, Smartphone } from "lucide-react"
import SpotlightCard from "@/components/reactbits/SpotlightCard"
import DecryptedText from "@/components/reactbits/DecryptedText"

export function ProPlayersSection() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [selectedFilter, setSelectedFilter] = useState<string>("All")

  const featuredPlayers = (["Jonathan", "Scout", "iFerg", "Hanzu"] as const).map((name) => ({
    name,
    ...proPlayerSettings[name],
  }))

  const handleCopy = (name: string, code: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(name)
    setTimeout(() => setCopiedCode(null), 2500)
  }

  const filtered = selectedFilter === "All" 
    ? featuredPlayers 
    : featuredPlayers.filter(p => p.control_layout.toLowerCase().includes(selectedFilter.toLowerCase()))

  return (
    <section id="pro-players" className="py-20 bg-[#0A0E17] relative overflow-hidden border-t border-b border-white/[0.06]">
      {/* Background cyber grid & glow */}
      <div className="absolute inset-0 cyber-grid-dense opacity-40 pointer-events-none"></div>
      <div className="absolute top-1/2 -right-48 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="tactical-badge mb-4">
            <Flame className="h-3.5 w-3.5 text-amber-400" />
            <span>SAMPLE PRESETS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Pro Player <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Sensitivity Presets</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Sample sensitivity presets labelled with well known players. The players have not verified them, so test the
            values in the training ground before you rely on them.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["All", "4-finger", "5-finger", "6-finger"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold uppercase transition-all ${
                  selectedFilter === filter
                    ? "bg-amber-500 text-black shadow-[0_0_15px_rgba(255,184,0,0.4)]"
                    : "bg-white/5 text-slate-300 hover:bg-white/10 border border-white/10"
                }`}
              >
                {filter} Layout
              </button>
            ))}
          </div>
        </div>

        {/* Player Cards Grid with React Bits SpotlightCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((player) => (
            <SpotlightCard
              key={player.name}
              spotlightColor="rgba(255, 184, 0, 0.22)"
              className="glass-panel group !p-0 rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_12px_35px_-10px_rgba(255,184,0,0.25)] hover:-translate-y-1"
            >
              {/* Card Header */}
              <div className="p-5 border-b border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-transparent">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/30 to-amber-600/10 border border-amber-500/40 flex items-center justify-center font-black text-xl text-amber-300 shadow-inner">
                    {player.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                      <DecryptedText
                        text={player.name}
                        animateOn="hover"
                        speed={30}
                        maxIterations={8}
                        className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors"
                        encryptedClassName="text-xl font-bold text-amber-500/70 font-mono"
                      />
                    </h3>
                    <p className="text-xs text-slate-400">Sample preset</p>
                  </div>
                </div>

              </div>

              {/* Spec Badges */}
              <div className="p-5 space-y-3.5 flex-1">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-black/40 p-2 rounded-lg border border-white/5">
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">Layout</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                      <Smartphone className="h-3 w-3 text-amber-400" />
                      {player.control_layout}
                    </span>
                  </div>
                  <div className="bg-black/40 p-2 rounded-lg border border-white/5">
                    <span className="text-slate-400 block text-[10px] uppercase font-mono">Gyroscope</span>
                    <span className="text-white font-semibold flex items-center gap-1">
                      <Compass className="h-3 w-3 text-cyan-400" />
                      {player.gyroScope}
                    </span>
                  </div>
                </div>

                {/* Key Sensitivity Telemetry */}
                <div className="bg-[#07090F]/80 p-3 rounded-xl border border-white/5 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">ADS Red Dot</span>
                    <span className="font-mono text-amber-400 font-bold">{player.ADS_red_dot}</span>
                  </div>
                  <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-amber-400 h-full rounded-full" 
                      style={{ width: `${Math.min(parseInt(player.ADS_red_dot), 100)}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between items-center text-xs pt-1">
                    <span className="text-slate-400">Gyro 3x Scope</span>
                    <span className="font-mono text-cyan-400 font-bold">{player.gyro_3x}</span>
                  </div>
                  <div className="w-full bg-slate-800/80 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-cyan-400 h-full rounded-full" 
                      style={{ width: `${Math.min((parseInt(player.gyro_3x) / GYRO_MAX) * 100, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Sensitivity Code Box */}
                <div className="bg-black/60 rounded-xl p-3 border border-amber-500/25 flex items-center justify-between gap-2">
                  <div className="overflow-hidden">
                    <span className="text-[10px] text-amber-400 uppercase font-mono block font-bold">Sample code</span>
                    <span className="text-xs font-mono font-extrabold text-slate-100 tracking-wider truncate block">
                      {player.sensitivityCode}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => handleCopy(player.name, player.sensitivityCode)}
                    className={`h-8 px-2.5 shrink-0 transition-all ${
                      copiedCode === player.name
                        ? "bg-emerald-500 text-black"
                        : "bg-amber-500 hover:bg-amber-400 text-black"
                    }`}
                  >
                    {copiedCode === player.name ? (
                      <span className="flex items-center gap-1 text-[11px] font-bold">
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-[11px] font-bold">
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </span>
                    )}
                  </Button>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 pt-0">
                <Link href="/settings-advisor" className="block w-full">
                  <Button
                    variant="outline"
                    className="w-full h-9 text-xs font-bold uppercase tracking-wider border-white/10 hover:border-amber-400 hover:bg-amber-500/10 text-slate-200 hover:text-amber-300 rounded-xl transition-colors"
                  >
                    <Sliders className="h-3.5 w-3.5 mr-1.5 text-amber-400" />
                    Customize in Advisor
                  </Button>
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 glass-panel p-6 rounded-2xl border border-amber-500/25 bg-gradient-to-r from-amber-500/10 via-[#111726] to-cyan-500/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">Want a setup for your own phone?</h4>
              <p className="text-slate-400 text-xs">Google Gemini suggests one from your device name, play style and finger layout.</p>
            </div>
          </div>
          <Link href="/ai-sensitivity">
            <Button className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-wider px-6 h-10 rounded-xl shadow-lg">
              Launch Gemini AI Generator
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
