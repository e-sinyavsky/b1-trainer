/** Повторение вопросов, на которые пользователь ответил неверно. */

import { banner } from "../components/banner.js";
import { runPractice } from "../components/practice.js";
import { mistakeReview } from "../components/question.js";
import { topicList } from "../components/topic-list.js";
import { REVIEW_SIZE } from "../config.js";
import { getTopicOf } from "../content/index.js";
import { on } from "../lib/dom.js";
import { html, render } from "../lib/html.js";
import { plural, shuffle } from "../lib/utils.js";
import { getMistakes, recordAnswer } from "../state/progress.js";

function countByTopic(questions) {
  const counts = new Map();
  for (const question of questions) {
    const topic = getTopicOf(question);
    counts.set(topic, (counts.get(topic) ?? 0) + 1);
  }
  return [...counts].sort(([, a], [, b]) => b - a);
}

function renderEmpty(root) {
  render(
    root,
    html`
      ${banner({
        title: "Ошибок нет",
        text: "Здесь появятся вопросы, на которые вы ответите неверно в темах и в тесте.",
        actions: html`<a class="button button--primary" href="#home">К темам</a>`,
      })}
    `,
  );
}

function renderResult(root, total, right, wrong) {
  const left = getMistakes().length;
  render(
    root,
    html`
      ${banner({
        isScore: true,
        label: "Исправлено",
        title: `${right} из ${total}`,
        text: left ? `Осталось в списке: ${left}.` : "Список ошибок пуст.",
        actions: html`
          <a class="button button--primary" href="#home">К темам</a>
          ${left > 0 && html`<button class="button" data-again>К списку ошибок</button>`}
        `,
      })}
      ${wrong.length > 0 && [html`<h2>Ещё не получилось</h2>`, mistakeReview(wrong)]}
    `,
  );
  on(root, "[data-again]", "click", () => renderMistakes(root));
}

function startReview(root) {
  const questions = shuffle(getMistakes().slice(0, REVIEW_SIZE));
  runPractice(root, {
    title: "Повторение ошибок",
    questions,
    onAnswer: (question, correct) => recordAnswer(question.id, correct),
    onFinish: (right, wrong) => renderResult(root, questions.length, right, wrong),
  });
}

export function renderMistakes(root) {
  const questions = getMistakes();
  const total = questions.length;
  if (!total) {
    renderEmpty(root);
    return;
  }

  render(
    root,
    html`
      ${banner({
        title: `${total} ${plural(total, { one: "ошибка", few: "ошибки", many: "ошибок" })} на повторение`,
        text: "Ответите верно, и вопрос уйдёт из списка.",
        actions: html`
          <button class="button button--primary" data-start>
            Повторить${total > REVIEW_SIZE && ` первые ${REVIEW_SIZE}`}
          </button>
        `,
      })}
      <h2>По темам</h2>
      ${topicList(
        countByTopic(questions).map(([topic, count]) => ({
          href: `#topic-${topic.id}`,
          name: topic.name,
          score: count,
          day: topic.day,
        })),
      )}
    `,
  );
  on(root, "[data-start]", "click", () => startReview(root));
}
