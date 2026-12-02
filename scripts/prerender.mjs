// Pré-renderização: coloca o HTML completo da página dentro de <div id="root"> em dist/index.html.
import { readFileSync, writeFileSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const dist = resolve("dist");
const ssr = resolve("dist-ssr");
const { render } = await import(pathToFileURL(resolve(ssr, "entry-server.js")).href);

const marker = '<div id="root"></div>';
const html = readFileSync(resolve(dist, "index.html"), "utf-8");
if (!html.includes(marker)) {
  console.error("prerender: marcador <div id=\"root\"></div> não encontrado em dist/index.html");
  process.exit(1);
}
writeFileSync(resolve(dist, "index.html"), html.replace(marker, `<div id="root">${render()}</div>`));
rmSync(ssr, { recursive: true, force: true });
console.log("prerender: dist/index.html gerado com o conteúdo da página");
