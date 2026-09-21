"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Crosshair, ShieldAlert, Zap, ArrowRight, CheckCircle2 } from "lucide-react"

export function WeaponShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const weaponRef = useRef<HTMLDivElement>(null)
  const [activeWeapon, setActiveWeapon] = useState("akm")

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".weapon-image",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [activeWeapon])

  const weapons = {
    akm: {
      name: "AKM",
      ammo: "7.62mm",
      category: "Assault Rifle",
      image: "/akm-3d-render.png",
      damage: 48,
      damagePct: 92,
      rangePct: 68,
      stabilityPct: 58,
      ratePct: 78,
      recoilDifficulty: "High Recoil • High Skill Ceiling",
      recoilColor: "text-amber-400",
      description: "Devastating close-to-medium assault rifle delivering heavy hit flinch. Requires disciplined pull-down or gyro compensation to master sprays beyond 40m.",
      metaTier: "S-Tier Close Combat",
      attachments: ["Compensator AR", "Extended Quickdraw Mag", "Red Dot Sight"],
    },
    m416: {
      name: "M416",
      ammo: "5.56mm",
      category: "Assault Rifle",
      image: "/m416-render.png",
      damage: 41,
      damagePct: 78,
      rangePct: 84,
      stabilityPct: 92,
      ratePct: 88,
      recoilDifficulty: "Ultra Low Recoil • Laser Spray",
      recoilColor: "text-emerald-400",
      description: "The gold-standard weapon of competitive BGMI. When fully kitted with tactical stock and half grip, it produces virtually zero horizontal drift up to 150m.",
      metaTier: "Meta King All-Range",
      attachments: ["Compensator", "Half Grip", "Tactical Stock", "3x/4x Scope"],
    },
    awm: {
      name: "AWM",
      ammo: ".300 Magnum",
      category: "Bolt-Action Sniper",
      image: "/awm-render.png",
      damage: 105,
      damagePct: 100,
      rangePct: 100,
      stabilityPct: 72,
      ratePct: 24,
      recoilDifficulty: "Single-Shot Knockout • Airdrop Only",
      recoilColor: "text-cyan-400",
      description: "The most feared weapon on any battleground. A single headshot knocks any opponent, even through an untouched Level 3 Spetsnaz Helmet.",
      metaTier: "One-Shot Legend",
      attachments: ["Suppressor SR", "Extended Mag SR", "Cheek Pad", "8x Scope"],
    },
  }

  const currentWeapon = weapons[activeWeapon as keyof typeof weapons]

  return (
    <section id="weapons" ref={sectionRef} className="py-24 bg-[#0A0E17] relative overflow-hidden border-t border-white/[0.06]">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="tactical-badge mb-4">
            <Crosshair className="h-3.5 w-3.5 text-amber-400" />
            <span>WEAPON TELEMETRY & BALLISTICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Master the <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">Competitive Arsenal</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Every millimeter of recoil and bullet velocity counts in competitive lobbies. Inspect ballistics and pair the ideal combo for your playstyle.
          </p>
        </div>

        <Tabs defaultValue="akm" onValueChange={setActiveWeapon} className="w-full max-w-5xl mx-auto">
          {/* Weapon Selector Tabs */}
          <div className="flex justify-center mb-10">
            <TabsList className="bg-[#0D121F] border border-white/10 p-1.5 rounded-xl h-auto gap-2">
              {Object.entries(weapons).map(([key, w]) => (
                <TabsTrigger
                  key={key}
                  value={key}
                  className="px-6 py-2.5 rounded-lg text-xs sm:text-sm font-mono font-bold tracking-wide uppercase transition-all data-[state=active]:bg-amber-500 data-[state=active]:text-black data-[state=active]:shadow-[0_0_20px_rgba(255,184,0,0.4)] text-slate-300 hover:text-white"
                >
                  {w.name} ({w.ammo})
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {/* Weapon Details Card */}
          <div className="glass-panel p-6 sm:p-10 rounded-2xl border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Weapon 3D Render */}
            <div ref={weaponRef} className="lg:col-span-6 flex flex-col items-center justify-center relative">
              <div className="absolute inset-0 bg-radial-gradient from-amber-500/15 via-transparent to-transparent blur-2xl pointer-events-none"></div>
              
              <div className="w-full flex justify-between items-center mb-4">
                <span className="text-[11px] font-mono uppercase px-2.5 py-1 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold">
                  {currentWeapon.metaTier}
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  Caliber: <strong className="text-white font-bold">{currentWeapon.ammo}</strong>
                </span>
              </div>

              <div className="weapon-image relative w-full h-[240px] sm:h-[300px] flex items-center justify-center py-4">
                <Image
                  src={currentWeapon.image}
                  alt={currentWeapon.name}
                  width={650}
                  height={320}
                  className="object-contain max-h-[220px] sm:max-h-[280px] filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.8)]"
                  priority
                />
              </div>

              {/* Recommended Attachments Pills */}
              <div className="w-full mt-4 pt-4 border-t border-white/[0.06]">
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-2 font-bold tracking-wider">
                  Recommended Pro Attachments
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentWeapon.attachments.map((att) => (
                    <span
                      key={att}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-slate-200 flex items-center gap-1"
                    >
                      <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                      {att}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Ballistics Telemetry */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-3xl font-black text-white font-mono">
                    {currentWeapon.name}
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-mono">
                    {currentWeapon.category}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentWeapon.description}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs font-mono">
                  <ShieldAlert className="h-4 w-4 text-amber-400" />
                  <span className={`font-semibold ${currentWeapon.recoilColor}`}>
                    {currentWeapon.recoilDifficulty}
                  </span>
                </div>
              </div>

              {/* Stat Telemetry Bars */}
              <div className="space-y-3.5 bg-[#080B12]/80 p-4 rounded-xl border border-white/5">
                <div>
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-slate-300">Base Damage Rating</span>
                    <span className="text-amber-400 font-bold">{currentWeapon.damagePct}/100 ({currentWeapon.damage} HP)</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(255,184,0,0.5)]"
                      style={{ width: `${currentWeapon.damagePct}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-slate-300">Effective Range</span>
                    <span className="text-cyan-400 font-bold">{currentWeapon.rangePct}/100</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-teal-300 rounded-full transition-all duration-700"
                      style={{ width: `${currentWeapon.rangePct}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-slate-300">Recoil Stability & Control</span>
                    <span className="text-emerald-400 font-bold">{currentWeapon.stabilityPct}/100</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-300 rounded-full transition-all duration-700"
                      style={{ width: `${currentWeapon.stabilityPct}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center text-xs mb-1 font-mono">
                    <span className="text-slate-300">Cycling / Fire Rate</span>
                    <span className="text-amber-300 font-bold">{currentWeapon.ratePct}/100</span>
                  </div>
                  <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-yellow-500 to-amber-500 rounded-full transition-all duration-700"
                      style={{ width: `${currentWeapon.ratePct}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/gun-combo" className="flex-1">
                  <Button className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider h-11 rounded-xl shadow-[0_0_20px_-3px_rgba(255,184,0,0.4)]">
                    <Zap className="h-4 w-4 mr-2" />
                    Open Weapon Combo Selector
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </Button>
                </Link>
                <Link href="/settings-advisor" className="sm:w-auto">
                  <Button variant="outline" className="w-full border-white/10 hover:border-amber-400 text-slate-300 hover:text-white h-11 rounded-xl text-xs font-bold uppercase">
                    Recoil Settings
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Tabs>
      </div>
    </section>
  )
}
