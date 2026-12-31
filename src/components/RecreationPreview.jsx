import { useState } from 'react';
import {
  Copy,
  Check,
  CheckCircle2,
  Loader2,
  Sparkles,
  Terminal,
  Film,
  ExternalLink,
  Download,
  Image as ImageIcon,
} from 'lucide-react';

async function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Stitches Reference (Image 1) and User Subject (Image 2) side-by-side
 * into a single labeled PNG blob so users can paste/attach both in 1 click.
 */
async function createImagePairBlob(referenceUrl, subjectUrl) {
  const sources = [
    referenceUrl ? { label: 'IMAGE 1: REFERENCE', url: referenceUrl } : null,
    subjectUrl ? { label: 'IMAGE 2: USER SUBJECT', url: subjectUrl } : null,
  ].filter(Boolean);

  if (!sources.length) return null;

  const loaded = [];
  for (const src of sources) {
    try {
      const img = await loadImage(src.url);
      loaded.push({ label: src.label, img });
    } catch {
      // Skip images that fail to decode
    }
  }
  if (!loaded.length) return null;

  const maxPanelW = 960;
  const maxPanelH = 960;
  const headerH = 52;
  const gap = 24;
  const pad = 24;

  // Size each panel dynamically to the image's exact natural aspect ratio (zero crop!)
  const panels = loaded.map((item) => {
    const iw = item.img.naturalWidth || 720;
    const ih = item.img.naturalHeight || 720;
    const scale = Math.min(1, maxPanelW / iw, maxPanelH / ih);
    return {
      ...item,
      dw: Math.max(1, Math.round(iw * scale)),
      dh: Math.max(1, Math.round(ih * scale)),
    };
  });

  const totalW =
    pad * 2 +
    panels.reduce((sum, p) => sum + p.dw, 0) +
    (panels.length - 1) * gap;
  const maxDh = Math.max(...panels.map((p) => p.dh));
  const totalH = pad * 2 + headerH + maxDh;

  const canvas = document.createElement('canvas');
  canvas.width = totalW;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#14110e';
  ctx.fillRect(0, 0, totalW, totalH);

  let cursorX = pad;
  panels.forEach((panel) => {
    const x = cursorX;
    const y = pad + headerH + Math.round((maxDh - panel.dh) / 2);

    // Label header
    ctx.fillStyle = '#e4e4e7';
    ctx.font = 'bold 20px Inter, system-ui, sans-serif';
    ctx.fillText(panel.label, x + 4, pad + 32);

    // Draw 100% full uncropped image inside rounded rect
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, panel.dw, panel.dh, 14);
    ctx.clip();
    ctx.drawImage(panel.img, x, y, panel.dw, panel.dh);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, panel.dw, panel.dh, 14);
    ctx.stroke();

    cursorX += panel.dw + gap;
  });

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

/**
 * Stitches extracted video keyframes (Shot 1–4) into a single labeled PNG contact sheet
 * so users can copy/attach all reference screenshots in one click.
 */
