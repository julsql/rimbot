// @vitest-environment node
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { injectApp, renderHome } from "../entry-server.jsx";

const html = readFileSync(resolve(__dirname, "../../index.html"), "utf8");

describe("prérendu de l'accueil", () => {
  it("rend le h1, la présentation et les liens internes", () => {
    const out = renderHome();
    expect(out).toContain("<h1>Générateur</h1>");
    expect(out).toContain("Choisissez la forme de votre poème");
    expect(out).toContain('href="/aide"');
  });

  it("injecte le rendu dans le conteneur de l'app", () => {
    expect(injectApp(html, "<h1>$& ok</h1>")).toContain('<div id="root"><h1>$& ok</h1></div>');
    expect(() => injectApp("<body></body>", "x")).toThrow();
  });
});
