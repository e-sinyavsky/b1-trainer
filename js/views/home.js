import { confirmDialog } from "../components/confirm-dialog.js";
import { topicList } from "../components/topic-list.js";
import {
  DAYS,
  MISTAKES_BEFORE_REVIEW,
  PASS_SCORE,
  QUIZ_SIZE,
  TEST_MINUTES,
  TEST_QUESTIONS_PER_TOPIC,
} from "../config.js";
import { TOPICS } from "../content/index.js";
import { on } from "../lib/dom.js";
import { html, render } from "../lib/html.js";
import {
  getBestScore,
  getMistakes,
  getTestHistory,
  isTopicPassed,
  resetProgress,
} from "../state/progress.js";
import { discardSession } from "../state/test-session.js";

const testSize = TOPICS.length * TEST_QUESTIONS_PER_TOPIC;

/** Что посоветовать сделать дальше. */
function getNextStep(passedCount) {
  const mistakesCount = getMistakes().length;
  const nextTopic = TOPICS.find((topic) => !isTopicPassed(topic.id));

  if (!getTestHistory().length && !passedCount) {
    return {
      title: "Начните с теста",
      text: `${testSize} вопроса, по два на тему. Он покажет, что вы уже знаете.`,
      href: "#test",
      action: "Пройти тест",
    };
  }
  if (mistakesCount >= MISTAKES_BEFORE_REVIEW) {
    return {
      title: "Разберите ошибки",
      text: `Накопилось ${mistakesCount}. Закрепите их, прежде чем идти дальше.`,
      href: "#mistakes",
      action: "Повторить ошибки",
    };
  }
  if (nextTopic) {
    return {
      title: `Следующая тема: ${nextTopic.name}`,
      text: nextTopic.keyQuestion,
      href: `#topic-${nextTopic.id}`,
      action: "Открыть тему",
    };
  }
  return {
    title: "Все темы пройдены",
    text: "Проверьте себя тестом на время.",
    href: "#test",
    action: "Пройти тест",
  };
}

function scoreLabel(topicId) {
  const best = getBestScore(topicId);
  if (best === undefined) return "не начата";
  return `${isTopicPassed(topicId) ? "✓ " : ""}${best} из ${QUIZ_SIZE}`;
}

const toListItem = (topic) => ({
  href: `#topic-${topic.id}`,
  name: topic.name,
  gist: topic.gist,
  english: true,
  score: scoreLabel(topic.id),
  passed: isTopicPassed(topic.id),
});

export function renderHome(root) {
  const passedCount = TOPICS.filter((topic) => isTopicPassed(topic.id)).length;
  const nextStep = getNextStep(passedCount);
  const lastTest = getTestHistory().at(-1);

  render(
    root,
    html`
      <h1>Грамматика B1 за 4 дня</h1>
      <p class="muted">
        Тема считается пройденной, если верно ${PASS_SCORE} из ${QUIZ_SIZE}. Пройдено ${passedCount}
        из ${TOPICS.length}.
      </p>

      <section class="next-step">
        <h2>${nextStep.title}</h2>
        <p>${nextStep.text}</p>
        <div class="actions">
          <a class="button button--primary" href="${nextStep.href}">${nextStep.action}</a>
        </div>
      </section>

      <h2>Перед стартом</h2>
      ${topicList([
        {
          href: "#basics",
          name: "Основы",
          gist: "Что такое V3, помощник и -ing. Таблица неправильных глаголов",
        },
      ])}

      ${DAYS.map(
        ({ day, title }) => html`
          <h2>${title}</h2>
          ${topicList(TOPICS.filter((topic) => topic.day === day).map(toListItem))}
        `,
      )}

      <h2>День 4. Проверка</h2>
      ${topicList([
        {
          href: "#test",
          name: "Тест на время",
          gist: `${testSize} вопроса, ${TEST_MINUTES} минут`,
          score: lastTest ? `последний: ${lastTest.right} из ${lastTest.total}` : "не пройден",
        },
        {
          href: "#mistakes",
          name: "Повторить ошибки",
          gist: "Верный ответ убирает вопрос из списка",
          score: getMistakes().length,
        },
      ])}

      <p class="note">Прогресс хранится в этом браузере.</p>
      <div class="actions">
        <button class="button button--link" data-reset>Сбросить прогресс</button>
      </div>
    `,
  );

  on(root, "[data-reset]", "click", async () => {
    const confirmed = await confirmDialog(
      "Удалить все результаты и список ошибок? Отменить это нельзя.",
      "Удалить",
    );
    if (!confirmed) return;
    resetProgress();
    discardSession();
    renderHome(root);
  });
}
