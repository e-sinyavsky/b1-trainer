/** «Что выбрать?»: несколько вопросов о смысле ведут к нужной форме. */

import { banner } from "../components/banner.js";
import { optionButtons } from "../components/question.js";
import { DECISION_TREE } from "../content/decision-tree.js";
import { getTopic } from "../content/index.js";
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
  <button class="button button--quiet" data-back>Назад</button>
  <button class="button button--quiet" data-restart>Сначала</button>
`;

const questionNode = (node, hasPath) => html`
  <h2>${node.question}</h2>
  ${optionButtons(node.options.map(({ label }) => label))}
  ${hasPath && html`<div class="actions">${backButtons}</div>`}
`;

const answerNode = (node, path) => html`
  <div role="status">
    ${banner({
      day: getTopic(node.topicId).day,
      label: "Вам подходит",
      title: node.result,
      text: rich(node.example),
      actions: html`
        <a class="button button--primary" href="#topic-${node.topicId}">Открыть правило</a>
      `,
    })}
  </div>
  <h2>Ваши ответы</h2>
  ${breadcrumbs(path)}
  <div class="actions">${backButtons}</div>
`;

export function renderHelper(root, path = []) {
  const node = path.reduce(
    (current, label) => current.options.find((option) => option.label === label).next,
    DECISION_TREE,
  );

  render(
    root,
    node.options
      ? [path.length ? breadcrumbs(path) : intro, questionNode(node, path.length > 0)]
      : answerNode(node, path),
  );

  on(root, "[data-option]", "click", (_, button) =>
    renderHelper(root, [...path, button.dataset.option]),
  );
  on(root, "[data-back]", "click", () => renderHelper(root, path.slice(0, -1)));
  on(root, "[data-restart]", "click", () => renderHelper(root));
}
