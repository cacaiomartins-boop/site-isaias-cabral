import { about, clinic, msg, waLink } from "../data/clinic";
import { emphasize, useCountUp } from "../hooks/motion";
import { ArrowRight, WhatsAppIcon } from "./Icons";

function Seal({ className = "" }: { className?: string }) {
  const text = `PSICÓLOGO CLÍNICO · ${clinic.registry} · ONLINE E PRESENCIAL · `;
  return (
    <div className={`grid size-[8.5rem] place-items-center rounded-full bg-foam shadow-[0_18px_40px_-18px_rgba(3,45,58,0.5)] ring-1 ring-lagoon/15 sm:size-[9.5rem] ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 size-full text-lagoon" aria-hidden="true">
        <defs>
          <path id="seal-circle" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0" />
        </defs>
        <g className="seal-text">
          <text fill="currentColor" fontSize="13.5" fontWeight="500" letterSpacing="4.6" style={{ textTransform: "uppercase" }}>
            <textPath href="#seal-circle">{text}</textPath>
          </text>
        </g>
      </svg>
      <span className="tree h-14 text-lagoon" aria-hidden="true" />
    </div>
  );
}

export default function About() {
  const years = new Date().getFullYear() - clinic.startedYear;
  const [ref, val] = useCountUp(years);

  return (
    <section id="sobre" className="relative overflow-clip section-pad" style={{ background: "linear-gradient(180deg, var(--color-foam) 0%, var(--color-foam) 30%, var(--color-cream) 100%)" }}>
      <div className="container-site">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          {/* foto */}
          <div className="relative mx-auto w-full max-w-[28rem] pb-10 lg:max-w-none">
            <div className="relative mx-auto max-w-[28rem]">
              <div data-reveal="arch" className="arch relative aspect-[4/5] overflow-hidden bg-sand shadow-[0_40px_80px_-40px_rgba(5,86,107,0.5)]">
                <img
                  src="/img/isaias-consultorio.webp"
                  alt="Isaías Cabral sentado em uma poltrona, em um ambiente claro e acolhedor"
                  width={720}
                  height={960}
                  loading="lazy"
                  className="size-full object-cover"
                  style={{ objectPosition: "50% 42%" }}
                />
                <span className="arch pointer-events-none absolute inset-3 border border-white/50" aria-hidden="true" />
              </div>
              <Seal className="absolute -bottom-4 -left-3 sm:-left-10" />
              <div
                data-reveal
                className="absolute -bottom-5 -right-2 rounded-[1.5rem] border border-white/70 bg-white/80 px-5 py-4 shadow-[0_18px_40px_-18px_rgba(3,45,58,0.4)] backdrop-blur-xl sm:-right-8 sm:px-6 sm:py-5"
              >
                <p className="font-display text-[2.4rem] font-light leading-[0.9] text-lagoon tabular-nums sm:text-[3.4rem]">
                  <span ref={ref}>{val}</span>
                  <span className="text-[0.6em]">+</span>
                </p>
                <p className="mt-2 text-[0.9rem] text-ink">anos de consultório</p>
                <p className="font-display text-[0.95rem] italic text-teal">desde {clinic.startedYear}</p>
              </div>
            </div>
          </div>

          {/* texto */}
          <div>
            <p className="eyebrow" data-reveal="fade">
              <span className="n">03</span>
              <span className="line" />
              Quem vai caminhar com você
            </p>
            <h2 className="h2-section" data-reveal>
              {emphasize(about.title)}
            </h2>
            <p className="mt-7 border-l-2 border-sea/50 pl-5 font-display text-[1.35rem] font-light italic leading-snug text-lagoon sm:text-[1.5rem]" data-reveal>
              {about.quote}
            </p>
            <div className="mt-7 space-y-5 text-[1.05rem]" data-reveal>
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <dl className="mt-9 grid gap-x-8 gap-y-5 border-y border-lagoon/15 py-7 sm:grid-cols-2" data-reveal>
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[0.72rem] font-medium uppercase tracking-[0.24em] text-teal">{f.label}</dt>
                  <dd className="mt-1 text-[0.98rem] leading-snug text-ink">
                    {f.value}
                    {f.label === "Registro" && (
                      <>
                        {" "}
                        <a href={clinic.registryUrl} target="_blank" rel="noopener noreferrer" className="u-link ml-1 text-[0.88rem] text-teal">
                          Verificar no conselho <ArrowRight width="0.9em" height="0.9em" className="inline" />
                        </a>
                      </>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <a href={waLink(msg.sobre)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg mt-9" data-reveal>
              <WhatsAppIcon />
              Agendar minha primeira consulta
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </div>

        {/* formação continuada */}
        <div className="mt-20 rounded-[2rem] border border-lagoon/12 bg-white/70 p-7 sm:p-10 lg:mt-28" data-reveal>
          <h3 className="text-[1.7rem] sm:text-[2rem]">
            Formação <em>continuada</em>
          </h3>
          <p className="mt-2 max-w-xl text-[0.98rem] text-muted">Cuidar de pessoas exige estudar sempre. Alguns dos cursos e capacitações que fazem parte do meu caminho:</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {about.courses.map((c) => (
              <div key={c.year} className="border-t border-lagoon/20 pt-4">
                <p className="font-display text-[1.7rem] font-light italic text-sea">{c.year}</p>
                <ul className="mt-2 space-y-2 text-[0.93rem] leading-snug text-text">
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
