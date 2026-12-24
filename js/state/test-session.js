/**
 * Текущий тест на время. Сохраняется после каждого изменения,
 * поэтому переживает закрытие вкладки. Время при этом продолжает идти.
 */

import { TEST_MINUTES, TEST_QUESTIONS_PER_TOPIC } from "../config.js";
import { getQuestion, TOPICS } from "../content/index.js";
import { isCorrect, isEmptyResponse } from "../lib/answers.js";
import { readJson, removeItem, writeJson } from "../lib/storage.js";
import { shuffle } from "../lib/utils.js";
import { recordAnswer, recordTestResult } from "./progress.js";

const STORAGE_KEY = "b1-trainer-v1-test";

function restore() {
  const saved = readJson(STORAGE_KEY);
  if (!saved?.ids?.every(getQuestion)) return null;
  return {
    questions: saved.ids.map(getQuestion),
    options: saved.opts,
    responses: saved.ans.map((response) => response ?? undefined),
    index: saved.n,
    endsAt: saved.end,
    results: null,
  };
}

let session = restore();

function save() {
  writeJson(STORAGE_KEY, {
    ids: session.questions.map((question) => question.id),
    opts: session.options,
    ans: session.responses,
    n: session.index,
    end: session.endsAt,
  });
}

export const getSession = () => session;
export const isRunning = () => session !== null && session.results === null;
export const isExpired = () => Date.now() >= session.endsAt;
export const secondsLeft = () => Math.max(0, Math.ceil((session.endsAt - Date.now()) / 1000));

export const countUnanswered = () =>
  session.questions.filter((question, i) => isEmptyResponse(question, session.responses[i])).length;

export function startSession() {
  const questions = shuffle(
    TOPICS.flatMap((topic) => shuffle(topic.questions).slice(0, TEST_QUESTIONS_PER_TOPIC)),
  );
  session = {
    questions,
    options: questions.map((question) => question.options && shuffle(question.options)),
    responses: [],
    index: 0,
    endsAt: Date.now() + TEST_MINUTES * 60_000,
    results: null,
  };
  save();
}

export function setResponse(response) {
  session.responses[session.index] = response;
  save();
}

export function move(step) {
  session.index += step;
  save();
}

export function finishSession() {
  session.results = session.questions.map((question, i) => {
    const response = session.responses[i];
    return { question, response, correct: isCorrect(question, response) };
  });

  const wrong = session.results.filter((result) => !result.correct);
  wrong.forEach(({ question }) => recordAnswer(question.id, false));
  recordTestResult(session.results.length - wrong.length, session.results.length);
  removeItem(STORAGE_KEY);
}

export function discardSession() {
  session = null;
  removeItem(STORAGE_KEY);
}
