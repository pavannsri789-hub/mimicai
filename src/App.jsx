import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Film,
  AlertCircle,
  X,
  History,
  Copy,
  Check,
  Trash2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ReferenceUploadBox from './components/ReferenceUploadBox';
import SubjectUploadBox from './components/SubjectUploadBox';
import StyleControlsPanel from './components/StyleControlsPanel';
import RecreationPreview from './components/RecreationPreview';
import AgentGuideSection from './components/AgentGuideSection';
import PhotoRecreationSection from './components/PhotoRecreationSection';
import ResourcesPage from './components/ResourcesPage';
import LoginPage from './components/LoginPage';
import LegalPage from './components/LegalPage';
import {
  DEFAULT_STYLE_CONTROLS,
  analyzeReferenceMedia,
  generateRecreatedMedia,
} from './services/mimicApi';

const VALID_PAGES = new Set(['photo', 'video', 'prompts', 'resources', 'login', 'privacy', 'terms']);
const MAX_UPLOAD_BYTES = 100 * 1024 * 1024;
const HISTORY_STORAGE_KEY = 'mimicai_history';
const MAX_HISTORY_ITEMS = 15;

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
    videoType: 'Auto-Detect',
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

function getPageFromHash() {
  if (typeof window === 'undefined') return 'photo';
  const raw = window.location.hash.replace(/^#/, '').toLowerCase();
  return VALID_PAGES.has(raw) ? raw : 'photo';
}

function getInitialUser() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem('mimicai_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getInitialHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY_ITEMS) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [user, setUser] = useState(getInitialUser);
  const [photoState, setPhotoState] = useState(() => createInitialStudioState(false));
  const [videoState, setVideoState] = useState(() => createInitialStudioState(true));
  const [errorMessage, setErrorMessage] = useState('');
  const [promptHistory, setPromptHistory] = useState(getInitialHistory);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [copiedHistoryId, setCopiedHistoryId] = useState(null);
  const previewRef = useRef(null);

  const isVideoPage = activePage === 'video';
  const current = isVideoPage ? videoState : photoState;
  const setCurrent = isVideoPage ? setVideoState : setPhotoState;

  useEffect(() => {
    const nextHash = `#${activePage}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = activePage;
    }
    const seoMap = {
      photo: {
        title: 'MimicAI — Photo Studio | Recreate Any Photo Style',
        description:
          'Upload a reference photo and your subject photo to extract lighting, palette, and 4 tailored recreation prompts for ChatGPT or Gemini.',
      },
      video: {
        title: 'MimicAI — Video Studio | Viral Reel & Motion Prompts',
        description:
          'Upload a reference video to extract 4 keyframes, detect video type, and generate shot-by-shot build prompts for Veo, Runway, or Kling.',
      },
      prompts: {
        title: 'Prompt Vault — 1,151+ AI Photo Prompts | MimicAI',
        description:
          'Browse 1,151+ curated AI photo recreation prompts with preview looks for men, women, couples, and unisex styles on ChatGPT, Gemini, and Nano Banana.',
      },
      resources: {
        title: 'Resources & Setup Guides | MimicAI',
        description:
          'AI creator setup guides, Gemini photo editing JSON prompts, and curated workflow skills inside MimicAI.',
      },
      login: {
        title: 'Sign In | MimicAI',
        description: 'Sign in or create your MimicAI workspace account.',
      },
      privacy: {
        title: 'Privacy Policy | MimicAI',
        description: 'How MimicAI handles browser-local photo/video analysis and data privacy.',
      },
      terms: {
        title: 'Terms of Service | MimicAI',
        description: 'Terms of service for using MimicAI.',
      },
    };
    const meta = seoMap[activePage] || seoMap.photo;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title);
    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description);
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setActivePage(next);
      setErrorMessage('');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const persistHistory = (items) => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota failures
    }
  };

  const addHistoryEntry = (entry) => {
    setPromptHistory((prev) => {
      const next = [entry, ...prev].slice(0, MAX_HISTORY_ITEMS);
      persistHistory(next);
      return next;
    });
  };

  const handleClearHistory = () => {
    setPromptHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  };

  const handleCopyHistoryPrompt = async (item) => {
    try {
      if (!navigator?.clipboard?.writeText) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(item.prompt);
      setCopiedHistoryId(item.id);
      setTimeout(() => {
        setCopiedHistoryId((prev) => (prev === item.id ? null : prev));
      }, 1800);
    } catch {
      setErrorMessage('Could not copy prompt to clipboard. Please copy it manually.');
    }
  };

  const handleChangePage = (page) => {
    setErrorMessage('');
    setActivePage(VALID_PAGES.has(page) ? page : 'photo');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleLogin = (account) => {
    setUser(account);
    try {
      window.localStorage.setItem('mimicai_user', JSON.stringify(account));
    } catch {
      // Ignore storage failures
    }
    handleChangePage('photo');
  };

  const handleLogout = () => {
    setUser(null);
    try {
      window.localStorage.removeItem('mimicai_user');
    } catch {
      // Ignore storage failures
    }
  };

  const patchState = (updater, page = activePage) => {
    const setter = page === 'video' ? setVideoState : setPhotoState;
    setter((prev) => ({ ...prev, ...(typeof updater === 'function' ? updater(prev) : updater) }));
  };

  const handleReferenceFile = async (file) => {
    if (file.size > MAX_UPLOAD_BYTES) {
      setErrorMessage('Reference file is too large. Please choose a file under 100 MB.');
      return;
    }
    setErrorMessage('');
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
    } catch (err) {
      patchState({ referenceAnalysis: null }, page);
      setErrorMessage(
        err?.message || 'Could not analyze the reference file. Please try a different image or video.',
      );
    } finally {
      patchState({ isAnalyzing: false }, page);
    }
  };

  const handleReferenceUrl = async (url) => {
    setErrorMessage('');
    const page = activePage;
    patchState(
      {
        referenceItem: {
          id: `url_${Date.now()}`,
          sourceType: 'url',
          title: page === 'photo' ? 'YouTube Thumbnail Reference' : 'Social Video Reference',
          sourceUrl: url,
          mediaType: page === 'photo' ? 'image' : 'video',
        },
        recreationResult: null,
        isAnalyzing: true,
      },
      page,
    );

    try {
      const analysis = await analyzeReferenceMedia({ url });
      patchState(
        (prev) => ({
          referenceAnalysis: analysis,
          referenceItem: prev.referenceItem
            ? {
                ...prev.referenceItem,
                previewUrl: analysis?.thumbnailUrl || prev.referenceItem.previewUrl,
                title: analysis?.title || prev.referenceItem.title,
                mediaType: analysis?.thumbnailUrl ? 'image' : prev.referenceItem.mediaType,
              }
            : prev.referenceItem,
        }),
        page,
      );
    } catch (err) {
      patchState({ referenceAnalysis: null }, page);
      setErrorMessage(
        err?.message || 'Could not analyze that link. Check the URL and try again.',
      );
    } finally {
      patchState({ isAnalyzing: false }, page);
    }
  };

  const handleClearReference = () => {
    setErrorMessage('');
    patchState((prev) => {
      if (prev.referenceItem?.previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(prev.referenceItem.previewUrl);
      }
      return { referenceItem: null, referenceAnalysis: null, recreationResult: null };
    });
  };

  const handleSubjectFile = (file) => {
    if (file.size > MAX_UPLOAD_BYTES) {
      setErrorMessage('Subject file is too large. Please choose a file under 100 MB.');
      return;
    }
    setErrorMessage('');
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

    setErrorMessage('');
    try {
      const output = await generateRecreatedMedia({
        mode: page,
        videoType: snap.videoType,
        referenceItem: snap.referenceItem,
        referenceAnalysis: snap.referenceAnalysis,
        subjectMedia: snap.subjectMedia,
        styleControls: snap.styleControls,
        customPrompt: snap.customPrompt,
        onProgress: (progress) => patchState({ progress }, page),
      });
      patchState({ recreationResult: output }, page);
      if (output?.generatedPrompt) {
        addHistoryEntry({
          id: output.jobId || `hist_${Date.now()}`,
          mode: page,
          title: snap.referenceAnalysis?.title || snap.referenceItem?.title || 'Untitled Recreation',
          label: output.promptOptions?.[0]?.label || (page === 'video' ? 'Video Prompt' : 'Photo Prompt'),
          prompt: output.generatedPrompt,
          createdAt: output.createdAt || new Date().toISOString(),
        });
      }
    } catch (err) {
      setErrorMessage(
        err?.message || 'Failed to generate recreation prompts. Please try again.',
      );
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
    <div className="min-h-screen bg-[#12100e] bg-studio-grid text-[#f7f1e8]">
      <Navbar
        activePage={activePage}
        onChangePage={handleChangePage}
        user={user}
        onLogout={handleLogout}
      />

      {/* Ambient warm cinema top glow */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-0 -z-10 h-[440px] ${
          isVideoPage
            ? 'bg-[radial-gradient(ellipse_at_top,_rgba(234,179,8,0.16),_rgba(180,83,9,0.08)_45%,_transparent_75%)]'
            : 'bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.18),_rgba(120,53,15,0.08)_45%,_transparent_75%)]'
        }`}
      />

      <main className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 lg:px-8">
        {errorMessage && (
          <div
            role="alert"
            className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-100"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
              <span>{errorMessage}</span>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage('')}
              aria-label="Dismiss error"
              className="rounded-lg p-1 text-red-200/80 transition hover:bg-red-500/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activePage === 'login' ? (
          <LoginPage onLogin={handleLogin} onBack={() => handleChangePage('photo')} />
        ) : activePage === 'prompts' ? (
          <PhotoRecreationSection standalone />
        ) : activePage === 'resources' ? (
          <ResourcesPage />
        ) : activePage === 'privacy' || activePage === 'terms' ? (
          <LegalPage mode={activePage} onBack={() => handleChangePage('photo')} />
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
            videoType={current.videoType}
            onVideoTypeChange={(val) => patchState({ videoType: val })}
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

        {promptHistory.length > 0 && (
          <section className="mt-8 rounded-2xl border border-zinc-800/90 bg-zinc-900/60 backdrop-blur-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
              <button
                type="button"
                onClick={() => setIsHistoryOpen((prev) => !prev)}
                aria-expanded={isHistoryOpen}
                className="flex items-center gap-2 text-left text-sm font-semibold text-amber-200 transition hover:text-amber-100"
              >
                <History className="h-4 w-4 text-amber-400" />
                <span>Recent Prompt History</span>
                <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                  {promptHistory.length}
                </span>
                {isHistoryOpen ? (
                  <ChevronUp className="h-4 w-4 text-zinc-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-zinc-400" />
                )}
              </button>

              <button
                type="button"
                onClick={handleClearHistory}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/80 px-2.5 py-1.5 text-xs font-medium text-zinc-400 transition hover:border-red-500/40 hover:text-red-200"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear History
              </button>
            </div>

            {isHistoryOpen && (
              <ul className="divide-y divide-zinc-800/80 border-t border-zinc-800/80">
                {promptHistory.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-start sm:justify-between sm:px-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-zinc-700 bg-zinc-800/80 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
                          {item.mode}
                        </span>
                        <span className="truncate text-xs font-medium text-zinc-200">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-zinc-500">· {item.label}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                        {item.prompt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyHistoryPrompt(item)}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20"
                    >
                      {copiedHistoryId === item.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          <span>
            Switch between <strong>Photo Studio</strong>, <strong>Video Studio</strong>,{' '}
            <strong>Prompt Vault</strong>, and <strong>Resources</strong> anytime — each page keeps
            its own uploads and prompts separate.
          </span>
        </div>
          </>
        )}
      </main>

      <footer className="border-t border-zinc-800/80 py-6 text-center text-xs text-zinc-500">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4">
          <span>
            Created by <span className="font-semibold text-zinc-200">Pawan</span>
          </span>
          <span className="text-zinc-700" aria-hidden="true">
            •
          </span>
          <button
            type="button"
            onClick={() => handleChangePage('privacy')}
            className="text-zinc-400 underline-offset-2 transition hover:text-amber-200 hover:underline"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => handleChangePage('terms')}
            className="text-zinc-400 underline-offset-2 transition hover:text-amber-200 hover:underline"
          >
            Terms
          </button>
        </div>
      </footer>
    </div>
  );
}
