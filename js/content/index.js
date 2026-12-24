/** Все темы в порядке прохождения и быстрый поиск по id. */
import pastSimpleVsPresentPerfect from "./topics/past-simple-vs-present-perfect.js";
import presentSimpleVsContinuous from "./topics/present-simple-vs-continuous.js";
import pastContinuousAndPastPerfect from "./topics/past-continuous-and-past-perfect.js";
import futureForms from "./topics/future-forms.js";
import presentPerfectContinuousAndUsedTo from "./topics/present-perfect-continuous-and-used-to.js";
import conditionals from "./topics/conditionals.js";
import modalVerbs from "./topics/modal-verbs.js";
import infinitiveVsIng from "./topics/infinitive-vs-ing.js";
import passiveVoice from "./topics/passive-voice.js";
import reportedSpeech from "./topics/reported-speech.js";
import relativeClauses from "./topics/relative-clauses.js";
import articlesAndQuantifiers from "./topics/articles-and-quantifiers.js";
import comparisonsAndAdverbs from "./topics/comparisons-and-adverbs.js";
import questions from "./topics/questions.js";
import prepositionsAndPhrasalVerbs from "./topics/prepositions-and-phrasal-verbs.js";
import linkers from "./topics/linkers.js";

export const TOPICS = [
  pastSimpleVsPresentPerfect,
  presentSimpleVsContinuous,
  pastContinuousAndPastPerfect,
  futureForms,
  presentPerfectContinuousAndUsedTo,
  conditionals,
  modalVerbs,
  infinitiveVsIng,
  passiveVoice,
  reportedSpeech,
  relativeClauses,
  articlesAndQuantifiers,
  comparisonsAndAdverbs,
  questions,
  prepositionsAndPhrasalVerbs,
  linkers,
];

const topicsById = new Map(TOPICS.map((topic) => [topic.id, topic]));
const questionsById = new Map();
const topicByQuestionId = new Map();

for (const topic of TOPICS) {
  for (const question of topic.questions) {
    questionsById.set(question.id, question);
    topicByQuestionId.set(question.id, topic);
  }
}

export const getTopic = (id) => topicsById.get(id);
export const getQuestion = (id) => questionsById.get(id);
export const getTopicOf = (question) => topicByQuestionId.get(question.id);
