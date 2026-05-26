const HOURS = [
  { day: "Mon — Fri", time: "8:00 — 16:00" },
  { day: "Saturday", time: "9:00 — 16:00" },
  { day: "Sunday", time: "9:00 — 14:00" },
];

export default function FindUs() {
  return (
    <section id="find-us" className="bg-cream px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-muted">
          <span className="h-px w-10 bg-line" />
          <span>05 — Find Us</span>
        </div>

        <h2 className="mt-8 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.0] tracking-[-0.02em] text-ink">
          On Stepney Street,
          <br />
          <span className="italic text-terra">opposite the chemist.</span>
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <div className="text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              The Café
            </div>
            <address className="not-italic mt-3 font-serif text-2xl leading-snug text-ink md:text-3xl">
              12 Stepney Street
              <br />
              Llanelli
              <br />
              <span className="text-muted">SA15 3YA</span>
            </address>

            <div className="mt-10 text-[0.7rem] uppercase tracking-[0.22em] text-muted">
              Opening Hours
            </div>
            <dl className="mt-3 flex flex-col gap-3 font-sans text-base text-coffee">
              {HOURS.map((row) => (
                <div
                  key={row.day}
                  className="flex items-baseline gap-4 border-b border-line/70 pb-3"
                >
                  <dt className="w-32 font-serif text-lg text-ink">{row.day}</dt>
                  <dd className="flex-1 text-right font-serif text-lg tracking-wide text-coffee">
                    {row.time}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 grid grid-cols-2 gap-6 text-[0.72rem] uppercase tracking-[0.22em] text-muted">
              <div>
                <div className="text-ink">3 min walk</div>
                <div className="mt-1">From Llanelli Station</div>
              </div>
              <div>
                <div className="text-ink">Free WiFi</div>
                <div className="mt-1">Ask at the counter</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div
              className="relative aspect-[5/4] w-full overflow-hidden border border-line bg-paper"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(132,117,105,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(132,117,105,0.18) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(112deg, transparent 0%, transparent 45%, rgba(184,85,58,0.10) 45%, rgba(184,85,58,0.10) 48%, transparent 48%, transparent 60%, rgba(132,117,105,0.18) 60%, rgba(132,117,105,0.18) 62%, transparent 62%)",
                }}
              />

              <div className="absolute left-[58%] top-[46%] flex flex-col items-center">
                <div className="relative h-12 w-12">
                  <span className="absolute inset-0 animate-ping rounded-full bg-terra/30" />
                  <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-terra ring-4 ring-cream" />
                </div>
                <div className="mt-3 whitespace-nowrap bg-ink px-3 py-1.5 font-serif text-sm italic text-cream">
                  Bwyd Café
                </div>
              </div>

              <div className="absolute bottom-4 left-4 text-[0.65rem] uppercase tracking-[0.22em] text-muted">
                Stepney Street · Llanelli
              </div>
              <div className="absolute bottom-4 right-4 text-[0.65rem] uppercase tracking-[0.22em] text-muted">
                ↑ N
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Stepney+Street+Llanelli"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-ink underline-offset-8 hover:text-terra hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
