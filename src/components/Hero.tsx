import { clinic, hero, msg, waLink } from "../data/clinic";
import { ArrowRight, Star, WhatsAppIcon } from "./Icons";

function Underline() {
  return (
    <svg
      className="pointer-events-none absolute left-[-2%] top-[82%] h-[0.3em] w-[104%] text-aqua"
      viewBox="0 0 400 26"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path className="draw-path" pathLength={1} d="M3 17.2C64 11.4 142 8.2 220 8.8c62 .5 118 3.5 177 8.6" strokeWidth="2.6" style={{ ["--d" as string]: "1500ms" }} />
      <path className="draw-path" pathLength={1} d="M54 21.8c78-4.6 164-6.2 262-3.2" strokeWidth="1.25" opacity=".5" style={{ ["--d" as string]: "1750ms" }} />
    </svg>
  );
}

export default function Hero({ go }: { go: boolean }) {
  const [l1, l2] = hero.title;
  const [pre, em] = l2.split("*").filter((_, i) => i !== 2);
  const years = new Date().getFullYear() - clinic.startedYear;

  return (
    <section
      id="inicio"
      data-theme="dark"
      className={`hero-bg relative isolate overflow-clip text-white ${go ? "hero-go" : ""}`}
    >
      {/* árvore fantasma */}
      <span
        className="tree pointer-events-none absolute -left-[8%] bottom-[-8%] -z-10 hidden h-[78%] text-white opacity-[0.06] lg:block"
        aria-hidden="true"
      />

      <div className="container-site grid min-h-svh items-center gap-10 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-[clamp(3rem,8svh,4rem)] lg:pt-[clamp(5.25rem,12svh,7rem)]">
        {/* texto */}
        <div className="relative z-10">
          <ul
            className="hero-in flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.72rem] font-medium uppercase tracking-[0.26em] text-aqua-soft"
            style={{ ["--d" as string]: "150ms" }}
          >
            <li className="hidden h-px w-8 bg-aqua/60 sm:block" aria-hidden="true" />
            {hero.eyebrow.map((e, i) => (
              <li key={e} className="flex items-center gap-3">
                {i > 0 && <span className="size-[3px] rounded-full bg-aqua/80" aria-hidden="true" />}
                {e}
              </li>
            ))}
          </ul>

          <h1
            className="mt-6 max-w-[11em] text-white"
            style={{ fontSize: "clamp(2.75rem, min(6.4vw, 8.6svh), 5.6rem)", lineHeight: 1 }}
          >
            <span className="hero-h1-line">
              <span style={{ ["--d" as string]: "350ms" }}>{l1}</span>
            </span>
            <span className="hero-h1-line">
              <span style={{ ["--d" as string]: "480ms" }}>
                {pre}
                <em className="relative inline-block">
                  {em}
                  <Underline />
                </em>
              </span>
            </span>
          </h1>

          <p
            className="hero-in mt-7 max-w-[34rem] text-[1.1rem] leading-[1.65] text-white/85 sm:text-[1.15rem]"
            style={{ ["--d" as string]: "950ms" }}
          >
            {hero.sub}
          </p>

          <div className="hero-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-4" style={{ ["--d" as string]: "1100ms" }}>
            <a href={waLink(msg.geral)} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg">
              <WhatsAppIcon />
              Agendar uma conversa
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
            <a href="#processo" className="u-link inline-flex items-center gap-2 text-[1rem] text-white">
              Como funciona <ArrowRight />
            </a>
          </div>

          <p className="hero-in mt-9 text-[0.92rem] text-white/70" style={{ ["--d" as string]: "1250ms" }}>
            {clinic.fullName} · {clinic.registry}
            <br />
            Online para todo o Brasil · Presencial no Rio de Janeiro
          </p>
        </div>

        {/* retrato */}
        <div className="relative mx-auto w-full max-w-[min(100%,34rem,calc(100svh-13rem))] lg:justify-self-center">
          <div className="hero-photo relative aspect-square">
            <span className="ring-spin absolute -inset-[7%] rounded-full border border-dashed border-white/25" aria-hidden="true" />
            <span className="absolute -inset-[2.5%] rounded-full border border-white/20" aria-hidden="true" />
            <div className="absolute inset-0 overflow-hidden rounded-full bg-aqua-soft shadow-[0_40px_90px_-30px_rgba(2,40,52,0.7)] ring-8 ring-white/10">
              <img
                src="/img/isaias-retrato.webp"
                alt={`${clinic.fullName}, psicólogo, sorrindo`}
                width={960}
                height={960}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>

            <div
              className="hero-in float-a absolute -left-2 bottom-[8%] flex items-center gap-3 rounded-2xl border border-white/50 bg-white/85 px-4 py-3 text-ink shadow-[0_18px_40px_-18px_rgba(3,45,58,0.55)] backdrop-blur-md sm:-left-8"
              style={{ ["--d" as string]: "1700ms" }}
            >
              <span className="font-display text-[2.1rem] font-light leading-none text-lagoon">{clinic.rating.value}</span>
              <span className="leading-tight">
                <span className="flex gap-0.5 text-gold" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} width="0.85rem" height="0.85rem" />
                  ))}
                </span>
                <span className="mt-0.5 block text-[0.78rem] text-text">{clinic.rating.count} avaliações no Doctoralia</span>
              </span>
            </div>

            <div
              className="hero-in float-b absolute -right-1 top-[10%] rounded-2xl border border-white/50 bg-white/85 px-4 py-3 text-ink shadow-[0_18px_40px_-18px_rgba(3,45,58,0.55)] backdrop-blur-md sm:-right-6"
              style={{ ["--d" as string]: "1900ms" }}
            >
              <span className="block font-display text-[1.9rem] font-light leading-none text-lagoon">{years}+ anos</span>
              <span className="mt-1 block text-[0.78rem] text-text">de consultório</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#espelho"
        className="hero-in absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.68rem] uppercase tracking-[0.3em] text-white/70 lg:flex [@media(max-height:780px)]:!hidden"
        style={{ ["--d" as string]: "2100ms" }}
        aria-label="Rolar para a próxima seção"
      >
        {hero.cue}
        <span className="cue-line block h-8 w-px bg-white/60" />
      </a>
    </section>
  );
}
