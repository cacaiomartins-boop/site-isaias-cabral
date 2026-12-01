import { care, msg, waLink } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { Check, Video, Wallet, WhatsAppIcon } from "./Icons";

export default function Care() {
  return (
    <section id="atendimento" className="relative overflow-clip bg-foam section-pad">
      <div className="container-site">
        <p className="eyebrow" data-reveal="fade">
          <span className="n">05</span>
          <span className="line" />
          Atendimento online
        </p>
        <h2 className="h2-section max-w-[20ch]" data-reveal>
          {emphasize(care.title)}
        </h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-7">
          {/* online */}
          <article
            data-theme="dark"
            data-reveal
            className="grain relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sea via-lagoon to-abyss p-8 text-white sm:p-11 lg:col-span-7 lg:rounded-[2.5rem]"
          >
            <span className="tree pointer-events-none absolute -bottom-8 -right-6 h-[88%] text-white opacity-[0.08]" aria-hidden="true" />
            <span className="grid size-14 place-items-center rounded-full bg-white/15 text-aqua">
              <Video width="1.5rem" height="1.5rem" />
            </span>
            <h3 className="mt-7 text-[2rem] sm:text-[2.4rem]">{care.online.title}</h3>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-[1.7] text-white/85">{care.online.text}</p>
            <ul className="mt-7 space-y-3.5">
              {care.online.items.map((it) => (
                <li key={it} className="flex gap-3 text-[1rem] text-white/90">
                  <Check className="mt-1 flex-none text-aqua" />
                  {it}
                </li>
              ))}
            </ul>
            <a href={waLink(msg.online)} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg mt-9">
              <WhatsAppIcon />
              Saber sobre a terapia online
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </article>

          <div className="grid content-center gap-6 lg:col-span-5 lg:gap-7">
            {/* pagamento */}
            <article data-reveal style={{ ["--d" as string]: "240ms" }} className="rounded-[2rem] border border-lagoon/12 bg-cream p-8 sm:p-9 lg:rounded-[2.5rem]">
              <span className="grid size-12 place-items-center rounded-full bg-white text-lagoon">
                <Wallet width="1.4rem" height="1.4rem" />
              </span>
              <h3 className="mt-5 text-[1.7rem]">{care.payment.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {care.payment.items.map((it) => (
                  <li key={it} className="flex gap-3 text-[0.98rem]">
                    <Check className="mt-1 flex-none text-sea" />
                    {it}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.92rem] italic text-muted">{care.payment.note}</p>
            </article>
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap items-center gap-3 text-[0.92rem]" data-reveal>
          <li className="text-[0.75rem] font-medium uppercase tracking-[0.28em] text-teal">Atendo</li>
          {care.audience.map((a) => (
            <li key={a} className="rounded-full border border-lagoon/20 bg-white px-4 py-2 text-ink">
              {a}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
