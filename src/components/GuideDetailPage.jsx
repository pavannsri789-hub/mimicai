import { useState } from 'react';
import { ArrowLeft, Copy, Check, Terminal, Sparkles, CheckCircle2 } from 'lucide-react';

const GUIDE_DETAILS = {
  'install-everything': {
    subtitle: 'One prompt installs every tool needed for animated AI videos.',
    steps: [
      { title: 'Node.js 22+', body: 'Runs JavaScript-based video engines (HyperFrames & Motion Canvas) outside the browser.' },
      { title: 'Python 3.11+', body: 'Runs audio separation, beat tracking, and ML tools (torch, librosa, demucs).' },
      { title: 'Google Chrome', body: 'Captures HTML/Canvas video frames cleanly in headless mode.' },
      { title: 'FFmpeg', body: 'Stitches captured frames and audio tracks into the final MP4.' },
      { title: 'Whisper (whisper-cli)', body: 'Generates word-level timestamps for captions and Hindi/English lyric sync.' },
      { title: 'HyperFrames & Motion Canvas', body: 'HTML-to-MP4 engine and programmatic animation desk for reels and explainers.' },
    ],
  },
  'skills-start-here': {
    subtitle: 'Set up reusable .claude/skills/<name>/SKILL.md recipes once.',
    steps: [
      { title: 'Create .claude/skills Folder', body: 'Every skill lives in its own folder with a SKILL.md describing when and how to run it.' },
      { title: 'Add One Skill Per Message', body: 'Paste a skill prompt, let your agent save it and test it once on a short clip.' },
      { title: 'Invoke With /<skill-name>', body: 'For every future video, put your file in the folder and type /<skill-name> with your file.' },
    ],
  },
  'make-videos-with-muse': {
    subtitle: 'Plan first, approve the artifact, then render consistent lyric videos or documentaries.',
    steps: [
      { title: 'Start a Fresh Chat', body: 'Use one new chat per video so previous styles never bleed into the new project.' },
      { title: 'Upload MP3 & Paste Lyrics', body: 'Attach your song audio and full lyrics in the same message.' },
      { title: 'Request the Plan Artifact', body: 'Ask for mood, character sheets, art style lock, and shot-by-shot scene map before rendering.' },
      { title: 'Lock Characters & Render in Batches', body: 'Approve front/side/close-up character sheets first, then generate 4 scenes at a time.' },
      { title: 'Export Final Zip', body: 'Sync scenes to the song, export 1080×1920, and download final video + raw clips.' },
    ],
  },
  'muse-setup': {
    subtitle: 'Step-by-step setup on Mac & Windows plus the region-block reset order.',
    steps: [
      { title: 'Create a Dedicated Chrome Profile', body: 'Open Chrome → profile picture → Add → name it Muse.' },
      { title: 'Open muse.ai & Sign Up', body: 'Use a fresh email. In India try without a VPN first.' },
      { title: 'If Region-Blocked: Turn VPN Off', body: 'Disconnect VPN before resetting the account.' },
      { title: 'Reset Muse & Log Out', body: 'Settings → Data controls → Reset Muse, then Settings → Log out.' },
      { title: 'Reconnect VPN (USA) & Log In', body: 'Wait until connected, log back in with the same email, and retry.' },
    ],
  },
  'claude-code-free': {
    subtitle: 'Testing Claude Code without a paid subscription (dummy practice projects only).',
    steps: [
      { title: 'Install Claude Code', body: 'Run irm https://claude.ai/install.ps1 | iex (Windows) or curl install script (Mac/Linux).' },
      { title: 'Create a Practice Key', body: 'Never use this setup for client code, passwords, .env secrets, or personal files.' },
      { title: 'Set Session Env Vars', body: 'Export ANTHROPIC_AUTH_TOKEN, BASE_URL, and MODEL in a fresh empty terminal folder.' },
    ],
  },
  'codex-free-plan': {
    subtitle: 'Make animated lyric videos on the free ChatGPT Codex desktop plan.',
    steps: [
      { title: 'Install Codex Desktop App', body: 'Download the ChatGPT desktop app, sign in, and open the Work tab.' },
      { title: 'Pick an Empty Folder', body: 'Choose a fresh folder per video so old files are not reused.' },
      { title: 'Run the Setup Prompt Once', body: 'Installs HyperFrames, FFmpeg, Python tools, and Whisper.' },
      { title: 'Preview 3 Frames First', body: 'Fix visuals on 3 still frames before spending tokens on the full render.' },
    ],
  },
  '12-free-github-repos': {
    subtitle: 'Turn any AI coding agent into a full local video editor.',
    steps: [
      { title: 'Get + Hear', body: 'yt-dlp (downloads), Whisper (transcripts), WhisperX (word-level karaoke timestamps).' },
      { title: 'Cut & Reframe', body: 'FFmpeg Skill (41 tools), Ghost Editor (talking-head reels), Claude Shorts (vertical clips).' },
      { title: 'Animate', body: 'HyperFrames (HTML→MP4), Remotion (React video), Motion Skills (56 kinetic graphics).' },
      { title: 'Finish', body: 'Three.js Skills (3D scenes), Video Toolkit (voice/music), Awesome Video Skills (directory).' },
    ],
  },
  'which-ai-for-which-job': {
    subtitle: 'Pick the right AI tool for each part of your creative workflow.',
    steps: [
      { title: 'Edit Videos With Code', body: 'Claude Code or Antigravity for captions, lyric videos, and motion graphics.' },
      { title: 'AI Video Clips', body: 'Google Flow or Muse for animated B-roll and story clips.' },
      { title: 'Images & Photo Edits', body: 'Gemini / Nano Banana using structured JSON prompts that preserve facial identity.' },
      { title: 'Hindi / Hinglish Voiceover', body: 'ElevenLabs v3 (write in Devanagari, spell numbers out as words).' },
      { title: 'Free Learning Stack', body: 'Claude free, Gemini free, and Codex free plan to practice before upgrading.' },
    ],
  },
};

export default function GuideDetailPage({ guide, onBack }) {
  const [copied, setCopied] = useState(false);
  const details = GUIDE_DETAILS[guide.id] || {
    subtitle: guide.description,
    steps: [],
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(guide.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Resources
      </button>

      {/* Hero Header */}
      <section className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6 shadow-xl shadow-black/20">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
          <Sparkles className="h-3 w-3" />
          {guide.badge}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {guide.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
          {details.subtitle}
        </p>
      </section>

      {/* Step-by-Step Breakdown */}
      {details.steps.length > 0 && (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {details.steps.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-emerald-400">
                  STEP {String(idx + 1).padStart(2, '0')}
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-zinc-600" />
              </div>
              <h2 className="text-sm font-semibold text-white">{step.title}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{step.body}</p>
            </div>
          ))}
        </section>
      )}

      {/* Copyable Prompt / Commands */}
      {guide.id !== 'which-ai-for-which-job' && (
        <section className="rounded-2xl border border-violet-500/40 bg-zinc-950 p-5 shadow-lg shadow-violet-500/5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-violet-300" />
              <h2 className="text-sm font-semibold text-white">Copy-Paste Prompt / Commands</h2>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Prompt
                </>
              )}
            </button>
          </div>
          <pre className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 font-mono text-xs leading-relaxed text-zinc-100 select-all">
            {guide.prompt}
          </pre>
        </section>
      )}
    </div>
  );
}
