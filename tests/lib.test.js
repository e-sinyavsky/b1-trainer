import assert from "node:assert/strict";
import { test } from "node:test";

import {
  correctSentence,
  describeResponse,
  isBlankCorrect,
  isCorrect,
  isEmptyResponse,
} from "../js/lib/answers.js";
import { html, render, rich } from "../js/lib/html.js";
import { formatClock, plural, shuffle } from "../js/lib/utils.js";

const toText = (content) => {
  const element = {};
  render(element, content);
  return element.innerHTML;
};

test("сокращения равны полным формам", () => {
  assert.ok(isBlankCorrect("I've lost", ["I have lost"]));
  assert.ok(isBlankCorrect("haven't finished", ["have not finished"]));
  assert.ok(isBlankCorrect("can’t", ["cannot"]));
  assert.ok(isBlankCorrect("won't", ["will not"]));
  assert.ok(isBlankCorrect("he's gone", ["he has gone"]));
  assert.ok(isBlankCorrect("he's going", ["he is going"]));
  assert.ok(isBlankCorrect("I'd go", ["I would go"]));
});

test("регистр, пробелы и точка в конце не важны", () => {
  assert.ok(isBlankCorrect("  Went. ", ["went"]));
  assert.ok(isBlankCorrect("have   been", ["have been"]));
});

test("другая форма и пустой ответ неверны", () => {
  assert.ok(!isBlankCorrect("goed", ["went"]));
  assert.ok(!isBlankCorrect("has lost", ["have lost"]));
  assert.ok(!isBlankCorrect("", ["went"]));
});

test("в задании с двумя пропусками нужны оба ответа", () => {
  const question = { type: "fill", answers: [["Have"], ["eaten"]] };
  assert.ok(isCorrect(question, ["have", "eaten"]));
  assert.ok(!isCorrect(question, ["have", ""]));
  assert.ok(!isCorrect(question, undefined));
  assert.ok(isEmptyResponse(question, ["", " "]));
  assert.equal(describeResponse(question, ["have", ""]), "have … …");
  assert.equal(describeResponse(question, undefined), "пропущено");
});

test("верное предложение", () => {
  const fill = { type: "fill", text: "___ you ever ___ (eat) sushi?", answers: [["have"], ["eaten"]] };
  assert.equal(correctSentence(fill), "*Have* you ever *eaten* sushi?");

  const noArticle = { type: "choice", text: "I like ___ music.", answer: "—", options: ["—", "the"] };
  assert.equal(correctSentence(noArticle), "I like music.");

  const wholeAnswer = { type: "choice", text: "I'm tired.", answer: "So am I.", options: [] };
  assert.equal(correctSentence(wholeAnswer), "I'm tired. *So am I.*");
});

test("html экранирует подставленный текст, но не вложенные шаблоны", () => {
  assert.equal(toText(html`<p>${'<img src="x">'}</p>`), "<p>&lt;img src=&quot;x&quot;&gt;</p>");
  assert.equal(toText(html`<p>${html`<b>1</b>`}${false}${undefined}${0}</p>`), "<p><b>1</b>0</p>");
  assert.equal(toText(rich("I *lost* it")), 'I <b class="highlight">lost</b> it');
});

test("склонение числительных", () => {
  const forms = { one: "ошибка", few: "ошибки", many: "ошибок" };
  const words = [1, 2, 5, 11, 12, 21, 24, 112].map((count) => plural(count, forms));
  assert.deepEqual(words, [
    "ошибка",
    "ошибки",
    "ошибок",
    "ошибок",
    "ошибок",
    "ошибка",
    "ошибки",
    "ошибок",
  ]);
});

test("часы и перемешивание", () => {
  assert.equal(formatClock(1800), "30:00");
  assert.equal(formatClock(65), "1:05");

  const items = [1, 2, 3, 4, 5];
  assert.deepEqual(shuffle(items).sort(), items);
  assert.deepEqual(items, [1, 2, 3, 4, 5], "исходный массив не меняется");
});
