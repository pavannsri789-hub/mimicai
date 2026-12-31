# MimicAI

[![Live Demo](https://img.shields.io/badge/demo-mimic--ai--seven.vercel.app-f59e0b?style=flat-square)](https://mimic-ai-seven.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

MimicAI analyzes reference photos and videos directly in your browser to extract lighting, color grading, aspect ratio, pacing, and keyframes — and generates structured AI recreation prompts ready for tools like ChatGPT, Gemini, Veo, Runway, or Kling.

**Live demo:** [https://mimic-ai-seven.vercel.app](https://mimic-ai-seven.vercel.app)

## How It Works

```mermaid
flowchart LR
    A[Reference Photo / Video / YouTube Link] --> B[Browser Canvas Analysis]
    B --> C[Lighting, Palette, Framing & Keyframes]
    D[Subject Media + Style Controls] --> E[Prompt Builder]
    C --> E
    E --> F[4 Tailored AI Recreation Prompts]
```

Everything runs locally in your browser via HTML5 Canvas and Web APIs — no uploaded photos or videos leave your device.

## Features

- **Photo Studio** — Upload a reference photo (or paste a YouTube link) and a subject photo to extract lighting, contrast, color temperature, palette, and framing, producing four prompt styles (*Exact Match*, *Upgraded Style*, *Creative Twist*, *Clean Editorial*).
- **Video Studio** — Samples keyframes directly in-browser, estimates frame-to-frame motion and clip duration, classifies video style, and generates shot-by-shot build prompts.
- **Resources & Prompt Library** — Built-in guides and curated prompt inspirations.
- **Privacy-First Processing** — Local browser analysis with zero server-side media uploads; prompt history stays in `localStorage`.
- **Optional Dev Middleware** — Includes a local Vite `/api/recreate` endpoint (`server/recreateHandler.js`) with rate limiting and input validation.
- **Optional Google Sign-In** — Supports live Google OAuth via `VITE_GOOGLE_CLIENT_ID`, or local demo sign-in when unset.

## Project Structure

```text
mimicai/
├── public/                 # Static icons and preview galleries
├── server/
│   └── recreateHandler.js  # Optional Vite dev middleware (/api/recreate)
├── src/
│   ├── components/         # Studio UI, upload boxes, previews, resources, auth & legal pages
│   ├── data/               # Built-in prompt libraries and resource guides
│   ├── services/
│   │   └── mimicApi.js     # Client-side Canvas image/video analysis & prompt builders
│   ├── App.jsx             # Studio navigation, state, and history
│   └── main.jsx            # Entry point
├── vercel.json             # Security headers & CSP config
└── vite.config.js          # Vite + Tailwind + local API middleware plugin
```

## Tech Stack

- **React 19** + **Vite 8**
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Oxlint** for linting

## Getting Started

```bash
git clone https://github.com/pavannsri789-hub/mimicai.git
cd mimicai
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

## Roadmap

- Add automated unit tests for pixel analysis and prompt generation
- Improve keyframe sampling and pacing/audio analysis for longer clips
- Add accessibility audits and mobile polish
- Add optional server-side AI backend examples

## Contributing

Issues and pull requests are welcome. Open an issue to report a bug, suggest a prompt template, or propose an improvement.

## License

Licensed under the [MIT License](./LICENSE).
