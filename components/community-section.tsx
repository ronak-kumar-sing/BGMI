"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Input } from "@/components/ui/input"
import { Users, Send, CheckCircle2, MessageSquare, Instagram, Shield, Heart } from "lucide-react"

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: "", email: "", story: "" })

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        {
          x: -50,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      )

      gsap.fromTo(
        formRef.current,
        {
          x: 50,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.story) return
    setIsSubmitted(true)
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", story: "" })
    }, 4000)
  }

  return (
    <section
      id="community"
      ref={sectionRef}
      className="py-24 bg-[#0A0E17] relative overflow-hidden border-t border-white/[0.06]"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Stats & Social CTAs */}
          <div ref={contentRef} className="lg:col-span-7">
            <div className="tactical-badge mb-4">
              <Users className="h-3.5 w-3.5 text-amber-400" />
              <span>INDIAN GAMING REVOLUTION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
              Join the <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">BGMI Clan Ecosystem</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              Connect with fellow esports competitors, share clutch highlight clips, participate in state clan scrims, and stay ahead of every meta update.
            </p>

            {/* Metrics grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              <div className="glass-panel p-4 rounded-xl border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono mb-1">50M+</div>
                <div className="text-[11px] text-slate-400 uppercase font-mono">Downloads</div>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono mb-1">10M+</div>
                <div className="text-[11px] text-slate-400 uppercase font-mono">Daily Battles</div>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono mb-1">500K+</div>
                <div className="text-[11px] text-slate-400 uppercase font-mono">Active Clans</div>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/10 text-center">
                <div className="text-2xl sm:text-3xl font-black text-amber-300 font-mono mb-1">₹5Cr+</div>
                <div className="text-[11px] text-slate-400 uppercase font-mono">Prize Pool</div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://discord.com/invite/battlegroundsmobilein"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none"
              >
                <Button className="w-full sm:w-auto bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-xs uppercase tracking-wider h-11 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Join Discord Scrims
                </Button>
              </a>
              <a
                href="https://www.instagram.com/_ronak.kumar"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none"
              >
                <Button
                  variant="outline"
                  className="w-full sm:w-auto border-amber-500/30 hover:border-amber-400 text-amber-300 hover:bg-amber-500/10 font-bold text-xs uppercase tracking-wider h-11 px-6 rounded-xl flex items-center justify-center gap-2"
                >
                  <Instagram className="h-4 w-4 text-amber-400" />
                  Follow Instagram
                </Button>
              </a>
            </div>
          </div>

          {/* Right Column: BGMI Diaries Story Submission */}
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-2xl border border-amber-500/25 shadow-2xl relative"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              <span className="text-xs font-mono text-amber-400 uppercase font-bold tracking-wider">
                FEATURE SPOTLIGHT
              </span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">BGMI Diaries</h3>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Submit your greatest 1v4 clutch, championship tournament moment, or clan victory to get featured in front of millions.
            </p>

            {isSubmitted ? (
              <div className="bg-emerald-500/15 border border-emerald-500/40 rounded-xl p-6 text-center space-y-2 animate-in fade-in duration-300">
                <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto" />
                <h4 className="text-base font-bold text-white">Story Received, Warrior!</h4>
                <p className="text-xs text-slate-300">
                  Our community editorial desk has added your clutch story to the review queue for the next community broadcast.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
                    In-Game Name / Clan Tag <span className="text-amber-400">*</span>
                  </label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Soul_Mortal / [IND] Hunter"
                    className="bg-[#07090F] border-white/10 focus:border-amber-500 text-white text-xs h-10 rounded-lg placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
                    Email / Contact
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="warrior@battlegrounds.in"
                    className="bg-[#07090F] border-white/10 focus:border-amber-500 text-white text-xs h-10 rounded-lg placeholder:text-slate-600"
                  />
                </div>

                <div>
                  <label htmlFor="story" className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
                    Your Clutch Moment / Achievement <span className="text-amber-400">*</span>
                  </label>
                  <textarea
                    id="story"
                    rows={3}
                    required
                    value={formData.story}
                    onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                    placeholder="Describe your 1v4 zone rotation, 30-bomb kill record, or tier-1 scrim play..."
                    className="w-full rounded-lg bg-[#07090F] border border-white/10 focus:border-amber-500 focus:outline-none p-3 text-white text-xs placeholder:text-slate-600"
                  ></textarea>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs uppercase tracking-wider h-11 rounded-xl shadow-[0_0_20px_-3px_rgba(255,184,0,0.35)]"
                >
                  <Send className="h-3.5 w-3.5 mr-2" />
                  Submit Your Story
                </Button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
