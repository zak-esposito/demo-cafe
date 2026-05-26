export default function About() {
  return (
    <section id="about" className="bg-cream px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7 md:pt-4">
          <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-muted">
            <span className="h-px w-10 bg-line" />
            <span>02 — Croeso</span>
          </div>

          <h2 className="mt-8 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.02] tracking-[-0.02em] text-ink">
            A small kitchen,
            <br />
            <span className="italic text-terra">a slow morning,</span>
            <br />
            and very good coffee.
          </h2>

          <div className="mt-10 max-w-xl font-sans text-base leading-relaxed text-coffee md:text-lg">
            <p>
              Bwyd Café is an independent kitchen on Stepney Street, run by two
              friends who got tired of bad flat whites in Llanelli. We bake
              first thing, brew all day, and keep the playlist quiet enough to
              hear the conversation at the next table.
            </p>
            <p className="mt-5">
              Everything on the menu is made from scratch — bread from the
              bakery up the road, eggs from a farm in Trimsaran, and beans
              roasted weekly in Swansea. Bring the dog, bring your laptop, bring
              your nan.
            </p>
          </div>

          <div className="mt-10 flex items-center gap-4 text-[0.7rem] uppercase tracking-[0.22em] text-muted">
            <span className="font-serif text-2xl italic text-terra">N &amp; J</span>
            <span>— Owners</span>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-paper">
            <img
              src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=1400&q=80"
              alt="Pouring filter coffee at the bar"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden bg-cream px-5 py-4 text-[0.7rem] uppercase tracking-[0.22em] text-muted md:block">
            <div className="font-serif text-base normal-case tracking-normal italic text-ink">
              House blend
            </div>
            <div className="mt-1">Roasted in Swansea</div>
          </div>
        </div>
      </div>
    </section>
  );
}
