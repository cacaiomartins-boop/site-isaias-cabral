import { useEffect, useRef, useState } from "react";

/** Um único ouvinte de rolagem/redimensionamento para todo o site (rAF). */
const listeners = new Set<() => void>();
let ticking = false;
let bound = false;

function run() {
  ticking = false;
  listeners.forEach((fn) => fn());
}
function schedule() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(run);
  }
}
function bind() {
  if (bound) return;
  bound = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

export function useScrollFrame(fn: () => void) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    bind();
    const cb = () => ref.current();
    listeners.add(cb);
    cb();
    return () => {
      listeners.delete(cb);
    };
  }, []);
}

/** Marca com a classe "in" todo elemento [data-reveal] / [data-draw] / [data-inview] quando entra na tela. */
export function useRevealAll() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal],[data-draw],[data-inview]"),
    );
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -9% 0px", threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    // rede de segurança: se algo não disparar, mostra tudo
    const t = window.setTimeout(() => {
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) el.classList.add("in");
      });
    }, 3500);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);
}

export function useInView<T extends Element>(once = true, margin = "0px") {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          if (once) io.disconnect();
        } else if (!once) setSeen(false);
      },
      { rootMargin: margin, threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, margin]);
  return [ref, seen] as const;
}

/** Conta de 0 até "to" quando entra na tela. */
export function useCountUp(to: number, duration = 2200) {
  const [ref, seen] = useInView<HTMLSpanElement>();
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - t0) / duration);
      setVal(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return [ref, val] as const;
}

/** Texto com *itálico* -> JSX com <em>. */
export function emphasize(s: string) {
  return s.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}
