import { msg, process, waLink } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { WhatsAppIcon } from "./Icons";

export default function Process() {
  return (
    <section id="processo" className="relative overflow-clip bg-mist section-pad">
      <div className="container-site">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow" data-reveal="fade">
              <span className="n">04</span>
              <span className="line" />
              Como funciona
            </p>
            <h2 className="h2-section max-w-[16ch]" data-reveal>
              {emphasize(process.title)}
            </h2>
          </div>
          <p className="text-[1.05rem] lg:col-span-5" data-reveal style={{ ["--d" as string]: "150ms" }}>
            {process.sub}
          </p>
        </div>

        <ol data-inview className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {process.steps.map((s, i) => {
            const last = i === process.steps.length - 1;
            const d = i * 420;
            return (
              <li key={s.n} className="relative pl-14 lg:pl-0">
                {/* trilho: vertical no celular */}
                <span className="absolute left-[0.7rem] top-8 w-px bg-lagoon/15 lg:hidden" style={{ bottom: last ? "auto" : "-2.5rem", height: last ? 0 : undefined }} aria-hidden="true" />
                <span className="step-node absolute left-0 top-1 grid size-6 place-items-center rounded-full border border-lagoon bg-mist lg:hidden" style={{ ["--d" as string]: `${d}ms` }} aria-hidden="true">
                  <span className="size-2 rounded-full bg-lagoon" />
                </span>

                {/* trilho: horizontal no desktop */}
                <div className="mb-5 hidden h-12 items-center lg:flex" aria-hidden="true">
                  <span className="step-node relative grid size-6 flex-none place-items-center rounded-full border border-lagoon bg-mist" style={{ ["--d" as string]: `${d}ms` }}>
                    <span className="size-2 rounded-full bg-lagoon" />
                    <span className="pulse-ring absolute inset-0 rounded-full border border-lagoon/60" />
                  </span>
                  {last ? (
                    <span className="tree ml-3 h-12 text-sea" />
                  ) : (
                    <span className="relative ml-3 h-px flex-1 bg-lagoon/15">
                      <span className="step-seg absolute inset-0 bg-lagoon" style={{ ["--d" as string]: `${d + 350}ms` }} />
                    </span>
                  )}
                </div>

                <div data-reveal style={{ ["--d" as string]: `${d}ms` }}>
                  <span className="font-display text-[3.2rem] font-light italic leading-none text-sea">{s.n}</span>
                  <h3 className="mt-3 text-[1.55rem]">{s.title}</h3>
                  <p className="mt-3 text-[1rem] leading-[1.65]">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:mt-20" data-reveal>
          <a href={waLink(msg.geral)} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
            <WhatsAppIcon />
            Dar o primeiro passo
            <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
          </a>
          <p className="font-display text-[1.25rem] font-light italic text-lagoon">{process.closing}</p>
        </div>
      </div>
    </section>
  );
}
