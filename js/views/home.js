import { confirmDialog } from "../components/confirm-dialog.js";
import { routeMap } from "../components/route-map.js";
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
  if (best === undefined) return html`<span class="visually-hidden">не начата</span>`;
  return `${best} из ${QUIZ_SIZE}`;
}

const toListItem = (topic) => ({
  href: `#topic-${topic.id}`,
  name: topic.name,
  gist: topic.gist,
  score: scoreLabel(topic.id),
  passed: isTopicPassed(topic.id),
});

function checkItems() {
  const lastTest = getTestHistory().at(-1);
  return [
    {
      href: "#test",
      name: "Тест на время",
      gist: `${testSize} вопроса, ${TEST_MINUTES} минут`,
      score: lastTest && `${lastTest.right} из ${lastTest.total}`,
    },
    {
      href: "#mistakes",
      name: "Повторить ошибки",
      gist: "Верный ответ убирает вопрос из списка",
      score: getMistakes().length,
    },
  ];
}

export function renderHome(root) {
  const passedCount = TOPICS.filter((topic) => isTopicPassed(topic.id)).length;
  const nextStep = getNextStep(passedCount);

  render(
    root,
    html`
      <div class="hero">
        <div>
          <h1>Грамматика B1 за 4 дня</h1>
          <p class="muted">
            Пройдено тем: ${passedCount} из ${TOPICS.length}. Для зачёта нужно ${PASS_SCORE} верных
            из ${QUIZ_SIZE}.
          </p>
          <section class="next-step">
            <h2>${nextStep.title}</h2>
            <p>${nextStep.text}</p>
            <div class="actions">
              <a class="button button--primary" href="${nextStep.href}">${nextStep.action}</a>
            </div>
          </section>
        </div>
        ${routeMap(isTopicPassed)}
      </div>

      <div class="days">
        ${DAYS.map(
          ({ day, title }) => html`
            <section class="day" data-day="${day}">
              <h2>${title}</h2>
              ${topicList(TOPICS.filter((topic) => topic.day === day).map(toListItem), {
                isRoute: true,
              })}
            </section>
          `,
        )}
      </div>

      <div class="home-extra">
        <section class="day">
          <h2>День 4. Проверка</h2>
          ${topicList(checkItems(), { isRoute: true })}
        </section>
        <section class="day">
          <h2>Перед стартом</h2>
          ${topicList([
            {
              href: "#basics",
              name: "Основы",
              gist: "Что такое V3, помощник и -ing. Таблица неправильных глаголов",
            },
          ])}
        </section>
      </div>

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
