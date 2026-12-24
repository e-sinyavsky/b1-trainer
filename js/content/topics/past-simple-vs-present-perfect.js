export default {
  id: "pp",
  day: 1,
  name: "Past Simple или Present Perfect",
  gist: "I lost / I have lost",
  keyQuestion: "Сказано или понятно, когда это было?",
  lesson: {
    intro: [
      "По-русски прошедшее время одно: «я потерял ключ». По-английски надо выбрать из двух, и выбор зависит от того, о чём вы думаете.",
      "Past Simple похож на фото в старом альбоме: было и закончилось. Present Perfect похож на мост: действие было раньше, но оно связано с сегодняшним днём.",
    ],
    sections: [
      {
        title: "Past Simple: было тогда и закончилось",
        text: [
          "Берите его, когда вы говорите, в какой момент это случилось. Или когда момент и так понятен обоим.",
        ],
        examples: [
          { en: "I *lost* my key yesterday.", ru: "Вчера я потерял ключ." },
          { en: "We *moved* here three years ago.", ru: "Мы переехали сюда три года назад." },
          { en: "*Did* you *sleep* well?", ru: "Хорошо спал? (понятно, что речь о прошлой ночи)" },
        ],
        tables: [
          {
            head: ["Подсказка", "Перевод"],
            rows: [
              ["yesterday", "вчера"],
              ["last week, last year", "на прошлой неделе, в прошлом году"],
              ["two days ago", "два дня назад"],
              ["in 2020, in May", "в 2020 году, в мае"],
              ["on Monday", "в понедельник"],
              ["when I was a child", "когда я был ребёнком"],
              ["When…?", "Когда…?"],
            ],
          },
        ],
      },
      {
        title: "Present Perfect: важен результат сейчас",
        text: ["Вы не говорите, когда это было. Вы говорите о том, что из этого вышло сегодня."],
        examples: [
          { en: "I *have lost* my key.", ru: "Я потерял ключ. (и сейчас не могу войти)" },
          { en: "She *has broken* her arm.", ru: "Она сломала руку. (рука сейчас в гипсе)" },
          { en: "I *have* already *eaten*.", ru: "Я уже поел. (сейчас не голоден)" },
        ],
        tables: [
          {
            head: ["Подсказка", "Перевод", "Где стоит"],
            rows: [
              ["just", "только что", "I have just eaten."],
              ["already", "уже", "I have already eaten."],
              ["yet", "ещё не; уже? (в вопросе)", "I haven't eaten yet. Have you eaten yet?"],
              ["recently", "недавно", "I have seen her recently."],
              ["so far", "пока, на данный момент", "I have read two books so far."],
            ],
          },
        ],
      },
      {
        title: "Present Perfect: опыт за всю жизнь",
        text: ["Вопрос звучит так: «Было ли такое хоть раз?» Когда именно, неважно."],
        examples: [
          { en: "*Have* you ever *eaten* sushi?", ru: "Ты когда-нибудь ел суши?" },
          { en: "I *have* never *been* to Spain.", ru: "Я никогда не был в Испании." },
        ],
        tables: [
          {
            head: ["Подсказка", "Перевод"],
            rows: [
              ["ever", "когда-нибудь"],
              ["never", "никогда"],
              ["before", "раньше"],
              ["once, twice, three times", "один раз, дважды, трижды"],
              ["It's the first time", "Это первый раз, когда…"],
            ],
          },
        ],
      },
      {
        title: "Present Perfect: началось раньше и ещё продолжается",
        text: [
          "Здесь главная ловушка. По-русски мы говорим в настоящем: «я живу здесь пять лет». По-английски нужен Present Perfect, потому что действие началось в прошлом.",
        ],
        examples: [
          { en: "I *have lived* here for five years.", ru: "Я живу здесь пять лет." },
          { en: "I *have known* her since 2019.", ru: "Я знаю её с 2019 года." },
        ],
        tables: [
          {
            head: ["Подсказка", "Когда берём", "Пример"],
            rows: [
              ["for", "сколько длится", "for two years, for a long time"],
              ["since", "с какого момента", "since 2019, since Monday, since I was ten"],
              ["How long…?", "как долго", "How long have you known him?"],
            ],
          },
        ],
      },
    ],
    forms: {
      head: ["", "Утверждение", "Отрицание", "Вопрос"],
      rows: [
        ["Past Simple", "I *went*.", "I *didn't go*.", "*Did* you *go*?"],
        [
          "Present Perfect",
          "I *have gone*. She *has gone*.",
          "I *haven't gone*.",
          "*Have* you *gone*?",
        ],
      ],
    },
    comparisons: [
      [
        { en: "I *lived* in Rome for two years.", ru: "Жил, но уже уехал." },
        { en: "I *have lived* in Rome for two years.", ru: "Живу там до сих пор." },
      ],
      [
        { en: "She *has gone* to Paris.", ru: "Уехала, сейчас она там." },
        { en: "She *has been* to Paris.", ru: "Съездила и вернулась." },
      ],
    ],
    mistakes: [
      {
        wrong: "I have seen him yesterday.",
        right: "I saw him yesterday.",
        why: "Yesterday называет момент, поэтому только Past Simple.",
      },
      {
        wrong: "I live here for five years.",
        right: "I have lived here for five years.",
        why: "Началось в прошлом и ещё длится.",
      },
      {
        wrong: "Did you went there?",
        right: "Did you go there?",
        why: "Прошедшее время уже показано в did. Второй раз его не ставим.",
      },
    ],
    steps: [
      "Ищите слово, которое называет момент: yesterday, ago, last week, in 2020, when. Нашли: Past Simple.",
      "Ищите since, ever, never, yet, already, just. Нашли: скорее всего Present Perfect.",
      "Подсказок нет? Спросите себя: важно, когда это было, или что получилось сейчас?",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Да, известно когда", "Past Simple", "I *lost* my key yesterday."],
      ["Нет, важен результат сейчас", "Present Perfect", "I *have lost* my key. (не могу войти)"],
      ["Нет, это опыт в жизни", "Present Perfect", "I *have been* to Rome."],
      ["Началось раньше и ещё длится", "Present Perfect", "I *have lived* here for 5 years."],
    ],
    notes: [
      "yesterday, ago, last week, in 2020 → только Past Simple.",
      "ever, never, just, already, yet, since → обычно Present Perfect.",
      "for + сколько (for two years), since + с какого момента (since 2022).",
      "has been to = съездил и вернулся, has gone to = уехал и ещё там.",
    ],
  },
  questions: [
    {
      id: "pp-0",
      type: "fill",
      text: "I ___ (see) this film last week.",
      answers: [["saw"]],
      explanation: "Last week: известно когда. Значит, Past Simple.",
    },
    {
      id: "pp-1",
      type: "fill",
      text: "I ___ (know) her since 2019.",
      answers: [["have known"]],
      explanation: "Since 2019: началось тогда и длится до сих пор.",
    },
    {
      id: "pp-2",
      type: "fill",
      text: "I ___ (lose) my phone. Can you help me find it?",
      answers: [["have lost"]],
      explanation: "Когда потерял, не сказано. Важен результат: телефона сейчас нет.",
    },
    {
      id: "pp-3",
      type: "fill",
      text: "We ___ (move) here three years ago.",
      answers: [["moved"]],
      explanation: "Ago всегда требует Past Simple.",
    },
    {
      id: "pp-4",
      type: "fill",
      text: "___ you ever ___ (eat) sushi?",
      answers: [["have"], ["eaten"]],
      explanation: "Ever: вопрос про опыт за всю жизнь. Present Perfect.",
    },
    {
      id: "pp-5",
      type: "fill",
      text: "When ___ you ___ (buy) this car?",
      answers: [["did"], ["buy"]],
      explanation: "When спрашивает о моменте в прошлом, поэтому Past Simple.",
    },
    {
      id: "pp-6",
      type: "fill",
      text: "I ___ (not finish) my homework yet.",
      answers: [["have not finished"]],
      explanation: "Yet (ещё не) идёт с Present Perfect.",
    },
    {
      id: "pp-7",
      type: "choice",
      text: "She ___ a teacher since 2015.",
      answer: "has been",
      options: ["has been", "is", "was"],
      explanation: "Стала учителем в 2015 и работает до сих пор.",
    },
    {
      id: "pp-8",
      type: "choice",
      text: "Shakespeare ___ many plays.",
      answer: "wrote",
      options: ["wrote", "has written", "writes"],
      explanation: "Шекспир умер, его жизнь закончилась. Поэтому Past Simple.",
    },
    {
      id: "pp-9",
      type: "choice",
      text: "— Where's Tom? — He ___ to the bank. He'll be back soon.",
      answer: "has gone",
      options: ["has gone", "has been", "goes"],
      explanation: "Has gone: ушёл и ещё не вернулся. Has been: уже съездил и вернулся.",
    },
    {
      id: "pp-10",
      type: "fill",
      text: "I ___ just ___ (finish) my homework. I'm free now.",
      answers: [["have"], ["finished"]],
      explanation: "Just (только что) идёт с Present Perfect.",
    },
    {
      id: "pp-11",
      type: "fill",
      text: "She ___ never ___ (be) to Spain.",
      answers: [["has"], ["been"]],
      explanation: "Never: опыт за всю жизнь. С she берём has.",
    },
    {
      id: "pp-12",
      type: "fill",
      text: "We ___ already ___ (see) this film. Let's watch another one.",
      answers: [["have"], ["seen"]],
      explanation: "Already: важен результат, фильм нам уже знаком.",
    },
  ],
};
