/** «Что выбрать?»: несколько вопросов о смысле ведут к нужной форме. */

import { optionButtons } from "../components/question.js";
import { DECISION_TREE } from "../content/decision-tree.js";
import { on } from "../lib/dom.js";
import { html, render, rich } from "../lib/html.js";

const intro = html`
  <h1>Что выбрать?</h1>
  <p class="muted">Ответьте на пару вопросов о том, что хотите сказать.</p>
`;

const breadcrumbs = (labels) => html`
  <ol class="breadcrumbs">${labels.map((label) => html`<li>${label}</li>`)}</ol>
`;

const backButtons = html`
  <button class="button" data-back>Назад</button>
  <button class="button" data-restart>Сначала</button>
`;

const questionNode = (node, hasPath) => html`
  <h2>${node.question}</h2>
  ${optionButtons(
    node.options.map(({ label }) => label),
    { className: "options--plain" },
  )}
  ${hasPath && html`<div class="actions">${backButtons}</div>`}
`;

const answerNode = (node) => html`
  <div class="sheet" role="status">
    <h1>${node.result}</h1>
    <p class="question__text">${rich(node.example)}</p>
  </div>
  <div class="actions">
    <a class="button button--primary" href="#topic-${node.topicId}">Открыть правило</a>
    ${backButtons}
  </div>
`;

export function renderHelper(root, path = []) {
  const node = path.reduce(
    (current, label) => current.options.find((option) => option.label === label).next,
    DECISION_TREE,
  );

  render(root, [
    path.length ? breadcrumbs(path) : intro,
    node.options ? questionNode(node, path.length > 0) : answerNode(node),
  ]);

  on(root, "[data-option]", "click", (_, button) =>
    renderHelper(root, [...path, button.dataset.option]),
  );
  on(root, "[data-back]", "click", () => renderHelper(root, path.slice(0, -1)));
  on(root, "[data-restart]", "click", () => renderHelper(root));
}
