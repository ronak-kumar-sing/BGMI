import Link from "next/link"
import Image from "next/image"
import { Github, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#05070B] border-t border-white/[0.08] pt-16 pb-12 relative overflow-hidden">
      {/* Ambient footer glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-amber-500/5 blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand & About */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <Image 
                src="/bgmi-logo.png" 
                height={40} 
                width={140} 
                alt="BGMI Logo" 
                className="filter drop-shadow-[0_0_8px_rgba(255,184,0,0.3)] transition-transform group-hover:scale-105" 
              />
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                FAN PROJECT
              </span>
            </Link>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Sensitivity setups and weapon combos for Battlegrounds Mobile India players.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/_ronak.kumar"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/ronak-kumar-sing/BGMI"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all"
                aria-label="Source code on GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Tools */}
          <div>
            <h3 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              Advisor Tools
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/ai-sensitivity" className="hover:text-amber-300 transition-colors flex items-center justify-between">
                  <span>AI Sensitivity Generator</span>
                  <span className="text-[10px] text-amber-400 font-mono">GEMINI</span>
                </Link>
              </li>
              <li>
                <Link href="/settings-advisor" className="hover:text-amber-300 transition-colors">
                  Device Settings Advisor
                </Link>
              </li>
              <li>
                <Link href="/gun-combo" className="hover:text-amber-300 transition-colors">
                  Weapon Combo Selector
                </Link>
              </li>
              <li>
                <Link href="/#pro-players" className="hover:text-amber-300 transition-colors">
                  Sample Presets
                </Link>
              </li>
              <li>
                <Link href="/#weapons" className="hover:text-amber-300 transition-colors">
                  Weapon Overview
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-[11px] text-slate-400 font-mono leading-relaxed">
          This is an unofficial fan project. It is not affiliated with or endorsed by KRAFTON. Battlegrounds Mobile India
          and BGMI are trademarks of KRAFTON, Inc.
        </p>
      </div>
    </footer>
  )
}
