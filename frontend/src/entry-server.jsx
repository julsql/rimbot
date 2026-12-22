// Rendu de l'accueil au build : les robots sans JavaScript reçoivent le titre, la
// présentation et les liens internes. Le client l'hydrate (voir main.jsx).
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export { injectApp } from "./prerender.js";

export function renderHome() {
  return renderToString(
    <React.StrictMode>
      <StaticRouter location="/">
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
