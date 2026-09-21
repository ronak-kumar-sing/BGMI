"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { MapPin, Users, Trophy, Sparkles, Shield, Swords, Award } from "lucide-react"

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )

      gsap.fromTo(
        ".feature-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const features = [
    {
      icon: <MapPin className="h-6 w-6 text-amber-400" />,
      tag: "ENVIRONMENT",
      title: "Iconic Indian Battlefields",
      description:
        "Battle across hyper-realistic combat zones featuring custom landmarks, tactical terrain, and India-exclusive tactical maps.",
      metric: "6+ Classic & Arena Maps",
    },
    {
      icon: <Users className="h-6 w-6 text-cyan-400" />,
      tag: "COMMUNITY",
      title: "Regional Clan System",
      description:
        "Join top-tier clans from your city and state. Compete in weekly clan wars, unlock exclusive clan rewards, and dominate leaderboards.",
      metric: "50,000+ Verified Clans",
    },
    {
      icon: <Trophy className="h-6 w-6 text-amber-400" />,
      tag: "ESPORTS",
      title: "Official Pro Circuits",
      description:
        "Path to pro via BGIS and BMPS championships featuring massive cash pools, broadcast matches, and direct team sponsorships.",
      metric: "₹4+ Crores Annual Circuit",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-emerald-400" />,
      tag: "FESTIVALS",
      title: "Exclusive Cultural Events",
      description:
        "Celebrate Holi, Diwali, and national occasions with exclusive Indian-themed weapon finishes, character sets, and time-limited modes.",
      metric: "Seasonal Indian Drops",
    },
  ]

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-[#07090E] relative overflow-hidden">
      {/* Subtle lighting accents */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="tactical-badge mb-4">
            <Shield className="h-3.5 w-3.5 text-amber-400" />
            <span>AUTHENTIC INDIAN ESPORTS EXPERIENCE</span>
          </div>
          <h2 ref={titleRef} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Crafted Exclusively for <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">Indian Gamers</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From localized servers with ultra-low latency to national tournaments and cultural festivals, experience battle royale built from the ground up for India.
          </p>
        </div>

        <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card glass-panel group rounded-2xl p-6 border border-white/10 hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.8),0_0_20px_-5px_rgba(255,184,0,0.15)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-amber-500/50 transition-all">
                    {feature.icon}
                  </div>
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 px-2 py-0.5 rounded bg-black/40 border border-white/5">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2.5 group-hover:text-amber-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] font-mono text-amber-400 font-semibold">{feature.metric}</span>
                <span className="text-xs text-slate-400 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Visual Showcase Banner */}
        <div className="mt-16 relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/40 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090E]/80 via-transparent to-[#07090E]/80 z-10 pointer-events-none"></div>
          
          <Image
            src="/bgmi-holi-india.png"
            alt="BGMI Gameplay Showcase"
            width={1400}
            height={600}
            className="w-full h-[320px] md:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-110"
          />

          <div className="absolute bottom-6 left-6 right-6 z-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold mb-2">
                <Award className="h-3.5 w-3.5" />
                OFFICIAL PARTNER WITH KRAFTON INDIA
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Battle With Millions Across India Daily
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
                Optimized frame pacing, 90 FPS & 120 FPS high-refresh rate support on supported Android and iOS devices.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="glass-panel px-4 py-2 rounded-xl text-center border border-white/10">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">FPS Target</span>
                <span className="text-xl font-black text-amber-400 font-mono">90/120</span>
              </div>
              <div className="glass-panel px-4 py-2 rounded-xl text-center border border-white/10">
                <span className="text-[10px] text-slate-400 uppercase font-mono block">Avg Latency</span>
                <span className="text-xl font-black text-emerald-400 font-mono">18ms</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
