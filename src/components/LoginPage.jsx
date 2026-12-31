import { useEffect, useRef, useState } from 'react';
import { Sparkles, Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join(''),
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function GoogleLogo() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function LoginPage({ onLogin, onBack }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [googleNotice, setGoogleNotice] = useState(false);
  const [googleReady, setGoogleReady] = useState(false);
  const googleBtnRef = useRef(null);

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;

    const initGoogle = () => {
      if (!window.google?.accounts?.id) return;
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => {
          const payload = decodeJwtPayload(response?.credential || '');
          if (!payload?.email) {
            setError('Google sign-in failed. Please try again.');
            return;
          }
          onLogin({
            name: payload.name || payload.email.split('@')[0],
            email: payload.email,
            picture: payload.picture || '',
            provider: 'google',
          });
        },
      });
      if (googleBtnRef.current) {
        googleBtnRef.current.innerHTML = '';
        window.google.accounts.id.renderButton(googleBtnRef.current, {
          theme: 'filled_black',
          size: 'large',
          shape: 'pill',
          text: isSignUp ? 'signup_with' : 'continue_with',
          width: 340,
        });
      }
      setGoogleReady(true);
    };

    const existing = document.getElementById('google-gsi-client');
    if (existing) {
      if (window.google?.accounts?.id) initGoogle();
      else existing.addEventListener('load', initGoogle, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-gsi-client';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = initGoogle;
    script.onerror = () => setError('Could not load Google Sign-In. Please check your connection.');
    document.head.appendChild(script);
  }, [isSignUp, onLogin]);

  const handleGoogleFallbackClick = () => {
    if (GOOGLE_CLIENT_ID) {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.prompt();
      } else {
        setError('Google Sign-In is still loading. Please try again in a moment.');
      }
      return;
    }
    setError('');
    setGoogleNotice((prev) => !prev);
  };

  const handleDemoGoogleLogin = () => {
    onLogin({
      name: 'Google User',
      email: 'google.user@mimicai.demo',
      provider: 'google-demo',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    const displayName =
      name.trim() || cleanEmail.split('@')[0].replace(/[._-]+/g, ' ');
    onLogin({
      name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
      email: cleanEmail,
      provider: 'email',
    });
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-11rem)] max-w-md flex-col justify-center py-8">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex w-fit items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Studio
      </button>

      <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/75 p-7 shadow-2xl shadow-black/40 backdrop-blur-sm">
        {/* Brand Header */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 p-[1px] shadow-lg shadow-amber-500/20">
            <div className="flex h-full w-full items-center justify-center rounded-[15px] bg-zinc-950">
              <Sparkles className="h-5 w-5 text-amber-300" />
            </div>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h1>
          <p className="mt-1 text-xs text-zinc-400">
            {isSignUp
              ? 'Start recreating viral photo & video styles'
              : 'Sign in to your MimicAI workspace'}
          </p>
        </div>

        {/* Google Sign-In / Sign-Up */}
        <div className="mb-4 space-y-2.5">
          {GOOGLE_CLIENT_ID && googleReady ? (
            <div ref={googleBtnRef} className="flex justify-center" />
          ) : (
            <button
              type="button"
              onClick={handleGoogleFallbackClick}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-zinc-700/90 bg-zinc-950/90 px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-amber-500/60 hover:bg-zinc-900"
            >
              <GoogleLogo />
              {isSignUp ? 'Sign up with Google' : 'Continue with Google'}
            </button>
          )}

          {googleNotice && !GOOGLE_CLIENT_ID && (
            <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-amber-100">
              <p className="leading-relaxed">
                Live Google OAuth needs a free{' '}
                <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-[11px] text-amber-300">
                  VITE_GOOGLE_CLIENT_ID
                </code>{' '}
                from Google Cloud Console added to your Vercel environment variables.
              </p>
              <button
                type="button"
                onClick={handleDemoGoogleLogin}
                className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400"
              >
                <GoogleLogo />
                Continue with Google (Demo)
              </button>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="relative my-4 flex items-center">
          <div className="h-px flex-1 bg-zinc-800" />
          <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
            or with email
          </span>
          <div className="h-px flex-1 bg-zinc-800" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label htmlFor="login-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                Name
              </label>
              <input
                id="login-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Pawan"
                autoComplete="name"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 py-2.5 pr-3.5 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1.5 block text-xs font-medium text-zinc-300"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950/90 py-2.5 pr-10 pl-10 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-500 transition hover:text-zinc-300"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:brightness-110"
          >
            {isSignUp ? 'Create Account' : 'Sign In'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-4 text-xs">
          <button
            type="button"
            onClick={() => {
              setIsSignUp((prev) => !prev);
              setError('');
            }}
            className="text-amber-300 transition hover:text-amber-200"
          >
            {isSignUp ? 'Already have an account? Sign in' : 'New here? Create account'}
          </button>
          <button
            type="button"
            onClick={onBack}
            className="text-zinc-500 transition hover:text-zinc-300"
          >
            Continue as guest
          </button>
        </div>

        <p className="mt-4 text-center text-[10px] leading-relaxed text-zinc-500">
          {GOOGLE_CLIENT_ID
            ? 'Google Sign-In is enabled. Email sign-in runs locally in your browser.'
            : 'Email sign-in runs locally in your browser. Add VITE_GOOGLE_CLIENT_ID in Vercel for live Google OAuth.'}
        </p>
      </div>
    </div>
  );
}
