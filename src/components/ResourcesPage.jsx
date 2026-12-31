import { useMemo, useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Copy,
  Check,
  Search,
  Layers,
  Image as ImageIcon,
  Rocket,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  ArrowLeft,
  Terminal,
} from 'lucide-react';
import {
  START_HERE_GUIDES,
  ALL_SKILLS,
  GEMINI_PHOTO_PROMPTS,
} from '../data/resourcesData';
import GuideDetailPage from './GuideDetailPage';

const GEMINI_PREVIEW_IMAGES = {
  '01': '/gemini-previews/01-dusk.jpg',
  '02': '/gemini-previews/02-halo.jpg',
  '03': '/gemini-previews/03-shore.jpg',
  '04': '/gemini-previews/04-rose.jpg',
  '05': '/gemini-previews/05-window.jpg',
  '06': '/gemini-previews/06-bulbs.jpg',
};

export default function ResourcesPage() {
  const [section, setSection] = useState('start');
  const [selectedGuideId, setSelectedGuideId] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [copiedId, setCopiedId] = useState('');
  const [skillSearch, setSkillSearch] = useState('');
  const [skillCategory, setSkillCategory] = useState('All');
  const [expandedJsonId, setExpandedJsonId] = useState(GEMINI_PHOTO_PROMPTS[0]?.id || '01');

  const categories = useMemo(() => {
    const counts = new Map();
    ALL_SKILLS.forEach((s) => counts.set(s.category, (counts.get(s.category) || 0) + 1));
    return ['All', ...counts.keys()];
  }, []);

  const filteredSkills = useMemo(() => {
    const q = skillSearch.trim().toLowerCase();
    return ALL_SKILLS.filter((s) => {
      const catOk = skillCategory === 'All' || s.category === skillCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [skillSearch, skillCategory]);

  const handleCopy = async (id, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleOpenGeminiWithJson = async (id, json) => {
    await handleCopy(id, json);
    window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
  };

  // Native in-site Guide Detail Page
  const activeGuide = START_HERE_GUIDES.find((g) => g.id === selectedGuideId);
  if (activeGuide) {
    return (
      <GuideDetailPage
        guide={activeGuide}
        onBack={() => {
          setSelectedGuideId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  // Native in-site Skill Detail Page
  if (selectedSkill) {
    const starterPrompt = `Run skill ${selectedSkill.tag} for this project.\nStyle: ${selectedSkill.title}\nDescription: ${selectedSkill.description || 'Create a polished video edit matching this style.'}\n\nCheck timing on a few still frames first before rendering the final MP4.`;
    return (
      <div className="mt-8 space-y-6">
        <button
          type="button"
          onClick={() => {
            setSelectedSkill(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Skills
        </button>

        <section className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-6 shadow-xl shadow-black/20">
          <span className="inline-flex items-center rounded-full bg-violet-500/15 px-3 py-1 text-[11px] font-medium text-violet-300">
            {selectedSkill.category}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {selectedSkill.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-cyan-300">{selectedSkill.tag}</p>
          {selectedSkill.description && (
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-300">
              {selectedSkill.description}
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-violet-500/40 bg-zinc-950 p-5 shadow-lg shadow-violet-500/5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-violet-300" />
              <h2 className="text-sm font-semibold text-white">Starter Prompt for Agent</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCopy('skill_tag', selectedSkill.tag)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-100 transition hover:bg-zinc-800"
              >
                {copiedId === 'skill_tag' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-cyan-300" />
                )}
                Copy {selectedSkill.tag}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('skill_prompt', starterPrompt)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                {copiedId === 'skill_prompt' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Starter Prompt
                  </>
                )}
              </button>
            </div>
          </div>
          <pre className="whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-900/70 p-4 font-mono text-xs leading-relaxed text-zinc-100 select-all">
            {starterPrompt}
          </pre>
        </section>
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Header */}
      <section className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1 text-xs font-medium text-zinc-300">
          <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
          MimicAI Resources Hub
        </div>
        <h1 className="mt-4 bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
          Setup Guides, Skills & Photo Prompts
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          Open any setup guide, browse all {ALL_SKILLS.length} reusable video skills, or copy{' '}
          {GEMINI_PHOTO_PROMPTS.length} Gemini JSON photo editing prompts — all right inside your
          workspace.
        </p>

        {/* Sub-section Switcher */}
        <div className="mt-6 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-1.5">
          <button
            type="button"
            onClick={() => setSection('start')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              section === 'start'
                ? 'bg-emerald-500 text-zinc-950'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <Rocket className="h-3.5 w-3.5" />
            Start Here & Setup Guides ({START_HERE_GUIDES.length})
          </button>
          <button
            type="button"
            onClick={() => setSection('skills')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              section === 'skills'
                ? 'bg-violet-500 text-white'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            All Skills ({ALL_SKILLS.length})
          </button>
          <button
            type="button"
            onClick={() => setSection('gemini')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              section === 'gemini'
                ? 'bg-cyan-500 text-zinc-950'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Gemini Photo Editing ({GEMINI_PHOTO_PROMPTS.length})
          </button>
        </div>
      </section>

      {/* SECTION 1: Start Here & Setup Guides */}
      {section === 'start' && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {START_HERE_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 transition hover:border-zinc-700"
            >
              <div>
                <span className="inline-block rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-medium text-emerald-300">
                  {guide.badge}
                </span>
                <h2 className="mt-2 text-base font-semibold text-white">{guide.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{guide.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedGuideId(guide.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                >
                  Open Guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                {guide.id !== 'which-ai-for-which-job' && (
                  <button
                    type="button"
                    onClick={() => handleCopy(guide.id, guide.prompt)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-800"
                  >
                    {copiedId === guide.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Prompt
                      </>
                    )}
                  </button>
                )}
              </div>
            </article>
          ))}
        </section>
      )}

      {/* SECTION 2: All 101 Skills */}
      {section === 'skills' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSkillCategory(cat)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                    skillCategory === cat
                      ? 'bg-violet-500 text-white'
                      : 'border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                placeholder="Search skills or /tag..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-1.5 pr-3 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-violet-500/70 focus:outline-none"
              />
            </div>
          </div>

          {filteredSkills.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-12 text-center">
              <Search className="mb-3 h-8 w-8 text-amber-400/70" />
              <h3 className="text-sm font-semibold text-white">No matching skills</h3>
              <p className="mt-1 max-w-sm text-xs text-zinc-400">
                Try a different keyword or clear your active category filter to browse all{' '}
                {ALL_SKILLS.length} skills.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSkillSearch('');
                  setSkillCategory('All');
                }}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => (
                <article
                  key={skill.tag + skill.title}
                  className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-4 transition hover:border-amber-500/40"
                >
                  <div>
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                      {skill.category}
                    </span>
                    <h3 className="mt-2 text-sm font-semibold text-white">{skill.title}</h3>
                    {skill.description && (
                      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-zinc-400">
                        {skill.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSkill(skill);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-zinc-100 transition hover:border-amber-500/50 hover:bg-amber-500/10"
                    >
                      Open
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(skill.tag, skill.tag)}
                      className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-amber-300 transition hover:border-amber-500/40"
                      title="Copy slash tag"
                    >
                      {copiedId === skill.tag ? (
                        <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                      )}
                      <span className="max-w-[120px] truncate">{skill.tag}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION 3: Gemini Photo Editing Skill (6 JSON Prompts) */}
      {section === 'gemini' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-5">
            <h2 className="text-sm font-semibold text-white">
              How to Use Gemini Photo Editing JSON Prompts
            </h2>
            <ol className="mt-2 grid grid-cols-1 gap-2 text-xs text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
              <li className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
                <strong className="text-cyan-300">1.</strong> Open Gemini app or{' '}
                <span className="font-mono">gemini.google.com</span>.
              </li>
              <li className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
                <strong className="text-cyan-300">2.</strong> Upload one clear front-facing photo (no
                sunglasses).
              </li>
              <li className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
                <strong className="text-cyan-300">3.</strong> Copy any JSON prompt below and paste it
                in the same message.
              </li>
              <li className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3">
                <strong className="text-cyan-300">4.</strong> If the face drifts, reply:{' '}
                <em>“Keep my face exactly the same as my uploaded photo.”</em>
              </li>
            </ol>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {GEMINI_PHOTO_PROMPTS.map((item) => {
              const isOpen = expandedJsonId === item.id;
              const previewSrc = GEMINI_PREVIEW_IMAGES[item.id];
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5"
                >
                  <div className="flex flex-col gap-5 sm:flex-row">
                    {/* Preview Image */}
                    {previewSrc && (
                      <div className="w-full shrink-0 self-start overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:w-44">
                        <img
                          src={previewSrc}
                          alt={`${item.title} preview`}
                          loading="lazy"
                          className="aspect-[3/4] w-full object-cover"
                        />
                      </div>
                    )}

                    {/* Prompt Details & Actions */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <span className="font-mono text-xs font-semibold text-cyan-400">
                          #{item.id}
                        </span>
                        <h3 className="text-base font-semibold text-white">{item.title}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(`gem_${item.id}`, item.json)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
                        >
                          {copiedId === `gem_${item.id}` ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              Copied JSON
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy JSON
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenGeminiWithJson(`gem_${item.id}`, item.json)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Copy & Open Gemini
                        </button>
                        <button
                          type="button"
                          onClick={() => setExpandedJsonId(isOpen ? '' : item.id)}
                          className="inline-flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 transition hover:border-zinc-700"
                        >
                          {isOpen ? (
                            <>
                              Hide <ChevronUp className="h-3.5 w-3.5" />
                            </>
                          ) : (
                            <>
                              View JSON <ChevronDown className="h-3.5 w-3.5" />
                            </>
                          )}
                        </button>
                      </div>

                      {isOpen && (
                        <pre className="mt-4 max-h-72 overflow-y-auto whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-200 select-all">
                          {item.json}
                        </pre>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
