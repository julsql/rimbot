export const APP_CONTAINER = '<div id="root"></div>';

// Place le rendu dans le conteneur vide de l'app.
export function injectApp(html, app) {
  if (!html.includes(APP_CONTAINER)) throw new Error("prerender: app container not found");
  // Fonction de remplacement : un « $ » du rendu ne doit pas être interprété.
  return html.replace(APP_CONTAINER, () => `<div id="root">${app}</div>`);
}
