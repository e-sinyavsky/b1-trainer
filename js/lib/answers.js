/**
 * Проверка ответов.
 *
 * Ответ пользователя (response):
 *   choice: выбранная строка;
 *   fill:   массив строк, по одной на каждый пропуск.
 */

export const BLANK = "___";

/** Вариант «артикль не нужен». */
export const NOTHING = "—";

const CONTRACTIONS = [
  [/\bcan't\b|\bcannot\b/g, "can not"],
  [/\bwon't\b/g, "will not"],
  [/n't\b/g, " not"],
  [/'ve\b/g, " have"],
  [/'ll\b/g, " will"],
  [/'re\b/g, " are"],
  [/'m\b/g, " am"],
];

/** Сокращения с двумя значениями: he's = he is или he has. */
const AMBIGUOUS_CONTRACTIONS = [
  [/'s\b/, [" is", " has"]],
  [/'d\b/, [" had", " would"]],
];

/** Все полные формы ответа: "I've" → ["i have"], "he's" → ["he is", "he has"]. */
function expand(answer) {
  let text = answer
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[.!?,]+\s*$/, "");
  for (const [pattern, full] of CONTRACTIONS) text = text.replace(pattern, full);

  let variants = [text];
  for (const [pattern, meanings] of AMBIGUOUS_CONTRACTIONS) {
    variants = variants.flatMap((variant) =>
      pattern.test(variant) ? meanings.map((full) => variant.replace(pattern, full)) : [variant],
    );
  }
  return variants.map((variant) => variant.replace(/\s+/g, " ").trim());
}

export function isBlankCorrect(input, acceptedAnswers) {
  const variants = expand(input);
  return acceptedAnswers.some((accepted) => expand(accepted).some((v) => variants.includes(v)));
}

export function isCorrect(question, response) {
  if (question.type === "choice") return response === question.answer;
  return question.answers.every((accepted, i) => isBlankCorrect(response?.[i] ?? "", accepted));
}

export function isEmptyResponse(question, response) {
  if (question.type === "choice") return !response;
  return !response?.some((input) => input.trim());
}

export function describeResponse(question, response) {
  if (isEmptyResponse(question, response)) return "пропущено";
  if (question.type === "choice") return response;
  return response.map((input) => input.trim() || "…").join(" … ");
}

/** Предложение с верным ответом. Ответ выделен звёздочками, как в уроках. */
export function correctSentence(question) {
  const { text } = question;
  const answers =
    question.type === "choice" ? [question.answer] : question.answers.map(([main]) => main);

  if (!text.includes(BLANK)) return `${text} *${answers[0]}*`;
  if (answers[0] === NOTHING) return text.replace(`${BLANK} `, "");

  let i = 0;
  return text
    .replace(/ \([a-z ]+\)/g, "") // подсказка в скобках: (go), (not finish)
    .replaceAll(BLANK, () => `*${answers[i++]}*`)
    .replace(/^(["“—\s]*\*)([a-z])/, (_, start, letter) => start + letter.toUpperCase());
}
