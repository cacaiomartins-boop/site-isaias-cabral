import { useEffect, useRef, useState } from "react";
import { clinic, msg, nav, waLink } from "../data/clinic";
import { ArrowRight, WhatsAppIcon } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y < 160) setHidden(false);
      else if (y > last.current + 6) setHidden(true);
      else if (y < last.current - 6) setHidden(false);
      last.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const light = scrolled || open;
  return (
    <>
      <header
        className="site-header fixed inset-x-0 top-0 z-50"
        style={{
          transform: hidden && !open ? "translateY(-110%)" : "none",
          backgroundColor: light ? "rgba(246,252,251,0.88)" : "transparent",
          backdropFilter: light ? "blur(18px)" : "none",
          WebkitBackdropFilter: light ? "blur(18px)" : "none",
          boxShadow: light ? "0 1px 0 rgba(5,86,107,0.12)" : "none",
          color: light ? "var(--color-ink)" : "#fff",
        }}
      >
        <div
          className="container-site flex items-center justify-between transition-[height] duration-500"
          style={{ height: scrolled ? "4.25rem" : "5.5rem" }}
        >
          <a href="#inicio" className="flex items-center gap-3" aria-label={`${clinic.name}, início`} onClick={() => setOpen(false)}>
            <span className="tree h-10" style={{ color: light ? "var(--color-lagoon)" : "#fff" }} aria-hidden="true" />
            <span className="leading-none">
              <span className="block font-display text-[1.5rem] font-light italic">{clinic.name}</span>
              <span className="mt-1 block text-[0.62rem] font-medium uppercase tracking-[0.42em] opacity-80">
                {clinic.role}
              </span>
            </span>
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-7 xl:gap-9 lg:flex">
            {nav.slice(1).map((n) => (
              <a key={n.href} href={n.href} className="u-link text-[0.95rem] opacity-90 hover:opacity-100">
                {n.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={waLink(msg.header)}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn hidden sm:inline-flex ${light ? "btn-primary" : "btn-light"}`}
              style={{ height: "2.9rem", paddingInline: "1.35rem", fontSize: "0.95rem" }}
            >
              <WhatsAppIcon />
              Agendar conversa
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
            <button
              type="button"
              className="relative grid size-11 place-items-center lg:hidden"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span
                className="absolute h-px w-6 bg-current transition-transform duration-500"
                style={{ transform: open ? "rotate(45deg)" : "translateY(-4px)" }}
              />
              <span
                className="absolute h-px w-6 bg-current transition-transform duration-500"
                style={{ transform: open ? "rotate(-45deg)" : "translateY(4px)" }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* menu mobile */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-foam px-6 pb-8 pt-28 transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <nav className="flex flex-col">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-lagoon/15 py-4 font-display text-[2rem] font-light text-ink"
            >
              {n.label}
              <ArrowRight className="text-teal" />
            </a>
          ))}
        </nav>
        <div className="mt-auto">
          <a
            href={waLink(msg.header)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg w-full"
          >
            <WhatsAppIcon />
            Agendar conversa no WhatsApp
          </a>
          <p className="mt-5 text-center text-sm text-muted">
            {clinic.fullName} · {clinic.registry}
          </p>
        </div>
      </div>
    </>
  );
}
