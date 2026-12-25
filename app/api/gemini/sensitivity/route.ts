import { NextResponse } from "next/server"
import { z } from "zod"
import { AiError, generateJson } from "@/lib/gemini"
import { takeToken } from "@/lib/rate-limit"
import { SYSTEM_INSTRUCTION, buildPrompt, modelReplySchema, sensitivityRequestSchema } from "@/lib/sensitivity"

export const maxDuration = 60

const MAX_BODY_CHARS = 10_000

const fail = (status: number, error: string, headers?: HeadersInit) =>
  NextResponse.json({ error }, { status, headers })

export async function POST(request: Request) {
  const client = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"
  const retryAfter = takeToken(client)
  if (retryAfter) {
    return fail(429, "Too many requests. Please wait a minute and try again.", { "Retry-After": String(retryAfter) })
  }

  const raw = await request.text()
  if (raw.length > MAX_BODY_CHARS) return fail(413, "The request is too large.")

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return fail(400, "The request body must be JSON.")
  }

  const input = sensitivityRequestSchema.safeParse(body)
  if (!input.success) {
    const fields = input.error.issues.map((issue) => issue.path.join(".") || "body")
    return fail(400, `Please check these fields: ${fields.join(", ")}`)
  }

  const replySchema = modelReplySchema(input.data.userInfo.gyroscopeUsage !== "off")
  // Gemini takes plain JSON Schema, without the "$schema" header.
  const { $schema: _, ...jsonSchema } = z.toJSONSchema(replySchema)

  try {
    const reply = replySchema.safeParse(
      await generateJson(SYSTEM_INSTRUCTION, buildPrompt(input.data), jsonSchema),
    )
    if (!reply.success) {
      console.error("Gemini answer did not match the schema:", reply.error.issues.slice(0, 5))
      return fail(502, "The AI returned an unusable answer. Please try again.")
    }
    const { explanation, ...settings } = reply.data
    return NextResponse.json({ result: explanation, settings })
  } catch (error) {
    if (error instanceof AiError) return fail(error.status, error.message)
    console.error("Sensitivity generation failed:", error)
    return fail(500, "Something went wrong. Please try again.")
  }
}
