/** Прогресс и тест на время, включая чтение данных, сохранённых старой версией. */

import assert from "node:assert/strict";
import { beforeEach, mock, test } from "node:test";

import { TOPICS } from "../js/content/index.js";

const PROGRESS_KEY = "b1-trainer-v1";
const SESSION_KEY = "b1-trainer-v1-test";

const stored = new Map();
globalThis.localStorage = {
  getItem: (key) => stored.get(key) ?? null,
  setItem: (key, value) => stored.set(key, value),
  removeItem: (key) => stored.delete(key),
};
const readStored = (key) => JSON.parse(stored.get(key));

// Так выглядят данные, сохранённые первой версией тренажёра.
stored.set(
  PROGRESS_KEY,
  JSON.stringify({
    best: { pp: 9, cond: 5 },
    mistakes: ["pp-3", "removed-question", "cond-1"],
    tests: [{ d: 1766500000000, r: 20, n: 32 }],
    seen: { "pp-3": 1 },
    mk: { "pp-3": 1 },
    rs: 0,
  }),
);
stored.set(
  SESSION_KEY,
  JSON.stringify({
    ids: ["pp-0", "cond-1"],
    opts: [null, null],
    ans: [null, ["x"]],
    n: 1,
    end: Date.now() + 60_000,
  }),
);

const progress = await import("../js/state/progress.js");
const session = await import("../js/state/test-session.js");

const mistakeIds = () => progress.getMistakes().map(({ id }) => id);

test("читает данные старой версии", () => {
  assert.equal(progress.getBestScore("pp"), 9);
  assert.ok(progress.isTopicPassed("pp"));
  assert.ok(!progress.isTopicPassed("cond"));
  assert.deepEqual(mistakeIds(), ["pp-3", "cond-1"], "удалённые вопросы пропускаются");
  assert.ok(progress.isSeen("pp-3"));
  assert.equal(progress.getTestHistory()[0].right, 20);

  assert.ok(session.isRunning());
  assert.equal(session.getSession().index, 1);
  assert.deepEqual(session.getSession().responses, [undefined, ["x"]]);
});

test("испорченные данные не ломают запуск", async () => {
  const before = new Map(stored);
  stored.set(PROGRESS_KEY, "{не json");
  stored.set(SESSION_KEY, '{"ids":["нет такого"]}');
  const freshProgress = await import("../js/state/progress.js?broken");
  const freshSession = await import("../js/state/test-session.js?broken");
  assert.deepEqual(freshProgress.getMistakes(), []);
  assert.equal(freshSession.getSession(), null);
  before.forEach((value, key) => stored.set(key, value));
});

test.describe("после сброса", () => {
  beforeEach(() => {
    progress.resetProgress();
    session.discardSession();
  });

  test("неверный ответ добавляет ошибку, верный убирает", () => {
    progress.recordAnswer("pp-0", false);
    progress.recordAnswer("pp-1", false);
    progress.recordAnswer("pp-0", false);
    assert.deepEqual(mistakeIds(), ["pp-1", "pp-0"]);
    progress.recordAnswer("pp-1", true);
    assert.deepEqual(mistakeIds(), ["pp-0"]);
    assert.deepEqual(readStored(PROGRESS_KEY).mistakes, ["pp-0"]);
  });

  test("хранится лучший результат темы", () => {
    progress.recordTopicScore("pp", 8);
    progress.recordTopicScore("pp", 6);
    assert.equal(progress.getBestScore("pp"), 8);
  });

  test("тест берёт по два вопроса из каждой темы и сохраняется", () => {
    session.startSession();
    const { questions } = session.getSession();
    assert.equal(questions.length, TOPICS.length * 2);
    for (const topic of TOPICS) {
      assert.equal(questions.filter((q) => topic.questions.includes(q)).length, 2);
    }

    session.setResponse("ответ");
    session.move(1);
    const saved = readStored(SESSION_KEY);
    assert.equal(saved.n, 1);
    assert.equal(saved.ans[0], "ответ");
    assert.equal(session.countUnanswered(), questions.length - 1);
  });

  test("результат теста попадает в историю, ошибки в список", () => {
    session.startSession();
    const [first] = session.getSession().questions;
    session.setResponse(
      first.type === "choice" ? first.answer : first.answers.map(([main]) => main),
    );
    session.finishSession();

    const total = session.getSession().questions.length;
    assert.ok(!session.isRunning());
    assert.ok(!stored.has(SESSION_KEY));
    assert.equal(progress.getTestHistory().at(-1).right, 1);
    assert.equal(mistakeIds().length, total - 1);
    assert.ok(!mistakeIds().includes(first.id));
  });

  test("время теста выходит через 30 минут", () => {
    mock.timers.enable({ apis: ["Date"], now: 1_000_000 });
    session.startSession();
    assert.equal(session.secondsLeft(), 1800);
    assert.ok(!session.isExpired());
    mock.timers.tick(30 * 60_000);
    assert.ok(session.isExpired());
    assert.equal(session.secondsLeft(), 0);
    mock.timers.reset();
  });
});
