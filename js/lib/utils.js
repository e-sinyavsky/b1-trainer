/** Возвращает перемешанную копию массива (алгоритм Фишера-Йетса). */
export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const pluralRules = new Intl.PluralRules("ru");

/** plural(3, { one: "ошибка", few: "ошибки", many: "ошибок" }) → "ошибки" */
export const plural = (count, forms) => forms[pluralRules.select(count)];

export function formatClock(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds}`;
}
