import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Twitter, Youtube, ShieldCheck, ArrowUpRight } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#05070B] border-t border-white/[0.08] pt-16 pb-12 relative overflow-hidden">
      {/* Ambient footer glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-amber-500/5 blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/[0.06]">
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
                OFFICIAL PORTAL
              </span>
            </Link>

            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              The definitive esports, recoil calibration, and competitive resource hub for Battlegrounds Mobile India warriors.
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
                href="https://www.youtube.com/@BattlegroundsMobile_IN"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/bgmi_official?lang=bn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all"
                aria-label="Twitter / X"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/BattlegroundsMobileIN/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:border-amber-500/40 hover:bg-amber-500/10 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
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
                  Pro Player Preset Codes
                </Link>
              </li>
              <li>
                <Link href="/#weapons" className="hover:text-amber-300 transition-colors">
                  Ballistics & Recoil Stats
                </Link>
              </li>
            </ul>
          </div>

          {/* Esports & Tournament */}
          <div>
            <h3 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              Esports Circuit
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/#tournaments" className="hover:text-cyan-300 transition-colors">
                  BGIS 2025 Calendar
                </Link>
              </li>
              <li>
                <Link href="/#tournaments" className="hover:text-cyan-300 transition-colors">
                  BMPS Pro Series
                </Link>
              </li>
              <li>
                <Link href="/#tournaments" className="hover:text-cyan-300 transition-colors">
                  Campus League Registration
                </Link>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@BattlegroundsMobile_IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-300 transition-colors flex items-center gap-1"
                >
                  <span>Official Live Stream</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <Link href="/#community" className="hover:text-cyan-300 transition-colors">
                  State Clan Leaderboards
                </Link>
              </li>
            </ul>
          </div>

          {/* Player Safety & Support */}
          <div>
            <h3 className="font-mono text-xs font-bold text-white uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              Player Safety
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#" className="hover:text-emerald-300 transition-colors">
                  Fair Play Anti-Cheat Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-300 transition-colors">
                  Daily Playtime Restrictions
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-300 transition-colors">
                  Parental Control Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-300 transition-colors">
                  Privacy Policy & Data Security
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-emerald-300 transition-colors">
                  Help & Grievance Officer
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Advisory Notice */}
        <div className="mt-8 p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2.5 text-amber-400 font-mono">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span className="font-bold uppercase tracking-wider">RESPONSIBLE GAMING MANDATE</span>
          </div>
          <p className="text-[11px] text-slate-400 max-w-2xl leading-relaxed">
            Battlegrounds Mobile India is a virtual simulation game and does not represent real life. Play responsibly with regular breaks. Strictly enforced OTP verification for players below 18 years.
          </p>
        </div>

        {/* Copyright & Disclaimer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400 font-mono">
          <p>© {new Date().getFullYear()} KRAFTON, Inc. Battlegrounds Mobile India is a registered trademark of KRAFTON, Inc.</p>
          <div className="flex items-center gap-4">
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              ALL SYSTEMS OPERATIONAL
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
