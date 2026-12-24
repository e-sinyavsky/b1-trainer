export default {
  id: "future",
  day: 1,
  name: "Будущее: will, going to, Present Continuous",
  gist: "I'll go / I'm going to go / I'm going",
  keyQuestion: "Решил сейчас, уже собирался или уже договорился?",
  lesson: {
    intro: [
      "По-русски мы говорим «я куплю» в любой ситуации. По-английски важно, откуда взялось это будущее: вы решили секунду назад, давно собирались или уже договорились.",
    ],
    sections: [
      {
        title: "will: решил прямо сейчас",
        text: ["Решение родилось в момент разговора. Звонит телефон, и вы говорите: «Я возьму!»"],
        examples: [
          { en: "OK, I*'ll answer* it.", ru: "Хорошо, я отвечу." },
          { en: "It's cold. I*'ll close* the window.", ru: "Холодно. Закрою-ка я окно." },
        ],
      },
      {
        title: "will: обещание и личное мнение",
        text: [
          "Сюда же относится помощь, обещание и всё, что начинается с I think, I'm sure, probably.",
        ],
        examples: [
          { en: "I *won't tell* anyone.", ru: "Я никому не скажу." },
          { en: "I think Brazil *will win*.", ru: "Думаю, Бразилия победит." },
        ],
      },
      {
        title: "be going to: уже решил раньше",
        text: ["Вы думали об этом до разговора, у вас есть намерение. По-русски: «я собираюсь»."],
        examples: [
          {
            en: "We*'re going to buy* a bigger flat.",
            ru: "Мы собираемся купить квартиру побольше.",
          },
        ],
      },
      {
        title: "be going to: видно, что сейчас случится",
        text: ["Есть признак перед глазами: тёмные тучи, человек теряет равновесие."],
        examples: [
          {
            en: "Look at those clouds! It*'s going to rain*.",
            ru: "Посмотри на тучи! Сейчас пойдёт дождь.",
          },
        ],
      },
      {
        title: "Present Continuous: уже договорился",
        text: [
          "Есть время, место, билет или другой человек, который вас ждёт. Проверка: это можно записать в календарь?",
        ],
        examples: [
          { en: "I*'m seeing* the doctor at five.", ru: "Я иду к врачу в пять." },
          { en: "We*'re flying* to Berlin on Friday.", ru: "Мы летим в Берлин в пятницу." },
        ],
      },
      {
        title: "После when и if нет will",
        text: [
          "По-русски: «когда я приеду». Глагол в будущем, и рука тянется написать will. По-английски после when, if, until, before, after, as soon as ставим настоящее время. Will остаётся только во второй части.",
        ],
        examples: [
          { en: "I'll call you when I *arrive*.", ru: "Я позвоню тебе, когда приеду." },
          {
            en: "We'll go out as soon as the rain *stops*.",
            ru: "Мы выйдем, как только закончится дождь.",
          },
        ],
        tables: [
          {
            head: ["После этих слов нет will", "Перевод"],
            rows: [
              ["when", "когда"],
              ["if", "если"],
              ["unless", "если не"],
              ["before", "до того как"],
              ["after", "после того как"],
              ["until, till", "до тех пор пока не"],
              ["as soon as", "как только"],
              ["while", "пока"],
            ],
          },
        ],
      },
    ],
    forms: {
      head: ["", "Утверждение", "Отрицание", "Вопрос"],
      rows: [
        ["will", "I *will go*.", "I *won't go*.", "*Will* you *go*?"],
        [
          "be going to",
          "I *am going to go*.",
          "I*'m not going to go*.",
          "*Are* you *going to go*?",
        ],
        ["Present Continuous", "I *am going*.", "I*'m not going*.", "*Are* you *going*?"],
      ],
    },
    comparisons: [
      [
        { en: "I*'ll buy* some milk.", ru: "Только что узнал, что молока нет, и решил." },
        { en: "I*'m going to buy* some milk.", ru: "Решил заранее, уже собираюсь в магазин." },
      ],
    ],
    mistakes: [
      {
        wrong: "I'll call you when I will arrive.",
        right: "I'll call you when I arrive.",
        why: "После when о будущем нет will.",
      },
      { wrong: "I will to help you.", right: "I will help you.", why: "После will глагол без to." },
      { wrong: "It going to rain.", right: "It is going to rain.", why: "Не теряйте am, is, are." },
    ],
    steps: [
      "Пропуск сразу после when, if, until, as soon as? Настоящее время.",
      "Есть время, билет, договорённость? Present Continuous.",
      "Решено раньше или видны признаки? be going to.",
      "Решение сейчас, обещание, I think? will.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Решил прямо сейчас", "will", "OK, I*'ll open* the door."],
      ["Обещаю или думаю, что будет", "will", "I think it *will be* fine."],
      ["Уже собирался", "be going to", "I*'m going to buy* a car."],
      ["Видно по признакам", "be going to", "Look! He*'s going to fall*."],
      ["Договорился, есть билеты", "Present Continuous", "I*'m seeing* the doctor at 5."],
    ],
    notes: [
      "После when, if, until, before, after, as soon as о будущем нет will: when I arrive.",
      "По-русски «когда я приеду», а по-английски настоящее: when I arrive.",
    ],
  },
  questions: [
    {
      id: "future-0",
      type: "fill",
      text: "Look at those clouds! It ___ (rain).",
      answers: [["is going to rain"]],
      explanation: "Видим признаки (тучи), поэтому going to.",
    },
    {
      id: "future-1",
      type: "choice",
      text: "— The phone is ringing. — OK, I ___ it.",
      answer: "will answer",
      options: ["will answer", "am going to answer", "answered"],
      explanation: "Решил прямо сейчас: will.",
    },
    {
      id: "future-2",
      type: "choice",
      text: "I've already bought the tickets. I ___ to Berlin on Friday.",
      answer: "am flying",
      options: ["am flying", "will fly", "flew"],
      explanation: "Билеты куплены, всё договорено: Present Continuous.",
    },
    {
      id: "future-3",
      type: "fill",
      text: "I'll call you when I ___ (arrive).",
      answers: [["arrive", "have arrived"]],
      explanation: "После when о будущем will не ставим.",
    },
    {
      id: "future-4",
      type: "fill",
      text: "As soon as she ___ (finish) work, she'll come.",
      answers: [["finishes", "has finished"]],
      explanation: "После as soon as нет will. И не забываем -es.",
    },
    {
      id: "future-5",
      type: "choice",
      text: "I think Brazil ___ the match.",
      answer: "will win",
      options: ["will win", "won", "is winning"],
      explanation: "I think: это моё мнение о будущем, значит will.",
    },
    {
      id: "future-6",
      type: "choice",
      text: "We've decided. We ___ a bigger flat.",
      answer: "are going to buy",
      options: ["are going to buy", "will buy", "buy"],
      explanation: "Решение принято раньше, это намерение: going to.",
    },
    {
      id: "future-7",
      type: "choice",
      text: "Don't worry, I ___ anyone your secret.",
      answer: "won't tell",
      options: ["won't tell", "am not telling", "don't tell"],
      explanation: "Обещание: will / won't.",
    },
    {
      id: "future-8",
      type: "fill",
      text: "I won't go out until the rain ___ (stop).",
      answers: [["stops", "has stopped"]],
      explanation: "После until нет will.",
    },
    {
      id: "future-9",
      type: "fill",
      text: "— What ___ you ___ (do) tonight? — I'm meeting Anna.",
      answers: [["are"], ["doing", "going to do"]],
      explanation: "Вопрос о планах на вечер. Ответ в той же форме: I'm meeting.",
    },
    {
      id: "future-10",
      type: "fill",
      text: "Wash your hands before you ___ (eat).",
      answers: [["eat"]],
      explanation: "После before нет will.",
    },
    {
      id: "future-11",
      type: "fill",
      text: "After I ___ (finish) school, I'll go to university.",
      answers: [["finish", "have finished"]],
      explanation: "После after о будущем нет will.",
    },
  ],
};
