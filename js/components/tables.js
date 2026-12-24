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
          ${rows.map((row) => html`<tr>${row.map(renderCell)}</tr>`)}
        </tbody>
      </table>
    </div>
  `;
}

const richCell = (text) => html`<td>${rich(text)}</td>`;
const wordCell = (text) => html`<td class="${startsInRussian(text) && "is-russian"}">${text}</td>`;

/** Шпаргалка: ситуация, что брать, пример. */
export const summaryTable = (data) => table("summary", data, richCell);

/** Как построить фразу: утверждение, отрицание, вопрос. */
export const formsTable = (data) => table("forms", data, richCell);

/** Список слов с переводом. */
export const wordsTable = (data) => table("words", data, wordCell);
