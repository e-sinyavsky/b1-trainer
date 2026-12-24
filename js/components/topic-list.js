import { html } from "../lib/html.js";

/**
 * Список ссылок в виде станций, результат справа.
 * @param {{ href: string, name: string, gist?: string, score?: string|number, passed?: boolean, day?: number }[]} items
 * @param {{ isRoute?: boolean }} [options] isRoute соединяет станции линией
 */
export const topicList = (items, { isRoute } = {}) => html`
  <ul class="topic-list ${isRoute && "topic-list--route"}">
    ${items.map(
      ({ href, name, gist, score, passed, day }) => html`
        <li ${day && html`data-day="${day}"`}>
          <a class="topic-list__link" href="${href}">
            <span class="topic-list__stop ${passed && "is-passed"}"></span>
            <span>
              <span class="topic-list__name">${name}</span>
              ${gist && html`<span class="topic-list__gist">${gist}</span>`}
            </span>
            ${score !== undefined && html`<span class="topic-list__score">${score}</span>`}
          </a>
        </li>
      `,
    )}
  </ul>
`;
