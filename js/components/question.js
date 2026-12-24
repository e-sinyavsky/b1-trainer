/** Вопрос на экране: текст с пропусками, поля ввода и варианты ответа. */

import { BLANK, correctSentence, describeResponse, NOTHING } from "../lib/answers.js";
import { find, findAll } from "../lib/dom.js";
import { html, rich } from "../lib/html.js";

function instruction(question) {
  if (question.type === "choice") return "Выберите вариант";
  if (question.answers.length > 1) {
    return "Заполните оба пропуска: вспомогательный глагол и слово из скобок";
  }
  return "Впишите слово из скобок в нужной форме";
}

const gap = html`<span class="question__gap">&nbsp;</span>`;

const input = (index, value) => html`<input
  class="question__input"
  aria-label="Пропуск ${index + 1}"
  autocomplete="off"
  autocapitalize="off"
  spellcheck="false"
  value="${value}"
/>`;

function questionText(question, response) {
  return question.text.split(BLANK).map((part, i) => {
    if (i === 0) return part;
    return [question.type === "choice" ? gap : input(i - 1, response?.[i - 1]), part];
  });
}

/** Кнопки с вариантами. Цифры 1-9 на клавиатуре нажимают их, см. keyboard.js. */
export function optionButtons(options, { selected } = {}) {
  return html`
    <div class="options">
      ${options.map(
        (option, i) => html`
          <button
            type="button"
            class="button option ${option === selected && "is-selected"}"
            data-option="${option}"
            aria-pressed="${String(option === selected)}"
          >
            <kbd>${i + 1}</kbd>${option === NOTHING ? "— (ничего не нужно)" : option}
          </button>
        `,
      )}
    </div>
  `;
}

export function questionBody(question, { options, response } = {}) {
  return html`
    <p class="question__instruction">${instruction(question)}</p>
    <p class="question__text">${questionText(question, response)}</p>
    ${question.type === "choice" && optionButtons(options, { selected: response })}
  `;
}

export const getInputs = (root) => findAll(root, ".question__input");
export const readInputs = (root) => getInputs(root).map((field) => field.value);
export const focusFirstInput = (root) => find(root, ".question__input")?.focus();

/** Ход тренировки: results это ответы на уже пройденные вопросы, true значит верно. */
export const progressStops = (results, total) => html`
  <div class="stops" aria-hidden="true">
    ${Array.from({ length: total }, (_, i) => {
      if (i === results.length) return html`<span class="stops__stop is-current"></span>`;
      if (i > results.length) return html`<span class="stops__stop"></span>`;
      return html`<span class="stops__stop ${results[i] ? "is-correct" : "is-wrong"}"></span>`;
    })}
  </div>
`;

export const progressBar = (done, total) => html`
  <div class="progress"><div class="progress__fill" style="width: ${(done / total) * 100}%"></div></div>
`;

/** Разбор ошибок: верное предложение, ответ пользователя, пояснение. */
export const mistakeReview = (items) => html`
  <ul class="review">
    ${items.map(
      ({ question, response }) => html`
        <li>
          <p class="review__sentence">${rich(correctSentence(question))}</p>
          <p class="muted">Ваш ответ: ${describeResponse(question, response)}</p>
          <p>${question.explanation}</p>
        </li>
      `,
    )}
  </ul>
`;
