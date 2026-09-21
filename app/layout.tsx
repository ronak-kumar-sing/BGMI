import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  metadataBase: new URL("https://bgmi-vert.vercel.app"),
  title: "BGMI India | Esports Hub, AI Sensitivity & Pro Advisor",
  description:
    "Official Battlegrounds Mobile India resource portal. Calibrate zero-recoil sensitivity with Gemini 2.0 AI, load pro player codes, inspect ballistics, and access the national tournament circuit.",
  keywords: [
    "BGMI",
    "Battlegrounds Mobile India",
    "BGMI sensitivity",
    "Jonathan sensitivity code",
    "Scout sensitivity",
    "AI sensitivity generator",
    "BGIS 2025",
    "BGMI gun combo",
  ],
  authors: [{ name: "BGMI India Team" }],
  openGraph: {
    title: "BGMI India | Esports Hub & AI Sensitivity Advisor",
    description:
      "Dominate the battlegrounds with Gemini 2.0 AI sensitivity calibration, pro player configurations, and weapon combo analyzers.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/bgmi-logo.png",
        width: 800,
        height: 600,
        alt: "BGMI Logo",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-[#07090E] font-sans antialiased text-slate-100">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
