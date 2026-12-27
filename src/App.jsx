import { useEffect, useRef, useState } from 'react';
import { Sparkles, Image as ImageIcon, Film } from 'lucide-react';
import Navbar from './components/Navbar';
import ReferenceUploadBox from './components/ReferenceUploadBox';
import SubjectUploadBox from './components/SubjectUploadBox';
import StyleControlsPanel from './components/StyleControlsPanel';
import RecreationPreview from './components/RecreationPreview';
import AgentGuideSection from './components/AgentGuideSection';
import ResourcesPage from './components/ResourcesPage';
import {
  DEFAULT_STYLE_CONTROLS,
  analyzeReferenceMedia,
  generateRecreatedMedia,
} from './services/mimicApi';

function createInitialStudioState(isVideo) {
  return {
    referenceItem: null,
    referenceAnalysis: null,
    isAnalyzing: false,
    subjectMedia: null,
    styleControls: {
      ...DEFAULT_STYLE_CONTROLS,
      beatSync: isVideo,
      cameraMotion: true,
    },
    customPrompt: '',
    isGenerating: false,
    progress: {
      stage: 'Analyzing reference...',
      percent: 0,
      detail: '',
    },
    recreationResult: null,
  };
}

function getInitialPage() {
  if (typeof window !== 'undefined') {
    if (window.location.hash === '#video') return 'video';
    if (window.location.hash === '#resources') return 'resources';
  }
  return 'photo';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [photoState, setPhotoState] = useState(() => createInitialStudioState(false));
  const [videoState, setVideoState] = useState(() => createInitialStudioState(true));
  const previewRef = useRef(null);

  const isVideoPage = activePage === 'video';
  const current = isVideoPage ? videoState : photoState;
  const setCurrent = isVideoPage ? setVideoState : setPhotoState;

  useEffect(() => {
    window.location.hash = activePage;
  }, [activePage]);

  const handleChangePage = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const patchState = (updater, page = activePage) => {
    const setter = page === 'video' ? setVideoState : setPhotoState;
    setter((prev) => ({ ...prev, ...(typeof updater === 'function' ? updater(prev) : updater) }));
  };

  const handleReferenceFile = async (file) => {
    if (file.size > 100 * 1024 * 1024) {
      window.alert('Please choose a file under 100 MB.');
      return;
    }
    const page = activePage;
    const isVideo = file.type.startsWith('video/') || /\.(mp4|mov|webm)$/i.test(file.name);
    const previewUrl = URL.createObjectURL(file);

    patchState(
      (prev) => {
        if (prev.referenceItem?.previewUrl?.startsWith('blob:')) {
          URL.revokeObjectURL(prev.referenceItem.previewUrl);
        }
        return {
          referenceItem: {
            id: `file_${Date.now()}`,
            sourceType: 'file',
            title: file.name,
            mediaType: isVideo ? 'video' : 'image',
            previewUrl,
            file,
          },
          recreationResult: null,
          isAnalyzing: true,
        };
      },
      page,
    );

    try {
      const analysis = await analyzeReferenceMedia({ file });
      patchState({ referenceAnalysis: analysis }, page);
    } finally {
      patchState({ isAnalyzing: false }, page);
    }
  };

  const handleReferenceUrl = async (url) => {
    const page = activePage;
    patchState(
      {
        referenceItem: {
          id: `url_${Date.now()}`,
          sourceType: 'url',
          title: 'Social Video Reference',
          sourceUrl: url,
          mediaType: 'video',
        },
        recreationResult: null,
        isAnalyzing: true,
      },
      page,
    );

    try {
      const analysis = await analyzeReferenceMedia({ url });
      patchState({ referenceAnalysis: analysis }, page);
    } finally {
      patchState({ isAnalyzing: false }, page);
    }
  };

  const handleClearReference = () => {
    patchState((prev) => {
      if (prev.referenceItem?.previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(prev.referenceItem.previewUrl);
      }
      return { referenceItem: null, referenceAnalysis: null, recreationResult: null };
    });
  };

  const handleSubjectFile = (file) => {
    const isVideo = file.type.startsWith('video/') || /\.(mp4|mov|webm)$/i.test(file.name);
    const previewUrl = URL.createObjectURL(file);
    patchState((prev) => {
      if (prev.subjectMedia?.previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(prev.subjectMedia.previewUrl);
      }
      return {
        subjectMedia: {
          name: file.name,
          mediaType: isVideo ? 'video' : 'image',
          previewUrl,
          file,
        },
        recreationResult: null,
      };
    });
  };

  const handleToggleControl = (key) => {
    patchState((prev) => ({
      styleControls: { ...prev.styleControls, [key]: !prev.styleControls[key] },
    }));
  };

  const handleGenerate = async () => {
    const page = activePage;
    const snap = page === 'video' ? videoState : photoState;
    const hasRequiredInputs =
      page === 'video'
        ? Boolean(snap.referenceAnalysis)
        : Boolean(snap.referenceAnalysis && snap.subjectMedia);
    if (!hasRequiredInputs || snap.isGenerating) return;

    patchState(
      {
        isGenerating: true,
        recreationResult: null,
        progress: {
          stage: 'Analyzing reference...',
          percent: 10,
          detail: 'Initializing MimicAI pipeline...',
        },
      },
      page,
    );

    setTimeout(() => {
      previewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);

    try {
      const output = await generateRecreatedMedia({
        mode: page,
        referenceItem: snap.referenceItem,
        referenceAnalysis: snap.referenceAnalysis,
        subjectMedia: snap.subjectMedia,
        styleControls: snap.styleControls,
        customPrompt: snap.customPrompt,
        onProgress: (progress) => patchState({ progress }, page),
      });
      patchState({ recreationResult: output }, page);
    } finally {
      patchState({ isGenerating: false }, page);
    }
  };

  const canGenerate = Boolean(
    current.referenceAnalysis &&
      (isVideoPage || current.subjectMedia) &&
      !current.isAnalyzing,
  );

  return (
    <div className="min-h-screen bg-[#09090b] bg-studio-grid text-zinc-100">
      <Navbar activePage={activePage} onChangePage={handleChangePage} />

      {/* Ambient top glow */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] ${
          isVideoPage
            ? 'bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.16),_rgba(139,92,246,0.06)_45%,_transparent_75%)]'
            : 'bg-[radial-gradient(ellipse_at_top,_rgba(139,92,246,0.16),_rgba(236,72,153,0.05)_45%,_transparent_75%)]'
        }`}
      />

      <main className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 lg:px-8">
        {activePage === 'resources' ? (
          <ResourcesPage />
        ) : (
          <>
            {/* Page-specific Hero */}
        <section className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1 text-xs font-medium text-zinc-300">
            {isVideoPage ? (
              <>
                <Film className="h-3.5 w-3.5 text-cyan-400" />
                Video Recreation Studio
              </>
            ) : (
              <>
                <ImageIcon className="h-3.5 w-3.5 text-violet-400" />
                Photo Recreation Studio
              </>
            )}
          </div>
          <h1 className="mt-4 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            {isVideoPage
              ? 'Recreate any viral video style.'
              : 'Recreate any photo style in seconds.'}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {isVideoPage
              ? 'Upload a reference video (MP4/MOV) or paste a Reel link to extract keyframes, pacing, and 4 shot-ready prompts for Veo, Runway, or Kling.'
              : 'Upload a reference photo and your own subject photo to extract lighting, palette, and 4 tailored recreation prompts for ChatGPT or Gemini.'}
          </p>
        </section>

        {/* Upload Workspace */}
        <section className="mt-10">
          <div className={`grid grid-cols-1 gap-5 ${isVideoPage ? '' : 'lg:grid-cols-2'}`}>
            <ReferenceUploadBox
              mode={activePage}
              referenceItem={current.referenceItem}
              referenceAnalysis={current.referenceAnalysis}
              isAnalyzing={current.isAnalyzing}
              onFileSelect={handleReferenceFile}
              onUrlSubmit={handleReferenceUrl}
              onClear={handleClearReference}
            />

            {!isVideoPage && (
              <SubjectUploadBox
                mode={activePage}
                subjectMedia={current.subjectMedia}
                onFileSelect={handleSubjectFile}
                onUseSample={(sample) => {
                  setCurrent((prev) => ({
                    ...prev,
                    subjectMedia: sample,
                    recreationResult: null,
                  }));
                }}
                onClear={() => {
                  patchState((prev) => {
                    if (prev.subjectMedia?.previewUrl?.startsWith('blob:')) {
                      URL.revokeObjectURL(prev.subjectMedia.previewUrl);
                    }
                    return { subjectMedia: null, recreationResult: null };
                  });
                }}
              />
            )}
          </div>

          <StyleControlsPanel
            mode={activePage}
            styleControls={current.styleControls}
            onToggleControl={handleToggleControl}
            customPrompt={current.customPrompt}
            onPromptChange={(val) => patchState({ customPrompt: val })}
            canGenerate={canGenerate}
            isGenerating={current.isGenerating}
            onGenerate={handleGenerate}
          />

          <RecreationPreview
            key={activePage}
            mode={activePage}
            previewRef={previewRef}
            isGenerating={current.isGenerating}
            progress={current.progress}
            referenceItem={current.referenceItem}
            referenceAnalysis={current.referenceAnalysis}
            result={current.recreationResult}
          />
        </section>

        {isVideoPage && <AgentGuideSection mode={activePage} />}

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          <span>
            Switch between <strong>Photo Studio</strong>, <strong>Video Studio</strong>, and{' '}
            <strong>Resources</strong> anytime — each page keeps its own uploads and prompts
            separate.
          </span>
        </div>
          </>
        )}
      </main>
    </div>
  );
}
