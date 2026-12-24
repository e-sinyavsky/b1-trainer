/** Термины и таблица неправильных глаголов с поиском. */

import { verbsTable } from "../components/tables.js";
import { IRREGULAR_VERBS, TERMS } from "../content/glossary.js";
import { find, on } from "../lib/dom.js";
import { html, render, rich } from "../lib/html.js";

function searchVerbs(query) {
  const verbs = IRREGULAR_VERBS.filter((verb) => Object.values(verb).join(" ").includes(query));
  if (verbs.length) return verbsTable(verbs);
  return html`<p>Такого глагола в списке нет. Возможно, он правильный: добавьте -ed.</p>`;
}

export function renderBasics(root) {
  render(
    root,
    html`
      <h1>Основы</h1>
      <p>Эти слова встречаются во всех правилах. Прочитайте один раз, дальше будет легче.</p>
      <dl class="terms">
        ${TERMS.map(({ term, definition }) => html`<dt>${term}</dt><dd>${rich(definition)}</dd>`)}
      </dl>

      <h2>Неправильные глаголы</h2>
      <p>Вторая форма для Past Simple, третья после have и в пассиве. Учите по 15 в день и вслух.</p>
      <label class="search">
        Найти глагол
        <input
          class="search__input"
          type="search"
          autocomplete="off"
          spellcheck="false"
          placeholder="go или идти"
        />
      </label>
      <div data-verbs>${searchVerbs("")}</div>
    `,
  );

  on(root, ".search__input", "input", (_, field) =>
    render(find(root, "[data-verbs]"), searchVerbs(field.value.trim().toLowerCase())),
  );
}
