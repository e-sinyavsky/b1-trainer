export default {
  id: "compare",
  day: 3,
  name: "Сравнения, прилагательные, наречия",
  gist: "cheaper / as… as / too hot",
  keyQuestion: "Сравниваю два, выделяю один или усиливаю?",
  lesson: {
    intro: [
      "Здесь три навыка: сравнить два предмета, выделить один самый-самый и сказать «слишком», «достаточно» или «настолько».",
    ],
    sections: [
      {
        title: "Сравниваем два: -er или more",
        text: [
          "Короткие слова получают -er: cheaper, taller. Слова на -y меняют её на i: heavy, heavier. Длинные слова не меняются, перед ними more. Потом than, это «чем».",
        ],
        examples: [
          { en: "My bag is *heavier than* yours.", ru: "Моя сумка тяжелее твоей." },
          { en: "This phone is *more expensive than* that one.", ru: "Этот телефон дороже того." },
        ],
      },
      {
        title: "Гораздо лучше и менее дорогой",
        text: [
          "Чтобы усилить сравнение, ставим much: much better. Very здесь нельзя. А less это «менее», обратное к more.",
        ],
        examples: [
          { en: "This film is *much better*.", ru: "Этот фильм гораздо лучше." },
          { en: "The bus is *less expensive than* a taxi.", ru: "Автобус дешевле такси." },
        ],
      },
      {
        title: "Самый: the -est или the most",
        text: ["Не забывайте the."],
        examples: [
          { en: "It's *the cheapest* hotel here.", ru: "Это самый дешёвый отель здесь." },
          { en: "It's *the most interesting* book.", ru: "Это самая интересная книга." },
        ],
      },
      {
        title: "Исключения",
        text: ["good, better, the best. bad, worse, the worst. far, further, the furthest."],
        examples: [
          { en: "This is *the best* film I've ever seen.", ru: "Это лучший фильм, что я видел." },
        ],
        tables: [
          {
            head: ["Обычное", "Сравниваем", "Самый"],
            rows: [
              ["good (хороший)", "better", "the best"],
              ["bad (плохой)", "worse", "the worst"],
              ["far (далёкий)", "further, farther", "the furthest, the farthest"],
              ["much, many (много)", "more", "the most"],
              ["little (мало)", "less", "the least"],
              ["big (большой)", "bigger", "the biggest"],
              ["hot (горячий)", "hotter", "the hottest"],
              ["easy (лёгкий)", "easier", "the easiest"],
            ],
          },
        ],
      },
      {
        title: "Такой же: as … as",
        text: ["Между as и as ставим обычную форму, без -er."],
        examples: [
          { en: "He's *as tall as* me.", ru: "Он такого же роста, как я." },
          { en: "He *isn't as tall as* his brother.", ru: "Он не такой высокий, как брат." },
        ],
      },
      {
        title: "too и enough",
        text: [
          "Too значит «слишком», это проблема. Enough значит «достаточно» и стоит после прилагательного, но перед существительным.",
        ],
        examples: [
          { en: "The coffee is *too hot* to drink.", ru: "Кофе слишком горячий, чтобы пить." },
          { en: "This hotel isn't *cheap enough*.", ru: "Этот отель недостаточно дешёвый." },
          {
            en: "She isn't *old enough* to drive.",
            ru: "Она недостаточно взрослая, чтобы водить.",
          },
          { en: "We have *enough money*.", ru: "У нас достаточно денег." },
        ],
      },
      {
        title: "so и such",
        text: [
          "Оба значат «такой, настолько». После so только прилагательное. После such есть предмет.",
        ],
        examples: [
          { en: "It was *so good*!", ru: "Это было так хорошо!" },
          { en: "It was *such a good film*!", ru: "Это был такой хороший фильм!" },
        ],
      },
      {
        title: "bored или boring, good или well",
        text: [
          "-ed: что чувствует человек. -ing: какой предмет, что вызывает чувство. А на вопрос «как делает?» отвечает наречие с -ly. Исключения: good, well; hard, hard; fast, fast.",
        ],
        examples: [
          {
            en: "I'm *bored* because the film is *boring*.",
            ru: "Мне скучно, потому что фильм скучный.",
          },
          { en: "She sings *beautifully*.", ru: "Она красиво поёт." },
          { en: "He works *hard*.", ru: "Он усердно работает." },
        ],
        tables: [
          {
            head: ["Что чувствую", "Какой предмет", "Смысл"],
            rows: [
              ["bored", "boring", "скучно, скучный"],
              ["interested", "interesting", "интересно, интересный"],
              ["tired", "tiring", "уставший, утомительный"],
              ["excited", "exciting", "в восторге, захватывающий"],
              ["surprised", "surprising", "удивлён, удивительный"],
              ["frightened", "frightening", "испуган, страшный"],
              ["disappointed", "disappointing", "разочарован, разочаро\u00ADвывающий"],
              ["confused", "confusing", "сбит с толку, запутанный"],
              ["embarrassed", "embarrassing", "смущён, неловкий"],
              ["relaxed", "relaxing", "расслаблен, расслабляющий"],
            ],
          },
          {
            head: ["Какой?", "Как делает?", "Перевод"],
            rows: [
              ["quick", "quickly", "быстрый, быстро"],
              ["careful", "carefully", "осторожный, осторожно"],
              ["easy", "easily", "лёгкий, легко"],
              ["good", "well", "хороший, хорошо"],
              ["fast", "fast", "быстрый, быстро"],
              ["hard", "hard", "усердный, усердно"],
              ["late", "late", "поздний, поздно"],
            ],
          },
        ],
      },
    ],
    comparisons: [
      [
        { en: "It's *very* hot.", ru: "Очень горячо, но это не проблема." },
        { en: "It's *too* hot.", ru: "Слишком горячо, пить нельзя." },
      ],
      [
        { en: "He works *hard*.", ru: "Работает усердно." },
        { en: "He *hardly* works.", ru: "Почти не работает." },
      ],
    ],
    mistakes: [
      { wrong: "more cheaper", right: "cheaper", why: "Или -er, или more. Вместе нельзя." },
      { wrong: "He is taller that me.", right: "He is taller than me.", why: "«Чем»: than." },
      {
        wrong: "She isn't enough old.",
        right: "She isn't old enough.",
        why: "Enough после прилагательного.",
      },
      {
        wrong: "I'm boring. (мне скучно)",
        right: "I'm bored.",
        why: "I'm boring значит «я скучный человек».",
      },
    ],
    steps: [
      "Есть than? Нужна форма -er или more.",
      "Есть the перед пропуском? Форма -est или most.",
      "Для too, enough, so, such посмотрите, что идёт следом: прилагательное или предмет.",
      "После глагола действия нужен ответ на «как?»: наречие.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Короткое слово", "-er than / the -est", "*cheaper than*, *the cheapest*"],
      ["Длинное слово", "more … than / the most", "*more expensive than*"],
      ["Такой же", "as … as", "He's *as tall as* me."],
      ["Слишком (это плохо)", "too + прилагательное", "It's *too hot* to drink."],
      ["Достаточно", "прилагательное + enough", "She's *old enough*."],
      ["Настолько", "so good / such a good day", "It was *such a* good day."],
    ],
    notes: [
      "good → better → the best, bad → worse → the worst.",
      "-ed: что чувствую (bored). -ing: что вызывает чувство (boring).",
      "hard = усердно, hardly = едва.",
      "Как делает? Нужно -ly: She sings beautifully.",
    ],
  },
  questions: [
    {
      id: "compare-0",
      type: "fill",
      text: "My bag is ___ (heavy) than yours.",
      answers: [["heavier"]],
      explanation: "Короткое слово на -y: y меняется на i, плюс -er.",
    },
    {
      id: "compare-1",
      type: "fill",
      text: "This is the ___ (good) film I've ever seen.",
      answers: [["best"]],
      explanation: "Good, better, the best.",
    },
    {
      id: "compare-2",
      type: "choice",
      text: "This phone is ___ than that one.",
      answer: "more expensive",
      options: ["more expensive", "expensiver", "most expensive"],
      explanation: "Длинное слово: more.",
    },
    {
      id: "compare-3",
      type: "choice",
      text: "He isn't as tall ___ his brother.",
      answer: "as",
      options: ["as", "than", "like"],
      explanation: "Пара всегда as … as.",
    },
    {
      id: "compare-4",
      type: "choice",
      text: "The coffee is ___ hot to drink.",
      answer: "too",
      options: ["too", "enough", "very"],
      explanation: "Слишком, чтобы пить: too … to.",
    },
    {
      id: "compare-5",
      type: "choice",
      text: "She isn't old ___ to drive.",
      answer: "enough",
      options: ["enough", "too", "so"],
      explanation: "Enough стоит после прилагательного.",
    },
    {
      id: "compare-6",
      type: "choice",
      text: "It was ___ good film that I watched it twice.",
      answer: "such a",
      options: ["such a", "so", "such"],
      explanation: "Есть существительное film: such a.",
    },
    {
      id: "compare-7",
      type: "choice",
      text: "I'm really ___. There's nothing to do.",
      answer: "bored",
      options: ["bored", "boring", "bore"],
      explanation: "Что я чувствую: -ed. I'm boring значит «я зануда».",
    },
    {
      id: "compare-8",
      type: "fill",
      text: "She sings ___ (beautiful).",
      answers: [["beautifully"]],
      explanation: "Как поёт? Наречие с -ly.",
    },
    {
      id: "compare-9",
      type: "choice",
      text: "He works very ___, so he earns a lot.",
      answer: "hard",
      options: ["hard", "hardly", "harder"],
      explanation: "Усердно: hard. Hardly значит «едва».",
    },
    {
      id: "compare-10",
      type: "choice",
      text: "This phone is ___ better than my old one.",
      answer: "much",
      options: ["much", "more", "very"],
      explanation: "Гораздо лучше: much better. More и very с better не ставим.",
    },
    {
      id: "compare-11",
      type: "choice",
      text: "The bus is ___ expensive than a taxi.",
      answer: "less",
      options: ["less", "least", "fewer"],
      explanation: "Менее дорогой, чем: less … than.",
    },
    {
      id: "compare-12",
      type: "choice",
      text: "The film was ___ good that I watched it twice.",
      answer: "so",
      options: ["so", "such", "such a"],
      explanation: "После пропуска только прилагательное: so.",
    },
    {
      id: "compare-13",
      type: "choice",
      text: "We don't have ___ to buy it.",
      answer: "enough money",
      options: ["enough money", "money enough", "too money"],
      explanation: "С существительным enough стоит впереди.",
    },
    {
      id: "compare-14",
      type: "choice",
      text: "The film was really ___. I fell asleep.",
      answer: "boring",
      options: ["boring", "bored", "bore"],
      explanation: "Каков фильм, что вызывает скуку: -ing.",
    },
    {
      id: "compare-15",
      type: "choice",
      text: "It's so dark that I can ___ see the road.",
      answer: "hardly",
      options: ["hardly", "hard", "harder"],
      explanation: "Едва вижу: hardly.",
    },
  ],
};
