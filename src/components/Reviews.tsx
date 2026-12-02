import { useState } from "react";
import { clinic, footer, reviews } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { ArrowRight, Pause, PlayIcon, Star } from "./Icons";

function Card({ who, text, hidden }: { who: string; text: string; hidden?: boolean }) {
  return (
    <figure
      aria-hidden={hidden || undefined}
      className="flex w-[min(84vw,24rem)] flex-none flex-col rounded-[1.5rem] border border-lagoon/12 bg-white p-7 shadow-[0_24px_50px_-34px_rgba(5,86,107,0.35)]"
    >
      <span className="h-12 font-display text-[5rem] leading-[0.9] text-sea/70" aria-hidden="true">“</span>
      <blockquote className="font-display text-[1.2rem] font-light leading-[1.4] text-ink">{text}</blockquote>
      <figcaption className="mt-auto flex items-center gap-3 border-t border-lagoon/12 pt-5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-muted" style={{ marginTop: "1.75rem" }}>
        <span className="grid size-9 flex-none place-items-center rounded-full bg-mist font-display text-[0.9rem] tracking-normal text-lagoon">{who.replace(/[^A-ZÀ-Ú]/g, "").slice(0, 2)}</span>
        {who} · Doctoralia
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="avaliacoes" className="relative overflow-clip bg-cream section-pad">
      <div className="container-site">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow" data-reveal="fade">
              <span className="n">06</span>
              <span className="line" />
              Acolhimento
            </p>
            <h2 className="h2-section max-w-[18ch]" data-reveal>
              {emphasize("O cuidado, *nas palavras de quem já passou por aqui.*")}
            </h2>
          </div>
          <a
            href={clinic.doctoraliaUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-reveal="scale"
            className="group flex items-center gap-5 rounded-[1.5rem] border border-lagoon/15 bg-foam px-6 py-5 lg:col-span-5 lg:justify-self-end"
          >
            <span className="font-display text-[3.25rem] font-light leading-[0.85] text-lagoon">{clinic.rating.value}</span>
            <span>
              <span className="flex gap-1 text-gold" role="img" aria-label="5 de 5 estrelas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} width="1.05rem" height="1.05rem" />
                ))}
              </span>
              <span className="mt-1 flex items-center gap-1.5 text-[0.92rem] text-ink">
                {clinic.rating.count} avaliações no Doctoralia
                <ArrowRight width="1em" height="1em" className="transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </span>
          </a>
        </div>
      </div>

      <div className="marquee-wrap mt-14 overflow-hidden py-4" data-paused={paused} data-reveal="fade" role="group" aria-label="Avaliações de pacientes">
        <div className="marquee">
          {reviews.map((r) => (
            <Card key={r.who + r.text.slice(0, 8)} {...r} />
          ))}
          {reviews.map((r) => (
            <Card key={"b" + r.who + r.text.slice(0, 8)} {...r} hidden />
          ))}
        </div>
      </div>

      <div className="container-site mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-[0.88rem] text-muted">{footer.disclaimer}</p>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
          className="inline-flex flex-none items-center gap-2 self-start rounded-full border border-lagoon/25 px-4 py-2 text-[0.85rem] text-lagoon transition hover:bg-lagoon hover:text-white"
        >
          {paused ? <PlayIcon width="0.9em" height="0.9em" /> : <Pause width="0.9em" height="0.9em" />}
          {paused ? "Retomar o movimento" : "Pausar o movimento"}
        </button>
      </div>
    </section>
  );
}
