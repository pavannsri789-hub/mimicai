import { Palette, Video, Music2, Wand2, Sparkles, SlidersHorizontal } from 'lucide-react';

const PHOTO_CONTROL_ITEMS = [
  {
    key: 'colorGrading',
    label: 'Color Grading & Lighting',
    description: 'Copy color palette, contrast curve, and mood light',
    icon: Palette,
    accent: 'text-amber-400',
  },
  {
    key: 'cameraMotion',
    label: 'Framing & Lens Depth',
    description: 'Match camera angle, crop ratio, and bokeh depth',
    icon: Video,
    accent: 'text-violet-400',
  },
  {
    key: 'beatSync',
    label: 'Pose & Composition',
    description: 'Mirror subject placement, pose, and negative space',
    icon: Music2,
    accent: 'text-cyan-400',
  },
  {
    key: 'artStyle',
    label: 'Art Style / Texture',
    description: 'Apply film grain, halation, paper, or studio finish',
    icon: Wand2,
    accent: 'text-rose-400',
  },
];

const VIDEO_CONTROL_ITEMS = [
  {
    key: 'colorGrading',
    label: 'Color Grading & Lighting',
    description: 'Copy LUTs, contrast curve, and highlight tint',
    icon: Palette,
    accent: 'text-amber-400',
  },
  {
    key: 'cameraMotion',
    label: 'Camera Motion & Transitions',
    description: 'Match zoom ramps, whip pans, and parallax',
    icon: Video,
    accent: 'text-violet-400',
  },
  {
    key: 'beatSync',
    label: 'Beat Sync & Pacing',
    description: 'Align cuts and kinetic hits to reference BPM',
    icon: Music2,
    accent: 'text-cyan-400',
  },
  {
    key: 'artStyle',
    label: 'Art Style / Filter',
    description: 'Apply film grain, halation, paper, or CRT texture',
    icon: Wand2,
    accent: 'text-rose-400',
  },
];

const QUICK_PROMPTS = [
  'Keep natural skin tones',
  'Add subtle 35mm film grain',
  'Lock 9:16 vertical framing',
  'Boost neon rim highlights',
];

const VIDEO_TYPES = [
  'Auto-Detect',
  'Viral Reel / Short',
  'Lyric / Music Video',
  'Motion Graphic Explainer',
  'Cinematic Edit / B-Roll',
  'Talking-Head / Podcast Clip',
];

export default function StyleControlsPanel({
  mode = 'photo',
  videoType = 'Auto-Detect',
  onVideoTypeChange,
  styleControls,
  onToggleControl,
  customPrompt,
  onPromptChange,
  canGenerate,
  isGenerating,
  onGenerate,
}) {
  const isVideoMode = mode === 'video';
  const appendPromptChip = (chip) => {
    const trimmed = customPrompt.trim();
    if (trimmed.toLowerCase().includes(chip.toLowerCase())) return;
    onPromptChange(trimmed ? `${trimmed}, ${chip}` : chip);
  };

  return (
    <div className="mt-5 rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-xl shadow-black/20 backdrop-blur-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-white">Style Controls & Prompt Tweaks</h3>
        </div>
        <span className="text-xs text-zinc-500">
          Choose which attributes to transfer from the reference
        </span>
      </div>

      {/* Video Type Selector (Video Studio only) */}
      {isVideoMode && (
        <div className="mb-4">
          <p className="mb-2 text-xs font-medium text-zinc-300">Video Type</p>
          <div className="flex flex-wrap gap-1.5">
            {VIDEO_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => onVideoTypeChange?.(type)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  videoType === type
                    ? 'bg-cyan-500 text-zinc-950 shadow-sm shadow-cyan-500/20'
                    : 'border border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4 Toggle Switches */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {(isVideoMode ? VIDEO_CONTROL_ITEMS : PHOTO_CONTROL_ITEMS).map((item) => {
          const Icon = item.icon;
          const enabled = Boolean(styleControls[item.key]);
          return (
            <button
              key={item.key}
              type="button"
              role="switch"
              aria-checked={enabled}
              onClick={() => onToggleControl(item.key)}
              className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                enabled
                  ? 'border-violet-500/40 bg-violet-500/10 shadow-inner shadow-violet-500/5'
                  : 'border-zinc-800 bg-zinc-950/50 hover:border-zinc-700'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${enabled ? item.accent : 'text-zinc-500'}`} />
                  <span className="text-xs font-semibold text-zinc-100">{item.label}</span>
                </div>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    enabled ? 'bg-violet-500' : 'bg-zinc-700'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      enabled ? 'translate-x-4.5' : 'translate-x-1'
                    }`}
                  />
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-zinc-400">{item.description}</p>
            </button>
          );
        })}
      </div>

      {/* Custom Instructions + Generate CTA */}
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="custom-instructions" className="text-xs font-medium text-zinc-300">
              Custom Instructions (Optional)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => appendPromptChip(chip)}
                  className="rounded-md border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 text-[11px] text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-200"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>
          <textarea
            id="custom-instructions"
            rows={2}
            value={customPrompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder={
              isVideoMode
                ? 'e.g., Keep the teal shadows, slow dolly push-in, and sync transitions to the beat drop...'
                : 'e.g., Keep my subject centered, preserve exact facial features, and match the warm sunset glow...'
            }
            className="w-full resize-none rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500/70 focus:outline-none"
          />
        </div>

        <div className="lg:col-span-4">
          <button
            type="button"
            disabled={!canGenerate || isGenerating}
            onClick={onGenerate}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
            {isGenerating
              ? 'Building Prompt...'
              : isVideoMode
                ? 'Generate Prompt'
                : 'Generate Recreation Prompt'}
          </button>
          {!canGenerate && (
            <p className="mt-1.5 text-center text-[11px] text-zinc-500">
              {isVideoMode
                ? 'Add a Reference Video or link to generate your prompt'
                : 'Add both a Reference Photo and a Subject Photo to generate'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
