import { useRef } from "react";
import { mirror, msg, waLink } from "../data/clinic";
import { emphasize, useScrollFrame } from "../hooks/motion";
import { WhatsAppIcon } from "./Icons";

/** As frases "acendem" conforme a pessoa rola e a árvore do logo cresce junto. */
export default function Mirror() {
  const lines = useRef<(HTMLLIElement | null)[]>([]);
  const tree = useRef<HTMLSpanElement | null>(null);

  useScrollFrame(() => {
    const vh = window.innerHeight;
    const mid = vh * 0.62;
    let lit = -1;
    lines.current.forEach((el, i) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top + r.height / 2 < mid) lit = i;
    });
    lines.current.forEach((el, i) => {
      if (!el) return;
      const on = i <= lit;
      el.style.setProperty("--o", i === lit ? "1" : on ? "0.7" : "0.28");
      el.style.setProperty("--x", on ? "0px" : "14px");
      el.style.setProperty("--s", i === lit ? "1" : "0");
    });
    tree.current?.style.setProperty("--p", String((lit + 1) / mirror.lines.length));
  });

  return (
    <section id="espelho" className="relative overflow-clip bg-mist section-pad">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow" data-reveal="fade">
              <span className="n">01</span>
              <span className="line" />
              Talvez seja com você
            </p>
            <h2 className="h2-section max-w-[14ch]" data-reveal>
              {emphasize(mirror.title)}
            </h2>
            <div className="relative mt-10 hidden h-[17rem] w-[12.2rem] lg:block" aria-hidden="true">
              <span className="tree absolute inset-0 text-lagoon/15" />
              <span ref={tree} className="mirror-tree tree absolute inset-0 text-lagoon" style={{ transition: "clip-path 1s var(--ease-silk)" }} />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol>
            {mirror.lines.map((l, i) => (
              <li
                key={l}
                ref={(el) => {
                  lines.current[i] = el;
                }}
                className="mirror-line grid grid-cols-[1.75rem_1fr_1.25rem] items-start gap-x-5 border-t border-lagoon/20 py-6 last:border-b sm:grid-cols-[2rem_1fr_1.25rem] sm:gap-x-7 sm:py-8"
              >
                <span className="pt-2 font-display text-sm italic text-teal">{String(i + 1).padStart(2, "0")}</span>
                <p className="font-display text-[1.45rem] font-light leading-[1.25] text-ink sm:text-[1.85rem] lg:text-[2rem]">{l}</p>
                <span className="dot mt-3 block size-2.5 rounded-full bg-sea" aria-hidden="true" />
              </li>
            ))}
          </ol>

          <div className="mt-12 max-w-xl" data-reveal>
            <p className="font-display text-[1.35rem] font-light italic leading-snug text-lagoon sm:text-[1.5rem]">{mirror.closing}</p>
            <a href={waLink(msg.espelho)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8">
              <WhatsAppIcon />
              {mirror.cta}
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
