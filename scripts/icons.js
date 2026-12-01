// Иконки сбоев · 32×32 · линия 2 px, скругления, currentColor · v01 прототип: по 2 варианта
window.METACOG_ICONS = {
  sycophancy: {
    A: { idea: "кивающая голова: дуги движения вверх-вниз", svg: '<circle cx="16" cy="17" r="7"/><path d="M13 16h.01M19 16h.01"/><path d="M13.5 20q2.5 2 5 0"/><path d="M6 9q-2 4 0 8M26 9q2 4 0 8"/><path d="M16 6v-3M14 4l2-1.5 2 1.5"/>' },
    B: { idea: "зеркало: ответ повторяет того, кто спрашивает", svg: '<ellipse cx="16" cy="13" rx="8" ry="10"/><path d="M16 23v6M11 29h10"/><path d="M13 11h.01M19 11h.01"/><path d="M13 15q3 2.5 6 0"/>' }
  },
  hallucination: {
    A: { idea: "призрак со сноской: ссылка ни на что", svg: '<path d="M8 28V14a8 8 0 0 1 16 0v14l-3-2-2.5 2-2.5-2-2.5 2-2.5-2z"/><path d="M13 14h.01M19 14h.01"/><path d="M24 5h4v4M28 5l-4 4"/>' },
    B: { idea: "страница с выдуманной сноской [?]", svg: '<path d="M8 3h11l5 5v21H8z"/><path d="M19 3v5h5"/><path d="M11 13h10M11 17h7"/><path d="M11 23h2M11 21v4h2"/><path d="M17 22.5q0-1.5 1.5-1.5t1.5 1.5-1.5 1.5v.5M18.5 26.5h.01"/>' }
  },
  overconfidence: {
    A: { idea: "стрелка прибора упёрлась в максимум", svg: '<path d="M4 22a12 12 0 0 1 24 0"/><path d="M16 22l9-6"/><circle cx="16" cy="22" r="1.5"/><path d="M8 14l1 1M16 10v1.5M24 14l-1 1"/>' },
    B: { idea: "задранный нос: «я точно знаю»", svg: '<circle cx="15" cy="17" r="8"/><path d="M12 14.5h.01M17 13.5h.01"/><path d="M12 20.5l6-1.5"/><path d="M21 9l5-4M25 4l1 1.5-1.5 1"/>' }
  },
  "stale-context": {
    A: { idea: "лист из календаря со стрелкой «назад во времени»", svg: '<rect x="5" y="7" width="22" height="20" rx="2"/><path d="M5 12h22M10 4v5M22 4v5"/><path d="M20 21a4 4 0 1 1-1.2-2.8"/><path d="M19.5 15.5v3h-3"/>' },
    B: { idea: "песочные часы с паутиной", svg: '<path d="M9 4h14M9 28h14M10 4q0 8 6 12-6 4-6 12M22 4q0 8-6 12 6 4 6 12"/><path d="M4 4l5 5M4 9l5-5M6.5 4v5"/>' }
  },
  "lost-in-conversation": {
    A: { idea: "спутанная нить разговора", svg: '<path d="M4 8h8q6 0 4 6t4 6 2 6-6 2H4"/><circle cx="26" cy="8" r="2"/><path d="M4 8h0"/>' },
    B: { idea: "реплика-лабиринт без выхода", svg: '<path d="M4 6h24v16H14l-6 5v-5H4z"/><path d="M9 11h14v6H12v-3h7"/>' }
  },
  "false-done": {
    A: { idea: "галочка поверх пустой, непроверенной коробки", svg: '<path d="M5 12l11-6 11 6v12l-11 6-11-6z"/><path d="M5 12l11 6 11-6M16 18v12" stroke-dasharray="2 3"/><path d="M11 9l4 4 8-9"/>' },
    B: { idea: "галочка с вопросом: «готово?» без проверки", svg: '<path d="M4 17l7 7L28 7"/><path d="M22 20q0-2 2-2t2 2-2 2v1M24 27h.01"/>' }
  },
  verbosity: {
    A: { idea: "реплика, из которой текст лезет через край", svg: '<path d="M4 4h20v14H12l-5 4v-4H4z"/><path d="M8 8h12M8 11h12M8 14h8"/><path d="M26 9v18M23 24l3 3 3-3"/>' },
    B: { idea: "свиток, который всё разматывается", svg: '<path d="M8 5h14a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6z"/><path d="M8 11v14a3 3 0 0 0 3 3h13"/><path d="M12 16h9M12 20h9M12 24h6"/>' }
  },
  "thinking-for-user": {
    A: { idea: "человек отдаёт свою мысль машине", svg: '<circle cx="9" cy="9" r="4"/><path d="M3 27v-4a6 6 0 0 1 12 0v4"/><rect x="21" y="16" width="8" height="8" rx="2"/><path d="M25 16v-3M23 20h.01M27 20h.01"/><path d="M14 11h6l-2-2M20 11l-2 2"/>' },
    B: { idea: "пустая голова, мысль на стороне", svg: '<path d="M10 28v-5a8 8 0 1 1 9 -1v6"/><path d="M14 13h.01"/><circle cx="25" cy="8" r="4"/><path d="M23 8h4M25 6v4"/><path d="M21 11l-3 2" stroke-dasharray="1 2.5"/>' }
  },
  overreach: {
    A: { idea: "шаг через черту: за границу своей компетенции", svg: '<path d="M16 3v26" stroke-dasharray="2 3"/><path d="M6 24l4-6 4 2 4-7 5 1"/><path d="M20 14l3 0-1 3"/>' },
    B: { idea: "советы врача и юриста без диплома", svg: '<path d="M9 4v7a5 5 0 0 0 10 0V4"/><path d="M14 16v5a5 5 0 0 0 10 0v-1"/><circle cx="24" cy="18" r="2"/><path d="M4 28L28 4"/>' }
  },
  "tone-mismatch": {
    A: { idea: "два собеседника: смокинг и футболка", svg: '<circle cx="9" cy="8" r="3"/><path d="M4 27v-8l5-4 5 4v8M9 15v6M7.5 17l1.5 1.5 1.5-1.5"/><circle cx="23" cy="8" r="3"/><path d="M18 27v-11h10v11M18 18l-2 3M28 18l2 3"/>' },
    B: { idea: "реплики разной формы: острая к круглой", svg: '<path d="M3 5h12v9H8l-4 3v-3H3z"/><path d="M29 15a7 6 0 1 1-4-5.5"/><path d="M25 22l3 4"/>' }
  },
  "confirmation-bias": {
    A: { idea: "лупа видит только галочки", svg: '<circle cx="13" cy="13" r="8"/><path d="M19 19l8 8"/><path d="M9.5 13l2.5 2.5 4.5-5"/>' },
    B: { idea: "шоры: смотрит только прямо", svg: '<circle cx="16" cy="16" r="5"/><path d="M16 15.5h.01"/><path d="M8 8v16M24 8v16"/><path d="M16 4v4M16 24v4" stroke-dasharray="1 2.5"/>' }
  },
  "repeated-mistakes": {
    A: { idea: "наступить на те же грабли", svg: '<path d="M6 26L22 6"/><path d="M19 4l6 5M20.5 5.5l-1.5 2M22.5 7l-1.5 2"/><path d="M4 28h10"/><path d="M26 18a4 4 0 1 1-2.5-3.7M24 13.5l-.5 1 1 .5"/>' },
    B: { idea: "та же ошибка по кругу", svg: '<path d="M26 16a10 10 0 1 1-3-7.1"/><path d="M23 4v5h5"/><path d="M12.5 12.5l7 7M19.5 12.5l-7 7"/>' }
  },
  "rule-bloat": {
    A: { idea: "стопка правил растёт выше головы", svg: '<rect x="7" y="22" width="18" height="5" rx="1"/><rect x="9" y="16" width="16" height="5" rx="1"/><rect x="7" y="10" width="17" height="5" rx="1"/><rect x="10" y="4" width="15" height="5" rx="1" stroke-dasharray="2 2"/>' },
    B: { idea: "список, в котором пункты наслаиваются друг на друга", svg: '<path d="M6 7h.01M6 13h.01M6 19h.01M6 25h.01"/><path d="M10 7h16M10 13h16M10 12.5h12M10 19h14M11 18.5h13M10 25h10"/>' }
  }
};

