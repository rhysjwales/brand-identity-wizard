# Brand Identity Wizard

A guided, five-step tool that helps a small business sketch out a brand identity with the help of AI. It is built with React and TypeScript, styled with Tailwind CSS, and uses the Google Gemini API for suggestions.

## The five steps

1. **Core foundation:** the business name, what it does and who it is for.
2. **Brand personality:** choose the traits that describe the brand.
3. **Brand voice:** describe how the brand should sound.
4. **Brand look:** get AI-suggested colour palettes (light and dark) and Google Fonts pairings based on the answers so far.
5. **Summary:** review the finished brand identity in one place.

If the AI service is unavailable, the look step falls back to sensible default palettes and fonts.

## Project structure

```
App.tsx                 Wizard state and step navigation
index.tsx               React entry point
index.html              HTML shell, Tailwind and fonts
constants.ts            Initial state and step definitions
constants.tsx           Inline SVG icons
types.ts                Shared TypeScript types
components/             One component per phase, plus small UI components
services/geminiService.ts  Gemini API calls for fonts and colour palettes
metadata.json           Original Google AI Studio app metadata
vite.config.ts          Vite config, passes GEMINI_API_KEY to the app
.env.example            Template for local environment variables
```

## Running locally

Requires Node.js 18 or newer.

```bash
npm install
cp .env.example .env.local
# edit .env.local and set GEMINI_API_KEY
npm run dev
```

Then open the local address Vite prints. Without a key, the wizard still runs and the look step uses its fallback suggestions.

Other scripts: `npm run build` creates a production build in `dist/`, `npm run preview` serves it, and `npm run typecheck` runs the TypeScript checker.

## API keys and deployment

The Gemini API key is read from the `GEMINI_API_KEY` environment variable and is never hardcoded. Because this is a browser app, any key supplied at build time ends up in the JavaScript bundle. For a production deployment, API calls should be proxied through a server-side function so the key stays on the server.

## Notes

This started as a Google AI Studio prototype. The tidy-up restored the missing entry script in `index.html` and added a small Vite setup, `.gitignore` and `.env.example`.
