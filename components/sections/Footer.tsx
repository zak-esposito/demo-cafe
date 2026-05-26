export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 md:px-12 md:pt-28 md:pb-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-cream/55">
              <span className="h-px w-10 bg-cream/40" />
              <span>Diolch · Thanks for stopping by</span>
            </div>
            <p className="mt-6 max-w-md font-serif text-2xl leading-snug text-cream md:text-3xl">
              See you Saturday morning — the croissants are out by half eight.
            </p>
            <a
              href="#booking"
              className="mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-cream underline-offset-8 hover:text-terra hover:underline"
            >
              Book a table →
            </a>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 gap-8 md:grid-cols-3">
            <div>
              <div className="text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
                Visit
              </div>
              <div className="mt-4 font-serif text-base leading-relaxed text-cream/90">
                12 Stepney Street
                <br />
                Llanelli SA15 3YA
              </div>
            </div>
            <div>
              <div className="text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
                Contact
              </div>
              <ul className="mt-4 flex flex-col gap-2 font-serif text-base text-cream/90">
                <li>
                  <a href="tel:+441554000000" className="hover:text-terra">
                    01554 000 000
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:hello@bwydcafe.co.uk"
                    className="hover:text-terra"
                  >
                    hello@bwydcafe.co.uk
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-[0.7rem] uppercase tracking-[0.22em] text-cream/55">
                Follow
              </div>
              <ul className="mt-4 flex flex-col gap-2 font-serif text-base text-cream/90">
                <li>
                  <a href="#" className="hover:text-terra">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-terra">
                    Google Reviews
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-terra">
                    TripAdvisor
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 md:mt-28">
          <div
            aria-hidden
            className="font-serif italic leading-[0.85] tracking-[-0.04em] text-cream/95"
            style={{ fontSize: "clamp(4rem, 22vw, 17rem)" }}
          >
            Bwyd <span className="text-terra">Café</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream/15 pt-8 text-[0.7rem] uppercase tracking-[0.22em] text-cream/55 md:flex-row md:items-center md:justify-between">
          <span>© 2026 Bwyd Café · Llanelli, Wales</span>
          <span>
            Site by{" "}
            <a
              href="https://espositodigital.co.uk"
              className="text-cream hover:text-terra"
            >
              Esposito Digital
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
