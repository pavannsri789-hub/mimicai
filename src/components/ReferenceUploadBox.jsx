import { useRef, useState } from 'react';
import {
  Upload,
  Link2,
  Film,
  Image as ImageIcon,
  X,
  Sparkles,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

const PHOTO_TYPES = '.jpg,.jpeg,.png,image/jpeg,image/png';
const VIDEO_TYPES = '.mp4,.mov,.webm,video/mp4,video/quicktime,video/webm';

export default function ReferenceUploadBox({
  mode = 'photo',
  referenceItem,
  referenceAnalysis,
  isAnalyzing,
  onFileSelect,
  onUrlSubmit,
  onClear,
}) {
  const isVideoMode = mode === 'video';
  const acceptedTypes = isVideoMode ? VIDEO_TYPES : PHOTO_TYPES;
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [urlError, setUrlError] = useState('');

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  };

  const handleUrlForm = (e) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        setUrlError('Please enter a valid http:// or https:// URL.');
        return;
      }
      setUrlError('');
      onUrlSubmit(parsed.toString());
      setUrlInput('');
    } catch {
      setUrlError('Please enter a valid URL starting with https:// or http://.');
    }
  };

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-xl shadow-black/20 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/20 text-xs font-semibold text-violet-300">
            1
          </span>
          <div>
            <h2 className="text-sm font-semibold text-white">
              {isVideoMode ? 'Reference Video' : 'Reference Photo'}
            </h2>
            <p className="text-xs text-zinc-400">
              {isVideoMode
                ? 'Upload a viral clip or paste a Reel, TikTok, or Short link'
                : 'Upload the reference photo whose style, pose & lighting you want to recreate'}
            </p>
          </div>
        </div>
        {referenceItem && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-xs text-zinc-400 transition hover:border-zinc-700 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Dropzone or Active Reference Preview */}
      {!referenceItem ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          role="button"
          tabIndex={0}
          aria-label={isVideoMode ? 'Upload reference video' : 'Upload reference photo'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`group flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center transition-all ${
            isDragging
              ? 'border-violet-400 bg-violet-500/10'
              : 'border-zinc-700/80 bg-zinc-950/50 hover:border-violet-500/60 hover:bg-zinc-950/80'
          }`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={acceptedTypes}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onFileSelect(file);
              e.target.value = '';
            }}
            className="hidden"
          />
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-violet-400 transition group-hover:scale-105 group-hover:border-violet-500/40">
            <Upload className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-zinc-200">
            {isVideoMode ? 'Drop reference video here' : 'Drop reference photo here'}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {isVideoMode ? 'Supports MP4, MOV, WEBM' : 'Supports JPG, PNG'}
          </p>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden bg-zinc-950">
            {referenceItem.previewUrl ? (
              referenceItem.mediaType === 'video' ? (
                <video
                  src={referenceItem.previewUrl}
                  controls
                  muted
                  loop
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={referenceItem.previewUrl}
                  alt={referenceItem.title}
                  className="h-full w-full bg-zinc-950 object-contain"
                />
              )
            ) : (
              <div
                className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-4 ${
                  referenceItem.gradient || 'from-violet-600/30 via-zinc-900 to-cyan-500/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                    {referenceItem.mediaType === 'video' ? (
                      <Film className="h-3 w-3 text-violet-300" />
                    ) : (
                      <ImageIcon className="h-3 w-3 text-cyan-300" />
                    )}
                    {referenceItem.sourceType === 'url'
                      ? 'Social Link Extracted'
                      : 'Template Loaded'}
                  </span>
                  {referenceItem.duration && (
                    <span className="rounded-md bg-black/50 px-2 py-0.5 font-mono text-[11px] text-zinc-200">
                      {referenceItem.duration}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-base font-semibold text-white">{referenceItem.title}</p>
                  {referenceItem.sourceUrl && (
                    <p className="mt-0.5 truncate font-mono text-xs text-zinc-300/80">
                      {referenceItem.sourceUrl}
                    </p>
                  )}
                  {referenceItem.description && (
                    <p className="mt-1 line-clamp-2 text-xs text-zinc-300">
                      {referenceItem.description}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* URL Input: YouTube Thumbnail Grabber on Photo Studio, Social Link on Video Studio */}
      <form onSubmit={handleUrlForm} className="mt-3 flex gap-2" noValidate>
        <div className="relative flex-1">
          <Link2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="url"
            value={urlInput}
            onChange={(e) => {
              setUrlInput(e.target.value);
              if (urlError) setUrlError('');
            }}
            aria-invalid={Boolean(urlError)}
            aria-describedby={urlError ? 'reference-url-error' : undefined}
            placeholder={
              isVideoMode
                ? 'Paste Instagram Reel, TikTok, or YouTube Short URL...'
                : 'Paste YouTube link to grab & recreate its thumbnail...'
            }
            className={`w-full rounded-xl border bg-zinc-950/80 py-2 pr-3 pl-9 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none ${
              urlError
                ? 'border-red-500/70 focus:border-red-400'
                : 'border-zinc-800 focus:border-amber-500/70'
            }`}
          />
        </div>
        <button
          type="submit"
          disabled={!urlInput.trim() || isAnalyzing}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/15 px-3.5 py-2 text-xs font-medium text-amber-200 transition hover:bg-amber-500/25 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isAnalyzing ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Sparkles className="h-3.5 w-3.5" />
          )}
          {isVideoMode ? 'Extract' : 'Grab Thumbnail'}
        </button>
      </form>
      {urlError && (
        <p id="reference-url-error" role="alert" className="mt-1.5 text-xs text-red-400">
          {urlError}
        </p>
      )}

      {/* Extracted Style Analysis Status */}
      {isAnalyzing && (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-violet-500/20 bg-violet-500/10 px-3 py-2 text-xs text-violet-200">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          Analyzing color grading, transitions, and pacing...
        </div>
      )}

      {!isAnalyzing && referenceAnalysis && (
        <div className="mt-3 rounded-xl border border-zinc-800/90 bg-zinc-950/70 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Style DNA Extracted
            </span>
            <div className="flex items-center gap-1">
              {referenceAnalysis.colorProfile?.palette?.map((hex) => (
                <span
                  key={hex}
                  title={hex}
                  className="h-3 w-3 rounded-full border border-white/15"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            {referenceAnalysis.summary}
          </p>
          {referenceAnalysis.detectedVideoType && (
            <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1.5 text-[11px] text-cyan-200">
              <span className="font-semibold">Detected Type:</span>
              <span>{referenceAnalysis.detectedVideoType}</span>
            </div>
          )}
          <div className="mt-2 flex flex-wrap gap-1.5">
            {referenceAnalysis.extractedTags?.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[11px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
