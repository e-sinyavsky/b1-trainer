/** Тренировка: вопросы по одному, после каждого ответа сразу пояснение. */

import { getTopicOf } from "../content/index.js";
import { correctSentence, isBlankCorrect, isCorrect, isEmptyResponse } from "../lib/answers.js";
import { find, findAll, on } from "../lib/dom.js";
import { html, render, rich } from "../lib/html.js";
import { shuffle } from "../lib/utils.js";
import {
  focusFirstInput,
  getInputs,
  progressStops,
  questionBody,
  readInputs,
} from "./question.js";
import { summaryTable } from "./tables.js";

/**
 * @param {HTMLElement} root
 * @param {object} params
 * @param {string} params.title
 * @param {object[]} params.questions
 * @param {(question: object, correct: boolean) => void} params.onAnswer
 * @param {(right: number, wrong: { question: object, response: any }[]) => void} params.onFinish
 */
export function runPractice(root, { title, questions, onAnswer, onFinish }) {
  const wrong = [];
  const results = [];

  function showQuestion(index) {
    const question = questions[index];
    const topic = getTopicOf(question);
    const isLast = index === questions.length - 1;
    let answered = false;

    const goNext = () =>
      isLast ? onFinish(questions.length - wrong.length, wrong) : showQuestion(index + 1);

    function submit(response) {
      if (answered) return;
      answered = true;

      const correct = isCorrect(question, response);
      results.push(correct);
      if (!correct) wrong.push({ question, response });
      onAnswer(question, correct);

      markAnswer(root, question, response);
      showFeedback(correct, response);
    }

    function showFeedback(correct, response) {
      const canBeTypo = !correct && question.type === "fill" && !isEmptyResponse(question, response);
      render(
        find(root, "[data-feedback]"),
        html`
          <div class="feedback feedback--${correct ? "correct" : "wrong"}" role="status">
            <p class="feedback__verdict ${correct ? "is-correct" : "is-wrong"}">
              ${correct ? "Верно" : "Неверно"}
            </p>
            ${!correct &&
            html`<p class="feedback__sentence">${rich(correctSentence(question))}</p>`}
            <p>${question.explanation}</p>
            <div class="actions">
              <button type="button" class="button button--primary" data-next>
                ${isLast ? "Результат" : "Дальше"}
              </button>
              ${canBeTypo &&
              html`<button type="button" class="button" data-typo>Опечатка, засчитать</button>`}
            </div>
          </div>
        `,
      );
      on(root, "[data-next]", "click", goNext);
      on(root, "[data-typo]", "click", () => {
        wrong.pop();
        results[index] = true;
        onAnswer(question, true);
        goNext();
      });
      find(root, "[data-next]").focus();
    }

    render(
      root,
      html`
        <div data-day="${topic.day}">
          <div class="question-meta">
            <span>${title}</span><span>${index + 1} из ${questions.length}</span>
          </div>
          ${progressStops(results, questions.length)}
          <form>
            ${questionBody(question, { options: question.options && shuffle(question.options) })}
            <div data-feedback>
              ${question.type === "fill" &&
              html`<div class="actions">
                <button class="button button--primary">Проверить</button>
              </div>`}
            </div>
          </form>
          <details class="rule-hint">
            <summary>Подсмотреть правило</summary>
            <p class="key-question">${topic.keyQuestion}</p>
            ${summaryTable(topic.summary)}
          </details>
        </div>
      `,
    );

    on(root, "form", "submit", (event) => {
      event.preventDefault();
      if (answered || question.type === "choice") return;
      const firstEmpty = getInputs(root).find((field) => !field.value.trim());
      if (firstEmpty) firstEmpty.focus();
      else submit(readInputs(root));
    });
    on(root, "[data-option]", "click", (_, button) => submit(button.dataset.option));
    focusFirstInput(root);
  }

  showQuestion(0);
}

/** Подсвечивает верные и неверные ответы и запрещает их менять. */
function markAnswer(root, question, response) {
  if (question.type === "choice") {
    for (const button of findAll(root, "[data-option]")) {
      const { option } = button.dataset;
      button.disabled = true;
      button.classList.toggle("is-correct", option === question.answer);
      button.classList.toggle("is-wrong", option === response && option !== question.answer);
    }
    return;
  }
  getInputs(root).forEach((field, i) => {
    field.readOnly = true;
    field.classList.add(isBlankCorrect(field.value, question.answers[i]) ? "is-correct" : "is-wrong");
  });
}
