import { useState } from "react";
import { faq, msg, waLink } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { Plus, WhatsAppIcon } from "./Icons";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="duvidas" className="relative overflow-clip bg-mist section-pad">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow" data-reveal="fade">
              <span className="n">07</span>
              <span className="line" />
              Dúvidas
            </p>
            <h2 className="h2-section" data-reveal>
              {emphasize("Antes de começar, *talvez você se pergunte…*")}
            </h2>
            <p className="mt-6 max-w-sm" data-reveal>
              Se a sua dúvida não estiver aqui, pode me perguntar. Respondo com calma e sem compromisso.
            </p>
            <a href={waLink(msg.duvida)} target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-8" data-reveal>
              <WhatsAppIcon />
              Ainda tenho uma dúvida
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
          </div>
        </div>

        <ul className="border-b border-lagoon/20 lg:col-span-8">
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="faq-item border-t border-lagoon/20" data-open={isOpen} data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center gap-5 py-6 text-left sm:gap-7 sm:py-7"
                  >
                    <span className="w-6 flex-none font-display text-[1rem] italic text-sea">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`flex-1 font-display text-[1.3rem] font-normal leading-[1.25] transition-colors duration-500 sm:text-[1.5rem] ${isOpen ? "text-lagoon" : "text-ink group-hover:text-lagoon"}`}>
                      {f.q}
                    </span>
                    <span className="plus grid size-11 flex-none place-items-center rounded-full border border-lagoon/35 text-lagoon">
                      <Plus />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} role="region" className="faq-body" inert={!isOpen}>
                  <div>
                    <p className="max-w-prose pb-7 pl-11 pr-2 text-[1.02rem] leading-[1.75] sm:pl-[3.5rem] sm:pr-16">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
