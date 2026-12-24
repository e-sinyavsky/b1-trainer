import { html } from "../lib/html.js";

/**
 * Список ссылок с результатом справа.
 * @param {{ href: string, name: string, gist?: string, english?: boolean, score?: string|number, passed?: boolean }[]} items
 */
export const topicList = (items) => html`
  <ul class="topic-list">
    ${items.map(
      ({ href, name, gist, english, score, passed }) => html`
        <li>
          <a class="topic-list__link" href="${href}">
            <span class="topic-list__text">
              <span class="topic-list__name">${name}</span>
              ${gist && html`<span class="topic-list__gist ${english && "english"}">${gist}</span>`}
            </span>
            ${score !== undefined &&
            html`<span class="topic-list__score ${passed && "is-passed"}">${score}</span>`}
          </a>
        </li>
      `,
    )}
  </ul>
`;
