export default {
  id: "cond",
  day: 2,
  name: "Условные: Zero, First, Second, Third Conditional",
  gist: "If I have / If I had / If I had had",
  keyQuestion: "Это реально, мечта или уже поздно?",
  lesson: {
    intro: [
      "В предложении с if всегда две части: условие и результат. Главное решить, насколько условие реально.",
      "Запомните странную вещь: чем дальше от реальности, тем дальше в прошлое уходит глагол после if. Прошедшее время здесь показывает не прошлое, а нереальность.",
      "В учебниках эти типы называют Zero, First, Second и Third Conditional. Номер показывает, насколько это далеко от реальности: от «так всегда» до «уже никак».",
    ],
    sections: [
      {
        title: "Zero Conditional: так бывает всегда",
        text: [
          "Факт или правило. If можно заменить на «каждый раз, когда». В обеих частях настоящее время.",
        ],
        examples: [
          { en: "If you *heat* ice, it *melts*.", ru: "Если нагреть лёд, он тает." },
          {
            en: "If I *drink* coffee late, I *don't sleep*.",
            ru: "Если я пью кофе поздно, я не сплю.",
          },
        ],
        tables: [
          {
            head: ["Вид", "Пример", "Перевод"],
            rows: [
              ["Утверждение", "If I eat late, I sleep badly.", "Если я поздно ем, я плохо сплю."],
              [
                "Отрицание",
                "If you don't water plants, they die.",
                "Если не поливать растения, они погибают.",
              ],
              [
                "Вопрос",
                "What happens if you mix red and blue?",
                "Что будет, если смешать красный и синий?",
              ],
            ],
          },
        ],
      },
      {
        title: "First Conditional: реально, может случиться",
        text: ["Обычная жизненная ситуация в будущем. После if настоящее, во второй части will."],
        examples: [
          { en: "If it *rains*, we*'ll stay* home.", ru: "Если пойдёт дождь, мы останемся дома." },
          {
            en: "If you *don't study*, you *won't pass*.",
            ru: "Если не будешь учиться, не сдашь.",
          },
        ],
        tables: [
          {
            head: ["Вид", "Пример", "Перевод"],
            rows: [
              ["Утверждение", "If I see him, I'll tell him.", "Если я его увижу, я ему скажу."],
              [
                "Отрицание",
                "If we don't hurry, we won't catch the bus.",
                "Если не поторопимся, не успеем на автобус.",
              ],
              [
                "Вопрос",
                "What will you do if it rains?",
                "Что ты будешь делать, если пойдёт дождь?",
              ],
              [
                "С can",
                "If you finish early, you can go home.",
                "Если закончишь рано, можешь идти домой.",
              ],
              [
                "С might",
                "If we leave now, we might catch the train.",
                "Если выйдем сейчас, может быть, успеем на поезд.",
              ],
              [
                "С просьбой",
                "If you see Tom, tell him to call me.",
                "Если увидишь Тома, скажи ему позвонить мне.",
              ],
            ],
          },
        ],
      },
      {
        title: "Second Conditional: мечта, сейчас это не так",
        text: [
          "Вы фантазируете. У вас нет миллиона, вы не птица. По-русски здесь есть «бы». После if прошедшее, во второй части would.",
        ],
        examples: [
          {
            en: "If I *had* money, I *would travel*.",
            ru: "Если бы у меня были деньги, я бы путешествовал. (но их нет)",
          },
          { en: "If I *were* you, I*'d talk* to her.", ru: "На твоём месте я бы с ней поговорил." },
        ],
        tables: [
          {
            head: ["Вид", "Пример", "Перевод"],
            rows: [
              ["Утверждение", "If I knew, I would tell you.", "Если бы я знал, я бы тебе сказал."],
              [
                "Отрицание",
                "If I didn't have a dog, I would travel more.",
                "Если бы у меня не было собаки, я бы больше путешествовал.",
              ],
              [
                "Вопрос",
                "What would you do if you lost your job?",
                "Что бы ты делал, если бы потерял работу?",
              ],
              [
                "С could",
                "If I had a car, I could drive you.",
                "Если бы у меня была машина, я мог бы тебя отвезти.",
              ],
              ["Совет", "If I were you, I would apologise.", "На твоём месте я бы извинился."],
            ],
          },
        ],
      },
      {
        title: "Third Conditional: уже поздно, прошлое не изменить",
        text: [
          "Вы жалеете о том, что прошло. По-русски фраза выглядит так же, как мечта: «если бы я знал». Проверка: это про вчера? Тогда had + третья форма и would have + третья форма.",
        ],
        examples: [
          {
            en: "If I *had known*, I *would have come*.",
            ru: "Если бы я знал, я бы пришёл. (но не знал и не пришёл)",
          },
          {
            en: "If we *had left* earlier, we *wouldn't have missed* the train.",
            ru: "Если бы мы вышли раньше, мы бы не опоздали на поезд.",
          },
        ],
        tables: [
          {
            head: ["Вид", "Пример", "Перевод"],
            rows: [
              [
                "Утверждение",
                "If I had seen you, I would have said hello.",
                "Если бы я тебя увидел, я бы поздоровался.",
              ],
              [
                "Отрицание",
                "If you hadn't helped me, I would have failed.",
                "Если бы ты мне не помог, я бы не сдал.",
              ],
              [
                "Вопрос",
                "What would you have done if you had missed the bus?",
                "Что бы ты сделал, если бы опоздал на автобус?",
              ],
            ],
          },
          {
            head: ["Что значит 'd", "Как узнать", "Пример"],
            rows: [
              ["had", "дальше третья форма", "If I'd known (I had known)"],
              [
                "would",
                "дальше глагол без изменений или have",
                "I'd go (I would go), I'd have gone (I would have gone)",
              ],
            ],
          },
        ],
      },
      {
        title: "unless: если не",
        text: ["Unless уже содержит «не», поэтому второе отрицание не нужно."],
        examples: [
          { en: "You'll be late *unless* you hurry.", ru: "Опоздаешь, если не поторопишься." },
        ],
        tables: [
          {
            head: ["Слово", "Перевод", "Пример"],
            rows: [
              ["if", "если (может и не случиться)", "If he calls, tell me."],
              ["when", "когда (точно случится)", "When he comes, tell me."],
              ["unless", "если не", "I'll go unless it rains."],
              ["as long as", "при условии, что", "You can go as long as you call me."],
              ["even if", "даже если", "I'll go even if it rains."],
              ["in case", "на случай, если", "Take an umbrella in case it rains."],
              ["I wish + Past", "жаль, что не…", "I wish I had a car. (а машины нет)"],
            ],
          },
        ],
      },
    ],
    forms: {
      head: ["Ситуация", "После if", "Во второй части"],
      rows: [
        ["Zero: всегда так", "*Present*: if it rains", "*Present*: I stay"],
        ["First: реально", "*Present*: if it rains", "*will*: I'll stay"],
        ["Second: мечта", "*Past*: if it rained", "*would*: I'd stay"],
        ["Third: уже поздно", "*had + V3*: if it had rained", "*would have + V3*: I'd have stayed"],
      ],
    },
    mentionsThirdForm: true,
    comparisons: [
      [
        { en: "If I *have* time, I*'ll help* you.", ru: "Возможно, время будет." },
        { en: "If I *had* time, I*'d help* you.", ru: "Времени нет, поэтому не помогу." },
      ],
    ],
    mistakes: [
      {
        wrong: "If it will rain, I'll stay home.",
        right: "If it rains, I'll stay home.",
        why: "Сразу после if нет will.",
      },
      {
        wrong: "If I would have money, I would travel.",
        right: "If I had money, I would travel.",
        why: "Сразу после if нет would. По-русски «бы» дважды, по-английски would один раз.",
      },
      {
        wrong: "Unless you don't hurry, you'll be late.",
        right: "Unless you hurry, you'll be late.",
        why: "«Не» уже внутри unless.",
      },
    ],
    steps: [
      "Посмотрите на часть без пропуска, она подскажет тип.",
      "Там will? После if настоящее. Там would? После if прошедшее. Там would have? После if had + третья форма.",
      "И наоборот: после if настоящее, значит дальше will. Прошедшее, значит would.",
    ],
  },
  summary: {
    head: ["Ситуация", "Берём", "Пример"],
    rows: [
      ["Zero: всегда так", "if + Present, Present", "If you *heat* ice, it *melts*."],
      ["First: реально, может случиться", "if + Present, will", "If I *have* time, I*'ll come*."],
      ["Second: мечта, сейчас это не так", "if + Past, would", "If I *had* time, I*'d come*."],
      [
        "Third: уже поздно, прошлое не изменить",
        "if + had V3, would have V3",
        "If I *had known*, I *would have come*.",
      ],
    ],
    notes: [
      "Сразу после if не ставим will и would.",
      "If I were you = на твоём месте.",
      "unless = if not: Unless you hurry = If you don't hurry.",
      "If в начале: между частями запятая. If в середине: запятой нет. I'll stay home if it rains.",
    ],
  },
  questions: [
    {
      id: "cond-0",
      type: "fill",
      text: "If it ___ (rain) tomorrow, we'll stay home.",
      answers: [["rains"]],
      explanation: "First Conditional. Реальное будущее. После if нет will.",
    },
    {
      id: "cond-1",
      type: "fill",
      text: "If I ___ (be) rich, I would buy a house.",
      answers: [["were", "was"]],
      explanation: "Second Conditional. Мечта: после if прошедшее. На экзамене лучше were.",
    },
    {
      id: "cond-2",
      type: "choice",
      text: "If you heat ice, it ___.",
      answer: "melts",
      options: ["melts", "melted", "would melt"],
      explanation: "Zero Conditional. Так происходит всегда: в обеих частях Present.",
    },
    {
      id: "cond-3",
      type: "choice",
      text: "If I ___ you, I'd talk to her.",
      answer: "were",
      options: ["were", "am", "will be"],
      explanation: "Second Conditional. If I were you: «на твоём месте».",
    },
    {
      id: "cond-4",
      type: "fill",
      text: "If she ___ (have) more time, she would learn Spanish.",
      answers: [["had"]],
      explanation: "Second Conditional. Видим would: это мечта, значит после if Past.",
    },
    {
      id: "cond-5",
      type: "choice",
      text: "You'll miss the bus ___ you hurry.",
      answer: "unless",
      options: ["unless", "if", "when"],
      explanation: "First Conditional. Unless = если не. Опоздаешь, если не поторопишься.",
    },
    {
      id: "cond-6",
      type: "choice",
      text: "If you don't study, you ___ the exam.",
      answer: "won't pass",
      options: ["won't pass", "wouldn't pass", "didn't pass"],
      explanation: "First Conditional. После if стоит Present, значит ситуация реальная: will / won't.",
    },
    {
      id: "cond-7",
      type: "choice",
      text: "What ___ if you won a million dollars?",
      answer: "would you do",
      options: ["would you do", "will you do", "do you do"],
      explanation: "Second Conditional. Won (Past) показывает, что это мечта: would.",
    },
    {
      id: "cond-8",
      type: "choice",
      text: "If I had known about the party, I ___.",
      answer: "would have come",
      options: ["would have come", "would come", "will come"],
      explanation: "Third Conditional. Вечеринка прошла, уже поздно: would have + V3.",
    },
    {
      id: "cond-9",
      type: "fill",
      text: "If we ___ (leave) earlier, we wouldn't have missed the train.",
      answers: [["had left"]],
      explanation: "Third Conditional. Поезд уже ушёл, прошлое не изменить: had + V3.",
    },
    {
      id: "cond-10",
      type: "choice",
      text: "If I had wings, I would fly. Какой это тип?",
      answer: "Second Conditional",
      options: ["Second Conditional", "First Conditional", "Third Conditional"],
      explanation: "Past после if и would: мечта. Крыльев у меня нет.",
    },
    {
      id: "cond-11",
      type: "choice",
      text: "If you press this button, the door opens. Какой это тип?",
      answer: "Zero Conditional",
      options: ["Zero Conditional", "First Conditional", "Second Conditional"],
      explanation: "Present в обеих частях: так происходит каждый раз.",
    },
    {
      id: "cond-12",
      type: "fill",
      text: "If you ___ (not hurry), we'll be late.",
      answers: [["do not hurry"]],
      explanation: "First Conditional. Дальше will, значит после if настоящее.",
    },
    {
      id: "cond-13",
      type: "fill",
      text: "If I had a car, I ___ (drive) to work.",
      answers: [["would drive", "could drive"]],
      explanation: "Second Conditional. Машины нет, это мечта: would.",
    },
    {
      id: "cond-14",
      type: "fill",
      text: "If she ___ (study) more, she would have passed.",
      answers: [["had studied"]],
      explanation: "Third Conditional. Экзамен уже позади: had + V3.",
    },
    {
      id: "cond-15",
      type: "fill",
      text: "Unless he ___ (call), we'll start without him.",
      answers: [["calls"]],
      explanation: "First Conditional. Unless = if not, после него настоящее время.",
    },
    {
      id: "cond-16",
      type: "choice",
      text: "You can borrow my car ___ you drive carefully.",
      answer: "as long as",
      options: ["as long as", "unless", "in case"],
      explanation: "При условии, что: as long as.",
    },
    {
      id: "cond-17",
      type: "choice",
      text: "Take an umbrella ___ it rains.",
      answer: "in case",
      options: ["in case", "unless", "as long as"],
      explanation: "На случай, если: in case. После него настоящее время.",
    },
    {
      id: "cond-18",
      type: "fill",
      text: "If you ___ (see) Tom, tell him to call me.",
      answers: [["see"]],
      explanation: "First Conditional. Во второй части просьба, после if настоящее.",
    },
    {
      id: "cond-19",
      type: "choice",
      text: "If you finish early, you ___ go home.",
      answer: "can",
      options: ["can", "would", "could have"],
      explanation: "First Conditional. Вместо will может стоять can: разрешение.",
    },
    {
      id: "cond-20",
      type: "choice",
      text: "What would you do if you ___ your job?",
      answer: "lost",
      options: ["lost", "lose", "would lose"],
      explanation: "Second Conditional. Есть would, значит после if прошедшее.",
    },
    {
      id: "cond-21",
      type: "fill",
      text: "I wouldn't go there if I ___ (be) you.",
      answers: [["were", "was"]],
      explanation: "Second Conditional. «На твоём месте»: if I were you. На экзамене пишите were.",
    },
    {
      id: "cond-22",
      type: "choice",
      text: "If I'd known, I'd have called. Что значит первое 'd?",
      answer: "had",
      options: ["had", "would", "did"],
      explanation: "Third Conditional. Дальше третья форма known, значит 'd это had. Второе 'd это would.",
    },
  ],
};
