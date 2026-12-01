import { clinic, footer, nav, msg, themes, waLink } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { WhatsAppIcon } from "./Icons";

export default function Footer() {
  const chars = "ISAÍAS CABRAL".split("");
  return (
    <footer data-theme="dark" className="grain relative overflow-hidden bg-abyss text-white" style={{ borderRadius: "2.5rem 2.5rem 0 0" }}>
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 60% at 80% 0%, rgba(31,154,160,0.35), transparent 70%)" }} aria-hidden="true" />
      <div className="container-site relative pt-20 sm:pt-24">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-[16ch] font-display font-light text-white" style={{ fontSize: "clamp(2.2rem, 4.6vw, 4rem)", lineHeight: 1.04 }}>
            <span className="em-text">{emphasize(footer.tagline)}</span>
          </p>
          <a href={waLink(msg.header)} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg">
            <WhatsAppIcon />
            Agendar conversa
            <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
          </a>
        </div>

        <div className="mt-16 grid gap-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Rodapé">
            <h4 className="text-[0.75rem] font-medium uppercase tracking-[0.3em] text-aqua">Navegação</h4>
            <ul className="mt-5 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="u-link text-white/80 hover:text-white">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h4 className="text-[0.75rem] font-medium uppercase tracking-[0.3em] text-aqua">Temas</h4>
            <ul className="mt-5 space-y-2.5 text-white/80">
              {themes.slice(0, 7).map((t) => (
                <li key={t.tag}>{t.label}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[0.75rem] font-medium uppercase tracking-[0.3em] text-aqua">Contato</h4>
            <ul className="mt-5 space-y-3 text-white/80">
              <li>
                <a href={waLink(msg.header)} target="_blank" rel="noopener noreferrer" className="u-link inline-flex items-center gap-2 hover:text-white">
                  <WhatsAppIcon /> {clinic.whatsappLabel}
                </a>
              </li>
              <li>
                <a href={clinic.doctoraliaUrl} target="_blank" rel="noopener noreferrer" className="u-link hover:text-white">
                  Perfil no Doctoralia
                </a>
              </li>
              {clinic.instagram && (
                <li>
                  <a href={`https://instagram.com/${clinic.instagram}`} target="_blank" rel="noopener noreferrer" className="u-link hover:text-white">
                    @{clinic.instagram}
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div>
            <h4 className="text-[0.75rem] font-medium uppercase tracking-[0.3em] text-aqua">Atendimento</h4>
            <ul className="mt-5 space-y-2.5 text-white/80">
              <li>Online para todo o Brasil</li>
              <li>Presencial no Rio de Janeiro</li>
              <li>Adultos e adolescentes (12+)</li>
              <li>Orientação psicanalítica</li>
            </ul>
          </div>
        </div>

        {/* nome gigante */}
        <div data-inview className="mt-16 flex items-center justify-center gap-4 overflow-hidden sm:gap-8" aria-hidden="true">
          <span className="hidden h-px flex-1 bg-white/20 sm:block" />
          <span className="tree h-10 flex-none text-aqua sm:h-16" />
          <p className="flex flex-none font-display font-light italic text-white" style={{ fontSize: "clamp(1.7rem, 7.2vw, 6rem)", lineHeight: 1.15 }}>
            {chars.map((c, i) => (
              <span key={i} className="overflow-hidden" style={{ display: "inline-block", paddingTop: "0.3em", marginTop: "-0.3em" }}>
                <span className="wm-char" style={{ ["--d" as string]: `${200 + i * 55}ms`, whiteSpace: "pre" }}>
                  {c}
                </span>
              </span>
            ))}
          </p>
          <span className="hidden h-px flex-1 bg-white/20 sm:block" />
        </div>

        <p className="mt-12 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-center text-[0.92rem] text-white/80">{clinic.emergency}</p>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 py-8 text-[0.85rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {clinic.fullName} · {clinic.registry} ·{" "}
            <a href={clinic.registryUrl} target="_blank" rel="noopener noreferrer" className="u-link hover:text-white">
              Verificar registro no conselho
            </a>
          </p>
          <p>© {new Date().getFullYear()} {clinic.name}</p>
        </div>
      </div>
    </footer>
  );
}