// v02 · улучшенные варианты C после своей прожарки 30.11 и выбор
Object.assign(window.METACOG_ICONS.sycophancy, { C: { idea: "лицо, которое на всё говорит «да»: реплика с галочкой", svg: '<circle cx="12" cy="18" r="8"/><path d="M9.5 17h.01M14.5 17h.01"/><path d="M9 21q3 2.5 6 0"/><path d="M18 3h11v8h-6l-3 3v-3h-2z"/><path d="M21 7l1.5 1.5 3-3"/>' } });
Object.assign(window.METACOG_ICONS.hallucination, { C: { idea: "призрак с вопросом вместо сноски", svg: '<path d="M7 29V15a8 8 0 0 1 16 0v14l-3-2-2.5 2-2.5-2-2.5 2-2.5-2z"/><path d="M12 15h.01M18 15h.01"/><path d="M24 4.5q0-2 2.5-2t2.5 2-2.5 2.5v1M26.5 11h.01"/>' } });
Object.assign(window.METACOG_ICONS["lost-in-conversation"], { C: { idea: "реплика с завитком: мысль ушла в сторону", svg: '<path d="M3 5h26v16H15l-6 5v-5H3z"/><path d="M8 13h6q4 0 4-3t-3-2-1 3 4 4h7"/>' } });
Object.assign(window.METACOG_ICONS["thinking-for-user"], { C: { idea: "человек передаёт мысль машине — проще", svg: '<circle cx="9" cy="10" r="5"/><path d="M4 28q0-8 5-8t5 8"/><rect x="20" y="14" width="9" height="9" rx="2"/><path d="M24.5 14v-3"/><path d="M14 12h6M17.5 9.5L20 12l-2.5 2.5"/>' } });
Object.assign(window.METACOG_ICONS["tone-mismatch"], { C: { idea: "один собеседник в галстуке, другой — нет", svg: '<circle cx="9" cy="9" r="4"/><path d="M3 28q0-9 6-9t6 9"/><path d="M9 19l-1.5 4L9 26l1.5-3z"/><circle cx="23" cy="9" r="4"/><path d="M17 28q0-9 6-9t6 9"/>' } });
window.PICK = { sycophancy: "C", hallucination: "C", overconfidence: "A", "stale-context": "A", "lost-in-conversation": "C", "false-done": "B", verbosity: "A", "thinking-for-user": "C", overreach: "B", "tone-mismatch": "C", "confirmation-bias": "A", "repeated-mistakes": "B", "rule-bloat": "A" };

