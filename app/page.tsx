import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
      {/* Nature: repeating leaf pattern (higher frequency) */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.08] dark:opacity-[0.12]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='64' height='64' viewBox='0 0 64 64' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M32 8 C48 20 56 36 32 56 C16 36 24 20 32 8 Z' fill='none' stroke='%23156534' stroke-width='1' stroke-linejoin='round'/%3E%3Cpath d='M32 12 L32 52' fill='none' stroke='%23156534' stroke-width='0.8'/%3E%3C/svg%3E")`,
          backgroundSize: "40px 40px",
        }}
      />
      {/* Nature gradient orbs: sage, sky, warm light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-72 bg-emerald-100/80 dark:bg-emerald-950/50 rounded-b-[50%] -z-10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-sky-100/70 dark:bg-sky-950/40 rounded-full -z-10 blur-3xl translate-x-1/4 translate-y-1/4" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-amber-50/60 dark:bg-amber-950/30 rounded-full -z-10 blur-3xl -translate-x-1/4" />
      {/* Nature motifs - increased frequency */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <svg className="absolute top-16 left-10 w-14 h-14 text-emerald-500/50 dark:text-emerald-600/40" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 4 C28 12 34 22 20 36 C12 22 12 12 20 4 Z" />
        </svg>
        <svg className="absolute top-12 right-24 w-10 h-10 text-emerald-500/40 dark:text-emerald-600/35" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 4 C28 12 34 22 20 36 C12 22 12 12 20 4 Z" />
        </svg>
        <svg className="absolute top-1/3 left-6 w-8 h-8 text-emerald-500/35 dark:text-emerald-600/30" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 4 C28 12 34 22 20 36 C12 22 12 12 20 4 Z" />
        </svg>
        <svg className="absolute top-24 right-14 w-24 h-16 text-slate-400/50 dark:text-slate-500/40" viewBox="0 0 48 32" fill="currentColor">
          <path d="M0 32 L12 12 L24 20 L36 8 L48 32 Z" />
        </svg>
        <svg className="absolute top-1/4 right-8 w-16 h-11 text-slate-400/40 dark:text-slate-500/35" viewBox="0 0 48 32" fill="currentColor">
          <path d="M0 32 L12 12 L24 20 L36 8 L48 32 Z" />
        </svg>
        <svg className="absolute bottom-32 left-12 w-12 h-12 text-amber-400/50 dark:text-amber-500/40" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="6" />
          <path d="M12 2 L12 4 M12 20 L12 22 M2 12 L4 12 M20 12 L22 12 M4.2 4.2 L5.6 5.6 M18.4 18.4 L19.8 19.8 M4.2 19.8 L5.6 18.4 M18.4 5.6 L19.8 4.2" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </svg>
        <svg className="absolute top-20 right-1/3 w-8 h-8 text-amber-400/40 dark:text-amber-500/35" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="6" />
          <path d="M12 2 L12 4 M12 20 L12 22 M2 12 L4 12 M20 12 L22 12 M4.2 4.2 L5.6 5.6 M18.4 18.4 L19.8 19.8 M4.2 19.8 L5.6 18.4 M18.4 5.6 L19.8 4.2" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </svg>
        <svg className="absolute bottom-20 right-16 w-16 h-20 text-emerald-600/40 dark:text-emerald-700/50" viewBox="0 0 32 40" fill="currentColor">
          <path d="M16 4 L28 36 L4 36 Z" />
          <rect x="13" y="36" width="6" height="4" />
        </svg>
        <svg className="absolute bottom-40 right-1/4 w-12 h-15 text-emerald-600/35 dark:text-emerald-700/45" viewBox="0 0 32 40" fill="currentColor">
          <path d="M16 4 L28 36 L4 36 Z" />
          <rect x="13" y="36" width="6" height="4" />
        </svg>
        <svg className="absolute bottom-1/3 left-20 w-10 h-12 text-emerald-600/35 dark:text-emerald-700/40" viewBox="0 0 32 40" fill="currentColor">
          <path d="M16 4 L28 36 L4 36 Z" />
          <rect x="13" y="36" width="6" height="4" />
        </svg>
      </div>

      <div className="flex flex-col items-center gap-8 max-w-md">
        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100/90 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border border-emerald-300/60 dark:border-emerald-700/50">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Your next adventure
        </span>

        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-emerald-600 dark:from-emerald-400 dark:to-emerald-200">
            Travel
          </span>{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-emerald-500 to-teal-600 dark:from-sky-400 dark:via-emerald-400 dark:to-teal-400">
            Bingo
          </span>
        </h1>

        <p className="text-stone-600 dark:text-stone-400 text-lg leading-relaxed max-w-sm">
          Turn your trips into a fun challenge. Complete travel experiences
          and get BINGO along the way.
        </p>

        <Link
          href="/game"
          className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 dark:from-emerald-500 dark:to-teal-500 dark:hover:from-emerald-600 dark:hover:to-teal-600 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          style={{ fontFamily: "var(--font-geist-sans), sans-serif" }}
        >
          Start Game
          <span className="inline-block transition-transform group-hover:translate-x-0.5" aria-hidden>
            →
          </span>
        </Link>

        <p className="text-sm text-stone-500 dark:text-stone-500">
          No account needed — play in your browser
        </p>
      </div>
    </main>
  )
}