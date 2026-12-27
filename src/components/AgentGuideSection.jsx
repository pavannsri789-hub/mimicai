import { useState } from 'react';
import { Copy, Check, Terminal, Sparkles, Rocket } from 'lucide-react';

const ANTIGRAVITY_STEPS = [
  {
    step: '01',
    title: 'Download & Sign In',
    body: 'Install Google Antigravity on your computer and sign in with your Google account to unlock the AI workspace.',
    cmd: 'antigravity.google',
  },
  {
    step: '02',
    title: 'Create a Media Folder',
    body: 'Make an empty folder for your AI image or video project (e.g. my-video-project) and set it as your Active Workspace.',
    cmd: 'mkdir my-ai-studio',
  },
  {
    step: '03',
    title: 'Drop Reference & Prompt',
    body: 'Attach your reference photo/video and your subject media in chat, then paste the Recreation Prompt generated above.',
    cmd: 'Copy Prompt → Paste in Chat',
  },
  {
    step: '04',
    title: 'Generate or Automate',
    body: 'Ask Antigravity to refine shot-by-shot prompts, connect FFmpeg/Remotion for edits, or wire your preferred AI generator API.',
    cmd: 'Install FFmpeg / Remotion / SDKs',
  },
];

const CLAUDE_CODE_STEPS = [
  {
    step: '01',
    title: 'Install Node.js (v18+)',
    body: 'Download Node.js from nodejs.org and verify it works in your terminal so you can install Claude Code and media tools.',
    cmd: 'node -v',
  },
  {
    step: '02',
    title: 'Install & Launch Claude Code',
    body: 'Install Claude Code globally using npm, open a terminal inside your project folder, and sign in when prompted.',
    cmd: 'npm install -g @anthropic-ai/claude-code && claude',
  },
  {
    step: '03',
    title: 'Connect Media Tools / APIs',
    body: 'Ask Claude Code to install FFmpeg, PySceneDetect, or connect your Veo, Runway, or Kling API key inside a .env file.',
    cmd: 'ffmpeg -version',
  },
  {
    step: '04',
    title: 'Run Your Recreation Prompt',
    body: 'Paste the prompt from above into Claude Code to generate shot lists, build automated video/image scripts, or batch-process clips.',
    cmd: 'Paste prompt & run pipeline',
  },
];

const VIDEO_TOOLKIT = [
  {
    name: 'Python 3.12 + Audio Stack',
    category: 'Audio & Backend',
    purpose: 'Vocal-band onset envelopes, TTS, and API automation (numpy, soundfile, edge-tts, kokoro-onnx, onnxruntime, fastapi, uvicorn, pydantic, httpx, requests).',
    cmd: 'pip install numpy soundfile edge-tts kokoro-onnx onnxruntime fastapi uvicorn pydantic httpx requests',
  },
  {
    name: 'Node.js + HyperFrames',
    category: 'Video Rendering',
    purpose: 'Global CLI to scaffold, check frames, preview, and render HTML/Canvas videos plus omniroute.',
    cmd: 'npm install -g hyperframes omniroute',
  },
  {
    name: 'FFmpeg & FFprobe',
    category: 'Core Media Engine',
    purpose: 'Cutting, stream probing, delogo watermark healing, image2pipe MP4 muxing, and 2-pass <20MB encoding.',
    cmd: 'winget install Gyan.FFmpeg',
  },
  {
    name: 'yt-dlp',
    category: 'Audio Extraction',
    purpose: 'Fast audio and reference media extraction from YouTube and supported URLs.',
    cmd: 'pip install yt-dlp',
  },
  {
    name: 'whisper-cli + Models',
    category: 'Transcription & Sync',
    purpose: 'Bundled with HyperFrames for word-level transcription (ggml-small.bin, ggml-small.en.bin).',
    cmd: 'whisper-cli --help',
  },
  {
    name: 'Chrome / Edge + puppeteer-core',
    category: 'Canvas Capture',
    purpose: 'Headless browser frame rendering for HTML5 <canvas> and motion-graphic pipelines.',
    cmd: 'npm install puppeteer-core',
  },
  {
    name: 'Remotion',
    category: 'React Video',
    purpose: 'Programmatic React compositions, kinetic typography, and deterministic frame rendering.',
    cmd: 'npx create-video@latest',
  },
  {
    name: 'Google Flow',
    category: 'Animated Clips',
    purpose: 'Frames-to-video clip generation for animated scenes and transitions (flow.google.com).',
    cmd: 'https://flow.google.com',
  },
];

