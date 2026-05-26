import { menu } from "@/lib/menu";

export default function Menu() {
  return (
    <section
      id="menu"
      className="relative bg-paper px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.28em] text-muted">
              <span className="h-px w-10 bg-line" />
              <span>03 — The Menu</span>
            </div>
            <h2 className="mt-6 font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.0] tracking-[-0.02em] text-ink">
              From the <span className="italic text-terra">kitchen</span>,
              <br />
              the bar, and the oven.
            </h2>
          </div>
          <p className="max-w-xs font-sans text-sm leading-relaxed text-muted">
            Served daily from 8 until 4. Specials change with what the bakery
            sent over.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-14 md:mt-20 md:grid-cols-3 md:gap-10">
          {menu.map((cat, idx) => (
            <div key={cat.id} className="flex flex-col">
              <div className="flex items-baseline justify-between border-b border-line pb-4">
                <h3 className="font-serif text-3xl tracking-tight text-ink">
                  {cat.title}
                </h3>
                <span className="font-sans text-[0.7rem] uppercase tracking-[0.22em] text-muted">
                  0{idx + 1} / {cat.welsh}
                </span>
              </div>

              <ul className="mt-6 flex flex-col gap-6">
                {cat.items.map((item) => (
                  <li key={item.name} className="group">
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-lg text-ink">
                        {item.name}
                      </span>
                      <span
                        className="flex-1 translate-y-[-4px] border-b border-dotted border-line"
                        aria-hidden
                      />
                      <span className="font-serif text-lg text-terra">
                        {item.price}
                      </span>
                    </div>
                    {item.description ? (
                      <p className="mt-1 max-w-[26ch] font-sans text-sm leading-snug text-muted">
                        {item.description}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center gap-6 border-t border-line pt-8 text-[0.72rem] uppercase tracking-[0.22em] text-muted">
          <span>Allergens on request</span>
          <span className="hidden h-3 w-px bg-line md:inline" />
          <span>Card preferred — Apple Pay accepted</span>
          <span className="hidden h-3 w-px bg-line md:inline" />
          <span>Dogs welcome</span>
        </div>
      </div>
    </section>
  );
}
