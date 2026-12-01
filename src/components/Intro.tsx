import { useEffect, useState } from "react";
import { clinic } from "../data/clinic";

/** Abertura breve: a árvore "cresce" das raízes, o nome aparece e a cortina sobe. */
export default function Intro({ onGo, onDone }: { onGo: () => void; onDone: () => void }) {
  const [leave, setLeave] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = "hidden";
    window.scrollTo(0, 0); // a abertura sempre começa no topo (sem restaurar a rolagem anterior)
    const t1 = window.setTimeout(() => {
      setLeave(true);
      onGo();
    }, 2500);
    const t2 = window.setTimeout(() => {
      setGone(true);
      document.documentElement.style.overflow = "";
      onDone();
    }, 3600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.documentElement.style.overflow = "";
    };
  }, [onGo, onDone]);

  if (gone) return null;
  return (
    <div className={`intro ${leave ? "leave" : ""}`} role="presentation" aria-hidden="true">
      <div className="flex flex-col items-center text-center">
        <img
          src="/img/arvore-branca.png"
          alt=""
          className="intro-tree"
          width={430}
          height={600}
        />
        <p className="intro-name mt-6 font-display text-[2.2rem] italic font-light leading-none sm:text-[2.6rem]">
          {clinic.name}
        </p>
        <p className="intro-sub mt-3 text-[0.72rem] uppercase tracking-[0.5em] text-white/85">
          {clinic.role} · {clinic.registry}
        </p>
      </div>
    </div>
  );
}