async function createKeyframeSheetBlob(keyframes, title = 'REFERENCE VIDEO') {
  if (!keyframes?.length) return null;
  const loaded = [];
  for (const kf of keyframes) {
    try {
      const img = await loadImage(kf.dataUrl);
      loaded.push({ ...kf, img });
    } catch {
      // Skip invalid frame
    }
  }
  if (!loaded.length) return null;

  const cols = loaded.length <= 2 ? loaded.length : 2;
  const rows = Math.ceil(loaded.length / cols);
  const cellW = 640;
  const cellH = 360;
  const gap = 16;
  const pad = 24;
  const headerH = 52;
  const totalW = pad * 2 + cols * cellW + (cols - 1) * gap;
  const totalH = pad * 2 + headerH + rows * cellH + (rows - 1) * gap;

  const canvas = document.createElement('canvas');
  canvas.width = totalW;
  canvas.height = totalH;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#14110e';
  ctx.fillRect(0, 0, totalW, totalH);
  ctx.fillStyle = '#f4f4f5';
  ctx.font = 'bold 20px Inter, system-ui, sans-serif';
  ctx.fillText(`KEYFRAMES · ${title}`, pad, pad + 30);

  loaded.forEach((kf, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = pad + col * (cellW + gap);
    const y = pad + headerH + row * (cellH + gap);

    const iw = kf.img.naturalWidth || cellW;
    const ih = kf.img.naturalHeight || cellH;
    const scale = Math.min(cellW / iw, cellH / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = x + (cellW - dw) / 2;
    const dy = y + (cellH - dh) / 2;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, cellW, cellH, 12);
    ctx.clip();
    ctx.fillStyle = '#14110e';
    ctx.fillRect(x, y, cellW, cellH);
    ctx.drawImage(kf.img, dx, dy, dw, dh);
    ctx.restore();

    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.beginPath();
    ctx.roundRect(x + 12, y + cellH - 36, 152, 26, 6);
    ctx.fill();
    ctx.fillStyle = '#f4f4f5';
    ctx.font = '600 14px monospace';
    ctx.fillText(`Shot ${kf.index} · ${kf.timeLabel}`, x + 22, y + cellH - 18);
  });

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}

const STAGES = ['Analyzing reference...', 'Mapping subject...', 'Rendering output...'];

