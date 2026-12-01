import { useEffect, useRef, useState } from "react";
import { alsoTreat, msg, themes, waLink } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { ArrowLeft, ArrowRight, WhatsAppIcon } from "./Icons";

export default function Themes() {
  const track = useRef<HTMLUListElement | null>(null);
  const [prog, setProg] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      const p = max > 0 ? el.scrollLeft / max : 0;
      setProg(p);
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>(".theme-card");
    const step = (card?.offsetWidth ?? 340) + 24;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="temas" className="relative overflow-clip bg-cream pt-24 sm:pt-32 lg:pt-36">
      <span className="tree pointer-events-none absolute -right-[6%] bottom-0 hidden h-[75%] text-lagoon opacity-[0.05] lg:block" aria-hidden="true" />

      <div className="container-site grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow" data-reveal="fade">
            <span className="n">02</span>
            <span className="line" />
            Como posso ajudar
          </p>
          <h2 className="h2-section max-w-[18ch]" data-reveal>
            {emphasize("Um espaço para entender o que se repete *e abrir outros caminhos.*")}
          </h2>
        </div>
        <p className="max-w-md text-[1.05rem] lg:col-span-4 lg:justify-self-end" data-reveal style={{ ["--d" as string]: "150ms" }}>
          Cada pessoa chega com a sua história. Estes são alguns dos temas que mais trabalho em consultório, mas o seu não precisa caber em uma lista.
        </p>
      </div>

      <ul ref={track} className="track mt-10" aria-label="Temas atendidos">
        {themes.map((t, i) => (
          <li key={t.tag} className="theme-card">
            <article className="arch relative flex h-[35rem] flex-col items-center bg-white px-7 pb-7 pt-[4.5rem] text-center shadow-[0_1px_1px_rgba(5,86,107,0.04),0_28px_60px_-28px_rgba(5,86,107,0.35)]">
              <span className="arch pointer-events-none absolute inset-2.5 border border-lagoon/12" aria-hidden="true" />
              <span
                className="arch pointer-events-none absolute inset-0 opacity-70"
                style={{ background: "radial-gradient(70% 45% at 50% 0%, var(--color-mist), transparent 75%)" }}
                aria-hidden="true"
              />
              <span className="relative font-display text-[2.7rem] font-light italic leading-none text-sea">{String(i + 1).padStart(2, "0")}</span>
              <p className="relative mt-4 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-lagoon">{t.label}</p>
              <h3 className="relative mt-4 text-[1.55rem] leading-[1.12]">{emphasize(t.title)}</h3>
              <p className="relative mt-4 text-[0.98rem] leading-[1.6]">{t.text}</p>
              <div className="relative mt-auto flex w-full items-center gap-3 pt-5 text-lagoon/45" aria-hidden="true">
                <span className="h-px flex-1 bg-current" />
                <span className="size-1.5 rounded-full bg-current" />
                <span className="h-px flex-1 bg-current" />
              </div>
              <a
                href={waLink(msg.tema(t.tag))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline relative mt-5 w-full"
              >
                Conversar sobre isso
                <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
              </a>
            </article>
          </li>
        ))}

        <li className="theme-card">
          <article className="grain arch relative flex h-[35rem] flex-col items-center overflow-hidden bg-gradient-to-b from-sea via-lagoon to-abyss px-7 pb-8 pt-[4.5rem] text-center text-white" data-theme="dark">
            <span className="tree h-24 text-white" aria-hidden="true" />
            <h3 className="mt-6 text-[1.7rem] leading-tight">Não encontrou o seu tema aqui?</h3>
            <p className="mt-4 text-[0.98rem] leading-[1.6] text-white/85">
              Tudo bem. Muitas vezes o que traz alguém à terapia é difícil de nomear. Podemos começar por uma conversa.
            </p>
            <a href={waLink(msg.geral)} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-auto w-full">
              <WhatsAppIcon />
              Falar com o Isaías
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </article>
        </li>
      </ul>

      <div className="container-site flex items-center gap-6 pb-4">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={edge.start}
            aria-label="Temas anteriores"
            className="grid size-12 place-items-center rounded-full border border-lagoon/30 text-lagoon transition hover:bg-lagoon hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-lagoon"
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={edge.end}
            aria-label="Próximos temas"
            className="grid size-12 place-items-center rounded-full border border-lagoon/30 text-lagoon transition hover:bg-lagoon hover:text-white disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-lagoon"
          >
            <ArrowRight />
          </button>
        </div>
        <div className="h-px flex-1 bg-lagoon/15" aria-hidden="true">
          <div className="h-full origin-left bg-lagoon transition-transform duration-300" style={{ transform: `scaleX(${0.12 + 0.88 * prog})` }} />
        </div>
      </div>

      <div className="container-site pb-24 pt-12 sm:pb-28" data-reveal>
        <p className="text-[0.75rem] font-medium uppercase tracking-[0.28em] text-teal">Também acompanho</p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {alsoTreat.map((a) => (
            <li key={a} className="rounded-full border border-lagoon/20 bg-white/70 px-4 py-2 text-[0.92rem] text-text">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
