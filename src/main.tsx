import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Com a página pré-renderizada (build), o React aproveita o HTML existente; no modo dev ele monta do zero.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
