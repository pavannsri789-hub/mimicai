import { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  THREADS_PHOTO_CATEGORIES,
  THREADS_PHOTO_PROMPTS,
} from '../data/threadsPhotoPrompts';

const STORAGE_KEY = 'mimicai_custom_photo_prompts';
const CUSTOM_TARGETS = THREADS_PHOTO_CATEGORIES.filter((cat) => cat !== 'All');
const AUDIENCE_FILTERS = ['All', 'Men', 'Women', 'Couples', 'Unisex'];
const PAGE_SIZE = 30;
let cachedVaultPrompts = null;

function loadCustomPrompts() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getTargetBadgeClass(target) {
  if (target === 'Gemini') {
    return 'border-amber-500/35 bg-amber-500/15 text-amber-300';
  }
  if (target === 'Nano Banana') {
    return 'border-yellow-500/35 bg-yellow-500/15 text-yellow-200';
  }
  if (target === 'ChatGPT') {
    return 'border-emerald-500/35 bg-emerald-500/15 text-emerald-300';
  }
  return 'border-zinc-700 bg-zinc-800 text-zinc-300';
}

export default function PhotoRecreationSection({ standalone = false }) {
  const [customPrompts, setCustomPrompts] = useState(loadCustomPrompts);
  const [vaultPrompts, setVaultPrompts] = useState(() => cachedVaultPrompts || []);
  const [vaultLoading, setVaultLoading] = useState(!cachedVaultPrompts);
  const [vaultError, setVaultError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedAudience, setSelectedAudience] = useState('All');
  const [selectedTheme, setSelectedTheme] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [notice, setNotice] = useState('');

  // Add Prompt inline form state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTarget, setNewTarget] = useState(CUSTOM_TARGETS[0] || 'Gemini');
  const [newAuthor, setNewAuthor] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newPrompt, setNewPrompt] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customPrompts));
    } catch {
      // Ignore storage quota or privacy mode failures
    }
  }, [customPrompts]);

  useEffect(() => {
    if (cachedVaultPrompts) return;
    let active = true;
    fetch('/data/vault-prompts.json', { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data) ? data : [];
        cachedVaultPrompts = list;
        setVaultPrompts(list);
        setVaultLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setVaultError('Could not load the full vault right now. Showing built-in prompts.');
        setVaultLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const allPrompts = useMemo(
    () => [...customPrompts, ...vaultPrompts, ...THREADS_PHOTO_PROMPTS],
    [customPrompts, vaultPrompts],
  );

  const themeOptions = useMemo(() => {
    const set = new Set();
    for (const item of allPrompts) {
      if (item.category) set.add(item.category);
    }
    return ['All', ...Array.from(set).sort()];
  }, [allPrompts]);

  const filteredPrompts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPrompts.filter((item) => {
      const targetOk = selectedCategory === 'All' || item.target === selectedCategory;
      if (!targetOk) return false;
      const audOk =
        selectedAudience === 'All' || (item.audience || 'Unisex') === selectedAudience;
      if (!audOk) return false;
      const themeOk = selectedTheme === 'All' || item.category === selectedTheme;
      if (!themeOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.target.toLowerCase().includes(q) ||
        (item.category || '').toLowerCase().includes(q) ||
        (item.audience || '').toLowerCase().includes(q) ||
        (item.summary || '').toLowerCase().includes(q) ||
        item.prompt.toLowerCase().includes(q)
      );
    });
  }, [allPrompts, selectedCategory, selectedAudience, selectedTheme, searchQuery]);

  const visiblePrompts = useMemo(
    () => filteredPrompts.slice(0, visibleCount),
    [filteredPrompts, visibleCount],
  );
  const remainingCount = Math.max(0, filteredPrompts.length - visiblePrompts.length);

  const flashNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 4500);
  };

  const writeClipboard = async (text) => {
    try {
      if (!navigator.clipboard?.writeText) return false;
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const handleCopyPrompt = async (item) => {
    const ok = await writeClipboard(item.prompt);
    if (!ok) {
      setCopiedId('');
      flashNotice('Clipboard access was blocked. Expand the prompt to copy it manually.');
      return;
    }
    setCopiedId(item.id);
    flashNotice(`Copied "${item.title}" to clipboard.`);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const handleOpenInGemini = async (item) => {
    const ok = await writeClipboard(item.prompt);
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
    flashNotice(
      ok
        ? `Opened Gemini and copied "${item.title}" — press Ctrl+V to paste.`
        : `Opened Gemini. Expand "${item.title}" to copy the prompt manually.`,
    );
  };

  const handleOpenInChatGPT = async (item) => {
    await writeClipboard(item.prompt);
    const url = `https://chatgpt.com/?q=${encodeURIComponent(item.prompt)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    flashNotice(`Opened ChatGPT with "${item.title}" pre-filled.`);
  };

  const handleAddPrompt = (e) => {
    e.preventDefault();
    const title = newTitle.trim();
    const promptText = newPrompt.trim();
    if (!title) {
      setFormError('Please enter a prompt title.');
      return;
    }
    if (!promptText) {
      setFormError('Please enter the prompt text.');
      return;
    }
    setFormError('');

    const authorRaw = newAuthor.trim();
    const formattedAuthor = authorRaw
      ? authorRaw.startsWith('@')
        ? authorRaw
        : `@${authorRaw}`
      : '@you';

    const entry = {
      id: `custom_${Date.now()}`,
      title,
      target: newTarget,
      author: formattedAuthor,
      sourceUrl: '',
      summary: newSummary.trim() || `Custom ${newTarget} recreation prompt saved in your browser.`,
      prompt: promptText,
      isCustom: true,
    };

    setCustomPrompts((prev) => [entry, ...prev]);
    setNewTitle('');
    setNewAuthor('');
    setNewSummary('');
    setNewPrompt('');
    setShowAddForm(false);
    setSelectedCategory('All');
    flashNotice(`Saved "${entry.title}" to your custom photo prompts.`);
  };

  const handleDeleteCustom = (id) => {
    setCustomPrompts((prev) => prev.filter((p) => p.id !== id));
    flashNotice('Removed custom prompt.');
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSelectedAudience('All');
    setSelectedTheme('All');
    setSearchQuery('');
    setVisibleCount(PAGE_SIZE);
  };

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      aria-labelledby="prompt-vault-heading"
      className={`${
        standalone ? 'mt-0' : 'mt-10'
      } rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-xl shadow-black/20 backdrop-blur-sm sm:p-6`}
    >
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/35 bg-orange-400/10 px-2.5 py-0.5 text-[11px] font-medium text-orange-300">
            <Camera className="h-3 w-3" />
            {allPrompts.length} Curated Prompts
          </div>
          <HeadingTag
            id="prompt-vault-heading"
            className={`mt-2 font-bold tracking-tight text-white ${
              standalone ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
            }`}
          >
            Prompt Vault
          </HeadingTag>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Viral-ready photo recreation prompts with preview looks for Google Gemini, Nano Banana
            &amp; ChatGPT — copy, tweak, or add your own.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            setFormError('');
          }}
          aria-expanded={showAddForm}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
        >
          {showAddForm ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {showAddForm ? 'Close Form' : '+ Add Prompt'}
        </button>
      </div>

      {/* Inline Add Prompt Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddPrompt}
          className="mt-4 rounded-xl border border-amber-500/30 bg-[#12100e]/90 p-4"
          noValidate
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label
                htmlFor="custom-photo-prompt-title"
                className="mb-1 block text-xs font-medium text-zinc-300"
              >
                Title *
              </label>
              <input
                id="custom-photo-prompt-title"
                type="text"
                value={newTitle}
                onChange={(e) => {
                  setNewTitle(e.target.value);
                  if (formError) setFormError('');
                }}
                placeholder="e.g., Golden Hour Editorial"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="custom-photo-prompt-target"
                className="mb-1 block text-xs font-medium text-zinc-300"
              >
                Target AI
              </label>
              <select
                id="custom-photo-prompt-target"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 focus:border-amber-500/70 focus:outline-none"
              >
                {CUSTOM_TARGETS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="custom-photo-prompt-author"
                className="mb-1 block text-xs font-medium text-zinc-300"
              >
                Author (optional)
              </label>
              <input
                id="custom-photo-prompt-author"
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                placeholder="@yourhandle"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3">
            <label
              htmlFor="custom-photo-prompt-summary"
              className="mb-1 block text-xs font-medium text-zinc-300"
            >
              Short Summary (optional)
            </label>
            <input
              id="custom-photo-prompt-summary"
              type="text"
              value={newSummary}
              onChange={(e) => setNewSummary(e.target.value)}
              placeholder="One-line description of the mood or lighting..."
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
            />
          </div>

          <div className="mt-3">
            <label
              htmlFor="custom-photo-prompt-text"
              className="mb-1 block text-xs font-medium text-zinc-300"
            >
              Prompt Text *
            </label>
            <textarea
              id="custom-photo-prompt-text"
              rows={3}
              value={newPrompt}
              onChange={(e) => {
                setNewPrompt(e.target.value);
                if (formError) setFormError('');
              }}
              placeholder="Paste your full photo recreation prompt here..."
              className="w-full resize-y rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
            />
          </div>

          {formError && (
            <p role="alert" className="mt-2 text-xs text-red-400">
              {formError}
            </p>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Save Prompt
            </button>
          </div>
        </form>
      )}

      {/* Filter Pills & Search */}
      <div className="mt-5 space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter prompts by target AI"
            className="flex flex-wrap gap-1.5"
          >
            {THREADS_PHOTO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 ${
                    active
                      ? 'bg-amber-500 text-zinc-950 shadow-sm shadow-amber-500/20'
                      : 'border border-zinc-800 bg-zinc-950/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Search Prompt Vault"
              placeholder={`Search ${allPrompts.length} prompts, mood, or outfit...`}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 py-1.5 pr-3 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
            />
          </div>
        </div>

        {/* Audience & Category Row */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter prompts by subject"
            className="flex flex-wrap items-center gap-1.5"
          >
            {AUDIENCE_FILTERS.map((aud) => {
              const active = selectedAudience === aud;
              return (
                <button
                  key={aud}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSelectedAudience(aud);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 ${
                    active
                      ? 'bg-orange-400 text-zinc-950 shadow-sm shadow-orange-400/20'
                      : 'border border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100'
                  }`}
                >
                  {aud === 'All' ? 'Everyone' : aud}
                </button>
              );
            })}
          </div>

          {themeOptions.length > 1 && (
            <select
              aria-label="Filter prompts by style category"
              value={selectedTheme}
              onChange={(e) => {
                setSelectedTheme(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-3 py-1.5 text-xs text-zinc-200 focus:border-amber-500/70 focus:outline-none sm:w-auto"
            >
              {themeOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          )}
        </div>

        <p className="text-[11px] text-zinc-500">
          Showing <span className="font-semibold text-zinc-300">{visiblePrompts.length}</span> of{' '}
          <span className="font-semibold text-zinc-300">{filteredPrompts.length}</span> matching
          prompts
          {vaultLoading && ' · Loading full collection...'}
        </p>
      </div>

      {vaultError && (
        <div
          role="alert"
          className="mt-3 rounded-xl border border-red-500/35 bg-red-950/40 px-3.5 py-2 text-xs text-red-200"
        >
          {vaultError}
        </div>
      )}

      {/* Live Status Notice */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200"
        >
          {notice}
        </div>
      )}

      {/* Prompt Cards Grid or Empty State */}
      {filteredPrompts.length === 0 ? (
        <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 px-6 py-12 text-center">
          <Search className="mb-3 h-8 w-8 text-amber-400/70" />
          <h3 className="text-sm font-semibold text-white">No matching prompts</h3>
          <p className="mt-1 max-w-sm text-xs text-zinc-400">
            Try a different search term or reset your active category filter to browse all{' '}
            {allPrompts.length} prompts.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrompts.map((item) => {
            const isExpanded = expandedId === item.id;
            const isCopied = copiedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-[#12100e]/80 p-4 transition hover:border-amber-500/40"
              >
                <div>
                  {item.previewImage && (
                    <div className="mb-3 overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-950">
                      <img
                        src={item.previewImage}
                        alt={`${item.title} reference preview`}
                        loading="lazy"
                        className="aspect-[3/4] w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${getTargetBadgeClass(
                          item.target,
                        )}`}
                      >
                        {item.target}
                      </span>
                      {(item.audience || item.category) && (
                        <span className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-950/80 px-2 py-0.5 text-[10px] font-medium text-zinc-400">
                          {[item.category, item.audience].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(item.id)}
                          aria-label={`Delete custom prompt ${item.title}`}
                          className="rounded p-0.5 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-2.5 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 line-clamp-1 text-xs text-zinc-400">{item.summary}</p>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                    aria-expanded={isExpanded}
                    className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-amber-300 transition hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    {isExpanded ? (
                      <>
                        Hide prompt <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Show full prompt <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>

                  {isExpanded && (
                    <pre className="mt-2 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950 p-3 font-mono text-[11px] leading-relaxed text-zinc-200 select-all">
                      {item.prompt}
                    </pre>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-800/70 pt-3">
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(item)}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-zinc-950 transition hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy Prompt
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenInGemini(item)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-amber-200 transition hover:bg-amber-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                  >
                    <Sparkles className="h-3 w-3" />
                    Open in Gemini
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenInChatGPT(item)}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-200 transition hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <ExternalLink className="h-3 w-3" />
                    Open in ChatGPT
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {remainingCount > 0 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/15 px-5 py-2.5 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
            >
              Load {Math.min(PAGE_SIZE, remainingCount)} more ({remainingCount} remaining)
            </button>
          </div>
        )}
        </>
      )}
    </section>
  );
}
