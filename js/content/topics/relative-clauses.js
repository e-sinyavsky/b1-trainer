export default {
  id: "relative",
  day: 3,
  name: "Относительные придаточные: who, which, where",
  gist: "the man who… / the book which…",
  keyQuestion: "О ком или о чём идёт речь?",
  lesson: {
    intro: [
      "Это слово «который». По-русски оно одно на всех: человек, который; книга, которая; дом, в котором. По-английски надо посмотреть, о ком или о чём речь, и выбрать своё слово.",
    ],
    sections: [
      {
        title: "Люди: who. Вещи и животные: which",
        text: ["That можно поставить вместо обоих, это безопасный вариант (но не после запятой)."],
        examples: [
          {
            en: "The man *who* lives next door is a doctor.",
            ru: "Мужчина, который живёт рядом, врач.",
          },
          { en: "The book *which* I bought is great.", ru: "Книга, которую я купил, отличная." },
          { en: "The book *that* I bought is great.", ru: "То же самое." },
        ],
        tables: [
          {
            head: ["Слово", "О чём", "Можно заменить на that?", "Пример"],
            rows: [
              ["who", "люди", "да", "the man who called"],
              ["which", "вещи, животные", "да", "the book which I read"],
              ["where", "место", "нет", "the town where I live"],
              ["when", "время", "да", "the day when we met"],
              ["whose", "чей", "нет", "the girl whose bag was stolen"],
              ["why", "причина", "да", "the reason why I'm late"],
              ["what", "то, что (без слова перед ним)", "нет", "I know what you mean."],
            ],
          },
          {
            head: ["Два предложения", "Одно предложение"],
            rows: [
              ["I have a friend. He speaks Chinese.", "I have a friend who speaks Chinese."],
              [
                "This is the phone. I bought it yesterday.",
                "This is the phone (that) I bought yesterday.",
              ],
              ["That's the hotel. We stayed there.", "That's the hotel where we stayed."],
              ["I met a man. His son is an actor.", "I met a man whose son is an actor."],
            ],
          },
        ],
      },
      {
        title: "Место: where. Время: when",
        text: ["По-русски это «в котором». Where подходит, если его можно заменить на «там»."],
        examples: [
          { en: "That's the café *where* we met.", ru: "Это кафе, в котором мы познакомились." },
          { en: "I remember the day *when* we met.", ru: "Я помню день, когда мы познакомились." },
        ],
        tables: [
          {
            head: ["С where, when", "То же самое по-другому"],
            rows: [
              ["the house where I live", "the house (which) I live in"],
              ["the hotel where we stayed", "the hotel (which) we stayed at"],
              ["the day when we met", "the day (that) we met"],
              ["the year when I was born", "the year (that) I was born"],
            ],
          },
          {
            head: ["Предлог уходит в конец", "Перевод"],
            rows: [
              ["the man I talked to", "мужчина, с которым я говорил"],
              ["the music I listen to", "музыка, которую я слушаю"],
              ["the bus I'm waiting for", "автобус, которого я жду"],
              ["the friends I went with", "друзья, с которыми я ходил"],
              ["the job I'm interested in", "работа, которая мне интересна"],
            ],
          },
        ],
      },
      {
        title: "Чей: whose",
        text: [
          "Показывает, кому что-то принадлежит. Сразу после whose идёт предмет или человек. Не путайте с who's, это who is.",
        ],
        examples: [
          {
            en: "I know a girl *whose* father is a pilot.",
            ru: "Я знаю девушку, отец которой пилот.",
          },
        ],
        tables: [
          {
            head: ["Слово", "Значение", "Пример"],
            rows: [
              ["whose", "чей, дальше предмет или человек", "the man whose car is red"],
              ["who", "который, дальше глагол или другой человек", "the man who has a red car"],
              ["who's", "who is или who has", "the man who's talking to Anna"],
            ],
          },
        ],
      },
      {
        title: "Когда слово можно выбросить",
        text: [
          "Посмотрите, что стоит после that. Если новый человек (I, you, we), that можно убрать. Если сразу глагол, убирать нельзя.",
        ],
        examples: [
          {
            en: "The film (that) *I watched* was great.",
            ru: "Фильм, который я посмотрел, был отличным. (that можно убрать)",
          },
          {
            en: "The dog that *bit* me was big.",
            ru: "Собака, которая меня укусила, была большой. (that нужен)",
          },
        ],
        tables: [
          {
            head: ["Фраза", "Можно убрать?", "Почему"],
            rows: [
              ["the film that I watched", "да", "дальше новый человек: I"],
              ["the people who we met", "да", "дальше новый человек: we"],
              ["the bag which she bought", "да", "дальше новый человек: she"],
              ["the dog that bit me", "нет", "дальше сразу глагол: bit"],
              ["the woman who works here", "нет", "дальше сразу глагол: works"],
              ["the man whose car…", "нет", "whose убирать нельзя никогда"],
            ],
          },
          {
            head: ["После этих слов берём that, а не what", "Пример"],
            rows: [
              ["everything, all", "Everything (that) he said was true."],
              ["something, anything, nothing", "Is there anything (that) I can do?"],
              ["the best, the first, the only", "It's the best film (that) I've ever seen."],
            ],
          },
        ],
      },
      {
        title: "С запятыми",
        text: [
          "Запятые отделяют дополнительную информацию: без неё и так понятно, о ком речь. Здесь that запрещён. Which после запятой может относиться ко всей ситуации.",
        ],
        examples: [
          {
            en: "My brother, *who* lives in Rome, is a chef.",
            ru: "Мой брат, он живёт в Риме, работает поваром.",
          },
          {
            en: "She lost her keys, *which* was annoying.",
            ru: "Она потеряла ключи, и это было неприятно.",
          },
        ],
        tables: [
          {
            head: ["Без запятых: уточняем, о ком речь", "С запятыми: просто добавляем факт"],
            rows: [
              [
                "My sister who lives in Rome is a doctor. (сестёр несколько, говорю о той, что в Риме)",
                "My sister, who lives in Rome, is a doctor. (сестра одна, Рим это дополнение)",
              ],
              ["that можно", "that нельзя"],
              ["слово иногда можно убрать", "слово убирать нельзя"],
            ],
          },
        ],
      },
    ],
    comparisons: [
      [
        {
          en: "This is the house *which* I bought.",
          ru: "Который я купил: дом сам предмет покупки.",
        },
        { en: "This is the house *where* I live.", ru: "В котором я живу: дом как место." },
      ],
    ],
    mistakes: [
      {
        wrong: "The man which called you…",
        right: "The man who called you…",
        why: "Человек: who.",
      },
      {
        wrong: "The film that I watched it was good.",
        right: "The film that I watched was good.",
        why: "It лишнее: film уже назван.",
      },
      {
        wrong: "My brother, that lives in Rome,…",
        right: "My brother, who lives in Rome,…",
        why: "После запятой that нельзя.",
      },
      {
        wrong: "A girl who's father is a pilot…",
        right: "A girl whose father is a pilot…",
        why: "Who's = who is. «Чей»: whose.",
      },
    ],
    steps: [
      "О чём слово перед пропуском: человек, вещь, место, время?",
      "Сразу после пропуска стоит предмет, который кому-то принадлежит? whose.",
      "Перед пропуском запятая? That исключаем.",
      "Место: если после пропуска полное предложение (we met), берите where.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Человек", "who / that", "The man *who* called is my boss."],
      ["Вещь", "which / that", "The book *which* I read was good."],
      ["Место (там)", "where", "The city *where* I live is small."],
      ["Чей", "whose", "A girl *whose* father is a pilot."],
      ["Когда", "when", "The day *when* we met."],
    ],
    notes: [
      "После запятой нельзя that: My brother, who lives in Rome, …",
      "that можно убрать, если дальше идёт новое подлежащее: The film (that) I watched.",
      "whose = чей, who's = who is.",
    ],
  },
  questions: [
    {
      id: "relative-0",
      type: "choice",
      text: "The man ___ lives next door is a doctor.",
      answer: "who",
      options: ["who", "which", "where"],
      explanation: "Человек: who.",
    },
    {
      id: "relative-1",
      type: "choice",
      text: "The book ___ I bought is really interesting.",
      answer: "which",
      options: ["which", "who", "where"],
      explanation: "Вещь: which или that.",
    },
    {
      id: "relative-2",
      type: "choice",
      text: "That's the café ___ we first met.",
      answer: "where",
      options: ["where", "which", "that"],
      explanation: "Место, в котором: where.",
    },
    {
      id: "relative-3",
      type: "choice",
      text: "I know a girl ___ father is a pilot.",
      answer: "whose",
      options: ["whose", "who", "who's"],
      explanation: "Чей отец: whose.",
    },
    {
      id: "relative-4",
      type: "choice",
      text: "My brother, ___ lives in Rome, is a chef.",
      answer: "who",
      options: ["who", "that", "which"],
      explanation: "Есть запятая, поэтому that нельзя.",
    },
    {
      id: "relative-5",
      type: "choice",
      text: "Do you remember the day ___ we met?",
      answer: "when",
      options: ["when", "which", "where"],
      explanation: "День, когда: when.",
    },
    {
      id: "relative-6",
      type: "choice",
      text: "В каком предложении можно убрать that?",
      answer: "The film that I watched was great.",
      options: [
        "The film that I watched was great.",
        "The dog that bit me was big.",
        "The man that called you is here.",
      ],
      explanation: "После that идёт новое подлежащее (I), поэтому его можно убрать. В остальных that сам является подлежащим.",
    },
    {
      id: "relative-7",
      type: "choice",
      text: "The woman ___ yesterday is my boss.",
      answer: "you met",
      options: ["you met", "you met her", "which you met"],
      explanation: "Who/that убрали. Her лишнее: the woman уже названа.",
    },
    {
      id: "relative-8",
      type: "choice",
      text: "She lost her keys, ___ was very annoying.",
      answer: "which",
      options: ["which", "that", "what"],
      explanation: "Which относится ко всей ситуации. После запятой that нельзя.",
    },
    {
      id: "relative-9",
      type: "choice",
      text: "The people ___ work here are friendly.",
      answer: "who",
      options: ["who", "which", "whose"],
      explanation: "Люди: who.",
    },
    {
      id: "relative-10",
      type: "choice",
      text: "The song ___ is on the radio now.",
      answer: "I told you about",
      options: ["I told you about", "I told you about it", "I told about you"],
      explanation: "That убрали. It лишнее: the song уже названа.",
    },
    {
      id: "relative-11",
      type: "choice",
      text: "This is the phone ___ I want to buy.",
      answer: "that",
      options: ["that", "who", "where"],
      explanation: "Вещь: that или which.",
    },
    {
      id: "relative-12",
      type: "choice",
      text: "I don't understand ___ you mean.",
      answer: "what",
      options: ["what", "that", "which"],
      explanation: "«То, что»: what. Перед ним нет слова, к которому он относится.",
    },
    {
      id: "relative-13",
      type: "choice",
      text: "The woman I talked ___ was very helpful.",
      answer: "to",
      options: ["to", "to her", "her"],
      explanation: "Предлог уходит в конец: talked to. Her лишнее, woman уже названа.",
    },
    {
      id: "relative-14",
      type: "choice",
      text: "That's the reason ___ I'm late.",
      answer: "why",
      options: ["why", "which", "where"],
      explanation: "Причина, по которой: why.",
    },
    {
      id: "relative-15",
      type: "choice",
      text: "I have a friend ___ speaks Chinese.",
      answer: "who",
      options: ["who", "which", "he"],
      explanation: "Соединяем два предложения. Человек: who.",
    },
    {
      id: "relative-16",
      type: "choice",
      text: "This is the house ___ I grew up in.",
      answer: "which",
      options: ["which", "where", "when"],
      explanation: "В конце уже есть in, поэтому which. Без in было бы where.",
    },
    {
      id: "relative-17",
      type: "choice",
      text: "The man ___ car was stolen called the police.",
      answer: "whose",
      options: ["whose", "who's", "who"],
      explanation: "Чья машина: whose.",
    },
    {
      id: "relative-18",
      type: "choice",
      text: "Everything ___ he said was true.",
      answer: "that",
      options: ["that", "what", "who"],
      explanation: "После everything берём that, а не what.",
    },
  ],
};
