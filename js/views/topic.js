/** Урок: объяснение темы от сути до короткой шпаргалки. */

import { banner } from "../components/banner.js";
import { formsTable, summaryTable, wordsTable } from "../components/tables.js";
import { DAYS, QUIZ_SIZE } from "../config.js";
import { html, render, rich } from "../lib/html.js";

const paragraphs = (texts) => texts.map((text) => html`<p>${rich(text)}</p>`);

const phrase = ({ en, ru }) => html`
  <span class="phrase__en">${rich(en)}</span>
  <span class="phrase__ru">${ru}</span>
`;

const section = ({ title, text, examples, tables = [] }, index) => html`
  <section class="lesson-section">
    <h2>${index + 1}. ${title}</h2>
    ${paragraphs(text)}
    <ul class="examples">
      ${examples.map((example) => html`<li class="phrase">${phrase(example)}</li>`)}
    </ul>
    ${tables.map(wordsTable)}
  </section>
`;

const thirdFormNote = html`
  <p class="note">
    V3 это третья форма глагола: go, went, <b>gone</b>. Список есть в разделе
    <a href="#basics">Основы</a>.
  </p>
`;

const comparisons = (pairs) => html`
  <h2>Почувствуйте разницу</h2>
  ${pairs.map(
    (pair) => html`
      <div class="comparison">${pair.map((item) => html`<div class="phrase">${phrase(item)}</div>`)}</div>
    `,
  )}
`;

const commonMistakes = (mistakes) => html`
  <h2>Типичные ошибки</h2>
  <ul class="corrections">
    ${mistakes.map(
      ({ wrong, right, why }) => html`
        <li class="phrase">
          <span class="phrase__en is-wrong">
            <span class="visually-hidden">Неверно: </span><s>${wrong}</s>
          </span>
          <span class="phrase__en is-correct">
            <span class="visually-hidden">Верно: </span>${right}
          </span>
          <span class="phrase__ru">${why}</span>
        </li>
      `,
    )}
  </ul>
`;

export function renderTopic(root, topic) {
  const { lesson, summary } = topic;

  render(
    root,
    html`
      ${banner({
        label: DAYS.find(({ day }) => day === topic.day).title,
        title: topic.name,
        text: ["Главный вопрос: ", topic.keyQuestion],
        actions: html`
          <a class="button button--primary" href="#quiz-${topic.id}">Уже знаю, сразу к заданиям</a>
        `,
      })}
      <div class="lesson-intro">${paragraphs(lesson.intro)}</div>

      ${lesson.sections.map(section)}
      ${lesson.forms && [html`<h2>Как построить</h2>`, formsTable(lesson.forms)]}
      ${lesson.mentionsThirdForm && thirdFormNote}
      ${lesson.comparisons && comparisons(lesson.comparisons)}
      ${commonMistakes(lesson.mistakes)}

      <h2>Как решать задание</h2>
      <ol class="steps">${lesson.steps.map((step) => html`<li>${step}</li>`)}</ol>

      <h2>Всё коротко</h2>
      ${summaryTable(summary)}
      <ul class="summary-notes">${summary.notes.map((note) => html`<li>${note}</li>`)}</ul>

      <p class="note">
        В теме ${topic.questions.length} заданий, за один раз даётся ${QUIZ_SIZE}. Сначала те, что вы
        ещё не видели.
      </p>
      <div class="actions">
        <a class="button button--primary" href="#quiz-${topic.id}">
          Тренироваться: ${QUIZ_SIZE} заданий
        </a>
      </div>
    `,
  );
}
