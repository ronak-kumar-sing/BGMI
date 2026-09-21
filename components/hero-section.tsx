"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Sparkles, Play, Shield, Users, Trophy, Cpu, ChevronDown, Sliders } from "lucide-react"
import ShinyText from "@/components/reactbits/ShinyText"
import DecryptedText from "@/components/reactbits/DecryptedText"

export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const trailerRef = useRef<HTMLDivElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [showTrailer, setShowTrailer] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    // Register ScrollTrigger plugin
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      // Hero title animation
      gsap.fromTo(
        headingRef.current,
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
        },
      )

      // Parallax effect on scroll
      gsap.to(imageRef.current, {
        y: 160,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      // Content reveal on scroll
      gsap.fromTo(
        contentRef.current,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          delay: 0.2,
        },
      )
    }, sectionRef)

    // Add scroll event listener to pause video when scrolling up
    const handleScroll = () => {
      if (!showTrailer) return;

      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY.current && iframeRef.current) {
        const iframeSrc = iframeRef.current.src;
        iframeRef.current.src = iframeSrc.replace('autoplay=1', 'autoplay=0');
        setTimeout(() => {
          if (iframeRef.current) {
            iframeRef.current.src = iframeSrc;
          }
        }, 300);
      }
      lastScrollY.current = currentScrollY;
    };

    const handleYouTubeMessage = (event: MessageEvent) => {
      if (!showTrailer) return;
      try {
        const data = JSON.parse(event.data);
        if (data.event === 'onStateChange' && data.info === 0) {
          toggleTrailer();
        }
      } catch (e) {
        // Ignore parsing errors
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('message', handleYouTubeMessage);

    return () => {
      ctx.revert();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('message', handleYouTubeMessage);
    }
  }, [showTrailer])

  const toggleTrailer = () => {
    if (!showTrailer) {
      lastScrollY.current = window.scrollY;
      setShowTrailer(true);
    } else {
      setShowTrailer(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex items-center pt-24 md:pt-28 pb-16 overflow-hidden bg-[#07090E]"
    >
      {/* Background image with parallax effect & ambient lighting */}
      <div
        ref={imageRef}
        className={`absolute inset-0 z-0 w-full h-full transition-opacity duration-700 ${showTrailer ? 'opacity-0' : 'opacity-40'}`}
      >
        <Image
          src="/bgmi-indian-landmarks.png"
          alt="BGMI India"
          fill
          priority
          className="object-cover object-center w-full h-full filter brightness-75 contrast-125"
          sizes="100vw"
          quality={95}
        />
      </div>

      {/* Cyber Grid Pattern Overlay */}
      <div className="absolute inset-0 cyber-grid opacity-60 z-10 pointer-events-none"></div>

      {/* Ambient Radial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-b from-amber-500/20 via-yellow-500/5 to-transparent rounded-full blur-3xl pointer-events-none z-10"></div>
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-[#07090E] via-[#07090E]/80 to-transparent z-10 pointer-events-none"></div>

      {/* YouTube Trailer Modal */}
      {showTrailer && (
        <div
          ref={trailerRef}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-8"
        >
          <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-amber-500/30 shadow-[0_0_50px_rgba(255,184,0,0.3)]">
            <iframe
              ref={iframeRef}
              id="bgmi-trailer"
              src="https://www.youtube.com/embed/SFafi7eln9w?autoplay=1&controls=1&showinfo=0&rel=0&enablejsapi=1"
              className="w-full h-full"
              title="BGMI Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <Button
              onClick={toggleTrailer}
              className="absolute top-4 right-4 bg-black/70 hover:bg-amber-500 hover:text-black text-white rounded-full h-10 w-10 p-0 transition-all border border-white/20"
              size="icon"
            >
              ✕
            </Button>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tactical Badge Header with React Bits ShinyText */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold tracking-widest uppercase mb-6 shadow-[0_0_20px_-3px_rgba(255,184,0,0.25)]">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
            <ShinyText
              text="BGMI ESPORTS & ZERO-RECOIL ADVISOR • v3.5 ACTIVE"
              color="#FFB800"
              shineColor="#FFFFFF"
              speed={2.5}
            />
          </div>

          <h1
            ref={headingRef}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6"
          >
            DOMINATE THE <br />
            <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent filter drop-shadow-[0_0_25px_rgba(255,184,0,0.4)]">
              <DecryptedText
                text="BATTLEGROUNDS"
                animateOn="view"
                speed={40}
                maxIterations={14}
                revealDirection="center"
                className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent"
                encryptedClassName="text-amber-500/70 font-mono"
              />
            </span>
          </h1>

          <div ref={contentRef} className="space-y-8">
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
              India&apos;s ultimate esports destination. Fine-tune recoil with <strong className="text-amber-300 font-semibold">Gemini 2.0 AI</strong>, load verified pro-player sensitivity codes, and unlock the winning meta.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2">
              <Link href="/ai-sensitivity" className="w-full sm:w-auto">
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-black font-extrabold text-base tracking-wide uppercase px-8 h-12 rounded-xl shadow-[0_0_30px_rgba(255,184,0,0.4)] hover:shadow-[0_0_40px_rgba(255,184,0,0.6)] hover:scale-[1.02] transition-all"
                >
                  <Sparkles className="h-5 w-5 mr-2" />
                  Generate AI Sensitivity
                </Button>
              </Link>

              <Link href="/settings-advisor" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-amber-500/40 text-amber-300 bg-black/40 backdrop-blur-md hover:bg-amber-500/10 hover:border-amber-400 font-bold text-base px-7 h-12 rounded-xl transition-all"
                >
                  <Sliders className="h-4 w-4 mr-2 text-amber-400" />
                  Settings Advisor
                </Button>
              </Link>

              <Button
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto text-slate-300 hover:text-white hover:bg-white/5 font-semibold text-sm px-5 h-12 rounded-xl flex items-center gap-2 border border-white/10"
                onClick={toggleTrailer}
              >
                <div className="w-7 h-7 rounded-full bg-amber-500/20 flex items-center justify-center border border-amber-500/40">
                  <Play className="h-3.5 w-3.5 text-amber-400 fill-amber-400 ml-0.5" />
                </div>
                Watch Trailer
              </Button>
            </div>

            {/* Tactical HUD Statistics Ribbon */}
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              <div className="glass-panel p-4 rounded-xl border border-white/[0.08] hover:border-amber-500/30 transition-all text-center">
                <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-1">
                  <Users className="h-4 w-4" />
                  <span className="text-xs font-mono tracking-wider uppercase text-slate-400">Warriors</span>
                </div>
                <div className="text-2xl font-black text-white font-mono">100M+</div>
                <div className="text-[11px] text-slate-400">Active Players in India</div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/[0.08] hover:border-amber-500/30 transition-all text-center">
                <div className="flex items-center justify-center gap-1.5 text-cyan-400 mb-1">
                  <Cpu className="h-4 w-4" />
                  <span className="text-xs font-mono tracking-wider uppercase text-slate-400">AI Engine</span>
                </div>
                <div className="text-2xl font-black text-white font-mono">Gemini 2.0</div>
                <div className="text-[11px] text-slate-400">Flash Speed Optimization</div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/[0.08] hover:border-amber-500/30 transition-all text-center">
                <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-1">
                  <Trophy className="h-4 w-4" />
                  <span className="text-xs font-mono tracking-wider uppercase text-slate-400">Circuit</span>
                </div>
                <div className="text-2xl font-black text-white font-mono">₹1.50 Cr</div>
                <div className="text-[11px] text-slate-400">Total Tournament Pool</div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/[0.08] hover:border-amber-500/30 transition-all text-center">
                <div className="flex items-center justify-center gap-1.5 text-emerald-400 mb-1">
                  <Shield className="h-4 w-4" />
                  <span className="text-xs font-mono tracking-wider uppercase text-slate-400">Recoil Fix</span>
                </div>
                <div className="text-2xl font-black text-white font-mono">99.4%</div>
                <div className="text-[11px] text-slate-400">Player Accuracy Boost</div>
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="pt-6 flex justify-center">
              <Link href="/#pro-players" className="flex flex-col items-center gap-1 text-slate-400 hover:text-amber-400 transition-colors text-xs font-mono">
                <span>EXPLORE PRO PRESETS</span>
                <ChevronDown className="h-4 w-4 animate-bounce text-amber-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