export default function RecreationPreview({
  mode = 'photo',
  previewRef,
  isGenerating,
  progress,
  referenceItem,
  referenceAnalysis,
  result,
}) {
  const isVideoMode = mode === 'video';
  const [copied, setCopied] = useState(false);
  const [copiedImages, setCopiedImages] = useState(false);
  const [launchNotice, setLaunchNotice] = useState('');
  const [selectedOptionId, setSelectedOptionId] = useState(null);

  if (!isGenerating && !result) return null;

  const refImageUrl =
    referenceItem?.previewUrl && referenceItem?.mediaType !== 'video'
      ? referenceItem.previewUrl
      : null;
  const subImageUrl =
    result?.subjectMediaType !== 'video' ? result?.subjectPreviewUrl : null;
  const hasBundleableImage = Boolean(refImageUrl || subImageUrl);

  const options = result?.promptOptions?.length
    ? result.promptOptions
    : result?.generatedPrompt
      ? [{ id: 'exact', label: 'Exact Match', badge: 'Master Prompt', description: '', prompt: result.generatedPrompt }]
      : [];

  const activeOption =
    options.find((opt) => opt.id === selectedOptionId) || options[0] || null;
  const activePrompt = activeOption?.prompt || result?.generatedPrompt || '';

  const keyframes = referenceAnalysis?.keyframes || [];
  const hasKeyframes = isVideoMode && keyframes.length > 0;

  // Enrich the copied text on Video Studio with the reference video source & shot timestamps
  const enrichedPrompt = (() => {
    if (!activePrompt) return '';
    if (!isVideoMode) return activePrompt;
    const refSource =
      referenceItem?.sourceUrl || referenceItem?.title || 'Uploaded Reference Video';
    const shotLine = hasKeyframes
      ? keyframes.map((kf) => `Shot ${kf.index} (${kf.timeLabel})`).join(' · ')
      : '';
    return [
      activePrompt,
      `\n\nReference Video: ${refSource}${referenceAnalysis?.durationLabel ? ` (${referenceAnalysis.durationLabel})` : ''}`,
      shotLine ? `Extracted Keyframes Attached: ${shotLine}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  })();

  const copyPromptText = async () => {
    const textToCopy = enrichedPrompt || activePrompt;
    if (!textToCopy) return false;
    try {
      await navigator.clipboard.writeText(textToCopy);
      return true;
    } catch {
      return false;
    }
  };

  const copyVisualBundle = async () => {
    const blob = hasKeyframes
      ? await createKeyframeSheetBlob(keyframes, referenceItem?.title || 'REFERENCE VIDEO')
      : await createImagePairBlob(refImageUrl, subImageUrl);
    if (!blob) return false;
    try {
      if (window.ClipboardItem && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        return true;
      }
    } catch {
      // Fallback ignored
    }
    return false;
  };

  const copyPromptAndVisuals = async () => {
    const textToCopy = enrichedPrompt || activePrompt;
    if (!textToCopy) return 'none';
    const blob = hasKeyframes
      ? await createKeyframeSheetBlob(keyframes, referenceItem?.title || 'REFERENCE VIDEO')
      : hasBundleableImage
        ? await createImagePairBlob(refImageUrl, subImageUrl)
        : null;
    try {
      if (blob && window.ClipboardItem && navigator.clipboard?.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            'text/plain': new Blob([textToCopy], { type: 'text/plain' }),
            'image/png': blob,
          }),
        ]);
        return 'both';
      }
    } catch {
      // Fall through to text copy
    }
    const textOk = await copyPromptText();
    return textOk ? 'text' : 'failed';
  };

  const handleDownloadKeyframes = async () => {
    const blob = await createKeyframeSheetBlob(keyframes, referenceItem?.title || 'REFERENCE VIDEO');
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mimicai-keyframes-${result?.jobId || 'shots'}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setLaunchNotice('Downloaded all extracted Shot 1–4 keyframe screenshots as one PNG.');
    setTimeout(() => setLaunchNotice(''), 5000);
  };

  const handleDownloadReferenceVideo = () => {
    if (!referenceItem?.previewUrl || referenceItem?.mediaType !== 'video') return;
    const a = document.createElement('a');
    a.href = referenceItem.previewUrl;
    a.download = referenceItem.title || 'reference-video.mp4';
    a.click();
  };

  const handleDownloadBundle = async () => {
    if (hasKeyframes) {
      await handleDownloadKeyframes();
      return;
    }
    const blob = await createImagePairBlob(refImageUrl, subImageUrl);
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mimicai-reference-and-subject-${result?.jobId || 'pair'}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setLaunchNotice('Downloaded combined Reference + Subject image. Attach it in ChatGPT or Gemini.');
    setTimeout(() => setLaunchNotice(''), 5000);
  };

  const handleCopyPrompt = async () => {
    const modeCopied = await copyPromptAndVisuals();
    if (modeCopied === 'failed' || modeCopied === 'none') {
      setCopied(false);
      setLaunchNotice(
        'Clipboard access was blocked. Select the prompt text manually or click "Download .txt".',
      );
      setTimeout(() => setLaunchNotice(''), 5000);
      return;
    }
    setCopied(true);
    setLaunchNotice(
      modeCopied === 'both' && hasKeyframes
        ? 'Copied Video Prompt + Reference Video details + all extracted Keyframe screenshots! Press Ctrl+V to paste.'
        : modeCopied === 'both'
          ? 'Copied Prompt + Reference & Subject images! Press Ctrl+V to paste.'
          : isVideoMode && hasKeyframes
            ? 'Copied Video Prompt + Reference Video details. Use "Copy Keyframes" or "Download Keyframes" for the screenshots.'
            : 'Copied prompt to clipboard.',
    );
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPromptTxt = () => {
    const text = enrichedPrompt || activePrompt;
    if (!text) return;
    const parts = [text];
    if (result?.negativePrompt) {
      parts.push(`\n\nNegative Prompt:\n${result.negativePrompt}`);
    }
    const blob = new Blob([parts.join('')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mimicai-prompt-${result?.jobId || mode}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setLaunchNotice('Downloaded prompt as .txt file.');
    setTimeout(() => setLaunchNotice(''), 4000);
  };

  const handleCopyImages = async () => {
    const ok = await copyVisualBundle();
    if (ok) {
      setCopiedImages(true);
      setLaunchNotice(
        hasKeyframes
          ? 'Copied all extracted Shot 1–4 keyframe screenshots — press Ctrl+V to attach!'
          : 'Copied combined Reference + Subject image — press Ctrl+V in ChatGPT or Gemini to attach both.',
      );
      setTimeout(() => setCopiedImages(false), 2500);
    } else {
      await handleDownloadBundle();
    }
  };

  const handleOpenInChatGPT = async () => {
    if (!activePrompt) return;
    const copiedBoth = hasKeyframes || hasBundleableImage ? await copyVisualBundle() : false;
    if (!copiedBoth) await copyPromptText();
    const textForUrl = enrichedPrompt || activePrompt;
    const url = `https://chatgpt.com/?q=${encodeURIComponent(textForUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setLaunchNotice(
      copiedBoth
        ? hasKeyframes
          ? 'ChatGPT opened with your Video Prompt & Reference info pre-filled AND your extracted keyframe screenshots copied — press Ctrl+V to attach!'
          : 'ChatGPT opened with your prompt pre-filled AND your Reference + Subject image copied — press Ctrl+V to attach both images!'
        : 'ChatGPT opened with your prompt pre-filled.',
    );
    setTimeout(() => setLaunchNotice(''), 6000);
  };

  const handleOpenInGemini = async () => {
    if (!activePrompt) return;
    const copiedMode = await copyPromptAndVisuals();
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
    setLaunchNotice(
      copiedMode === 'both'
        ? hasKeyframes
          ? 'Gemini opened! Your Video Prompt, Reference details & extracted Keyframe screenshots are copied — press Ctrl+V to paste!'
          : 'Gemini opened! Both your Prompt AND Reference + Subject image are copied — press Ctrl+V in Gemini.'
        : 'Gemini opened with your Prompt copied — press Ctrl+V in Gemini. Use "Copy Keyframes" / "Download" below for the screenshots.',
    );
    setTimeout(() => setLaunchNotice(''), 7000);
  };

  const handleCopyForAgent = async (agent) => {
    if (!activePrompt) return;
    const copiedMode = await copyPromptAndVisuals();
    const isAntigravity = agent === 'antigravity';
    const label = isAntigravity ? 'Antigravity' : 'Claude Code';
    setLaunchNotice(
      copiedMode === 'both'
        ? `Copied Video Prompt + Reference info + Keyframe screenshots for ${label} — paste into your ${isAntigravity ? 'Antigravity chat' : 'Claude Code terminal'}!`
        : `Copied Video Prompt + Reference info for ${label} — paste into your ${isAntigravity ? 'Antigravity chat' : 'Claude Code terminal'}.`,
    );
    setTimeout(() => setLaunchNotice(''), 6000);
  };

  return (
    <section
      ref={previewRef}
      className="mt-6 scroll-mt-24 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5 shadow-2xl shadow-black/30 backdrop-blur-sm"
    >
      {isGenerating && (
        <div className="py-6">
          <div className="mx-auto max-w-xl">
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="flex items-center gap-2 text-violet-300">
                <Loader2 className="h-4 w-4 animate-spin" />
                {progress.stage}
              </span>
              <span className="font-mono text-zinc-400">{progress.percent}%</span>
            </div>

            <div
              role="progressbar"
              aria-label="Prompt generation progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress.percent}
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-800"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-300 transition-all duration-300"
                style={{ width: `${progress.percent}%` }}
              />
            </div>

            <p className="mt-2 text-center text-xs text-zinc-400">{progress.detail}</p>

            <div className="mt-5 grid grid-cols-3 gap-2">
              {STAGES.map((stageLabel, idx) => {
                const currentIdx = STAGES.indexOf(progress.stage);
                const done = idx < currentIdx;
                const active = idx === currentIdx;
                return (
                  <div
                    key={stageLabel}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-medium ${
                      done
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                        : active
                          ? 'border-violet-500/40 bg-violet-500/15 text-violet-200'
                          : 'border-zinc-800 bg-zinc-950/60 text-zinc-500'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : active ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-zinc-700" />
                    )}
                    <span className="truncate">
                      {isVideoMode && stageLabel === 'Mapping subject...'
                        ? 'Analyzing keyframes'
                        : stageLabel.replace('...', '')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {!isGenerating && result && (
        <div>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/15 text-violet-300">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">
                  AI Recreation Prompt
                </h3>
                <p className="text-xs text-zinc-400">
                  {result.renderSpecs.engine} ·{' '}
                  {isVideoMode
                    ? 'Ready for Veo, Runway Gen-4, Kling AI, or Sora'
                    : 'Ready for ChatGPT, Gemini, Midjourney, or Flux'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied Prompt
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Prompt
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadPromptTxt}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:border-amber-400/60 hover:bg-amber-500/20"
              >
                <Download className="h-3.5 w-3.5" />
                Download .txt
              </button>

              {hasBundleableImage && (
                <>
                  <button
                    type="button"
                    onClick={handleCopyImages}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-800"
                  >
                    {copiedImages ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied Images
                      </>
                    ) : (
                      <>
                        <ImageIcon className="h-3.5 w-3.5 text-violet-300" />
                        Copy Images
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadBundle}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-800"
                  >
                    <Download className="h-3.5 w-3.5 text-cyan-300" />
                    Download Pair
                  </button>
                </>
              )}

              {isVideoMode ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleCopyForAgent('antigravity')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/15 px-3.5 py-2 text-xs font-semibold text-violet-200 transition hover:border-violet-400/60 hover:bg-violet-500/25"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Copy for Antigravity
                  </button>

                  <button
                    type="button"
                    onClick={() => handleCopyForAgent('claude')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/25"
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    Copy for Claude Code
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleOpenInChatGPT}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-200 transition hover:border-emerald-400/60 hover:bg-emerald-500/25"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open in ChatGPT
                  </button>

                  <button
                    type="button"
                    onClick={handleOpenInGemini}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/25"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Open in Gemini
                  </button>
                </>
              )}
            </div>
          </div>

          {launchNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mb-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200"
            >
              {launchNotice}
            </div>
          )}

          {/* Prompt Suggestions Selector */}
          {options.length > 1 && (
            <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {options.map((opt) => {
                const isSelected = activeOption?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSelectedOptionId(opt.id);
                      setCopied(false);
                    }}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-violet-500/60 bg-violet-500/15 shadow-sm shadow-violet-500/10'
                        : 'border-zinc-800 bg-zinc-950/70 hover:border-zinc-700 hover:bg-zinc-900'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-white">{opt.label}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          isSelected
                            ? 'bg-violet-500/30 text-violet-200'
                            : 'bg-zinc-800 text-zinc-400'
                        }`}
                      >
                        {opt.badge}
                      </span>
                    </div>
                    {opt.description && (
                      <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-zinc-400">
                        {opt.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* Generated Prompt Card */}
          <div className="rounded-xl border border-violet-500/40 bg-zinc-950 p-4 shadow-lg shadow-violet-500/5">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300">
                <Sparkles className="h-3.5 w-3.5" />
                {activeOption?.label || 'Master Prompt'}
              </span>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                Ready to Paste
              </span>
            </div>
            <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-100 select-all sm:text-sm">
              {activePrompt}
            </pre>

            {result.negativePrompt && (
              <div className="mt-3 border-t border-zinc-800/80 pt-3">
                <span className="text-[11px] font-medium text-zinc-400">Negative Prompt: </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {result.negativePrompt}
                </span>
              </div>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {result.appliedPipeline.map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {result.notice && (
            <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200">
              {result.notice}
            </div>
          )}

          {/* Extracted Video Keyframes Strip (Video Studio only) */}
          {isVideoMode && referenceAnalysis?.keyframes?.length > 0 && (
            <div className="mt-4 rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-3.5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200">
                  <Film className="h-3.5 w-3.5 text-violet-400" />
                  Extracted Video Keyframes ({referenceAnalysis.durationLabel})
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopyImages}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-zinc-800"
                  >
                    <Copy className="h-3 w-3 text-violet-300" />
                    Copy Screenshots
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadKeyframes}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-zinc-800"
                  >
                    <Download className="h-3 w-3 text-cyan-300" />
                    Download Sheet
                  </button>
                  {referenceItem?.sourceType === 'file' && referenceItem?.mediaType === 'video' && (
                    <button
                      type="button"
                      onClick={handleDownloadReferenceVideo}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-200 transition hover:bg-zinc-800"
                    >
                      <Film className="h-3 w-3 text-emerald-300" />
                      Download Video
                    </button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {referenceAnalysis.keyframes.map((kf) => (
                  <div
                    key={kf.index}
                    className="relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900"
                  >
                    <img
                      src={kf.dataUrl}
                      alt={`Keyframe ${kf.index} at ${kf.timeLabel}`}
                      className="h-24 w-full bg-zinc-950 object-contain"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[10px] text-zinc-200">
                      Shot {kf.index} · {kf.timeLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Video Recreation Toolkit (Video Studio only) */}
          {isVideoMode && (
            <div className="mt-4 rounded-xl border border-zinc-800/80 bg-zinc-950/60 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-200">
                  Video Recreation Pipeline Tools
                </span>
                <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-300">
                  Antigravity Active
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
                {[
                  'Browser Keyframe Extractor (Live)',
                  'FFmpeg + PySceneDetect',
                  'Librosa Beat Sync',
                  'Target: Veo · Runway · Kling',
                ].map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-zinc-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Compact Reference (& Subject on Photo Studio) Context */}
          <div className={`mt-4 grid grid-cols-1 gap-4 ${isVideoMode ? '' : 'md:grid-cols-2'}`}>
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
              <div className="flex items-center justify-between border-b border-zinc-800/80 px-3.5 py-2">
                <span className="text-xs font-medium text-zinc-300">Reference Style</span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {referenceAnalysis?.colorProfile?.lutName || 'Reference'}
                </span>
              </div>
              <div className="relative flex h-48 items-center justify-center overflow-hidden bg-zinc-950">
                {referenceItem?.previewUrl ? (
                  referenceItem.mediaType === 'video' ? (
                    <video
                      src={referenceItem.previewUrl}
                      muted
                      loop
                      className="h-full w-full bg-zinc-950 object-contain"
                    />
                  ) : (
                    <img
                      src={referenceItem.previewUrl}
                      alt="Reference"
                      className="h-full w-full bg-zinc-950 object-contain"
                    />
                  )
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-4 ${
                      referenceItem?.gradient || 'from-violet-600/30 via-zinc-900 to-cyan-500/20'
                    }`}
                  >
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] text-white">
                      <Film className="h-3 w-3 text-violet-300" />
                      {referenceItem?.title || 'Reference Style'}
                    </span>
                    <p className="text-xs text-zinc-300">
                      {referenceAnalysis?.motionProfile?.cameraMove} ·{' '}
                      {referenceAnalysis?.artStyle?.label}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {!isVideoMode && (
              <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
                <div className="flex items-center justify-between border-b border-zinc-800/80 px-3.5 py-2">
                  <span className="text-xs font-medium text-zinc-300">User Subject</span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {result.subjectPreviewUrl ? result.subjectName : 'Optional (not added)'}
                  </span>
                </div>
                <div className="relative flex h-48 items-center justify-center overflow-hidden bg-zinc-950">
                  {result.subjectPreviewUrl ? (
                    result.subjectMediaType === 'video' ? (
                      <video
                        src={result.subjectPreviewUrl}
                        muted
                        loop
                        className="h-full w-full bg-zinc-950 object-contain"
                      />
                    ) : (
                      <img
                        src={result.subjectPreviewUrl}
                        alt="User Subject"
                        className="h-full w-full bg-zinc-950 object-contain"
                      />
                    )
                  ) : (
                    <p className="px-4 text-center text-xs text-zinc-500">
                      No subject uploaded — prompt generated directly from your reference.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
