# MimicAI

MimicAI analyzes reference photos and videos directly in your browser to extract lighting, color grading, aspect ratio, pacing, and keyframes — and generates structured AI recreation prompts ready for tools like ChatGPT, Gemini, Veo, Runway, or Kling.

## Features

- **Photo Studio** — Upload a reference photo (or paste a YouTube link) and a subject photo to extract lighting, contrast, color temperature, palette, and framing, producing four prompt styles (*Exact Match*, *Upgraded Style*, *Creative Twist*, *Clean Editorial*).
- **Video Studio** — Samples keyframes directly in-browser via HTML5 Canvas, estimates frame-to-frame motion and clip duration, classifies video style, and generates shot-by-shot build prompts.
- **Resources & Prompt Library** — Built-in guides and curated prompt inspirations.
- **Privacy-First Client Processing** — Uploaded photos and videos are processed locally in the browser; prompt history is stored in `localStorage`.
- **Optional Dev Middleware** — Includes a local Vite `/api/recreate` endpoint (`server/recreateHandler.js`) with rate limiting and input validation.
- **Optional Google Sign-In** — Supports live Google OAuth via `VITE_GOOGLE_CLIENT_ID`, or local demo sign-in when unset.

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Oxlint** for linting

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

Lint:

```bash
npm run lint
```

## Environment Variables

Copy `.env.example` to `.env` if configuring optional integrations:

- `GEMINI_API_KEY` — optional key placeholder in `.env.example`
- `VITE_GOOGLE_CLIENT_ID` — optional Google Cloud OAuth Client ID for live Google Sign-In

## License

No open-source license has been added yet. Add a `LICENSE` file (such as MIT or Apache-2.0) before distributing or accepting external contributions.
