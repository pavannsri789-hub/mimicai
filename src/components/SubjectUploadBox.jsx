import { useRef, useState } from 'react';
import { UploadCloud, UserCheck, X, Sparkles, Image as ImageIcon, Film } from 'lucide-react';

const PHOTO_TYPES = '.jpg,.jpeg,.png,image/jpeg,image/png';
const VIDEO_AND_PHOTO_TYPES = '.mp4,.mov,.webm,.jpg,.jpeg,.png,video/mp4,video/quicktime,video/webm,image/jpeg,image/png';

/**
 * Generates a crisp SVG data URL sample subject so users can test the pipeline immediately.
 */
function createSampleSubjectDataUrl() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="720" height="900" viewBox="0 0 720 900">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1e1b4b"/>
          <stop offset="50%" stop-color="#312e81"/>
          <stop offset="100%" stop-color="#0f172a"/>
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="38%" r="45%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="720" height="900" fill="url(#bg)"/>
      <rect width="720" height="900" fill="url(#glow)"/>
      <circle cx="360" cy="310" r="115" fill="#e2e8f0" opacity="0.92"/>
      <path d="M180 760 C180 560 540 560 540 760 Z" fill="#cbd5e1" opacity="0.88"/>
      <text x="360" y="840" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="24" letter-spacing="4">SAMPLE SUBJECT</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export default function SubjectUploadBox({ mode = 'photo', subjectMedia, onFileSelect, onUseSample, onClear }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const isVideoMode = mode === 'video';
  const acceptedTypes = isVideoMode ? VIDEO_AND_PHOTO_TYPES : PHOTO_TYPES;

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-xl shadow-black/20 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-semibold text-cyan-300">
            2
          </span>
          <div>
            <h2 className="text-sm font-semibold text-white">
              {isVideoMode ? 'Your Subject Clip / Photo' : 'Your Subject Photo'}
            </h2>
            <p className="text-xs text-zinc-400">
              {isVideoMode
                ? 'Upload your video clip or photo to place into the recreated video'
                : 'Upload your photo or face/subject to recreate the reference style onto'}
            </p>
          </div>
        </div>
        {subjectMedia && (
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

      {!subjectMedia ? (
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
          aria-label={isVideoMode ? 'Upload your subject clip or photo' : 'Upload your subject photo'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          className={`group flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed p-6 text-center transition-all ${
            isDragging
              ? 'border-cyan-400 bg-cyan-500/10'
              : 'border-zinc-700/80 bg-zinc-950/50 hover:border-cyan-500/60 hover:bg-zinc-950/80'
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
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-cyan-400 transition group-hover:scale-105 group-hover:border-cyan-500/40">
            <UploadCloud className="h-5 w-5" />
          </div>
          <p className="text-sm font-medium text-zinc-200">
            {isVideoMode ? 'Drop your video clip or photo here' : 'Drop your photo or subject here'}
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            {isVideoMode
              ? 'Supports MP4, MOV, WEBM, JPG, PNG · Max 100 MB'
              : 'Supports JPG, PNG · Max 100 MB · Best results with clear subject framing'}
          </p>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950">
          <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden">
            {subjectMedia.mediaType === 'video' ? (
              <video
                src={subjectMedia.previewUrl}
                controls
                muted
                loop
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={subjectMedia.previewUrl}
                alt={subjectMedia.name}
                className="h-full w-full bg-zinc-950 object-contain"
              />
            )}
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
              {subjectMedia.mediaType === 'video' ? (
                <Film className="h-3 w-3 text-cyan-300" />
              ) : (
                <ImageIcon className="h-3 w-3 text-cyan-300" />
              )}
              {subjectMedia.name}
            </span>
          </div>
        </div>
      )}

      {/* Quick Sample Subject Action */}
      <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-zinc-800/80 bg-zinc-950/60 px-3 py-2">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <UserCheck className="h-4 w-4 text-cyan-400" />
          <span>
            {isVideoMode
              ? 'No clip handy? Test with a studio portrait.'
              : 'No photo handy? Test with a studio portrait.'}
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            onUseSample({
              name: 'studio-portrait-sample.svg',
              mediaType: 'image',
              previewUrl: createSampleSubjectDataUrl(),
              file: null,
            })
          }
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
        >
          <Sparkles className="h-3 w-3" />
          Use Sample
        </button>
      </div>
    </div>
  );
}
