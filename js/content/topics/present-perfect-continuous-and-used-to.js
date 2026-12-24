export default {
  id: "used",
  day: 1,
  name: "Present Perfect Continuous и used to",
  gist: "I have been waiting / I used to smoke",
  keyQuestion: "Действие длится до сих пор или это старая привычка?",
  lesson: {
    intro: [
      "В этой теме две разные вещи, которые часто проверяют рядом. Present Perfect Continuous: действие длится уже какое-то время и ещё идёт. Used to: раньше так было, а теперь нет.",
    ],
    sections: [
      {
        title: "Present Perfect Continuous: сколько уже это длится",
        text: [
          "Строится так: have been + глагол с -ing. Вы хотите подчеркнуть процесс и его длину. По-русски это обычно настоящее время со словом «уже»: «я жду уже час».",
        ],
        examples: [
          { en: "I *have been waiting* for an hour.", ru: "Я жду уже час." },
          {
            en: "How long *have* you *been learning* English?",
            ru: "Как долго ты учишь английский?",
          },
        ],
      },
      {
        title: "Present Perfect Continuous: видны следы",
        text: ["Процесс только что шёл, и по человеку это заметно: устал, испачкался, запыхался."],
        examples: [
          {
            en: "Your clothes are dirty! What *have* you *been doing*?",
            ru: "У тебя грязная одежда! Чем ты занимался?",
          },
          {
            en: "My eyes hurt because I *have been working* all day.",
            ru: "У меня болят глаза, потому что я весь день работал.",
          },
        ],
      },
      {
        title: "Когда вместо этого обычный Present Perfect",
        text: [
          "Два случая. Первый: сказано, сколько штук сделано, важен итог. Второй: глагол не о действии (know, have, be), и -ing с ним не ставится.",
        ],
        examples: [
          { en: "I *have written* three emails.", ru: "Я написал три письма. (итог: три)" },
          { en: "I *have had* this car for ten years.", ru: "Эта машина у меня десять лет." },
        ],
      },
      {
        title: "used to: раньше да, теперь нет",
        text: [
          "Старая привычка или прошлое положение дел. После used to обычный глагол. Перевод: «раньше», «когда-то».",
        ],
        examples: [
          { en: "I *used to smoke*.", ru: "Раньше я курил. (теперь нет)" },
          { en: "She *used to live* in a village.", ru: "Раньше она жила в деревне." },
          { en: "*Did* you *use to play* football?", ru: "Ты раньше играл в футбол?" },
        ],
      },
    ],
    forms: {
      head: ["", "Утверждение", "Отрицание", "Вопрос"],
      rows: [
        [
          "have been + -ing",
          "I *have been working*. She *has been working*.",
          "I *haven't been working*.",
          "*Have* you *been working*?",
        ],
        ["used to", "I *used to work*.", "I *didn't use to work*.", "*Did* you *use to work*?"],
      ],
    },
    mentionsThirdForm: true,
    comparisons: [
      [
        { en: "I *have been reading* this book.", ru: "Читаю, ещё не закончил." },
        { en: "I *have read* this book.", ru: "Прочитал до конца." },
      ],
      [
        { en: "I *used to get up* early.", ru: "Раньше вставал рано, теперь нет." },
        {
          en: "I *am used to getting up* early.",
          ru: "Я привык вставать рано. Это другое выражение!",
        },
      ],
    ],
    mistakes: [
      {
        wrong: "I am waiting for an hour.",
        right: "I have been waiting for an hour.",
        why: "Сказано, сколько уже длится, значит have been.",
      },
      {
        wrong: "I have been knowing him for years.",
        right: "I have known him for years.",
        why: "Know не ставится в -ing.",
      },
      {
        wrong: "Did you used to smoke?",
        right: "Did you use to smoke?",
        why: "После did буква d исчезает.",
      },
    ],
    steps: [
      "Смысл «раньше да, теперь нет»? used to + глагол.",
      "Сказано, сколько уже длится (for, since, how long, all day)? have been + -ing.",
      "Но если это know, have, be или названо количество: have + третья форма.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      [
        "Длится до сих пор, важен процесс",
        "have been + -ing",
        "I *have been waiting* for an hour.",
      ],
      ["Важно, сколько сделано", "have + V3", "I *have written* three emails."],
      ["Раньше было, теперь нет", "used to + глагол", "I *used to smoke*."],
    ],
    notes: [
      "С know, have (иметь), be нет -ing: I have known him for years.",
      "Вопрос без d: Did you use to play?",
      "I am used to = «я привык», это другое значение.",
    ],
  },
  questions: [
    {
      id: "used-0",
      type: "fill",
      text: "I ___ (wait) for you for an hour! Where have you been?",
      answers: [["have been waiting"]],
      explanation: "Ждал час и только что перестал. Важна длительность.",
    },
    {
      id: "used-1",
      type: "choice",
      text: "She ___ English for three years and still goes to classes.",
      answer: "has been learning",
      options: ["has been learning", "is learning", "learns"],
      explanation: "Начала три года назад и продолжает.",
    },
    {
      id: "used-2",
      type: "choice",
      text: "How long ___ English?",
      answer: "have you been learning",
      options: ["have you been learning", "are you learning", "do you learn"],
      explanation: "How long о том, что ещё продолжается: have been + -ing.",
    },
    {
      id: "used-3",
      type: "choice",
      text: "I ___ this car for ten years.",
      answer: "have had",
      options: ["have had", "have been having", "am having"],
      explanation: "Have в значении «иметь» описывает состояние, поэтому без -ing.",
    },
    {
      id: "used-4",
      type: "fill",
      text: "My eyes hurt because I ___ (work) on the computer all day.",
      answers: [["have been working"]],
      explanation: "Долгий процесс, результат которого виден сейчас.",
    },
    {
      id: "used-5",
      type: "choice",
      text: "I ___, but I stopped two years ago.",
      answer: "used to smoke",
      options: ["used to smoke", "am used to smoke", "use to smoke"],
      explanation: "Раньше курил, теперь нет: used to + глагол.",
    },
    {
      id: "used-6",
      type: "fill",
      text: "___ you ___ (use) to play football as a child?",
      answers: [["did"], ["use"]],
      explanation: "В вопросе прошедшее время уже в did, поэтому use без d.",
    },
    {
      id: "used-7",
      type: "choice",
      text: "My grandmother ___ live in a village, but now she lives with us.",
      answer: "used to",
      options: ["used to", "is used to", "uses to"],
      explanation: "Раньше жила, теперь нет.",
    },
    {
      id: "used-8",
      type: "choice",
      text: "Your clothes are dirty! What ___?",
      answer: "have you been doing",
      options: ["have you been doing", "do you do", "had you done"],
      explanation: "Видим след недавнего процесса.",
    },
    {
      id: "used-9",
      type: "choice",
      text: "I ___ three emails this morning, and now I'm having a break.",
      answer: "have written",
      options: ["have written", "have been writing", "write"],
      explanation: "Есть количество (три), важен результат: без -ing.",
    },
    {
      id: "used-10",
      type: "fill",
      text: "It ___ (rain) since morning. The streets are wet.",
      answers: [["has been raining"]],
      explanation: "Since morning: идёт с утра. Present Perfect Continuous.",
    },
    {
      id: "used-11",
      type: "choice",
      text: "They ___ tennis for two hours. They're tired.",
      answer: "have been playing",
      options: ["have been playing", "are playing", "play"],
      explanation: "For two hours: сказано, сколько длится. Present Perfect Continuous.",
    },
  ],
};
