// Almaz Games landing — placeholder for Module 6 polish.
// Real branding (Onyx & Acid palette, animations, full sections) ships in Module 6.

const games = [
  {
    name: "TraceRace",
    status: "live" as const,
    tagline: "Trace the path, climb the leaderboard, win SOL.",
    href: "https://tracerace-almazgames.vercel.app",
  },
  { name: "Game 02", status: "soon" as const },
  { name: "Game 03", status: "soon" as const },
  { name: "Game 04", status: "soon" as const },
  { name: "Game 05", status: "soon" as const },
  { name: "Game 06", status: "soon" as const },
];

export default function Home() {
  const live = games.find((g) => g.status === "live")!;
  const soon = games.filter((g) => g.status === "soon");

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="mx-auto flex max-w-4xl flex-col items-center px-6 pt-24 pb-12 text-center sm:pt-32">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-lime-400">
          Almaz Games
        </p>
        <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-6xl">
          Indie skill games on Solana.
        </h1>
        <p className="mt-6 max-w-xl text-balance text-lg text-zinc-400">
          We build small, fast, on-chain games where skill — not luck — wins.
          One player. One pista. One score on the chain.
        </p>
        <div className="mt-10 flex flex-col items-center gap-2">
          <a
            href={live.href}
            className="inline-flex h-12 items-center rounded-full bg-lime-400 px-8 text-sm font-semibold text-black transition-colors hover:bg-lime-300"
          >
            ▶ Play TraceRace
          </a>
          <p className="text-xs text-zinc-500">
            1 game live · Solana Frontier 2026
          </p>
        </div>
      </section>

      {/* Games grid */}
      <section className="mx-auto max-w-5xl px-6 pb-24">
        <h2 className="mb-6 text-sm uppercase tracking-[0.2em] text-zinc-500">
          Games
        </h2>

        {/* Live game card (large) */}
        <a
          href={live.href}
          className="block rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black p-8 transition-colors hover:border-lime-400/50 sm:p-12"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex h-2 w-2 rounded-full bg-lime-400" />
            <span className="text-xs uppercase tracking-[0.2em] text-lime-400">
              Live
            </span>
          </div>
          <h3 className="mt-4 text-3xl font-semibold sm:text-4xl">{live.name}</h3>
          <p className="mt-3 max-w-lg text-zinc-400">{live.tagline}</p>
          <p className="mt-6 text-sm text-zinc-500">
            tracerace-almazgames.vercel.app →
          </p>
        </a>

        {/* Soon cards (small grid) */}
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {soon.map((g) => (
            <div
              key={g.name}
              className="rounded-xl border border-zinc-900 bg-zinc-950/50 p-6 text-center"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-600">
                Soon
              </p>
              <p className="mt-2 text-sm text-zinc-400">{g.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-3xl space-y-4 border-t border-zinc-900 px-6 py-16 text-zinc-400">
        <h2 className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          About
        </h2>
        <p>
          Almaz Games is a one-developer studio building on Solana. Our thesis is
          simple: skill games stay fun longer than collect-and-flip games, and
          on-chain settlement makes leaderboards trustless.
        </p>
        <p>
          We launched in 2026 with TraceRace, a tracing game where every run is
          recorded on-chain so the top scores can&apos;t be faked. The prize pool
          is funded by entry fees and distributed F1-style to the top 9.
        </p>
        <p>
          More games are being built. Follow along.
        </p>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex max-w-5xl flex-col items-center gap-2 border-t border-zinc-900 px-6 py-8 text-xs text-zinc-600 sm:flex-row sm:justify-between">
        <p>© 2026 Almaz Games</p>
        <p>Built for the Solana Frontier Hackathon 2026</p>
      </footer>
    </main>
  );
}
