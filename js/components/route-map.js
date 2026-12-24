/** Схема подготовки: три линии по дням, станции это темы, конечная это B1. */

import { DAYS } from "../config.js";
import { TOPICS } from "../content/index.js";
import { html } from "../lib/html.js";

/**
 * Каждая линия начинается там, где закончилась предыдущая, поэтому вторая идёт справа налево.
 * from и to: первая и последняя станции, подпись стоит над первой.
 */
const LINES = {
  1: { path: "M22 44H302L337 79", y: 44, from: 28, to: 296, anchor: "start" },
  2: { path: "M337 79L302 114H58L23 149", y: 114, from: 296, to: 64, anchor: "end" },
  3: { path: "M23 149L58 184H300", y: 184, from: 64, to: 276, anchor: "start" },
};

const labelX = ({ from, anchor }) => (anchor === "end" ? from + 9 : from - 9);

function stops(day, isPassed) {
  const { y, from, to } = LINES[day];
  const topics = TOPICS.filter((topic) => topic.day === day);
  const gap = (to - from) / (topics.length - 1);
  return topics.map(
    ({ id }, i) => html`
      <circle
        class="route-map__stop ${isPassed(id) && "is-passed"}"
        cx="${from + gap * i}"
        cy="${y}"
        r="8"
      />
    `,
  );
}

/** Для программ чтения с экрана схема скрыта: то же самое есть в тексте и списках. */
export const routeMap = (isPassed) => html`
  <svg class="route-map" viewBox="12 6 340 200" aria-hidden="true">
    <path class="route-map__line" d="M296 184H326" />
    ${DAYS.map(
      ({ day }) => html`<path class="route-map__line" data-day="${day}" d="${LINES[day].path}" />`,
    )}
    ${DAYS.map(
      ({ day }) => html`
        <text
          class="route-map__label"
          x="${labelX(LINES[day])}"
          y="${LINES[day].y - 19}"
          text-anchor="${LINES[day].anchor}"
        >
          День ${day}
        </text>
        ${stops(day, isPassed)}
      `,
    )}
    <rect class="route-map__terminal" x="306" y="166" width="42" height="36" rx="10" />
    <text class="route-map__terminal-label" x="327" y="190">B1</text>
  </svg>
`;
