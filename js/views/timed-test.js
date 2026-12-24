/** Тест на время: старт, вопросы без подсказок, результат с разбором. */

import { banner } from "../components/banner.js";
import { confirmDialog } from "../components/confirm-dialog.js";
import {
  focusFirstInput,
  mistakeReview,
  progressBar,
  questionBody,
  readInputs,
} from "../components/question.js";
import { topicList } from "../components/topic-list.js";
import { TEST_MINUTES, TEST_QUESTIONS_PER_TOPIC } from "../config.js";
import { getTopicOf, TOPICS } from "../content/index.js";
import { find, findAll, on } from "../lib/dom.js";
import { html, render } from "../lib/html.js";
import { formatClock } from "../lib/utils.js";
import { getTestHistory } from "../state/progress.js";
import {
  countUnanswered,
  discardSession,
  finishSession,
  getSession,
  isExpired,
  isRunning,
  move,
  secondsLeft,
  setResponse,
  startSession,
} from "../state/test-session.js";

const HISTORY_SIZE = 5;
const CLOCK_INTERVAL_MS = 500;

const formatDate = (date) =>
  date.toLocaleString("ru", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });

const history = (tests) => html`
  <h2>Прошлые результаты</h2>
  <ul class="review">
    ${tests.map(({ date, right, total }) => html`<li>${formatDate(date)}: ${right} из ${total}</li>`)}
  </ul>
`;

function renderStart(root) {
  const lastTests = getTestHistory().slice(-HISTORY_SIZE).reverse();
  render(
    root,
    html`
      ${banner({
        title: "Тест на время",
        text: `${TOPICS.length * TEST_QUESTIONS_PER_TOPIC} вопроса, по два на каждую тему, ${TEST_MINUTES} минут. Ответы и пояснения будут в конце.`,
        actions: html`<button class="button button--primary" data-start>Начать</button>`,
      })}
      <p class="muted">
        Это проверка грамматики. Чтение, аудирование, письмо и говорение тренируйте на официальных
        пробных вариантах вашего экзамена.
      </p>
      ${lastTests.length > 0 && history(lastTests)}
    `,
  );
  on(root, "[data-start]", "click", () => {
    startSession();
    renderTest(root);
  });
}

function renderQuestion(root) {
  const { questions, options, responses, index } = getSession();
  const question = questions[index];
  const isLast = index === questions.length - 1;

  render(
    root,
    html`
      <div class="question-meta">
        <span>Вопрос ${index + 1} из ${questions.length}</span>
        <span>Осталось <span data-clock>${formatClock(secondsLeft())}</span></span>
      </div>
      ${progressBar(index, questions.length)}
      <form>
        ${questionBody(question, { options: options[index], response: responses[index] })}
        <div class="actions">
          <button class="button button--primary" data-submit>
            ${isLast ? "Завершить тест" : "Дальше"}
          </button>
          ${index > 0 && html`<button type="button" class="button button--quiet" data-back>Назад</button>`}
        </div>
      </form>
    `,
  );

  const go = (step) => {
    move(step);
    renderTest(root);
  };

  on(root, "form", "input", () => setResponse(readInputs(root)));
  on(root, "[data-option]", "click", (_, selected) => {
    setResponse(selected.dataset.option);
    for (const button of findAll(root, "[data-option]")) {
      button.classList.toggle("is-selected", button === selected);
      button.setAttribute("aria-pressed", String(button === selected));
    }
    find(root, "[data-submit]").focus();
  });
  on(root, "[data-back]", "click", () => go(-1));
  on(root, "form", "submit", (event) => {
    event.preventDefault();
    if (isLast) confirmFinish(root);
    else go(1);
  });
  focusFirstInput(root);
}

async function confirmFinish(root) {
  const unanswered = countUnanswered();
  if (unanswered) {
    const confirmed = await confirmDialog(
      `Без ответа: ${unanswered}. Завершить тест?`,
      "Завершить",
    );
    // Пока открыт диалог, время могло выйти, и тест уже завершён.
    if (!confirmed || !isRunning()) return;
  }
  finishSession();
  renderTest(root);
  window.scrollTo(0, 0);
}

function renderResult(root) {
  const { results } = getSession();
  const wrong = results.filter((result) => !result.correct);
  const mistakesIn = (topic) => wrong.filter(({ question }) => getTopicOf(question) === topic).length;
  const weakTopics = TOPICS.filter(mistakesIn);

  render(
    root,
    html`
      ${banner({
        isScore: true,
        label: "Результат теста",
        title: `${results.length - wrong.length} из ${results.length}`,
        text: weakTopics.length
          ? "Повторите темы, где были ошибки. Остальные можно пройти быстро."
          : "Без ошибок. Переходите к пробным вариантам экзамена.",
        actions: html`
          ${weakTopics.length
            ? html`<a class="button button--primary" href="#topic-${weakTopics[0].id}">
                Начать с первой темы
              </a>`
            : html`<a class="button button--primary" href="#home">К темам</a>`}
          <button class="button" data-again>Новый тест</button>
        `,
      })}
      ${weakTopics.length > 0 &&
      html`
        <h2>Что повторить</h2>
        ${topicList(
          weakTopics.map((topic) => ({
            href: `#topic-${topic.id}`,
            name: topic.name,
            score: `ошибок: ${mistakesIn(topic)}`,
            day: topic.day,
          })),
        )}
        <h2>Разбор ошибок</h2>
        ${mistakeReview(wrong)}
      `}
    `,
  );
  on(root, "[data-again]", "click", () => {
    discardSession();
    renderTest(root);
  });
}

export function renderTest(root) {
  if (!getSession()) renderStart(root);
  else if (isRunning()) renderQuestion(root);
  else renderResult(root);
}

/** Обновляет часы и завершает тест по времени, даже если открыт другой раздел. */
export function startTestClock(root) {
  setInterval(() => {
    if (!isRunning()) return;
    const clock = find(root, "[data-clock]");
    if (isExpired()) {
      finishSession();
      if (clock) renderTest(root);
    } else if (clock) {
      clock.textContent = formatClock(secondsLeft());
    }
  }, CLOCK_INTERVAL_MS);
}
