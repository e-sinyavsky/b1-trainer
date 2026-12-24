/**
 * Адреса страниц: #home, #basics, #helper, #mistakes, #test,
 * #topic-<id> (урок) и #quiz-<id> (задания).
 */

import { getTopic } from "./content/index.js";
import { findAll } from "./lib/dom.js";
import { renderBasics } from "./views/basics.js";
import { renderHelper } from "./views/helper.js";
import { renderHome } from "./views/home.js";
import { renderMistakes } from "./views/mistakes.js";
import { renderQuiz } from "./views/quiz.js";
import { renderTest } from "./views/timed-test.js";
import { renderTopic } from "./views/topic.js";

const PAGES = {
  home: renderHome,
  basics: renderBasics,
  helper: renderHelper,
  mistakes: renderMistakes,
  test: renderTest,
};

const TOPIC_PAGES = {
  topic: renderTopic,
  quiz: renderQuiz,
};

/** Возвращает страницу, раздел меню и функцию отрисовки. Неизвестный адрес ведёт на главную. */
function resolve(hash) {
  const [page, topicId] = hash.slice(1).split("-");
  const topic = getTopic(topicId);
  if (Object.hasOwn(TOPIC_PAGES, page) && topic) {
    return { page, section: "home", day: topic.day, show: (root) => TOPIC_PAGES[page](root, topic) };
  }
  const section = Object.hasOwn(PAGES, page) ? page : "home";
  return { page: section, section, show: (root) => PAGES[section](root) };
}

export function startRouter(root) {
  function navigate() {
    const { page, section, day, show } = resolve(location.hash);
    root.dataset.page = page;
    // День задаёт цвет линии, см. css/tokens.css.
    if (day) root.dataset.day = day;
    else delete root.dataset.day;
    for (const link of findAll(document, "[data-section]")) {
      if (link.dataset.section === section) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    show(root);
    window.scrollTo(0, 0);
    if (!root.contains(document.activeElement)) root.focus({ preventScroll: true });
  }

  window.addEventListener("hashchange", navigate);
  navigate();
}
