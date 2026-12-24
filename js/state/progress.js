/**
 * Прогресс пользователя: лучшие результаты, ошибки, история тестов.
 *
 * Ключ и имена полей менять нельзя: по ним читается уже сохранённый прогресс.
 */

import { PASS_SCORE } from "../config.js";
import { getQuestion } from "../content/index.js";
import { readJson, writeJson } from "../lib/storage.js";

const STORAGE_KEY = "b1-trainer-v1";

const emptyState = () => ({
  best: {}, // topicId → лучший результат
  mistakes: [], // id вопросов на повторение, старые впереди
  tests: [], // { d: время, r: верно, n: всего }
  seen: {}, // questionId → 1, если вопрос уже встречался в теме
});

function load() {
  const saved = readJson(STORAGE_KEY) ?? {};
  const state = emptyState();
  for (const field of Object.keys(state)) state[field] = saved[field] ?? state[field];
  state.mistakes = state.mistakes.filter(getQuestion);
  return state;
}

let state = load();
const listeners = new Set();

function commit() {
  writeJson(STORAGE_KEY, state);
  listeners.forEach((listener) => listener());
}

export const onProgressChange = (listener) => listeners.add(listener);

export const getBestScore = (topicId) => state.best[topicId];
export const isTopicPassed = (topicId) => (state.best[topicId] ?? 0) >= PASS_SCORE;
export const getMistakes = () => state.mistakes.map(getQuestion);
export const getTestHistory = () =>
  state.tests.map(({ d, r, n }) => ({ date: new Date(d), right: r, total: n }));
export const isSeen = (questionId) => Boolean(state.seen[questionId]);

export function markSeen(questionId) {
  state.seen[questionId] = 1;
  commit();
}

/** Неверный ответ ставит вопрос в конец списка ошибок, верный убирает из него. */
export function recordAnswer(questionId, correct) {
  state.mistakes = state.mistakes.filter((id) => id !== questionId);
  if (!correct) state.mistakes.push(questionId);
  commit();
}

export function recordTopicScore(topicId, score) {
  state.best[topicId] = Math.max(state.best[topicId] ?? 0, score);
  commit();
}

export function recordTestResult(right, total) {
  state.tests.push({ d: Date.now(), r: right, n: total });
  commit();
}

export function resetProgress() {
  state = emptyState();
  commit();
}