export default function AgentGuideSection({ mode = 'photo' }) {
  const [activeTab, setActiveTab] = useState('antigravity');
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [copiedAllInOne, setCopiedAllInOne] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState('');
  const isVideo = mode === 'video';

  const allInOnePrompt = isVideo
    ? `Please set up my complete local video creation toolkit in this workspace automatically. Step by step:\n1. Check my OS and verify whether Python 3.12+, Node.js (v18+), Git, FFmpeg & FFprobe (full build), and Google Chrome or Microsoft Edge are installed. Install any missing tools (use winget on Windows, brew on macOS, or apt on Linux).\n2. Install global npm packages: npm install -g hyperframes omniroute (includes whisper-cli for ggml-small.bin / ggml-small.en.bin transcription).\n3. Install Python packages: pip install numpy soundfile edge-tts kokoro-onnx onnxruntime fastapi uvicorn pydantic httpx requests yt-dlp.\n4. Set up puppeteer-core for headless HTML5 <canvas> rendering and offer to scaffold a Remotion project (npx create-video@latest) if needed.\n5. Verify every tool works (python --version, node -v, ffmpeg -version, ffprobe -version, yt-dlp --version, whisper-cli --help).\n6. Create clean project folders: reference_videos/, subject_media/, extracted_frames/, assets_cache/, and outputs/.\nReport back with a short checklist of what is installed and ready.`
    : `Please set up my local AI photo recreation workspace automatically:\n1. Check my OS and verify Node.js (v18+) and Git are installed (install if missing).\n2. Create clean folders: reference_photos/, subject_photos/, and outputs/.\n3. Report back with a short checklist confirming my workspace is ready for image recreation prompts.`;

  const handleCopyAllInOne = async () => {
    try {
      await navigator.clipboard.writeText(allInOnePrompt);
      setCopiedAllInOne(true);
      setTimeout(() => setCopiedAllInOne(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const stepsToRender = activeTab === 'antigravity' ? ANTIGRAVITY_STEPS : CLAUDE_CODE_STEPS;

  const starterBrief = isVideo
    ? 'Help me set up a video recreation workflow in this folder. Check if FFmpeg and Python are installed, help me organize my reference video and subject clips, and refine my shot-by-shot video generation prompt for Veo, Runway, or Kling.'
    : 'Help me set up an image recreation workflow in this folder. Organize my reference photo and subject photo, refine my photo recreation prompt for ChatGPT/Gemini/Midjourney, and add any helper scripts I need.';

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(starterBrief);
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleCopyCmd = async (cmd) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(''), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section className="mt-10 rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-xl shadow-black/20 backdrop-blur-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
            <Rocket className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">
              First-Time Setup: {activeTab === 'antigravity' ? 'Google Antigravity' : 'Claude Code'}
            </h2>
            <p className="text-xs text-zinc-400">
              Quick setup guide for first-time AI {isVideo ? 'video' : 'image'} creators
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-950 p-0.5">
            <button
              type="button"
              onClick={() => setActiveTab('antigravity')}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                activeTab === 'antigravity'
                  ? 'bg-violet-500 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Antigravity
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('claude')}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold transition ${
                activeTab === 'claude'
                  ? 'bg-cyan-500 text-zinc-950'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Claude Code
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
          >
            {copiedBrief ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Copied Starter Brief
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-violet-300" />
                Copy Starter Brief
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stepsToRender.map((item) => (
          <div
            key={item.step}
            className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/70 p-3.5"
          >
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-violet-400">
                  STEP {item.step}
                </span>
                {activeTab === 'antigravity' ? (
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                ) : (
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                )}
              </div>
              <h3 className="text-xs font-semibold text-white">{item.title}</h3>
              <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">{item.body}</p>
            </div>

            {item.cmd && (
              <button
                type="button"
                onClick={() => handleCopyCmd(item.cmd)}
                className="mt-3 flex w-full items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5 text-left font-mono text-[10px] text-emerald-300 transition hover:border-zinc-700"
              >
                <span className="truncate">{item.cmd}</span>
                {copiedCmd === item.cmd ? (
                  <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0 text-zinc-500" />
                )}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* All-in-One Copy Setup Prompt for Antigravity / Claude Code */}
      <div className="mt-5 rounded-xl border border-violet-500/40 bg-zinc-950/90 p-4 shadow-lg shadow-violet-500/5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="flex items-center gap-1.5 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" />
              All-in-One Setup Prompt (Paste into Antigravity or Claude Code)
            </h3>
            <p className="text-[11px] text-zinc-400">
              One copy-paste prompt that installs & verifies all essential {isVideo ? 'video' : 'photo'} tools automatically
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyAllInOne}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-md shadow-violet-500/20 transition hover:brightness-110"
          >
            {copiedAllInOne ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied Setup Prompt!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Full Setup Prompt
              </>
            )}
          </button>
        </div>
        <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap rounded-lg border border-zinc-800/90 bg-zinc-900/70 p-3 font-mono text-[11px] leading-relaxed text-zinc-200 select-all">
          {allInOnePrompt}
        </pre>
      </div>

      {/* Essential Tools Checklist (Video Studio) */}
      {isVideo && (
        <div className="mt-5 border-t border-zinc-800/80 pt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-semibold text-white">
                Essential Tools to Create Videos on Antigravity or Claude Code
              </h3>
              <p className="text-[11px] text-zinc-400">
                Click any command below to copy and run it in your terminal or ask your agent to install it
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {VIDEO_TOOLKIT.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col justify-between rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-100">{tool.name}</span>
                    <span className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                      {tool.category}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-400">{tool.purpose}</p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyCmd(tool.cmd)}
                  className="mt-2.5 flex w-full items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-zinc-900/90 px-2.5 py-1.5 text-left font-mono text-[10px] text-cyan-300 transition hover:border-zinc-700"
                >
                  <span className="truncate">{tool.cmd}</span>
                  {copiedCmd === tool.cmd ? (
                    <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3 shrink-0 text-zinc-500" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
