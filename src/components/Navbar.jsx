import { Sparkles, Image as ImageIcon, Film, LayoutGrid, BookOpen, LogIn, LogOut } from 'lucide-react';

export default function Navbar({ activePage, onChangePage, user, onLogout }) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#12100e]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px] shadow-lg shadow-amber-500/20">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-zinc-950">
                <Sparkles className="h-4 w-4 text-amber-300" />
              </div>
            </div>
            <div className="flex min-w-0 items-center gap-2">
              <span className="truncate text-lg font-bold tracking-tight text-white">MimicAI</span>
              <span className="hidden rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-300 md:inline">
                Studio v2.4
              </span>
            </div>
          </div>

          {/* Desktop Photo / Video / Prompt Vault / Resources Switcher */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950/90 p-1 sm:flex"
          >
            <button
              type="button"
              onClick={() => onChangePage('photo')}
              aria-current={activePage === 'photo' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activePage === 'photo'
                  ? 'bg-amber-500 text-zinc-950 shadow-sm shadow-amber-500/30'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Photo Studio
            </button>
            <button
              type="button"
              onClick={() => onChangePage('video')}
              aria-current={activePage === 'video' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activePage === 'video'
                  ? 'bg-amber-400 text-zinc-950 shadow-sm shadow-amber-400/30'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              Video Studio
            </button>
            <button
              type="button"
              onClick={() => onChangePage('prompts')}
              aria-current={activePage === 'prompts' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                activePage === 'prompts'
                  ? 'bg-orange-400 text-zinc-950 shadow-sm shadow-orange-400/30'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Prompt Vault
            </button>
            <button
              type="button"
              onClick={() => onChangePage('resources')}
              aria-current={activePage === 'resources' ? 'page' : undefined}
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

          <div className="flex shrink-0 items-center gap-2">
            {user ? (
              <>
                <span className="hidden items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-xs font-medium text-amber-200 sm:inline-flex">
                  {user.picture && (
                    <img
                      src={user.picture}
                      alt=""
                      className="h-4 w-4 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  {user.name}
                </span>
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sign Out</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onChangePage('login')}
                aria-current={activePage === 'login' ? 'page' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 ${
                  activePage === 'login'
                    ? 'border-amber-500 bg-amber-500 text-zinc-950'
                    : 'border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-amber-500/50 hover:text-amber-200'
                }`}
              >
                <LogIn className="h-3.5 w-3.5" />
                Sign In
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav Row (360px–639px) */}
        <nav
          aria-label="Mobile navigation"
          className="grid grid-cols-4 gap-1 pb-2.5 sm:hidden"
        >
          <button
            type="button"
            onClick={() => onChangePage('photo')}
            aria-current={activePage === 'photo' ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-all ${
              activePage === 'photo'
                ? 'bg-amber-500 text-zinc-950 shadow-sm shadow-amber-500/30'
                : 'border border-zinc-800 bg-zinc-950/90 text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <ImageIcon className="h-3 w-3 shrink-0" />
            <span>Photo</span>
          </button>
          <button
            type="button"
            onClick={() => onChangePage('video')}
            aria-current={activePage === 'video' ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-all ${
              activePage === 'video'
                ? 'bg-amber-400 text-zinc-950 shadow-sm shadow-amber-400/30'
                : 'border border-zinc-800 bg-zinc-950/90 text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <Film className="h-3 w-3 shrink-0" />
            <span>Video</span>
          </button>
          <button
            type="button"
            onClick={() => onChangePage('prompts')}
            aria-current={activePage === 'prompts' ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-all ${
              activePage === 'prompts'
                ? 'bg-orange-400 text-zinc-950 shadow-sm shadow-orange-400/30'
                : 'border border-zinc-800 bg-zinc-950/90 text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <LayoutGrid className="h-3 w-3 shrink-0" />
            <span>Vault</span>
          </button>
          <button
            type="button"
            onClick={() => onChangePage('resources')}
            aria-current={activePage === 'resources' ? 'page' : undefined}
            className={`inline-flex items-center justify-center gap-1 rounded-lg px-1 py-1.5 text-[11px] font-semibold transition-all ${
              activePage === 'resources'
                ? 'bg-emerald-500 text-zinc-950 shadow-sm shadow-emerald-500/30'
                : 'border border-zinc-800 bg-zinc-950/90 text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <BookOpen className="h-3 w-3 shrink-0" />
            <span>Resources</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