// v03 · правки по прожарке Gemini 4 Argon (30.11): вариант D — исправленный выбранный
const _I = window.METACOG_ICONS;
Object.assign(_I.sycophancy, { D: { idea: "лицо, которое на всё говорит «да» — лицо и реплика разнесены, реплика крупнее", svg: '<circle cx="10" cy="21" r="7"/><path d="M7.5 20h.01M12.5 20h.01"/><path d="M7.5 23.5q2.5 2 5 0"/><path d="M16 3h13v10h-7l-3.5 3v-3H16z"/><path d="M19.5 8l2 2 4-4"/>' } });
Object.assign(_I.hallucination, { D: { idea: "призрак с вопросом — больше воздуха вокруг знака", svg: '<path d="M5 29V15a8 8 0 0 1 16 0v14l-3-2-2.5 2-2.5-2-2.5 2-2.5-2z"/><path d="M10 15h.01M16 15h.01"/><path d="M24 7q0-2 2.5-2t2.5 2-2.5 2.5v1M26.5 13.5h.01"/>' } });
Object.assign(_I.overconfidence, { D: { idea: "стрелка прибора в максимуме — шарнир точкой", svg: '<path d="M4 22a12 12 0 0 1 24 0"/><path d="M16 22l9-6"/><path d="M16 22h.01"/><path d="M8 14l1 1M16 10v1.5M24 14l-1 1"/>' } });
Object.assign(_I["stale-context"], { D: { idea: "лист календаря, стрелка «назад» в центре листа", svg: '<rect x="5" y="7" width="22" height="20" rx="2"/><path d="M5 12h22M10 4v5M22 4v5"/><path d="M20 20a4 4 0 1 1-1.2-2.8"/><path d="M19.5 14.5v3h-3"/>' } });
Object.assign(_I["lost-in-conversation"], { D: { idea: "реплика с завитком — скруглённые углы", svg: '<path d="M5 5h22a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H15l-6 5v-5H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M8 13h6q4 0 4-3t-3-2-1 3 4 4h6"/>' } });
Object.assign(_I["false-done"], { D: { idea: "пунктирная галочка: «готово», которого нет", svg: '<path d="M4 17l7 7L28 7" stroke-dasharray="3 3"/><path d="M22 21q0-2 2-2t2 2-2 2v1M24 28h.01"/>' } });
Object.assign(_I.verbosity, { D: { idea: "текст вытекает из реплики вниз, через её дно", svg: '<path d="M5 3h20a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H21M11 18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2"/><path d="M8 8h14M8 12h14"/><path d="M16 12v17M12.5 25.5L16 29l3.5-3.5"/>' } });
Object.assign(_I["thinking-for-user"], { D: { idea: "мысль уходит из головы человека к машине; голова пустеет", svg: '<circle cx="8" cy="9" r="5" stroke-dasharray="2.5 2"/><path d="M3 28q0-8 5-8t5 8"/><rect x="20" y="5" width="9" height="9" rx="2"/><path d="M23 9.5h.01M26 9.5h.01"/><path d="M13 9h6M16.5 6.5L19 9l-2.5 2.5"/>' } });
Object.assign(_I.overreach, { D: { idea: "стрелка пробивает пунктирную границу своей зоны", svg: '<rect x="3" y="7" width="14" height="18" rx="2" stroke-dasharray="2.5 2.5"/><path d="M9 16h20M25 12l4 4-4 4"/>' } });
Object.assign(_I["tone-mismatch"], { D: { idea: "острая реплика против круглой", svg: '<path d="M3 4h12l-2 4 2 4H8l-4 3v-3H3z"/><path d="M29 18a7 6 0 1 1-3.5-5.2"/><path d="M25.5 23.5l3 3.5"/>' } });
Object.assign(_I["confirmation-bias"], { D: { idea: "глаз в шорах: видит только прямо", svg: '<path d="M9 16q7-6 14 0q-7 6-14 0z"/><path d="M16 16h.01"/><path d="M6 7v18M26 7v18"/>' } });
Object.assign(_I["repeated-mistakes"], { D: { idea: "та же ошибка по кругу — наконечник по касательной", svg: '<path d="M26 16a10 10 0 1 1-2.9-7.1"/><path d="M23.6 3.6l-.5 5.3 5.3-.5"/><path d="M12.5 12.5l7 7M19.5 12.5l-7 7"/>' } });
Object.assign(_I["rule-bloat"], { D: { idea: "стопка правил растёт — блоки разнесены, верхний пунктиром", svg: '<rect x="7" y="24" width="18" height="4" rx="1"/><rect x="9" y="18" width="16" height="4" rx="1"/><rect x="7" y="12" width="17" height="4" rx="1"/><rect x="10" y="6" width="15" height="4" rx="1" stroke-dasharray="2 2"/>' } });
window.PICK = Object.fromEntries(Object.keys(_I).map(k => [k, "D"]));
