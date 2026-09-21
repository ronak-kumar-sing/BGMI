"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, Globe, Sparkles, Sliders, Crosshair, Trophy, Flame, Download, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [language, setLanguage] = useState("English")

  const languages = ["English", "हिंदी", "தமிழ்", "తెలుగు"]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Tactical Status Bar */}
      <div className="bg-[#05070B]/90 backdrop-blur-md border-b border-white/[0.06] text-[11px] font-mono py-1 px-4 hidden sm:block">
        <div className="container mx-auto flex items-center justify-between text-slate-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              BGMI INDIA SERVERS: 24ms • 100% ONLINE
            </span>
            <span className="text-white/20">|</span>
            <span className="text-slate-300">PATCH 3.5: ICY AMBER META ACTIVE</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-amber-400">
              <ShieldCheck className="h-3 w-3" />
              VERIFIED SENSITIVITY ENGINE
            </span>
            <span className="text-white/20">|</span>
            <span className="text-slate-400">ESPORTS CIRCUIT 2025</span>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation */}
      <div className="bg-[#090D16]/85 backdrop-blur-xl border-b border-amber-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="container mx-auto px-4 py-2.5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Image 
                src="/bgmi-logo.png" 
                height={38} 
                width={130} 
                alt="BGMI Logo" 
                className="transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_0_8px_rgba(255,184,0,0.3)]" 
              />
            </div>
            <span className="hidden lg:inline-flex px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded">
              PRO HUB
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-5 text-sm font-medium">
            <Link 
              href="/#features" 
              className="text-slate-300 hover:text-amber-400 transition-colors py-1"
            >
              Features
            </Link>
            <Link 
              href="/#pro-players" 
              className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5 py-1"
            >
              <Flame className="h-3.5 w-3.5 text-amber-400" />
              Pro Players
            </Link>
            <Link 
              href="/#weapons" 
              className="text-slate-300 hover:text-amber-400 transition-colors py-1"
            >
              Arsenal
            </Link>
            <Link 
              href="/gun-combo" 
              className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5 py-1"
            >
              <Crosshair className="h-3.5 w-3.5 text-amber-400" />
              Gun Combos
            </Link>
            <Link 
              href="/#tournaments" 
              className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1.5 py-1"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-400" />
              Tournaments
            </Link>
            <Link 
              href="/#community" 
              className="text-slate-300 hover:text-amber-400 transition-colors py-1"
            >
              Community
            </Link>
            <Link
              href="/settings-advisor"
              className="text-slate-200 hover:text-amber-400 transition-colors flex items-center gap-1.5 px-2.5 py-1 rounded-md hover:bg-white/[0.04]"
            >
              <Sliders className="h-3.5 w-3.5 text-amber-400" />
              Settings Advisor
            </Link>
            <Link
              href="/ai-sensitivity"
              className="relative group px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-amber-500/15 border border-amber-500/30 text-amber-300 hover:text-white hover:border-amber-400 transition-all shadow-[0_0_15px_-3px_rgba(255,184,0,0.2)] flex items-center gap-1.5 font-semibold text-xs tracking-wide uppercase"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
              AI Generator
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-1.5 text-xs text-slate-300 hover:text-white hover:bg-white/5 border border-white/10 h-8 px-2.5">
                  <Globe className="h-3.5 w-3.5 text-slate-400" />
                  {language}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-[#0e1422] border-white/10 text-slate-200">
                {languages.map((lang) => (
                  <DropdownMenuItem 
                    key={lang} 
                    onClick={() => setLanguage(lang)} 
                    className="cursor-pointer hover:bg-amber-500/10 hover:text-amber-300 focus:bg-amber-500/10 focus:text-amber-300 text-xs"
                  >
                    {lang}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link 
              href="https://play.google.com/store/apps/details?id=com.pubg.imobile&hl=en_IN" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-bold text-xs uppercase tracking-wider hover:from-amber-400 hover:to-yellow-400 shadow-[0_0_20px_-3px_rgba(255,184,0,0.5)] transition-all h-8 px-4 rounded-md">
                <Download className="h-3.5 w-3.5 mr-1.5" />
                Play BGMI
              </Button>
            </Link>
          </div>

          <div className="xl:hidden flex items-center gap-2">
            <Link 
              href="/ai-sensitivity"
              className="px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold flex items-center gap-1"
            >
              <Sparkles className="h-3 w-3" />
              AI
            </Link>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-slate-200 hover:text-amber-400 hover:bg-white/5 h-9 w-9" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="xl:hidden bg-[#090D16]/98 backdrop-blur-2xl border-b border-amber-500/20 py-5 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <nav className="container mx-auto px-5 flex flex-col gap-3 text-sm">
            <div className="grid grid-cols-2 gap-2 pb-2 border-b border-white/10">
              <Link
                href="/ai-sensitivity"
                className="bg-amber-500/10 border border-amber-500/30 text-amber-300 p-3 rounded-lg flex flex-col items-center justify-center gap-1 text-xs font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
                AI Generator
              </Link>
              <Link
                href="/settings-advisor"
                className="bg-white/5 border border-white/10 text-slate-200 p-3 rounded-lg flex flex-col items-center justify-center gap-1 text-xs font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                <Sliders className="h-4 w-4 text-amber-400" />
                Settings Advisor
              </Link>
            </div>

            <Link
              href="/#pro-players"
              className="text-slate-200 hover:text-amber-400 transition-colors py-2 flex items-center justify-between border-b border-white/[0.04]"
              onClick={() => setIsMenuOpen(false)}
            >
              <span className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-400" />
                Pro Players Sensitivity
              </span>
              <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-mono">NEW</span>
            </Link>

            <Link
              href="/gun-combo"
              className="text-slate-200 hover:text-amber-400 transition-colors py-2 flex items-center gap-2 border-b border-white/[0.04]"
              onClick={() => setIsMenuOpen(false)}
            >
              <Crosshair className="h-4 w-4 text-amber-400" />
              Gun Combos Selector
            </Link>

            <Link
              href="/#weapons"
              className="text-slate-200 hover:text-amber-400 transition-colors py-2 border-b border-white/[0.04]"
              onClick={() => setIsMenuOpen(false)}
            >
              Weapon Arsenal
            </Link>

            <Link
              href="/#tournaments"
              className="text-slate-200 hover:text-amber-400 transition-colors py-2 flex items-center gap-2 border-b border-white/[0.04]"
              onClick={() => setIsMenuOpen(false)}
            >
              <Trophy className="h-4 w-4 text-amber-400" />
              Tournaments & Esports
            </Link>

            <Link
              href="/#features"
              className="text-slate-200 hover:text-amber-400 transition-colors py-2 border-b border-white/[0.04]"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </Link>

            <Link
              href="/#community"
              className="text-slate-200 hover:text-amber-400 transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Community & Clans
            </Link>

            <div className="pt-2 flex items-center justify-between">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2 text-xs text-slate-300 justify-start px-0 hover:bg-transparent">
                    <Globe className="h-3.5 w-3.5 text-slate-400" />
                    Language: <span className="text-amber-400 font-semibold">{language}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-[#0e1422] border-white/10 text-slate-200">
                  {languages.map((lang) => (
                    <DropdownMenuItem key={lang} onClick={() => setLanguage(lang)} className="cursor-pointer text-xs">
                      {lang}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <Link 
                href="https://play.google.com/store/apps/details?id=com.pubg.imobile&hl=en_IN"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-amber-500 text-black font-bold text-xs uppercase hover:bg-amber-400 shadow-md">
                  Download App
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
