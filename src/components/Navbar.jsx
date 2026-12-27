import { Sparkles, Image as ImageIcon, Film, BookOpen } from 'lucide-react';

export default function Navbar({ activePage, onChangePage }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 p-[1px] shadow-lg shadow-violet-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-zinc-950">
              <Sparkles className="h-4 w-4 text-violet-300" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-white">MimicAI</span>
            <span className="hidden rounded-full border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-[11px] font-medium text-violet-300 sm:inline">
              Studio v2.4
            </span>
          </div>
        </div>

        {/* Dedicated Photo / Video Page Switcher */}
        <nav className="flex items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950/90 p-1">
          <button
            type="button"
            onClick={() => onChangePage('photo')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activePage === 'photo'
                ? 'bg-violet-500 text-white shadow-sm shadow-violet-500/30'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Photo Studio
          </button>
          <button
            type="button"
            onClick={() => onChangePage('video')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activePage === 'video'
                ? 'bg-cyan-500 text-zinc-950 shadow-sm shadow-cyan-500/30'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            Video Studio
          </button>
          <button
            type="button"
            onClick={() => onChangePage('resources')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
              activePage === 'resources'
                ? 'bg-emerald-500 text-zinc-950 shadow-sm shadow-emerald-500/30'
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Resources
          </button>
        </nav>

        <div className="hidden text-xs text-zinc-500 sm:block">
          {activePage === 'photo'
            ? 'Photo-to-Prompt'
            : activePage === 'video'
              ? 'Video-to-Prompt'
              : 'Guides & Skills'}
        </div>
      </div>
    </header>
  );
}
