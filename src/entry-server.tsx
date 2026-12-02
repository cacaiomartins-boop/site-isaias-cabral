import { renderToString } from "react-dom/server";
import App from "./App";

/** Usado só no build: gera o HTML da página para que robôs (sem JavaScript) já enxerguem todo o conteúdo. */
export function render() {
  return renderToString(<App />);
}
