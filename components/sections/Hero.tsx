export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden text-cream"
    >
      <img
        src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=2400&q=80"
        alt="Inside Bwyd Café — warm wood, soft light, the morning rush settling in"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(34,25,21,0.55) 0%, rgba(34,25,21,0.30) 40%, rgba(34,25,21,0.85) 100%)",
        }}
      />

      <div className="relative z-10 flex min-h-screen flex-col px-6 py-8 md:px-12 md:py-10">
        <nav className="flex items-center justify-between">
          <span className="font-serif text-xl tracking-tight md:text-2xl">
            Bwyd<span className="italic text-terra"> Café</span>
          </span>
          <ul className="hidden gap-8 text-[0.78rem] uppercase tracking-[0.18em] text-cream/80 md:flex">
            <li>
              <a href="#menu" className="hover:text-cream">
                Menu
              </a>
            </li>
            <li>
              <a href="#booking" className="hover:text-cream">
                Book
              </a>
            </li>
            <li>
              <a href="#find-us" className="hover:text-cream">
                Visit
              </a>
            </li>
          </ul>
          <a
            href="#booking"
            className="rounded-full border border-cream/40 px-4 py-2 text-[0.7rem] uppercase tracking-[0.18em] text-cream/90 hover:bg-cream hover:text-ink md:hidden"
          >
            Book
          </a>
        </nav>

        <div className="mt-auto flex flex-col gap-8">
          <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-cream/70">
            <span className="h-px w-10 bg-cream/40" />
            <span>Llanelli · Wales · Est. 2026</span>
          </div>

          <h1 className="font-serif text-[clamp(3.5rem,13vw,9rem)] leading-[0.92] tracking-[-0.02em]">
            Bwyd
            <br />
            <span className="italic text-terra">Café</span>
          </h1>

          <p className="max-w-xl font-sans text-base leading-relaxed text-cream/85 md:text-lg">
            Good food. Great coffee.{" "}
            <span className="text-cream">Found on Google.</span>
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#booking"
              className="group inline-flex items-center gap-3 rounded-full bg-terra px-7 py-4 text-sm font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-terra-deep"
            >
              Book a Table
              <span
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 px-2 py-4 text-sm uppercase tracking-[0.16em] text-cream/80 underline-offset-8 hover:text-cream hover:underline"
            >
              See the menu
            </a>
          </div>
        </div>

        <div className="mt-12 flex items-end justify-between text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
          <span>Open today · 8 — 4</span>
          <span className="hidden md:inline">No. 01 / Hello</span>
        </div>
      </div>
    </section>
  );
}
