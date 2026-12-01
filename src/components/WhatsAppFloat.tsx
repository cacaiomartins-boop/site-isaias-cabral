import { useState } from "react";
import { msg, waLink } from "../data/clinic";
import { useScrollFrame } from "../hooks/motion";
import { WhatsAppIcon } from "./Icons";

/** Botão flutuante: aparece depois do hero e some quando há um bloco de contato ou o rodapé na tela. */
export default function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useScrollFrame(() => {
    const vh = window.innerHeight;
    const afterHero = window.scrollY > vh * 0.8;
    const avoid = Array.from(document.querySelectorAll("[data-float-avoid], footer")).some((el) => {
      const r = el.getBoundingClientRect();
      return r.top < vh * 0.66 && r.bottom > 0;
    });
    setShow(afterHero && !avoid);
  });

  return (
    <a
      href={waLink(msg.header)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar conversa no WhatsApp"
      tabIndex={show ? 0 : -1}
      className="group fixed bottom-4 right-4 z-40 flex h-[3.7rem] items-center gap-3 rounded-full bg-lagoon pl-[1.1rem] pr-[1.1rem] text-white shadow-[0_16px_36px_-12px_rgba(5,86,107,0.8)] transition-all duration-500 hover:bg-abyss sm:bottom-6 sm:right-6"
      style={{ opacity: show ? 1 : 0, transform: show ? "none" : "translateY(16px)", pointerEvents: show ? "auto" : "none" }}
    >
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[0.95rem] opacity-0 transition-all duration-500 group-hover:max-w-[10rem] group-hover:opacity-100 group-focus-visible:max-w-[10rem] group-focus-visible:opacity-100">
        Agendar conversa
      </span>
      <WhatsAppIcon width="1.65rem" height="1.65rem" />
    </a>
  );
}
