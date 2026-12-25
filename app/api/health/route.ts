import { NextResponse } from "next/server"
import { checkModel, geminiModel } from "@/lib/gemini"

export const dynamic = "force-dynamic"

const CACHE_MS = 5 * 60_000
let cached: { at: number; ai: Awaited<ReturnType<typeof checkModel>> } | undefined

export async function GET() {
  // Cached so that repeated calls do not reach Google each time.
  if (!cached || Date.now() - cached.at > CACHE_MS) cached = { at: Date.now(), ai: await checkModel() }
  return NextResponse.json(
    { ai: cached.ai, model: geminiModel() },
    { status: cached.ai === "ok" ? 200 : 503 },
  )
}
