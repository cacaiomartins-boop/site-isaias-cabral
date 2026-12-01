import { useRef } from "react";
import { clinic, manifesto } from "../data/clinic";
import { useScrollFrame } from "../hooks/motion";

type Word = { w: string; em: boolean };

function tokenize(s: string): Word[] {
  return s.split("*").flatMap((part, i) =>
    part
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => ({ w, em: i % 2 === 1 })),
  );
}

export default function Manifesto() {
  const words = tokenize(manifesto.text);
  const box = useRef<HTMLDivElement | null>(null);
  const spans = useRef<(HTMLSpanElement | null)[]>([]);

  useScrollFrame(() => {
    const el = box.current;
    if (!el) return;
    const vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    const start = vh * 0.78;
    const end = vh * 0.4;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
    const n = Math.round(p * words.length * 1.05);
    spans.current.forEach((s, i) => s && s.classList.toggle("on", i < n));
  });

  return (
    <section
      id="manifesto"
      data-theme="dark"
      className="grain relative overflow-clip bg-gradient-to-b from-lagoon via-deep to-abyss text-white"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50% 60% at 85% 30%, rgba(133,245,227,0.18), transparent 70%)" }}
        aria-hidden="true"
      />
      <span
        className="tree pointer-events-none absolute -right-[4%] top-1/2 hidden h-[88%] -translate-y-1/2 text-aqua opacity-[0.1] lg:block"
        aria-hidden="true"
      />

      <div className="container-site relative section-pad">
        <div className="flex items-center gap-5 text-[0.75rem] font-medium uppercase tracking-[0.32em] text-aqua" data-reveal="fade">
          <span>Manifesto</span>
          <span className="h-px flex-1 bg-aqua/40" />
          <span className="hidden sm:inline">{clinic.name}</span>
        </div>

        <div ref={box} className="mt-12 max-w-[58rem] lg:mt-16">
          <p
            className="font-display font-light text-white"
            style={{ fontSize: "clamp(2rem, 4.8vw, 4.1rem)", lineHeight: 1.12, letterSpacing: "-0.015em" }}
            aria-label={manifesto.text.replace(/\*/g, "")}
          >
            {words.map((w, i) => (
              <span
                key={i}
                ref={(el) => {
                  spans.current[i] = el;
                }}
                className={`mw ${w.em ? "italic text-aqua" : ""}`}
                aria-hidden="true"
              >
                {w.w}{" "}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-14 max-w-xl lg:mt-20" data-reveal>
          <p className="font-display text-[1.3rem] font-light italic leading-snug text-aqua-soft sm:text-[1.5rem]">“{manifesto.quote}”</p>
          <ul className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 text-[0.78rem] font-medium uppercase tracking-[0.3em] text-white/85">
            {manifesto.values.map((v, i) => (
              <li key={v} className="flex items-center gap-4">
                {i > 0 && <span className="size-1.5 rotate-45 bg-aqua" aria-hidden="true" />}
                {v}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
