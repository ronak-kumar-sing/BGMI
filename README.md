# BGMI Settings Advisor

A Next.js app that helps Battlegrounds Mobile India (BGMI) players find a sensitivity setup and a weapon combo. This is an unofficial fan project. It is not affiliated with or endorsed by KRAFTON.

**Live site:** https://bgmi-vert.vercel.app

![Home page](docs/screenshots/home.jpg)

## Features

- **AI sensitivity generator.** Google Gemini suggests camera, ADS and gyroscope values from your device, finger layout and play style, and explains them. The API key stays on the server. The answer is checked against a schema, and the app shows an error instead of filling in missing values.
- **Settings advisor.** Starts from one of 20 sample presets and applies fixed rules for your play style and skill level. It shows what changed, gives tips for your phone, and copies the values as text.
- **Weapon combo selector.** Filters 10 combos by map, play style and range, and compares two of them.

| AI generator | Settings advisor |
| --- | --- |
| ![AI generator form](docs/screenshots/ai-form.jpg) | ![Advisor results](docs/screenshots/advisor.jpg) |

![Weapon combo selector](docs/screenshots/combos.jpg)

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Radix UI, Zod, Vitest and Playwright.

## Run it locally

You need Node.js 22.12 or newer and npm. The AI generator also needs a [Gemini API key](https://aistudio.google.com/apikey). The rest of the app works without one.

```bash
git clone https://github.com/ronak-kumar-sing/BGMI.git
cd BGMI
npm ci
cp .env.example .env.local   # then put your key in .env.local
npm run dev
```

Open http://localhost:3000.

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | For the AI generator | Server-side Gemini key, for example `your_gemini_api_key_here` |
| `GEMINI_MODEL` | No | Model to use. Defaults to `gemini-3.8-flash`. |
| `GEMINI_API_BASE` | No | Another address for the Gemini API. The browser tests use it to point at a local stand-in. |

## Check that it works

```bash
npm run lint
npm run typecheck
npm test                                 # unit tests
npm run build
npx playwright install chromium          # first time only
npm run test:e2e                         # browser tests, needs the build above
```

The browser tests use a local stand-in for Gemini, so they need no key and send nothing to Google. To check a real key and model, start the app and open `/api/health`. A working setup answers `{"ai":"ok","model":"..."}` without generating anything.

GitHub Actions runs the same steps on every pull request.

## API

`POST /api/gemini/sensitivity`

```json
{
  "userInfo": {
    "device": "Samsung Galaxy S23 Ultra, 120Hz",
    "playStyle": "balanced",
    "controlSetup": "4-finger",
    "gyroscopeUsage": "always-on",
    "currentSettings": "",
    "gameplayIssues": "",
    "fpsAndPing": "",
    "preferredScopesWeapons": ""
  },
  "promptType": "simple"
}
```

| Field | Allowed values |
| --- | --- |
| `device` | 1 to 120 characters |
| `playStyle` | `aggressive`, `sniper`, `balanced`, `close-range`, `support` |
| `controlSetup` | `2-finger` to `6-finger` |
| `gyroscopeUsage` | `always-on`, `scope-on`, `off` |
| `currentSettings`, `gameplayIssues` | Optional, up to 1000 characters |
| `fpsAndPing` | Optional, up to 100 characters |
| `preferredScopesWeapons` | Optional, up to 300 characters |
| `promptType` | `simple` (default) or `technical` |

A success returns `{ "result": "<explanation>", "settings": { "camera": {}, "ads": {}, "gyro": {}, "gyroAds": {} } }`. The two gyroscope groups are left out when `gyroscopeUsage` is `off`. Errors return `{ "error": "<message>" }` with status 400, 413, 429, 500, 502, 503 or 504.

Each visitor can make 5 requests a minute. The limit is kept in memory, so on serverless hosting it slows abuse but is not a hard quota.

## Project layout

```
app/          pages and API routes
components/   UI
lib/          advisor rules, Gemini client, validation, rate limit
data/         sample presets, device tips, weapon combos
tests/        unit tests (Vitest) and browser tests (Playwright)
```

## Deploy

The live site runs on Vercel. Import the repository, set `GEMINI_API_KEY` as a sensitive environment variable, and deploy.

## Limitations

- The player presets and their codes are samples. The players named have not verified them.
- AI suggestions and advisor rules are starting points. Test them in the training ground.
- Weapon ratings are rough and relative, not game data.

## Author

[Ronak Kumar Singh](https://github.com/ronak-kumar-sing)
