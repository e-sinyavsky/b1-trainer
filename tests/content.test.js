/** Проверяет, что в уроках и заданиях нет пропущенных полей и битых ссылок. */

import assert from "node:assert/strict";
import { test } from "node:test";

import { DAYS, QUIZ_SIZE } from "../js/config.js";
import { DECISION_TREE } from "../js/content/decision-tree.js";
import { IRREGULAR_VERBS, TERMS } from "../js/content/glossary.js";
import { getQuestion, getTopic, getTopicOf, TOPICS } from "../js/content/index.js";
import { BLANK, isCorrect } from "../js/lib/answers.js";

const isText = (value) => typeof value === "string" && value.trim() !== "";
const countBlanks = (text) => text.split(BLANK).length - 1;

function assertTable({ head, rows }, where) {
  // Левый верхний угол может быть пустым, если первый столбец это подписи строк.
  assert.ok(head.slice(1).every(isText), `${where}: пустой заголовок`);
  assert.ok(rows.length > 0, `${where}: нет строк`);
  for (const row of rows) {
    assert.equal(row.length, head.length, `${where}: число ячеек в строке ${row}`);
    assert.ok(row.every(isText), `${where}: пустая ячейка в строке ${row}`);
  }
}

test("id тем и вопросов не повторяются", () => {
  const topicIds = TOPICS.map(({ id }) => id);
  const questionIds = TOPICS.flatMap(({ questions }) => questions.map(({ id }) => id));
  assert.equal(new Set(topicIds).size, topicIds.length);
  assert.equal(new Set(questionIds).size, questionIds.length);
});

for (const topic of TOPICS) {
  test(`тема «${topic.name}»`, () => {
    const { lesson, summary } = topic;

    assert.match(topic.id, /^[a-z]+$/, "id без дефисов: он входит в адрес #topic-<id>");
    assert.ok(DAYS.some(({ day }) => day === topic.day), "неизвестный день");
    assert.ok([topic.name, topic.gist, topic.keyQuestion].every(isText));
    assert.equal(getTopic(topic.id), topic);

    assert.ok(lesson.intro.length > 0 && lesson.intro.every(isText));
    assert.ok(lesson.steps.length > 0 && lesson.steps.every(isText));
    for (const { title, text, examples, tables = [] } of lesson.sections) {
      assert.ok(isText(title) && text.every(isText), title);
      assert.ok(examples.every(({ en, ru }) => isText(en) && isText(ru)), title);
      tables.forEach((table) => assertTable(table, title));
    }
    for (const { wrong, right, why } of lesson.mistakes) {
      assert.ok([wrong, right, why].every(isText));
      assert.notEqual(wrong, right);
    }
    if (lesson.forms) assertTable(lesson.forms, "Как построить");
    assertTable(summary, "Всё коротко");
    assert.ok(topic.questions.length >= QUIZ_SIZE, "мало заданий для одной тренировки");
  });

  test(`задания темы «${topic.name}»`, () => {
    for (const question of topic.questions) {
      const { id, type, text, explanation } = question;
      assert.ok(isText(text) && isText(explanation), id);
      assert.equal(getQuestion(id), question);
      assert.equal(getTopicOf(question), topic);

      if (type === "choice") {
        assert.ok(question.options.length >= 2, `${id}: мало вариантов`);
        assert.equal(new Set(question.options).size, question.options.length, `${id}: повтор`);
        assert.ok(question.options.includes(question.answer), `${id}: нет верного варианта`);
        assert.ok(countBlanks(text) <= 1, `${id}: больше одного пропуска`);
        assert.ok(isCorrect(question, question.answer), id);
      } else {
        assert.equal(type, "fill", id);
        assert.ok(question.answers.length > 0, `${id}: нет ответов`);
        assert.equal(countBlanks(text), question.answers.length, `${id}: число пропусков`);
        assert.ok(question.answers.flat().every(isText), id);
        assert.ok(isCorrect(question, question.answers.map(([main]) => main)), id);
      }
    }
  });
}

test("каждая ветка «Что выбрать?» ведёт к существующей теме", () => {
  function visit(node) {
    if (!node.options) {
      assert.ok(isText(node.result) && isText(node.example));
      assert.ok(getTopic(node.topicId), `нет темы ${node.topicId}`);
      return;
    }
    assert.ok(isText(node.question));
    const labels = node.options.map(({ label }) => label);
    assert.equal(new Set(labels).size, labels.length, node.question);
    node.options.forEach(({ next }) => visit(next));
  }
  visit(DECISION_TREE);
});

test("в «Основах» заполнены все поля", () => {
  for (const entry of [...TERMS, ...IRREGULAR_VERBS]) {
    assert.ok(Object.values(entry).every(isText), JSON.stringify(entry));
  }
});
