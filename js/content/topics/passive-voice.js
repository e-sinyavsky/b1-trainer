export default {
  id: "passive",
  day: 2,
  name: "Пассив (Passive Voice)",
  gist: "The house was built",
  keyQuestion: "Предмет сам делает или с ним что-то делают?",
  lesson: {
    intro: [
      "Обычно предложение начинается с того, кто делает: «Рабочие построили дом». Но иногда неважно или неизвестно, кто. Важен сам дом: «Дом построили».",
      "По-английски без «кто» начать нельзя, поэтому на первое место ставят сам предмет, а глагол меняют. Это и есть пассив.",
    ],
    sections: [
      {
        title: "Как это устроено",
        text: [
          "Всегда два кусочка: нужная форма be и третья форма глагола (built, stolen, made). Be показывает время, третья форма никогда не меняется.",
        ],
        examples: [
          { en: "This house *was built* in 1990.", ru: "Этот дом построили в 1990 году." },
          { en: "English *is spoken* here.", ru: "Здесь говорят по-английски." },
        ],
        tables: [
          {
            head: ["Время", "be + V3", "Пример"],
            rows: [
              ["Present Simple", "am, is, are + V3", "It is made here."],
              ["Present Continuous", "am, is, are being + V3", "It is being made now."],
              ["Past Simple", "was, were + V3", "It was made in 1990."],
              ["Past Continuous", "was, were being + V3", "It was being made at that time."],
              ["Present Perfect", "have, has been + V3", "It has already been made."],
              ["Past Perfect", "had been + V3", "It had been made before that."],
              ["will", "will be + V3", "It will be made tomorrow."],
              ["going to", "is going to be + V3", "It is going to be made soon."],
              ["Модальные", "can, must, should be + V3", "It must be made today."],
            ],
          },
        ],
      },
      {
        title: "Когда нужен пассив",
        text: [
          "Спросите себя: предмет в начале предложения сам это делает? Письмо не может само себя отправить, машина не может сама себя украсть. Значит, пассив.",
        ],
        examples: [
          { en: "My car *was stolen* last night.", ru: "Вчера ночью у меня угнали машину." },
          { en: "The letters *haven't been sent* yet.", ru: "Письма ещё не отправили." },
        ],
      },
      {
        title: "Когда он не нужен",
        text: ["Если в начале стоит тот, кто делает, это обычное предложение."],
        examples: [{ en: "Somebody *has stolen* my bag!", ru: "Кто-то украл мою сумку!" }],
      },
      {
        title: "Кем сделано: by",
        text: ["Если автор важен, добавьте его в конце с by."],
        examples: [
          { en: "Hamlet was written *by* Shakespeare.", ru: "«Гамлет» написан Шекспиром." },
        ],
      },
      {
        title: "С модальными глаголами",
        text: ["После must, can, should, will ставим be без изменений."],
        examples: [
          { en: "Tickets *must be bought* online.", ru: "Билеты нужно покупать онлайн." },
          {
            en: "The results *will be published* next week.",
            ru: "Результаты опубликуют на следующей неделе.",
          },
        ],
      },
    ],
    forms: {
      head: ["Когда", "Обычное", "Пассив"],
      rows: [
        ["Обычно", "They *make* cars.", "Cars *are made*."],
        ["Сейчас", "They *are making* cars.", "Cars *are being made*."],
        ["Вчера", "They *made* cars.", "Cars *were made*."],
        ["Уже", "They *have made* cars.", "Cars *have been made*."],
        ["Завтра", "They *will make* cars.", "Cars *will be made*."],
      ],
    },
    mentionsThirdForm: true,
    comparisons: [
      [
        { en: "The teacher *asked* him.", ru: "Учитель спросил его." },
        { en: "The teacher *was asked*.", ru: "Учителя спросили." },
      ],
    ],
    mistakes: [
      {
        wrong: "The house built in 1990.",
        right: "The house was built in 1990.",
        why: "Потеряли was. Без be пассива нет.",
      },
      {
        wrong: "My car was stole.",
        right: "My car was stolen.",
        why: "Нужна третья форма: steal, stole, stolen.",
      },
      {
        wrong: "The road is repairing now.",
        right: "The road is being repaired now.",
        why: "Дорога не чинит сама себя. Сейчас: is being + V3.",
      },
    ],
    steps: [
      "Предмет в начале сам делает действие? Нет: пассив.",
      "Определите время по подсказке: in 1990, now, yet, tomorrow.",
      "Поставьте be в это время и добавьте третью форму.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Делают обычно", "is / are + V3", "English *is spoken* here."],
      ["Делают сейчас", "is / are being + V3", "The road *is being repaired*."],
      ["Сделали", "was / were + V3", "It *was built* in 1990."],
      ["Уже сделано", "has / have been + V3", "The letter *has been sent*."],
      ["Сделают", "will be + V3", "It *will be finished* soon."],
      ["Должно быть сделано", "must / can be + V3", "It *must be paid* today."],
    ],
    notes: ["Время показывает только be, V3 не меняется.", "Кем сделано: by. Written by Orwell."],
  },
  questions: [
    {
      id: "passive-0",
      type: "fill",
      text: "This house ___ (build) in 1990.",
      answers: [["was built"]],
      explanation: "Дом не строил сам, его построили. В 1990: was + V3.",
    },
    {
      id: "passive-1",
      type: "fill",
      text: "English ___ (speak) in many countries.",
      answers: [["is spoken"]],
      explanation: "На английском говорят обычно: is + V3.",
    },
    {
      id: "passive-2",
      type: "fill",
      text: "My car ___ (steal) last night.",
      answers: [["was stolen"]],
      explanation: "Машину украли, last night: was + V3.",
    },
    {
      id: "passive-3",
      type: "fill",
      text: "The results ___ (publish) next week.",
      answers: [
        ["will be published", "are going to be published", "are being published", "are published"],
      ],
      explanation: "Результаты опубликуют в будущем: will be + V3.",
    },
    {
      id: "passive-4",
      type: "choice",
      text: "The bridge ___ at the moment, so we can't use it.",
      answer: "is being repaired",
      options: ["is being repaired", "is repairing", "repairs"],
      explanation: "Мост ремонтируют сейчас: is being + V3.",
    },
    {
      id: "passive-5",
      type: "choice",
      text: "The letters ___ yet.",
      answer: "haven't been sent",
      options: ["haven't been sent", "haven't sent", "didn't send"],
      explanation: "Письма не отправляют сами себя. Yet: have been + V3.",
    },
    {
      id: "passive-6",
      type: "choice",
      text: "Hamlet was written ___ Shakespeare.",
      answer: "by",
      options: ["by", "from", "with"],
      explanation: "Кем сделано: by.",
    },
    {
      id: "passive-7",
      type: "choice",
      text: "Somebody ___ my bag!",
      answer: "has stolen",
      options: ["has stolen", "has been stolen", "was stolen"],
      explanation: "Somebody сам это сделал, поэтому пассив не нужен.",
    },
    {
      id: "passive-8",
      type: "fill",
      text: "These cars ___ (make) in Japan.",
      answers: [["are made", "were made"]],
      explanation: "Машины делают: are + V3.",
    },
    {
      id: "passive-9",
      type: "choice",
      text: "The tickets must ___ online.",
      answer: "be bought",
      options: ["be bought", "buy", "be buy"],
      explanation: "После модального: be + V3.",
    },
    {
      id: "passive-10",
      type: "fill",
      text: "Breakfast ___ (serve) every day from 7 to 10.",
      answers: [["is served"]],
      explanation: "Завтрак подают, every day: is + V3.",
    },
    {
      id: "passive-11",
      type: "choice",
      text: "This homework ___ by tomorrow.",
      answer: "must be done",
      options: ["must be done", "must do", "must be do"],
      explanation: "Задание не делает себя само: must be + V3.",
    },
  ],
};
