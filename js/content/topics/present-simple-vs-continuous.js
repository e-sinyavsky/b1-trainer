export default {
  id: "present",
  day: 1,
  name: "Present Simple или Present Continuous",
  gist: "I work / I am working",
  keyQuestion: "Это обычно или прямо сейчас?",
  lesson: {
    intro: [
      "Оба времени переводятся одинаково: «я работаю». Но англичанину важно, вы работаете вообще или прямо в эту минуту.",
      "Present Simple говорит о жизни в целом. Present Continuous показывает кадр из видео: что идёт прямо сейчас.",
    ],
    sections: [
      {
        title: "Present Simple: обычно, всегда, вообще",
        text: [
          "Привычки, факты, то, что повторяется. Часто рядом стоят usually, always, often, every day.",
        ],
        examples: [
          { en: "I *drink* coffee every morning.", ru: "Я пью кофе каждое утро." },
          { en: "She *works* in a bank.", ru: "Она работает в банке." },
          { en: "Water *boils* at 100 °C.", ru: "Вода кипит при 100 градусах." },
        ],
        tables: [
          {
            head: ["Подсказка", "Перевод"],
            rows: [
              ["always", "всегда"],
              ["usually", "обычно"],
              ["often", "часто"],
              ["sometimes", "иногда"],
              ["rarely", "редко"],
              ["never", "никогда"],
              ["every day", "каждый день"],
              ["once a week", "раз в неделю"],
              ["on Mondays", "по понедельникам"],
            ],
          },
        ],
      },
      {
        title: "Present Continuous: прямо сейчас",
        text: ["Действие идёт в момент разговора. Подсказки: now, at the moment, Look!, Listen!"],
        examples: [
          { en: "Be quiet! The baby *is sleeping*.", ru: "Тише! Малыш спит." },
          { en: "What *are* you *doing*?", ru: "Что ты сейчас делаешь?" },
        ],
        tables: [
          {
            head: ["Подсказка", "Перевод"],
            rows: [
              ["now, right now", "сейчас, прямо сейчас"],
              ["at the moment", "в данный момент"],
              ["today, this week", "сегодня, на этой неделе"],
              ["these days", "в последнее время"],
              ["Look! Listen!", "Смотри! Слушай!"],
            ],
          },
        ],
      },
      {
        title: "Present Continuous: временно",
        text: [
          "Не обязательно в эту секунду, но сейчас в жизни такой период. Потом всё вернётся как было.",
        ],
        examples: [
          {
            en: "I usually drive, but this week I *am taking* the bus.",
            ru: "Обычно я езжу на машине, но на этой неделе на автобусе.",
          },
          { en: "He *is staying* with friends.", ru: "Он пока живёт у друзей." },
        ],
      },
      {
        title: "Глаголы, которые не любят -ing",
        text: [
          "Есть глаголы не о действии, а о чувстве, мысли или обладании: know, want, like, love, need, believe, understand. Их нельзя «делать», поэтому даже про «сейчас» берём Present Simple.",
        ],
        examples: [
          { en: "I *want* some water.", ru: "Я хочу воды. (прямо сейчас)" },
          { en: "I *don't understand* you.", ru: "Я тебя не понимаю." },
        ],
        tables: [
          {
            head: ["Глагол", "Перевод"],
            rows: [
              ["know", "знать"],
              ["understand", "понимать"],
              ["believe", "верить, считать"],
              ["remember", "помнить"],
              ["forget", "забыть"],
              ["mean", "значить"],
              ["like, love", "нравиться, любить"],
              ["hate", "ненавидеть"],
              ["prefer", "предпочитать"],
              ["want", "хотеть"],
              ["need", "нуждаться"],
              ["have", "иметь"],
              ["belong", "принадлежать"],
              ["cost", "стоить"],
              ["seem", "казаться"],
              ["taste, smell", "быть на вкус, пахнуть"],
            ],
          },
        ],
      },
      {
        title: "Расписание",
        text: [
          "Поезда, самолёты, уроки, сеансы кино идут по расписанию. Это как факт, поэтому Present Simple, даже если речь о завтра.",
        ],
        examples: [
          { en: "The train *leaves* at 6:15 tomorrow.", ru: "Поезд отправляется завтра в 6:15." },
        ],
      },
    ],
    forms: {
      head: ["", "Утверждение", "Отрицание", "Вопрос"],
      rows: [
        ["Simple (I, you, we, they)", "I *work*.", "I *don't work*.", "*Do* you *work*?"],
        ["Simple (he, she, it)", "He *works*.", "He *doesn't work*.", "*Does* he *work*?"],
        [
          "Continuous",
          "I *am working*. He *is working*. They *are working*.",
          "He *isn't working*.",
          "*Is* he *working*?",
        ],
      ],
    },
    comparisons: [
      [
        { en: "He *plays* the guitar.", ru: "Умеет, это его хобби." },
        { en: "He *is playing* the guitar.", ru: "Играет прямо сейчас, вы его слышите." },
      ],
    ],
    mistakes: [
      {
        wrong: "She work in a bank.",
        right: "She works in a bank.",
        why: "С he, she, it добавляем -s.",
      },
      { wrong: "Does she works?", right: "Does she work?", why: "Буква -s уже ушла в does." },
      {
        wrong: "I am knowing him.",
        right: "I know him.",
        why: "Know это не действие, -ing не ставим.",
      },
      {
        wrong: "He sleeping now.",
        right: "He is sleeping now.",
        why: "-ing не работает без am, is, are.",
      },
    ],
    steps: [
      "Это know, want, like, need, understand? Тогда Present Simple.",
      "Есть now, Look!, at the moment, this week? Тогда Continuous.",
      "Есть usually, always, every? Тогда Present Simple.",
      "Он, она, оно? Проверьте -s или does.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Обычно, всегда, факт", "Present Simple", "She *works* in a bank."],
      ["Сейчас, в эту минуту", "Present Continuous", "She *is talking* on the phone."],
      ["Временно, на этой неделе", "Present Continuous", "I *am working* from home this week."],
      ["Расписание поезда, урока", "Present Simple", "The train *leaves* at 6."],
    ],
    notes: [
      "know, want, like, need, believe, understand почти никогда не ставятся в -ing.",
      "he, she, it в Present Simple получают -s: he works.",
      "Вопрос и отрицание через do/does: Does he work? He doesn't work.",
    ],
  },
  questions: [
    {
      id: "present-0",
      type: "fill",
      text: "She usually ___ (go) to work by bus.",
      answers: [["goes"]],
      explanation: "Usually: это привычка. И не забываем -es после she.",
    },
    {
      id: "present-1",
      type: "fill",
      text: "Be quiet! The baby ___ (sleep).",
      answers: [["is sleeping"]],
      explanation: "Это происходит прямо сейчас.",
    },
    {
      id: "present-2",
      type: "fill",
      text: "Water ___ (boil) at 100 °C.",
      answers: [["boils"]],
      explanation: "Факт, который верен всегда.",
    },
    {
      id: "present-3",
      type: "fill",
      text: "I ___ (not understand) this word. What does it mean?",
      answers: [["do not understand"]],
      explanation: "Understand описывает состояние, а не действие, поэтому без -ing.",
    },
    {
      id: "present-4",
      type: "fill",
      text: "___ you ___ (like) coffee?",
      answers: [["do"], ["like"]],
      explanation: "Like описывает состояние. Вопрос строим через do.",
    },
    {
      id: "present-5",
      type: "choice",
      text: "I usually drive, but this week I ___ the bus.",
      answer: "am taking",
      options: ["am taking", "take", "have taken"],
      explanation: "This week: временно, не как обычно.",
    },
    {
      id: "present-6",
      type: "choice",
      text: "This soup ___ great!",
      answer: "tastes",
      options: ["tastes", "is tasting", "taste"],
      explanation: "Taste в значении «иметь вкус» описывает состояние, поэтому без -ing.",
    },
    {
      id: "present-7",
      type: "fill",
      text: "My brother ___ (not eat) meat. He's a vegetarian.",
      answers: [["does not eat"]],
      explanation: "Это постоянно, а не сейчас. С he берём does not.",
    },
    {
      id: "present-8",
      type: "choice",
      text: "The train ___ at 6:15 tomorrow. It's in the timetable.",
      answer: "leaves",
      options: ["leaves", "leave", "has left"],
      explanation: "Расписание: Present Simple, даже если речь о завтра.",
    },
    {
      id: "present-9",
      type: "choice",
      text: "Why ___ at me like that? Stop it!",
      answer: "are you looking",
      options: ["are you looking", "do you look", "you are looking"],
      explanation: "Это происходит сейчас. В вопросе are стоит перед you.",
    },
    {
      id: "present-10",
      type: "fill",
      text: "I ___ (need) your help right now.",
      answers: [["need"]],
      explanation: "Need описывает состояние, поэтому без -ing даже про «сейчас».",
    },
    {
      id: "present-11",
      type: "choice",
      text: "He ___ that the story is true.",
      answer: "believes",
      options: ["believes", "is believing", "believe"],
      explanation: "Believe описывает мысль, поэтому без -ing. С he нужна -s.",
    },
  ],
};
