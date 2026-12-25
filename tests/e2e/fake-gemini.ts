import { createServer } from "node:http"

import { FAKE_GEMINI_PORT } from "../../playwright.config"
import { modelReply } from "../model-reply"

/** A prompt containing this text makes the stand-in fail, as an outage would. */
export const FAIL_MARKER = "FAIL-THIS-REQUEST"

export default async function startFakeGemini() {
  const server = createServer((request, response) => {
    let body = ""
    request.on("data", (chunk) => (body += chunk))
    request.on("end", () => {
      response.setHeader("Content-Type", "application/json")

      // The model check used by /api/health.
      if (request.method === "GET") return response.end("{}")

      if (body.includes(FAIL_MARKER)) {
        response.statusCode = 500
        return response.end("{}")
      }

      const prompt: string = JSON.parse(body).contents[0].parts[0].text
      const reply = modelReply(!prompt.includes('"gyroscopeUsage": "off"'))
      response.end(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] }))
    })
  })

  await new Promise<void>((resolve) => server.listen(FAKE_GEMINI_PORT, "127.0.0.1", resolve))
  return () => new Promise<void>((resolve) => server.close(() => resolve()))
}
