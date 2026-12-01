import { useCallback, useState } from "react";
import { useRevealAll } from "./hooks/motion";
import Intro from "./components/Intro";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Mirror from "./components/Mirror";
import Manifesto from "./components/Manifesto";
import Themes from "./components/Themes";
import About from "./components/About";
import Process from "./components/Process";
import Care from "./components/Care";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import JsonLd from "./components/JsonLd";

export default function App() {
  const [go, setGo] = useState(false);
  const [done, setDone] = useState(false);
  const onGo = useCallback(() => setGo(true), []);
  const onDone = useCallback(() => setDone(true), []);
  useRevealAll();

  return (
    <>
      {!done && <Intro onGo={onGo} onDone={onDone} />}
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-full bg-lagoon px-5 py-3 text-white focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero go={go} />
        <Mirror />
        <Manifesto />
        <Themes />
        <About />
        <Process />
        <Care />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <JsonLd />
    </>
  );
}
