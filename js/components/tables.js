import { html, rich } from "../lib/html.js";

const startsInRussian = (text) => /^[А-Яа-яЁё]/.test(text);

function table(variant, { head, rows }, renderCell) {
  return html`
    <div class="table-scroll table-scroll--${variant}">
      <table class="table table--${variant}">
        <thead>
          <tr>${head.map((title) => html`<th>${title}</th>`)}</tr>
        </thead>
        <tbody>
          ${rows.map(
            (row) => html`<tr>${row.map((text, i) => renderCell(text, head[i]))}</tr>`,
          )}
        </tbody>
      </table>
    </div>
  `;
}

/** На телефоне заголовки столбцов скрыты, вместо них подпись из data-label. */
const richCell = (text, label) => html`<td data-label="${label}">${rich(text)}</td>`;

const wordCell = (text) => html`<td class="${startsInRussian(text) && "is-russian"}">${text}</td>`;

/** Шпаргалка: ситуация, что брать, пример. */
export const summaryTable = (data) => table("summary", data, richCell);

/** Как построить фразу: утверждение, отрицание, вопрос. */
export const formsTable = (data) => table("forms", data, richCell);

const verbCell = (cell) =>
  cell.ru
    ? html`<td>${cell.base}<span class="table__translation">${cell.ru}</span></td>`
    : html`<td>${cell}</td>`;

/** Три формы глагола, перевод под первой: так таблица помещается на телефоне. */
export const verbsTable = (verbs) =>
  table(
    "words",
    {
      head: ["Первая", "Вторая", "Третья (V3)"],
      rows: verbs.map(({ base, past, participle, ru }) => [{ base, ru }, past, participle]),
    },
    verbCell,
  );

/** Список слов с переводом. */
export const wordsTable = (data) => table("words", data, wordCell);
