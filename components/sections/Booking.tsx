export default function Booking() {
  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-ink px-6 py-24 text-cream md:px-12 md:py-40"
    >
      <img
        src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=2000&q=80"
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-15"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 70% 40%, rgba(184,85,58,0.18) 0%, rgba(34,25,21,0.0) 60%), linear-gradient(180deg, rgba(34,25,21,0.65), rgba(34,25,21,0.95))",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-cream/60">
          <span className="h-px w-10 bg-cream/40" />
          <span>04 — Reservations</span>
        </div>

        <h2 className="mt-8 font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.98] tracking-[-0.02em]">
          Save yourself
          <br />
          a <span className="italic text-terra">good table.</span>
        </h2>

        <p className="mt-10 max-w-xl font-sans text-base leading-relaxed text-cream/80 md:text-lg">
          Weekends fill up by 10. Drop us a call, or book online in about
          fourteen seconds. Groups of six or more — give us a shout first.
        </p>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="#"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-terra px-8 py-5 text-sm font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:bg-terra-deep"
          >
            Book online
            <span
              aria-hidden
              className="transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </a>
          <a
            href="tel:+441554000000"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-cream/30 px-8 py-5 text-sm font-medium uppercase tracking-[0.16em] text-cream transition-colors hover:border-cream"
          >
            <span aria-hidden className="text-cream/70 group-hover:text-cream">
              ☎
            </span>
            01554 000 000
          </a>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-cream/15 pt-10 md:grid-cols-4">
          <div>
            <div className="font-serif text-3xl text-cream md:text-4xl">
              28
              <span className="text-xl text-terra">+</span>
            </div>
            <div className="mt-2 text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
              Covers inside
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl text-cream md:text-4xl">
              12
            </div>
            <div className="mt-2 text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
              Out on the pavement
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl text-cream md:text-4xl">
              90<span className="text-xl text-terra">m</span>
            </div>
            <div className="mt-2 text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
              Average stay
            </div>
          </div>
          <div>
            <div className="font-serif text-3xl text-cream md:text-4xl">
              4.9
              <span className="text-xl text-terra">★</span>
            </div>
            <div className="mt-2 text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
              On Google, somehow
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
