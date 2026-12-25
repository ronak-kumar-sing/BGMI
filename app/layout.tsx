import type React from "react"
import type { Metadata } from "next"
import "@/app/globals.css"
import { ThemeProvider } from "@/components/theme-provider"

export const metadata: Metadata = {
  metadataBase: new URL("https://bgmi-vert.vercel.app"),
  title: "BGMI Settings Advisor | Unofficial fan project",
  description:
    "Unofficial BGMI fan project. Generate a sensitivity setup with Google Gemini, adjust a sample preset to your play style, and pick a weapon combo.",
  keywords: ["BGMI", "Battlegrounds Mobile India", "BGMI sensitivity", "AI sensitivity generator", "BGMI gun combo"],
  openGraph: {
    title: "BGMI Settings Advisor",
    description: "Sensitivity setups and weapon combos for BGMI. Unofficial fan project.",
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
