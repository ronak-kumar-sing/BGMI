"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Calendar, MapPin, Trophy, Users, Radio, ExternalLink, Check, AlertCircle } from "lucide-react"

export function TournamentSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const tournamentRef = useRef<HTMLDivElement>(null)
  const [registeredTournament, setRegisteredTournament] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tournament-card",
        {
          y: 60,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: tournamentRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const tournaments = [
    {
      title: "BGIS: Battlegrounds India Series",
      prize: "₹2,00,00,000",
      date: "August 2025 - Live Circuit",
      location: "LAN Grand Finals • Mumbai",
      status: "Registration Open",
      statusColor: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
      slots: "2048 / 2048 Slots (Waitlist Open)",
      format: "Squads (TPP) • 6 Matches / Day",
      image: "/bgmi-esports-indian-flag.png",
      featured: true,
    },
    {
      title: "BMPS: Pro Series Season 3",
      prize: "₹1,00,00,000",
      date: "September 15 - October 5, 2025",
      location: "Kolkata Indoor Stadium",
      status: "Invitational Stage",
      statusColor: "bg-amber-500/15 text-amber-300 border-amber-500/30",
      slots: "32 Pro Tier-1 Teams",
      format: "Semi-Finals & Grand Finals",
      image: "/bgmi1.png",
      featured: false,
    },
    {
      title: "Campus Champions League",
      prize: "₹25,00,000",
      date: "October 10 - 25, 2025",
      location: "Bangalore Tech Arena",
      status: "Collegiate Verified",
      statusColor: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
      slots: "512 College Squads",
      format: "Inter-University Championship",
      image: "/bgmi2.png",
      featured: false,
    },
  ]

  const handleRegister = (title: string) => {
    setRegisteredTournament(title)
    setTimeout(() => setRegisteredTournament(null), 3500)
  }

  return (
    <section id="tournaments" ref={sectionRef} className="py-24 bg-[#07090E] relative overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="tactical-badge mb-4">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            <span>OFFICIAL KRAFTON ESPORTS CALENDAR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Compete on the <span className="bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">National Stage</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Join India&apos;s most prestigious battle royale tournaments. Compete against top Tier-1 organizations, secure collegiate sponsorships, and claim multi-crore prize pools.
          </p>
        </div>

        <div ref={tournamentRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tournaments.map((tournament, index) => (
            <div
              key={index}
              className={`tournament-card glass-panel rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 ${
                tournament.featured
                  ? "border-amber-500/40 shadow-[0_15px_35px_-10px_rgba(255,184,0,0.25)]"
                  : "border-white/10 hover:border-amber-500/30"
              }`}
            >
              {/* Thumbnail header */}
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={tournament.image || "/placeholder.svg"}
                  alt={tournament.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E131F] via-[#0E131F]/40 to-transparent"></div>

                {/* Status Badges */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                  <span className={`text-[11px] font-mono font-bold uppercase px-2.5 py-1 rounded-full border backdrop-blur-md ${tournament.statusColor}`}>
                    {tournament.status}
                  </span>
                  {tournament.featured && (
                    <span className="text-[10px] font-mono font-extrabold uppercase px-2 py-0.5 rounded bg-amber-500 text-black shadow-md">
                      PREMIER EVENT
                    </span>
                  )}
                </div>

                {/* Prize Pool Overlay */}
                <div className="absolute bottom-3 left-3 right-3 z-10">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-amber-500/30 text-amber-300 text-xs font-mono font-bold shadow-lg">
                    <Trophy className="h-3.5 w-3.5 text-amber-400" />
                    <span>PRIZE POOL: {tournament.prize}</span>
                  </div>
                </div>
              </div>

              {/* Tournament Details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-300 transition-colors">
                    {tournament.title}
                  </h3>

                  <div className="space-y-2.5 text-xs text-slate-300 font-mono">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>{tournament.date}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 text-cyan-400 shrink-0" />
                      <span>{tournament.location}</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Users className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>{tournament.slots}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <Button
                    onClick={() => handleRegister(tournament.title)}
                    className={`w-full font-bold text-xs uppercase tracking-wider h-11 rounded-xl transition-all ${
                      registeredTournament === tournament.title
                        ? "bg-emerald-500 text-black shadow-lg"
                        : "bg-amber-500 hover:bg-amber-400 text-black shadow-[0_0_20px_-3px_rgba(255,184,0,0.3)]"
                    }`}
                  >
                    {registeredTournament === tournament.title ? (
                      <span className="flex items-center gap-1.5">
                        <Check className="h-4 w-4" />
                        Application Registered!
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <Radio className="h-4 w-4 animate-pulse" />
                        Register Your Squad
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Esports Live Stream Alert Banner */}
        <div className="mt-14 glass-panel p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-red-500/10 via-[#0E131F] to-amber-500/10">
          <div className="flex items-center gap-3.5">
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500"></span>
            </span>
            <div>
              <div className="text-xs font-mono font-bold text-red-400 uppercase tracking-widest">
                OFFICIAL BROADCAST PARTNER
              </div>
              <div className="text-sm sm:text-base font-bold text-white">
                Catch All BGMI Official Matches Live on YouTube Gaming & Rooter
              </div>
            </div>
          </div>

          <a
            href="https://www.youtube.com/@BattlegroundsmobileIN_Official"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="border-red-500/40 text-red-400 hover:bg-red-500/10 text-xs font-bold uppercase rounded-xl h-10 px-5">
              Watch Official Streams
              <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
