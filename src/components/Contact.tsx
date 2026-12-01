import { useState } from "react";
import { clinic, waLink } from "../data/clinic";
import { emphasize } from "../hooks/motion";
import { WhatsAppIcon } from "./Icons";

function Chips({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2.5 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-aqua-soft">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={value === o}
            onClick={() => onChange(value === o ? "" : o)}
            className={`rounded-full border px-4 py-2 text-[0.92rem] transition ${
              value === o ? "border-white bg-white text-lagoon" : "border-white/30 text-white hover:border-white/70"
            }`}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [mode, setMode] = useState("");
  const [period, setPeriod] = useState("");
  const [trap, setTrap] = useState("");
  const [err, setErr] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trap) return;
    if (name.trim().length < 2) {
      setErr(true);
      document.getElementById("nome")?.focus();
      return;
    }
    setErr(false);
    let t = `Olá, Isaías! Meu nome é ${name.trim()}. Vim pelo site e gostaria que você me chamasse.`;
    if (mode === "Online") t += " Prefiro atendimento online.";
    else if (mode === "Presencial") t += " Prefiro atendimento presencial.";
    else if (mode) t += " Ainda não decidi entre presencial e online.";
    if (period) t += ` Prefiro o período da ${period.toLowerCase()}.`;
    window.open(waLink(t), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="contato" className="bg-foam px-2.5 py-16 sm:px-4 sm:py-20 lg:py-24">
      <div
        data-theme="dark"
        data-float-avoid
        className="grain relative isolate overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-sea via-lagoon to-abyss text-white"
      >
        <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(45% 55% at 12% 20%, rgba(133,245,227,0.22), transparent 70%)" }} aria-hidden="true" />
        <span className="tree pointer-events-none absolute -left-[3%] -bottom-[10%] -z-10 h-[80%] text-white opacity-[0.07]" aria-hidden="true" />

        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-14 py-20 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-28">
          <div className="lg:col-span-6" data-reveal>
            <span className="tree h-16 text-aqua" aria-hidden="true" />
            <h2 className="mt-7 text-white" style={{ fontSize: "clamp(2.3rem, 4.4vw, 4rem)" }}>
              {emphasize("Dar o primeiro passo *pode ser só uma mensagem.*")}
            </h2>
            <p className="mt-6 max-w-lg text-[1.08rem] leading-[1.7] text-white/80">
              Me conte, do seu jeito, o que você procura. Eu respondo com calma, e juntos combinamos o melhor dia, horário e formato.
            </p>
            <a href={waLink("Olá, Isaías! Vim pelo site e gostaria de conversar.")} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg mt-9">
              <WhatsAppIcon />
              Enviar uma mensagem
              <span className="sr-only"> (abre o WhatsApp em nova aba)</span>
            </a>
            <p className="mt-6 text-[0.95rem] text-white/70">WhatsApp {clinic.whatsappLabel}</p>
          </div>

          <form
            onSubmit={submit}
            noValidate
            className="rounded-[2rem] border border-white/15 bg-white/10 p-7 backdrop-blur-xl sm:p-9 lg:col-span-6"
            data-reveal
            style={{ ["--d" as string]: "150ms" }}
          >
            <h3 className="text-[1.9rem] leading-tight text-white">Prefere que eu te chame?</h3>
            <p className="mt-2 text-[1rem] text-white/75">Deixe seu nome e a sua preferência. Abro uma conversa no WhatsApp já com a mensagem pronta.</p>

            <label htmlFor="nome" className="mt-6 block text-[0.72rem] font-medium uppercase tracking-[0.22em] text-aqua-soft">
              Seu nome
            </label>
            <input
              id="nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="given-name"
              aria-invalid={err}
              aria-describedby={err ? "nome-erro" : undefined}
              className="mt-2.5 h-12 w-full rounded-full border border-white/25 bg-white/10 px-5 text-white placeholder:text-white/45 focus:border-aqua focus:outline-none"
              placeholder="Como posso te chamar?"
            />
            {err && (
              <p id="nome-erro" role="alert" className="mt-2 text-[0.88rem] text-aqua-soft">
                Escreva seu nome para eu saber como te chamar.
              </p>
            )}

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Chips label="Prefiro atendimento" options={["Online", "Presencial", "Ainda não sei"]} value={mode} onChange={setMode} />
              <Chips label="Melhor período" options={["Manhã", "Tarde", "Noite"]} value={period} onChange={setPeriod} />
            </div>

            <input type="text" name="site" value={trap} onChange={(e) => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />

            <button type="submit" className="btn btn-light btn-lg mt-8 w-full">
              <WhatsAppIcon />
              Abrir mensagem no WhatsApp
            </button>
            <p className="mt-4 text-[0.82rem] leading-snug text-white/60">
              Não peço informações sobre a sua saúde por aqui. Seu nome e preferências servem só para eu te responder.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
