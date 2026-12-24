import { html } from "../lib/html.js";

/**
 * Цветная шапка во всю ширину экрана. Цвет берётся из линии дня.
 * @param {{ day?: number, label?: any, title: any, text?: any, actions?: any, isScore?: boolean }} params
 */
export const banner = ({ day, label, title, text, actions, isScore }) => html`
  <header class="banner ${isScore && "banner--score"}" ${day && html`data-day="${day}"`}>
    ${label && html`<p class="banner__label">${label}</p>`}
    <h1>${title}</h1>
    ${text && html`<p class="banner__text">${text}</p>`}
    ${actions && html`<div class="actions">${actions}</div>`}
  </header>
`;
