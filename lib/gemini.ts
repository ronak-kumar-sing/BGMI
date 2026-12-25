// Server-only client for the Gemini generateContent REST API.

const DEFAULT_MODEL = "gemini-3.8-flash"
const DEFAULT_API_BASE = "https://generativelanguage.googleapis.com/v1beta"
const TIMEOUT_MS = 45_000

export const geminiModel = () => process.env.GEMINI_MODEL || DEFAULT_MODEL
const apiBase = () => process.env.GEMINI_API_BASE || DEFAULT_API_BASE

/** An error whose message is safe to show to the user. */
export class AiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
  }
}

interface GenerateContentResponse {
  candidates?: { finishReason?: string; content?: { parts?: { text?: string; thought?: boolean }[] } }[]
  promptFeedback?: { blockReason?: string }
}

/** Sends one prompt and returns the parsed JSON answer. The caller validates its shape. */
export async function generateJson(system: string, prompt: string, schema: object): Promise<unknown> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) throw new AiError(503, "The AI generator is not set up on this server.")

  let response: Response
  try {
    response = await fetch(`${apiBase()}/models/${geminiModel()}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          maxOutputTokens: 8192,
          thinkingConfig: { thinkingLevel: "LOW" },
          responseFormat: { text: { mimeType: "APPLICATION_JSON", schema } },
        },
      }),
    })
  } catch (error) {
    console.error("Could not reach Gemini:", error)
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new AiError(504, "The AI took too long to answer. Please try again.")
    }
    throw new AiError(502, "Could not reach the AI service. Please try again.")
  }

  if (!response.ok) {
    console.error("Gemini request failed:", response.status, (await response.text()).slice(0, 500))
    if (response.status === 429) {
      throw new AiError(429, "The AI service is busy. Please try again in a minute.")
    }
    throw new AiError(502, "The AI service could not handle the request.")
  }

  const data = (await response.json()) as GenerateContentResponse
  const candidate = data.candidates?.[0]
  const text = candidate?.content?.parts
    ?.filter((part) => !part.thought)
    .map((part) => part.text ?? "")
    .join("")

  try {
    if (text) return JSON.parse(text)
  } catch {
    // Falls through to the error below, for example when the answer was cut off.
  }
  console.error("Unusable Gemini answer:", candidate?.finishReason, data.promptFeedback?.blockReason)
  throw new AiError(502, "The AI returned an unusable answer. Please try again.")
}

/** Checks that the key works and the model still exists, without spending tokens. */
export async function checkModel(): Promise<"ok" | "not-configured" | "unavailable"> {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) return "not-configured"
  try {
    const response = await fetch(`${apiBase()}/models/${geminiModel()}`, {
      headers: { "x-goog-api-key": apiKey },
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    })
    if (response.ok) return "ok"
    console.error("Gemini model check failed:", response.status)
  } catch (error) {
    console.error("Gemini model check failed:", error)
  }
  return "unavailable"
}
