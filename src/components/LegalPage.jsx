import { ArrowLeft, ShieldCheck, FileText } from 'lucide-react';

const PRIVACY_SECTIONS = [
  {
    title: 'Local Browser Processing',
    body: 'All uploaded reference photos, subject photos, and videos are analyzed locally inside your browser using HTML5 Canvas and Web APIs. Your media files are not uploaded to or stored on a MimicAI production server.',
  },
  {
    title: 'Demo Sign-In & Local Storage',
    body: 'Sign-in in this version is a client-side demo only. Account display details (name and email) and your recent prompt history are saved solely in your browser’s localStorage under mimicai_user and mimicai_history. You can clear them anytime by signing out, clicking Clear History, or clearing browser site data.',
  },
  {
    title: 'External Links & Embedded Previews',
    body: 'When you paste a YouTube link, MimicAI loads the public thumbnail from i.ytimg.com. External resource guides and AI tool links open third-party websites governed by their own privacy policies.',
  },
  {
    title: 'Analytics & Cookies',
    body: 'MimicAI does not set tracking cookies or run third-party advertising analytics in this build.',
  },
];

const TERMS_SECTIONS = [
  {
    title: 'Service Scope',
    body: 'MimicAI is a client-side creative utility that extracts visual style profiles and generates structured text prompts for third-party AI image and video tools. Generated prompts are provided as creative suggestions without guarantee of specific model outputs.',
  },
  {
    title: 'Demo Authentication Notice',
    body: 'Authentication in this preview is a local demo stored in your browser via localStorage. Do not enter real, sensitive, or reused passwords.',
  },
  {
    title: 'Your Content & Rights',
    body: 'You retain full rights to media you select locally. Only use reference media and subject photos that you own or have permission to recreate, and follow the terms and likeness policies of any downstream AI generator you use.',
  },
  {
    title: 'Availability & Changes',
    body: 'Because MimicAI evolves rapidly, features, prompt formats, and these terms may be updated without prior notice. The tool is provided "as is" without warranties of any kind.',
  },
];

export default function LegalPage({ mode = 'privacy', onBack }) {
  const isPrivacy = mode === 'privacy';
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <div className="mx-auto max-w-3xl py-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-amber-200"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Studio
      </button>

      <article className="rounded-2xl border border-zinc-800/90 bg-zinc-900/75 p-6 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-8">
        <div className="mb-6 flex items-center gap-3 border-b border-zinc-800/80 pb-5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-300">
            {isPrivacy ? <ShieldCheck className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
            </h1>
            <p className="mt-0.5 text-xs text-zinc-400">
              {isPrivacy
                ? 'How MimicAI handles your media, demo login, and local prompt history.'
                : 'Usage guidelines and demo disclaimers for MimicAI.'}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-sm font-semibold text-amber-200">{section.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-8 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
          Last updated: December 2026 · MimicAI
        </p>
      </article>
    </div>
  );
}
