# MimicAI

[![Live Demo](https://img.shields.io/badge/demo-mimic--ai--seven.vercel.app-f59e0b?style=flat-square)](https://mimic-ai-seven.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite 8](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

MimicAI analyzes reference photos and videos directly in your browser to extract lighting, color grading, aspect ratio, pacing, and keyframes — and generates structured AI recreation prompts ready for tools like ChatGPT, Gemini, Veo, Runway, or Kling.

**Live demo:** [https://mimic-ai-seven.vercel.app](https://mimic-ai-seven.vercel.app)

## Features

- **Photo Studio** — Upload a reference photo (or paste a YouTube link) and a subject photo to extract lighting, contrast, color temperature, palette, and framing, producing four prompt styles (*Exact Match*, *Upgraded Style*, *Creative Twist*, *Clean Editorial*).
- **Video Studio** — Samples keyframes directly in-browser via HTML5 Canvas, estimates frame-to-frame motion and clip duration, classifies video style, and generates shot-by-shot build prompts.
- **Resources & Prompt Library** — Built-in guides and curated prompt inspirations.
- **Privacy-First Client Processing** — Uploaded photos and videos are processed locally in the browser with no server-side media uploads; prompt history is stored in `localStorage`.
- **Optional Dev Middleware** — Includes a local Vite `/api/recreate` endpoint (`server/recreateHandler.js`) with rate limiting and input validation.
- **Optional Google Sign-In** — Supports live Google OAuth via `VITE_GOOGLE_CLIENT_ID`, or local demo sign-in when unset.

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

## Contributing

Issues and pull requests are welcome. Feel free to open an issue describing a bug, prompt template idea, or UI improvement.

## License

Licensed under the [MIT License](./LICENSE).
