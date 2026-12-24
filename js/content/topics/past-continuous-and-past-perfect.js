export default {
  id: "past",
  day: 1,
  name: "Past Continuous и Past Perfect",
  gist: "I was cooking / I had cooked",
  keyQuestion: "Действие было в процессе, случилось или произошло ещё раньше?",
  lesson: {
    intro: [
      "Представьте рассказ о вчерашнем дне. В нём есть три слоя: что случилось, что в это время шло фоном и что произошло ещё до этого.",
      "Для каждого слоя своё время. Past Simple двигает рассказ вперёд, Past Continuous рисует фон, Past Perfect делает шаг назад.",
    ],
    sections: [
      {
        title: "Past Continuous: действие было в процессе",
        text: [
          "Как будто вы нажали на паузу в фильме и описываете кадр. Действие началось раньше и в этот момент ещё шло.",
        ],
        examples: [
          { en: "At 8 o'clock I *was cooking*.", ru: "В восемь часов я готовил." },
          {
            en: "What *were* you *doing* last night at ten?",
            ru: "Что ты делал вчера в десять вечера?",
          },
        ],
      },
      {
        title: "Длинное действие и короткое событие",
        text: [
          "Очень частое задание. Длинное действие шло фоном (Past Continuous), а короткое его прервало (Past Simple).",
        ],
        examples: [
          { en: "I *was sleeping* when you *called*.", ru: "Я спал, когда ты позвонил." },
          {
            en: "While we *were watching* TV, the lights *went* out.",
            ru: "Пока мы смотрели телевизор, погас свет.",
          },
        ],
        tables: [
          {
            head: ["Подсказка", "Обычно идёт с"],
            rows: [
              ["while", "Past Continuous: while I was cooking"],
              ["when (короткое событие)", "Past Simple: when he called"],
              ["at 8 o'clock yesterday", "Past Continuous: I was working"],
              ["all evening", "Past Continuous: she was reading"],
              ["suddenly", "Past Simple: suddenly it stopped"],
            ],
          },
        ],
      },
      {
        title: "События одно за другим",
        text: ["Если действия идут по очереди, фона нет. Везде Past Simple."],
        examples: [
          {
            en: "I *heard* a noise, *got* up and *opened* the door.",
            ru: "Я услышал шум, встал и открыл дверь.",
          },
        ],
      },
      {
        title: "Past Perfect: это случилось ещё раньше",
        text: [
          "Вы уже говорите о прошлом и хотите показать, что другое действие было до него. По-русски часто помогает слово «уже» или «до этого».",
        ],
        examples: [
          {
            en: "When we came, the film *had started*.",
            ru: "Когда мы пришли, фильм уже начался.",
          },
          {
            en: "I wasn't hungry because I *had eaten*.",
            ru: "Я не был голоден, потому что до этого поел.",
          },
        ],
      },
    ],
    forms: {
      head: ["", "Утверждение", "Отрицание", "Вопрос"],
      rows: [
        [
          "Past Continuous",
          "I *was working*. They *were working*.",
          "I *wasn't working*.",
          "*Were* you *working*?",
        ],
        ["Past Perfect", "I *had worked*.", "I *hadn't worked*.", "*Had* you *worked*?"],
      ],
    },
    mentionsThirdForm: true,
    comparisons: [
      [
        {
          en: "When I came, she *cooked* dinner.",
          ru: "Я пришёл, и после этого она приготовила ужин.",
        },
        { en: "When I came, she *was cooking* dinner.", ru: "Я пришёл, а она как раз готовила." },
      ],
      [
        { en: "When I came, she *was cooking* dinner.", ru: "Ужин был в процессе." },
        { en: "When I came, she *had cooked* dinner.", ru: "Ужин уже был готов до моего прихода." },
      ],
    ],
    mistakes: [
      {
        wrong: "I was cook when he called.",
        right: "I was cooking when he called.",
        why: "После was нужен глагол с -ing.",
      },
      {
        wrong: "We was watching TV.",
        right: "We were watching TV.",
        why: "I, he, she, it: was. You, we, they: were.",
      },
      {
        wrong: "When we arrived, the train already left.",
        right: "When we arrived, the train had already left.",
        why: "Поезд ушёл раньше: шаг назад, had + третья форма.",
      },
    ],
    steps: [
      "Найдите в предложении два действия.",
      "Одно шло, а второе случилось? Первое was/were + -ing, второе Past Simple.",
      "Одно закончилось раньше другого? Для раннего берите had + третью форму.",
      "Просто цепочка событий? Везде Past Simple.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Было в процессе (фон)", "Past Continuous", "I *was sleeping* when you called."],
      ["Случилось (событие)", "Past Simple", "I was sleeping when you *called*."],
      ["Произошло ещё раньше", "Past Perfect", "The film *had started* when we came."],
    ],
    notes: [
      "While обычно вводит процесс: while I was cooking.",
      "События одно за другим: везде Past Simple. I got up and opened the door.",
      "Past Perfect нужен, только когда есть два прошлых и важно, что одно раньше.",
    ],
  },
  questions: [
    {
      id: "past-0",
      type: "fill",
      text: "She ___ (cook) when I came home.",
      answers: [["was cooking"]],
      explanation: "Готовка была в процессе, когда я пришёл.",
    },
    {
      id: "past-1",
      type: "fill",
      text: "I ___ (walk) in the park when it started to rain.",
      answers: [["was walking"]],
      explanation: "Прогулка: фон. Начался дождь: событие.",
    },
    {
      id: "past-2",
      type: "fill",
      text: "While we ___ (watch) TV, the lights went out.",
      answers: [["were watching"]],
      explanation: "While вводит процесс. С we берём were.",
    },
    {
      id: "past-3",
      type: "fill",
      text: "What ___ you ___ (do) at 8 o'clock last night?",
      answers: [["were"], ["doing"]],
      explanation: "Спрашиваем, что было в процессе в точный момент.",
    },
    {
      id: "past-4",
      type: "fill",
      text: "When we got to the station, the train ___ already ___ (leave).",
      answers: [["had"], ["left"]],
      explanation: "Поезд ушёл раньше, чем мы приехали.",
    },
    {
      id: "past-5",
      type: "fill",
      text: "I wasn't hungry because I ___ already ___ (eat).",
      answers: [["had"], ["eaten"]],
      explanation: "Поел раньше, поэтому потом не был голоден.",
    },
    {
      id: "past-6",
      type: "choice",
      text: "He was tired because he ___ well the night before.",
      answer: "hadn't slept",
      options: ["hadn't slept", "doesn't sleep", "hasn't slept"],
      explanation: "Не спал ещё до того, как был уставшим. Более раннее прошлое.",
    },
    {
      id: "past-7",
      type: "choice",
      text: "When I heard the noise, I ___ and opened the door.",
      answer: "got up",
      options: ["got up", "was getting up", "had got up"],
      explanation: "События идут по порядку: услышал, встал, открыл.",
    },
    {
      id: "past-8",
      type: "choice",
      text: "I ___ my leg while I was playing football.",
      answer: "broke",
      options: ["broke", "was breaking", "had broken"],
      explanation: "Сломал: это одно событие на фоне игры.",
    },
    {
      id: "past-9",
      type: "choice",
      text: "She had never flown before, so she ___ very nervous.",
      answer: "was",
      options: ["was", "had been", "is"],
      explanation: "Не летала раньше (Past Perfect), нервничала в тот момент (Past Simple).",
    },
    {
      id: "past-10",
      type: "fill",
      text: "I ___ (not listen) when the teacher asked me a question.",
      answers: [["was not listening"]],
      explanation: "В тот момент процесс не шёл: was not + -ing.",
    },
    {
      id: "past-11",
      type: "fill",
      text: "After they ___ (finish) dinner, they went for a walk.",
      answers: [["had finished", "finished"]],
      explanation: "Ужин закончился раньше прогулки: had + V3. После after можно и Past Simple, порядок уже понятен.",
    },
  ],
};
