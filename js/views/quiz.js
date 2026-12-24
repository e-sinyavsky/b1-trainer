/** Тренировка одной темы и её результат. */

import { runPractice } from "../components/practice.js";
import { mistakeReview } from "../components/question.js";
import { PASS_SCORE, QUIZ_SIZE } from "../config.js";
import { TOPICS } from "../content/index.js";
import { on } from "../lib/dom.js";
import { html, render } from "../lib/html.js";
import { shuffle } from "../lib/utils.js";
import { isSeen, markSeen, recordAnswer, recordTopicScore } from "../state/progress.js";

/** Сначала вопросы, которых пользователь ещё не видел. */
function pickQuestions(topic) {
  const shuffled = shuffle(topic.questions);
  const unseen = shuffled.filter(({ id }) => !isSeen(id));
  const seen = shuffled.filter(({ id }) => isSeen(id));
  return shuffle([...unseen, ...seen].slice(0, QUIZ_SIZE));
}

function nextAction(topic, passed) {
  if (!passed) return { href: `#topic-${topic.id}`, label: "Открыть правило" };
  const nextTopic = TOPICS[TOPICS.indexOf(topic) + 1];
  if (!nextTopic) return { href: "#test", label: "Пройти тест" };
  return { href: `#topic-${nextTopic.id}`, label: `Дальше: ${nextTopic.name}` };
}

function renderResult(root, topic, right, wrong) {
  const passed = right >= PASS_SCORE;
  const { href, label } = nextAction(topic, passed);

  render(
    root,
    html`
      <h1>${right} из ${QUIZ_SIZE}: ${passed ? "тема пройдена" : "тему стоит повторить"}</h1>
      <p>
        ${passed
          ? "Попробуйте вслух сказать три примера о себе по этой теме."
          : `Перечитайте таблицу и пройдите ещё раз. Для зачёта нужно ${PASS_SCORE}.`}
      </p>
      <div class="actions">
        <a class="button button--primary" href="${href}">${label}</a>
        <button class="button" data-again>Ещё раз</button>
      </div>
      ${wrong.length > 0 && [html`<h2>Ваши ошибки</h2>`, mistakeReview(wrong)]}
    `,
  );
  on(root, "[data-again]", "click", () => renderQuiz(root, topic));
}

export function renderQuiz(root, topic) {
  runPractice(root, {
    title: topic.name,
    questions: pickQuestions(topic),
    onAnswer: (question, correct) => {
      markSeen(question.id);
      recordAnswer(question.id, correct);
    },
    onFinish: (right, wrong) => {
      recordTopicScore(topic.id, right);
      renderResult(root, topic, right, wrong);
    },
  });
}
