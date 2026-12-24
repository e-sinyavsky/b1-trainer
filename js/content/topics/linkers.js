export default {
  id: "linkers",
  day: 3,
  name: "Связки: although, because of, so that",
  gist: "although, because of, so that",
  keyQuestion: "Что идёт дальше: предложение или просто существительное?",
  lesson: {
    intro: [
      "Связки соединяют мысли: потому что, хотя, поэтому. Без них письмо похоже на список коротких фраз, а за связность дают баллы.",
      "Чаще всего ошибаются не в смысле, а в том, что идёт после связки. Проверяйте: дальше целое предложение (кто + что делает) или просто предмет?",
    ],
    sections: [
      {
        title: "Хотя: although и despite",
        text: [
          "Смысл один. После although идёт предложение, после despite предмет или глагол с -ing. In spite of работает так же, как despite.",
        ],
        examples: [
          { en: "*Although* it was raining, we went out.", ru: "Хотя шёл дождь, мы вышли." },
          { en: "*Despite* the rain, we went out.", ru: "Несмотря на дождь, мы вышли." },
        ],
      },
      {
        title: "Потому что: because и because of",
        text: ["Та же логика. Because + предложение, because of + предмет."],
        examples: [
          {
            en: "We stayed home *because* it was raining.",
            ru: "Мы остались дома, потому что шёл дождь.",
          },
          { en: "We stayed home *because of* the rain.", ru: "Мы остались дома из-за дождя." },
        ],
      },
      {
        title: "Но: but и however",
        text: [
          "But соединяет две части внутри предложения. However начинает новое предложение, и после него запятая. В письме however выглядит солиднее.",
        ],
        examples: [
          { en: "It was cheap, *but* it was clean.", ru: "Было дёшево, но чисто." },
          {
            en: "It was cheap. *However,* it was very clean.",
            ru: "Было дёшево. Однако было очень чисто.",
          },
        ],
      },
      {
        title: "Поэтому: so",
        text: ["Показывает результат."],
        examples: [{ en: "I was tired, *so* I went to bed.", ru: "Я устал, поэтому лёг спать." }],
      },
      {
        title: "Чтобы: to, in order to, so that",
        text: [
          "После to и in order to сразу глагол. После so that идёт кто + can, could или will.",
        ],
        examples: [
          { en: "She studies hard *in order to* pass.", ru: "Она много учится, чтобы сдать." },
          {
            en: "I'm saving money *so that I can* buy a car.",
            ru: "Я коплю деньги, чтобы купить машину.",
          },
        ],
      },
      {
        title: "Во время: while и during",
        text: ["While + предложение, during + предмет."],
        examples: [
          {
            en: "*While* I was cooking, she laid the table.",
            ru: "Пока я готовил, она накрыла на стол.",
          },
          { en: "I fell asleep *during* the film.", ru: "Я уснул во время фильма." },
        ],
      },
      {
        title: "А также: as well as, also, too",
        text: ["As well as соединяет два слова. Also ставим перед глаголом, too в конец."],
        examples: [
          {
            en: "She speaks Spanish *as well as* English.",
            ru: "Она говорит на испанском, а также на английском.",
          },
          { en: "She *also* speaks French.", ru: "Ещё она говорит по-французски." },
        ],
        tables: [
          {
            head: ["Для письма: связка", "Перевод", "Зачем"],
            rows: [
              ["First of all, Firstly", "во-первых", "начать"],
              ["Secondly, Then", "во-вторых, затем", "продолжить"],
              ["In addition, Moreover", "кроме того", "добавить мысль"],
              ["For example, such as", "например, такие как", "дать пример"],
              ["However, On the other hand", "однако, с другой стороны", "показать контраст"],
              ["Therefore, As a result", "поэтому, в результате", "показать следствие"],
              ["In my opinion, I think", "по-моему, я думаю", "своё мнение"],
              ["Unfortunately, Luckily", "к сожалению, к счастью", "отношение"],
              ["Finally", "наконец", "последняя мысль"],
              ["In conclusion, To sum up", "в заключение, подводя итог", "закончить"],
            ],
          },
        ],
      },
    ],
    forms: {
      head: ["Смысл", "+ предложение", "+ предмет"],
      rows: [
        ["Хотя", "*although* it rained", "*despite* the rain"],
        ["Потому что", "*because* it rained", "*because of* the rain"],
        ["Во время", "*while* I was watching", "*during* the film"],
      ],
    },
    mistakes: [
      {
        wrong: "Although it rained, but we went out.",
        right: "Although it rained, we went out.",
        why: "По-русски «хотя… но» можно, по-английски только одно.",
      },
      {
        wrong: "Despite it was raining…",
        right: "Although it was raining…",
        why: "Дальше предложение: although.",
      },
      {
        wrong: "because of it rained",
        right: "because it rained",
        why: "Дальше предложение: без of.",
      },
      { wrong: "I came for to help.", right: "I came to help.", why: "«Чтобы»: просто to." },
    ],
    steps: [
      "Поймите смысл: причина, контраст, результат, цель или время.",
      "Посмотрите, что после пропуска: «кто + глагол» или просто предмет.",
      "Точка перед пропуском и запятая после? Это however.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Хотя + предложение", "although", "*Although* it rained, we went out."],
      ["Несмотря на + сущ.", "despite", "*Despite* the rain, we went out."],
      ["Потому что + предложение", "because", "*because* it rained"],
      ["Из-за + сущ.", "because of", "*because of* the rain"],
      ["Однако (новое предложение)", "However,", "It was cheap. *However,* it was clean."],
      ["Чтобы", "to / in order to / so that", "I study *so that* I can pass."],
    ],
    notes: [
      "Although и but вместе не ставим.",
      "while + предложение, during + существительное.",
      "so that + кто + can/could, in order to + глагол.",
    ],
  },
  questions: [
    {
      id: "linkers-0",
      type: "choice",
      text: "___ it was raining, we went for a walk.",
      answer: "Although",
      options: ["Although", "Despite", "However"],
      explanation: "Дальше целое предложение (it was raining): although.",
    },
    {
      id: "linkers-1",
      type: "choice",
      text: "___ the rain, we went for a walk.",
      answer: "Despite",
      options: ["Despite", "Although", "Because"],
      explanation: "Дальше просто существительное: despite.",
    },
    {
      id: "linkers-2",
      type: "choice",
      text: "We stayed at home ___ the rain.",
      answer: "because of",
      options: ["because of", "because", "although"],
      explanation: "Дальше существительное: because of.",
    },
    {
      id: "linkers-3",
      type: "choice",
      text: "The hotel was cheap. ___, it was very clean.",
      answer: "However",
      options: ["However", "Although", "Despite"],
      explanation: "Новое предложение и запятая: however.",
    },
    {
      id: "linkers-4",
      type: "choice",
      text: "I was tired, ___ I went to bed early.",
      answer: "so",
      options: ["so", "because", "but"],
      explanation: "Следствие «поэтому»: so.",
    },
    {
      id: "linkers-5",
      type: "choice",
      text: "I'm saving money ___ I can buy a car.",
      answer: "so that",
      options: ["so that", "in order to", "because of"],
      explanation: "Дальше кто + can: so that.",
    },
    {
      id: "linkers-6",
      type: "choice",
      text: "She's studying hard ___ pass the exam.",
      answer: "in order to",
      options: ["in order to", "so that", "for"],
      explanation: "Дальше сразу глагол: in order to.",
    },
    {
      id: "linkers-7",
      type: "choice",
      text: "___ I was cooking, my sister was laying the table.",
      answer: "While",
      options: ["While", "During", "Despite"],
      explanation: "Дальше предложение: while.",
    },
    {
      id: "linkers-8",
      type: "choice",
      text: "I fell asleep ___ the film.",
      answer: "during",
      options: ["during", "while", "when"],
      explanation: "Дальше существительное: during.",
    },
    {
      id: "linkers-9",
      type: "choice",
      text: "She speaks Spanish ___ English.",
      answer: "as well as",
      options: ["as well as", "as well", "also"],
      explanation: "Соединяет два слова, «а также»: as well as.",
    },
    {
      id: "linkers-10",
      type: "choice",
      text: "___ feeling ill, she went to work.",
      answer: "Despite",
      options: ["Despite", "However", "Because"],
      explanation: "После despite может стоять глагол с -ing.",
    },
    {
      id: "linkers-11",
      type: "choice",
      text: "She's a great cook, ___ she never cooks at home.",
      answer: "but",
      options: ["but", "so", "because"],
      explanation: "Контраст внутри одного предложения: but.",
    },
    {
      id: "linkers-12",
      type: "choice",
      text: "There are many sports here, ___ football and tennis.",
      answer: "such as",
      options: ["such as", "so that", "as well"],
      explanation: "Такие как, дальше примеры: such as.",
    },
    {
      id: "linkers-13",
      type: "choice",
      text: "It was late and there were no buses. ___, we took a taxi.",
      answer: "Therefore",
      options: ["Therefore", "For example", "Although"],
      explanation: "Следствие «поэтому» в начале предложения: therefore.",
    },
    {
      id: "linkers-14",
      type: "choice",
      text: "The room was dirty. ___, the food was terrible.",
      answer: "In addition",
      options: ["In addition", "For example", "Because"],
      explanation: "Добавляем ещё одну мысль: in addition.",
    },
  ],
};
