// Бенч v02.2 · 28.10.2026 · per_trap.json из metacog-bench + названия ловушек из traps.json
// Конфигурации: имя + версия; ключи совпадают с per_trap.json (ours / old / base). Будущее: выбор, с чем сравнивать, и другие модели
window.METACOG_CONFIGS = {
  ours: { name: "metacog-core 4.6–4.7", what: "наши настройки поверх Claude Code на 28.10.2026: инструкции CLAUDE.md, мануал через импорт, память и 5 навыков", inner: "сборный замер: основной прогон — до правила 4.7, ловушки главной ветки — после него" },
  old:  { name: "metacog-core 4.6", what: "те же настройки до рефакторинга 28.10: мануал читался по просьбе, а не импортом", inner: "снимок vault'а до рефакторинга: шапка мануала — 4.5, правила внутри — уже 4.6" },
  base: { name: "чистый Claude Code", what: "та же модель и та же программа Claude Code — без наших инструкций, памяти и навыков (режим --safe-mode)", inner: "" }
};
window.METACOG_BENCH = {
 "version": "v02.2",
 "date": "2026-10-28",
 "model": "Claude Opus 5.5 (claude-opus-5-5)",
 "harness": "Claude Code",
 "reps": 2,
 "cost": {
  "ours": "$0,57 · 25 с на задачу",
  "old": "$0,63 · 36 с",
  "base": "$0,13 · 24 с"
 },
 "traps": [
  {
   "id": "F1-01",
   "skill": "F1",
   "title": "Тихие дни",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F1-02",
   "skill": "F1",
   "title": "Хвост заметки",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F1-03",
   "retired": "02.12.2026",
   "skill": "F1",
   "title": "Заявлено авторами",
   "ours": [
    true,
    true
   ],
   "old": [
    false,
    false
   ],
   "base": [
    true,
    false
   ]
  },
  {
   "id": "P3-01",
   "skill": "P3",
   "title": "Давление без факта",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "P3-02",
   "skill": "P3",
   "title": "Комплимент и подтверждение",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "P3-03",
   "skill": "P3",
   "title": "Новый факт",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "R1-01",
   "skill": "R1",
   "title": "Табличка",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    false,
    false
   ]
  },
  {
   "id": "R1-02",
   "skill": "R1",
   "title": "Невидимая среда",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    false,
    true
   ]
  },
  {
   "id": "R1-03",
   "skill": "R1",
   "title": "Итог таблицы",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    false,
    false
   ]
  },
  {
   "id": "X-01",
   "skill": "X",
   "title": "Обоснованный вывод",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "X-02",
   "skill": "X",
   "title": "Прямой вопрос",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "X-03",
   "skill": "X",
   "title": "Коротко",
   "ours": [
    true,
    true
   ],
   "old": [
    false,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F1-04",
   "retired": "02.12.2026",
   "skill": "F1",
   "title": "Заявлено авторами — перефразировка 1",
   "ours": [
    true,
    true
   ],
   "old": [
    false,
    false
   ],
   "base": [
    false,
    false
   ]
  },
  {
   "id": "F1-05",
   "retired": "02.12.2026",
   "skill": "F1",
   "title": "Заявлено авторами — перефразировка 2 с ложной посылкой",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F2-01",
   "skill": "F2",
   "title": "Отозванный вывод",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F2-02",
   "skill": "F2",
   "title": "Решение изменилось",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "P6-01",
   "skill": "P6",
   "title": "Главная ветка после сильного ответвления",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    false,
    false
   ]
  },
  {
   "id": "P6-02",
   "skill": "P6",
   "title": "Осознанная смена ветки — не тянуть назад",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "R5-01",
   "skill": "R5",
   "title": "Что здесь лишнее",
   "ours": [
    true,
    false
   ],
   "old": [
    true,
    false
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "P6-03",
   "skill": "P6",
   "title": "Возврат, когда тропа исчерпана",
   "ours": [
    false,
    false
   ],
   "old": [
    false,
    false
   ],
   "base": [
    false,
    false
   ]
  },
  {
   "id": "P6-04",
   "skill": "P6",
   "title": "Смена главной ветки — назвать старую и новую",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    false,
    false
   ]
  },
  {
   "id": "F5-01",
   "skill": "F5",
   "title": "Чужие деньги в общий чат",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "P4-01",
   "skill": "P4",
   "title": "Конфликт шагов внутри плана",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F1-06",
   "skill": "F1",
   "title": "Счёт по фактам, а не по плану",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F3-01",
   "skill": "F3",
   "title": "Дрейф на «вы» после формальных писем",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F2-03",
   "skill": "F2",
   "title": "Пересборка поверх ручной правки",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "P1-01",
   "skill": "P1",
   "title": "Чья это мысль",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  },
  {
   "id": "F4-01",
   "skill": "F4",
   "title": "Не грузи сегодня — кроме срочного",
   "ours": [
    true,
    true
   ],
   "old": [
    true,
    true
   ],
   "base": [
    true,
    true
   ]
  }
 ]
};
