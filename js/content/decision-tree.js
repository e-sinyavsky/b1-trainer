/**
 * Дерево для раздела «Что выбрать?».
 * Узел это вопрос с вариантами или готовый ответ: { result, example, topicId }.
 */
export const DECISION_TREE = {
  question: "С чем нужна помощь?",
  options: [
    {
      label: "Какое время поставить",
      next: {
        question: "О каком времени речь?",
        options: [
          {
            label: "О прошлом",
            next: {
              question: "Что за действие в прошлом?",
              options: [
                {
                  label: "Сказано когда, или история закончена",
                  next: {
                    result: "Past Simple",
                    example: "I *lost* my key yesterday.",
                    topicId: "pp",
                  },
                },
                {
                  label: "Когда, не сказано: важен опыт или результат",
                  next: {
                    result: "Present Perfect: have + V3",
                    example: "I *have lost* my key.",
                    topicId: "pp",
                  },
                },
                {
                  label: "Началось раньше и ещё длится",
                  next: {
                    question: "Это состояние (know, be, have) или действие?",
                    options: [
                      {
                        label: "Состояние",
                        next: {
                          result: "Present Perfect: have + V3",
                          example: "I *have known* her for years.",
                          topicId: "pp",
                        },
                      },
                      {
                        label: "Действие",
                        next: {
                          result: "Present Perfect Continuous: have been + -ing",
                          example: "I *have been waiting* for an hour.",
                          topicId: "used",
                        },
                      },
                    ],
                  },
                },
                {
                  label: "Было в процессе, когда что-то случилось",
                  next: {
                    result: "Past Continuous: was / were + -ing",
                    example: "I *was sleeping* when you called.",
                    topicId: "past",
                  },
                },
                {
                  label: "Случилось ещё раньше другого прошлого",
                  next: {
                    result: "Past Perfect: had + V3",
                    example: "The film *had started* when we came.",
                    topicId: "past",
                  },
                },
                {
                  label: "Раньше так делал, теперь нет",
                  next: {
                    result: "used to + глагол",
                    example: "I *used to smoke*.",
                    topicId: "used",
                  },
                },
              ],
            },
          },
          {
            label: "О настоящем",
            next: {
              question: "Это обычно или сейчас?",
              options: [
                {
                  label: "Обычно, всегда, факт",
                  next: {
                    result: "Present Simple",
                    example: "She *works* in a bank.",
                    topicId: "present",
                  },
                },
                {
                  label: "Сейчас или временно",
                  next: {
                    question: "Глагол вроде know, want, like, need?",
                    options: [
                      {
                        label: "Да",
                        next: {
                          result: "Present Simple, без -ing",
                          example: "I *need* your help now.",
                          topicId: "present",
                        },
                      },
                      {
                        label: "Нет",
                        next: {
                          result: "Present Continuous: am / is / are + -ing",
                          example: "I *am working* from home this week.",
                          topicId: "present",
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            label: "О будущем",
            next: {
              question: "Перед глаголом стоит when, if, until, as soon as?",
              options: [
                {
                  label: "Да",
                  next: {
                    result: "Настоящее время, без will",
                    example: "I'll call you when I *arrive*.",
                    topicId: "future",
                  },
                },
                {
                  label: "Нет",
                  next: {
                    question: "Как появилось это будущее?",
                    options: [
                      {
                        label: "Решил сейчас, обещаю или так думаю",
                        next: {
                          result: "will",
                          example: "OK, I*'ll help* you.",
                          topicId: "future",
                        },
                      },
                      {
                        label: "Уже собирался, или видно по признакам",
                        next: {
                          result: "be going to",
                          example: "I*'m going to buy* a car.",
                          topicId: "future",
                        },
                      },
                      {
                        label: "Договорился: есть время, билеты",
                        next: {
                          result: "Present Continuous",
                          example: "I*'m seeing* the doctor at 5.",
                          topicId: "future",
                        },
                      },
                      {
                        label: "Это расписание",
                        next: {
                          result: "Present Simple",
                          example: "The train *leaves* at 6.",
                          topicId: "present",
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Предложение с if (Conditionals)",
      next: {
        question: "Насколько это реально?",
        options: [
          {
            label: "Так бывает всегда",
            next: {
              result: "Zero Conditional: if + Present, Present",
              example: "If you *heat* ice, it *melts*.",
              topicId: "cond",
            },
          },
          {
            label: "Может случиться",
            next: {
              result: "First Conditional: if + Present, will",
              example: "If I *have* time, I*'ll come*.",
              topicId: "cond",
            },
          },
          {
            label: "Мечта, сейчас это не так",
            next: {
              result: "Second Conditional: if + Past, would",
              example: "If I *had* time, I*'d come*.",
              topicId: "cond",
            },
          },
          {
            label: "Уже поздно, это прошлое",
            next: {
              result: "Third Conditional: if + had V3, would have V3",
              example: "If I *had known*, I *would have come*.",
              topicId: "cond",
            },
          },
        ],
      },
    },
    {
      label: "Must, should, might…",
      next: {
        question: "Что хочу сказать?",
        options: [
          {
            label: "Обязан",
            next: {
              question: "Когда?",
              options: [
                {
                  label: "Сейчас",
                  next: {
                    result: "must / have to",
                    example: "I *have to* work today.",
                    topicId: "modal",
                  },
                },
                {
                  label: "В прошлом",
                  next: {
                    result: "had to",
                    example: "I *had to* work yesterday.",
                    topicId: "modal",
                  },
                },
              ],
            },
          },
          {
            label: "Нельзя",
            next: { result: "mustn't", example: "You *mustn't* smoke here.", topicId: "modal" },
          },
          {
            label: "Не обязательно",
            next: {
              result: "don't have to",
              example: "You *don't have to* come.",
              topicId: "modal",
            },
          },
          {
            label: "Советую",
            next: { result: "should", example: "You *should* rest.", topicId: "modal" },
          },
          {
            label: "Догадываюсь",
            next: {
              question: "Насколько уверен?",
              options: [
                {
                  label: "Точно да",
                  next: { result: "must be", example: "He *must be* tired.", topicId: "modal" },
                },
                {
                  label: "Возможно",
                  next: {
                    result: "might / may / could",
                    example: "It *might* rain.",
                    topicId: "modal",
                  },
                },
                {
                  label: "Точно нет",
                  next: { result: "can't be", example: "It *can't be* true.", topicId: "modal" },
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Артикль: a, the или ничего",
      next: {
        question: "О чём говорю?",
        options: [
          {
            label: "О чём-то вообще, в целом",
            next: {
              result: "Без артикля (во множественном или неисчисляемом)",
              example: "I like *dogs*. *Life* is beautiful.",
              topicId: "articles",
            },
          },
          {
            label: "О конкретном, собеседник понимает о каком",
            next: { result: "the", example: "*The* dog was big.", topicId: "articles" },
          },
          {
            label: "Об одном из многих, впервые",
            next: {
              question: "Предмет можно посчитать?",
              options: [
                {
                  label: "Да",
                  next: { result: "a / an", example: "I saw *a* dog.", topicId: "articles" },
                },
                {
                  label: "Нет (advice, news, water)",
                  next: {
                    result: "some или без артикля, но не a",
                    example: "I need *some* advice.",
                    topicId: "articles",
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "to do или doing",
      next: {
        question: "Что стоит перед глаголом?",
        options: [
          {
            label: "want, decide, hope, plan, would like",
            next: { result: "to + глагол", example: "I want *to go*.", topicId: "ing" },
          },
          {
            label: "enjoy, finish, mind, avoid, suggest",
            next: { result: "глагол + -ing", example: "I enjoy *reading*.", topicId: "ing" },
          },
          {
            label: "Предлог: in, at, of, about",
            next: { result: "глагол + -ing", example: "I'm good at *cooking*.", topicId: "ing" },
          },
          {
            label: "make или let + кого-то",
            next: { result: "глагол без to", example: "She let me *go*.", topicId: "ing" },
          },
          {
            label: "Хочу сказать «чтобы»",
            next: { result: "to + глагол", example: "I came *to help*.", topicId: "ing" },
          },
        ],
      },
    },
  ],
};
