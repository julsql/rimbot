// Injecte le contenu de l'accueil dans dist/index.html, après les deux builds
// Vite (client puis SSR). aide.html a déjà été tiré de la coquille vide.
import fs from "node:fs";
import { injectApp, renderHome } from "../dist-ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
fs.writeFileSync(file, injectApp(fs.readFileSync(file, "utf8"), renderHome()));
fs.rmSync(new URL("../dist-ssr", import.meta.url), { recursive: true });
