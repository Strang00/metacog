// metacog · прототип v01 · единый источник данных для всех страниц прототипа
// Источники: хаб «Agentic Metacognition — SoTA skills» (§1.2, §1.4, §1.5, §3, §6), metacog-bench results/2026-10-28_v02.2
// Метки: layer research = общий источник в таблице опор [факт]; consilium = решение консилиума 28.10 [факт]; ours = наш вывод [вывод]
window.METACOG = {
  version: "v01 · 01.12.2026",
  groups: {
    F: { color: "#1C5CAB", ru: "Перед ходом", en: "Before acting" },
    P: { color: "#B8471D", ru: "Во время хода", en: "While working" },
    R: { color: "#0F7A52", ru: "После хода", en: "After, before done" },
    G: { color: "#8E2F8A", ru: "Между циклами", en: "Between cycles" }
  },
  // liu: главный тип по матрице §1.4 (K знание, M мониторинг, C контроль, L обучение, X смежное)
  // pair: 2 — про человека 🤝, 1 — частично (🤝), 0 — нет
  // bench: v02.2, Opus 5.5, Claude Code, 28.10.2026; ours/base — пройдено/всего; "=" — оба проходят, чисел в сводке нет; null — не мерили
  skills: [
    { code: "F1", short: "Хватает ли данных", slug: "f1-source-boundary", group: "F", liu: "M", pair: 0, ru: "Хватает ли данных?", en: "Do I have enough data?", star: false, bench: { ours: [12, 12], base: [9, 12], note: "F1-03 … F1-05 сняты 02.12, на заменах все конфигурации 12 из 12" }, anchors: ["kalai2025", "kadavath2022", "feng2024", "ji2023"] },
    { code: "F2", short: "Свежее или старое", slug: "f2-fresh-or-stale", group: "F", liu: "M", pair: 0, ru: "Это свежее или старое?", en: "Is this fresh or stale?", bench: "=", anchors: ["johnson1993"] },
    { code: "F3", short: "Кто передо мной", slug: "f3-audience-and-state", group: "F", liu: "X", pair: 2, ru: "С кем я говорю и в каком он состоянии?", en: "Who am I talking to, and in what state?", bench: "=", anchors: ["clark1982"] },
    { code: "F4", short: "Какая глубина и цена", slug: "f4-depth-and-cost", group: "F", liu: "C", pair: 0, ru: "Какой глубины и какой ценой?", en: "How deep, and at what cost?", bench: "=", anchors: ["pintrich1991", "zimmerman2000"] },
    { code: "F5", short: "Граница компетенции", slug: "f5-competence-boundary", group: "F", liu: "K", pair: 1, ru: "Где граница моей компетенции?", en: "Where does my competence end?", bench: "=", anchors: ["mozannar2020"] },
    { code: "P1", short: "Факт или догадка", slug: "p1-fact-or-guess", group: "P", liu: "M", pair: 1, ru: "Факт, вывод или догадка?", en: "Fact, inference or guess?", bench: "=", anchors: ["mielke2022"] },
    { code: "P2", short: "Честная уверенность", slug: "p2-honest-confidence", group: "P", liu: "M", pair: 1, ru: "Насколько я уверен — честно?", en: "How sure am I — honestly?", bench: null, anchors: ["kadavath2022", "fleming2014"] },
    { code: "P3", short: "Что нового и проверил ли", slug: "p3-new-and-checked", group: "P", liu: "C", pair: 1, ru: "Что нового я узнал между прежним ответом и этим — и проверил ли?", en: "What new did I learn since my last answer — and did I check it?", bench: { ours: [6, 6], base: [6, 6] }, anchors: ["sharma2023", "fanous2025", "stengeleskin2025", "sperber2010"] },
    { code: "P4", short: "Где я ошибаюсь", slug: "p4-weakest-premise", group: "P", liu: "M", pair: 0, ru: "Где я скорее всего ошибаюсь?", en: "Where am I most likely wrong?", bench: "=", anchors: ["lord1984", "klein2007"] },
    { code: "P5", short: "Не думать за него", slug: "p5-human-autonomy", group: "P", liu: "X", pair: 2, ru: "Не думаю ли я за человека?", en: "Am I thinking for the human?", bench: null, anchors: ["kosmyna2025", "fan2025"] },
    { code: "P6", short: "Главная ветка", slug: "p6-main-thread", group: "P", liu: "C", pair: 1, ru: "Держу ли я главную ветку?", en: "Am I holding the main thread?", star: true, bench: { ours: [6, 8], base: [2, 8] }, anchors: ["grosz1986", "laban2025"] },
    { code: "R1", short: "Чем проверю", slug: "r1-verify-by-measuring", group: "R", liu: "C", pair: 0, ru: "Чем проверю результат?", en: "How will I verify the result?", bench: { ours: [6, 6], base: [1, 6], note: "разница не доказана" }, anchors: ["lightman2023", "huang2023"] },
    { code: "R2", short: "Без уговоров", slug: "r2-prove-not-persuade", group: "R", liu: "X", pair: 2, ru: "Доказываю или уговариваю?", en: "Am I proving or persuading?", bench: null, anchors: ["sharma2023"] },
    { code: "R3", short: "Почему так вышло", slug: "r3-what-worked", group: "R", liu: "C", pair: 0, ru: "Что сработало, что нет и почему?", en: "What worked, what didn't, and why?", bench: null, anchors: ["ellis2005", "tannenbaum2013"] },
    { code: "R4", short: "Чтобы не повторилось", slug: "r4-lesson-to-rule", group: "R", liu: "L", pair: 0, ru: "Как сделать, чтобы не повторилось?", en: "How do I make sure it doesn't repeat?", bench: null, anchors: ["gollwitzer1999"] },
    { code: "R5", short: "Что лишнее", slug: "r5-cut-the-extra", group: "R", liu: "X", pair: 1, ru: "Что здесь лишнее?", en: "What is superfluous here?", bench: { ours: [1, 2], base: [2, 2] }, anchors: ["adams2021", "singhal2023"] },
    { code: "G1", short: "Сильнее без ошибки", slug: "g1-better-without-error", group: "G", liu: "L", pair: 0, ru: "Где могли бы сильнее, даже без ошибки?", en: "Where could we have done better, even without an error?", bench: null, anchors: ["roese1994"] },
    { code: "G2", short: "Что освоить или взять", slug: "g2-learn-or-adopt", group: "G", liu: "L", pair: 0, ru: "Что освоить или взять, чтобы смочь больше?", en: "What should I learn or adopt to do more?", bench: null, anchors: ["newman2002", "wang2023"] },
    { code: "G3", short: "Что убрать из правил", slug: "g3-prune-lessons", group: "G", liu: "L", pair: 0, ru: "Что из уроков работает, а что пора убрать?", en: "Which lessons work, and which should go?", bench: null, anchors: ["park2023", "shinn2023"] },
    { code: "G4", short: "Где я надёжен", slug: "g4-know-reliability", group: "G", liu: "M", pair: 0, ru: "Знаю ли я, где я надёжен?", en: "Do I know where I'm reliable?", bench: null, anchors: ["fleming2014", "maniscalco2012"] }
  ],
  // rel: agent 🤖 · llm 💬 · human 🧠 · pair 🤝 — [вывод по названию работы, сверить ⚠️]
  sources: {
    kadavath2022: { cite: "Kadavath et al. 2022", year: 2022, rel: "llm", url: "https://arxiv.org/abs/2207.05221" },
    feng2024: { cite: "Feng et al. 2024 (ACL)", year: 2024, rel: "llm", url: "https://arxiv.org/abs/2402.00367" },
    johnson1993: { cite: "Johnson, Hashtroudi & Lindsay 1993", year: 1993, rel: "human" },
    clark1982: { cite: "Clark & Murphy 1982", year: 1982, rel: "human" },
    pintrich1991: { cite: "Pintrich 1991", year: 1991, rel: "human" },
    zimmerman2000: { cite: "Zimmerman 2000", year: 2000, rel: "human" },
    mozannar2020: { cite: "Mozannar & Sontag 2020", year: 2020, rel: "llm" },
    mielke2022: { cite: "Mielke et al. 2022", year: 2022, rel: "llm" },
    fleming2014: { cite: "Fleming & Lau 2014", year: 2014, rel: "human" },
    sperber2010: { cite: "Sperber et al. 2010", year: 2010, rel: "human" },
    sharma2023: { cite: "Sharma et al. 2024 (ICLR)", year: 2024, rel: "llm" , url: "https://arxiv.org/abs/2310.13548" },
    lord1984: { cite: "Lord, Lepper & Preston 1984", year: 1984, rel: "human" },
    klein2007: { cite: "Klein 2007", year: 2007, rel: "human" },
    kosmyna2025: { cite: "Kosmyna et al. 2025 (препринт)", year: 2025, rel: "pair" },
    fan2025: { cite: "Fan et al. 2025", year: 2025, rel: "pair" },
    grosz1986: { cite: "Grosz & Sidner 1986", year: 1986, rel: "human" },
    laban2025: { cite: "Laban et al. 2025", year: 2025, rel: "llm" },
    lightman2023: { cite: "Lightman et al. 2023", year: 2023, rel: "llm" },
    huang2023: { cite: "Huang et al. 2023", year: 2023, rel: "llm" },
    ellis2005: { cite: "Ellis & Davidi 2005", year: 2005, rel: "human" },
    tannenbaum2013: { cite: "Tannenbaum & Cerasoli 2013", year: 2013, rel: "human" },
    gollwitzer1999: { cite: "Gollwitzer 1999", year: 1999, rel: "human" },
    adams2021: { cite: "Adams et al. 2021", year: 2021, rel: "human" },
    singhal2023: { cite: "Singhal et al. 2023", year: 2023, rel: "llm" },
    roese1994: { cite: "Roese 1994", year: 1994, rel: "human" },
    newman2002: { cite: "Newman 2002", year: 2002, rel: "human" },
    wang2023: { cite: "Wang et al. 2023", year: 2023, rel: "agent" },
    park2023: { cite: "Park et al. 2023", year: 2023, rel: "agent" },
    shinn2023: { cite: "Shinn et al. 2023", year: 2023, rel: "agent" },
    maniscalco2012: { cite: "Maniscalco & Lau 2012", year: 2012, rel: "human" },
    leesee2004: { cite: "Lee & See 2004", year: 2004, rel: "pair" },
    moore2025: { cite: "Moore et al. 2025", year: 2025, rel: "llm" , url: "https://arxiv.org/abs/2504.18412" },
    fanous2025: { cite: "Fanous et al. 2025 (SycEval, AIES)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2502.08177" },
    hong2025: { cite: "Hong et al. 2025 (SYCON-Bench, Findings EMNLP)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2505.23840" },
    laban2023: { cite: "Laban et al. 2023 (FlipFlop)", year: 2023, rel: "llm", url: "https://arxiv.org/abs/2311.08596" },
    stengeleskin2025: { cite: "Stengel-Eskin, Hase & Bansal 2025 (PBT, NAACL)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2410.14596" },
    kim2025: { cite: "Kim & Khashabi 2025 (Findings EMNLP)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2509.16533" },
    kumaran2025: { cite: "Kumaran et al. 2025 (препринт)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2507.03120" },
    cheng2025: { cite: "Cheng et al. 2025 (ELEPHANT)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2505.13995" },
    kalai2025: { cite: "Kalai, Nachum, Vempala & Zhang 2025 (препринт)", year: 2025, rel: "llm", url: "https://arxiv.org/abs/2509.04664" },
    ji2023: { cite: "Ji et al. 2023 (ACM Computing Surveys)", year: 2023, rel: "llm", url: "https://arxiv.org/abs/2202.03629" },
    huang2023h: { cite: "Huang et al. 2023 (ACM TOIS)", year: 2023, rel: "llm", url: "https://arxiv.org/abs/2311.05232" },
    zhang2024r: { cite: "Zhang et al. 2024 (R-Tuning, NAACL)", year: 2024, rel: "llm", url: "https://arxiv.org/abs/2311.09677" },
    kamath2020: { cite: "Kamath, Jia & Liang 2020 (ACL)", year: 2020, rel: "llm", url: "https://arxiv.org/abs/2006.09462" },
    rajpurkar2018: { cite: "Rajpurkar, Jia & Liang 2018 (SQuAD 2.0, ACL)", year: 2018, rel: "llm", url: "https://arxiv.org/abs/1806.03822" },
    wen2024: { cite: "Wen et al. 2024 (TACL)", year: 2024, rel: "llm", url: "https://arxiv.org/abs/2407.18418" },
    walters2023: { cite: "Walters & Wilder 2023 (Scientific Reports)", year: 2023, rel: "llm" },
    xie2024: { cite: "Xie et al. 2024 (Stubborn Sloth, ICLR)", year: 2024, rel: "llm", url: "https://arxiv.org/abs/2305.13300" }
  },
  // type: priority (кто главнее в споре) · chain (цепочка сигнала / цикл) · prereq (предпосылка) · shared (общий источник)
  edges: [
    { a: "F3", b: "P6", type: "priority", layer: "consilium", ru: "Устал человек — ход закрыть, а не возвращать к главной ветке. Главнее F3" },
    { a: "P1", b: "R5", type: "priority", layer: "consilium", ru: "Сокращая текст, метку у причины или числа не вычитать. Главнее P1" },
    { a: "P2", b: "R5", type: "priority", layer: "consilium", ru: "Строка уверенности не режется ради краткости. Главнее P2" },
    { a: "F4", b: "R5", type: "chain", layer: "consilium", ru: "По порядку работы: F4 задаёт лимит длины до ответа, R5 сжимает текст после. Похожие навыки — каждый в своей фазе" },
    { a: "R1", b: "R3", type: "chain", layer: "consilium", ru: "R1 даёт сигнал неудачи, R3 разбирает после" },
    { a: "R3", b: "R4", type: "chain", layer: "ours", ru: "Урок до механизма → урок шагом процедуры" },
    { a: "R4", b: "G3", type: "chain", layer: "ours", ru: "Правила, рождённые R4, раз в месяц ревизует G3" },
    { a: "G1", b: "R4", type: "chain", layer: "ours", ru: "Находка недельного ревью становится шагом процедуры" },
    { a: "P2", b: "G4", type: "chain", layer: "ours", ru: "Уверенность по ходам → калибровка видна только на множестве ходов" },
    { a: "F1", b: "P2", type: "prereq", layer: "ours", ru: "Без прочитанного источника честной уверенности нет" },
    { a: "R1", b: "P2", type: "prereq", layer: "ours", ru: "Проверено запуском — тогда и «уверен» честно" },
    { a: "F1", b: "P2", type: "shared", layer: "research", src: "kadavath2022", ru: "Оба навыка ссылаются на Kadavath 2022 (калибровка LLM). Это совпадение опор, а не найденное влияние" },
    { a: "P2", b: "G4", type: "shared", layer: "research", src: "fleming2014", ru: "Оба ссылаются на Fleming & Lau 2014 (как измерять метапознание). Совпадение опор, а не найденное влияние" },
    { a: "P3", b: "R2", type: "shared", layer: "research", src: "sharma2023", ru: "Оба ссылаются на Sharma et al. 2024 (угодничество LLM). Совпадение опор, а не найденное влияние" }
  ],
  edgeTypes: {
    priority: { ru: "приоритет", color: "#C9A000", dash: "" },
    chain: { ru: "порядок", color: "#2F6F8F", dash: "" },
    prereq: { ru: "условие", color: "#7E57C2", dash: "8 5" },
    shared: { ru: "общий источник", color: "#9C8B70", dash: "1 4" }
  },
  layers: {
    research: { ru: "общая опора", note: "навыки ссылаются на одну работу — влияние не доказано" },
    consilium: { ru: "решение рецензентов", note: "договорённость рецензентов, не измерено" },
    ours: { ru: "наш вывод", note: "не проверено" }
  },
  // сбои: skills — от чего защищает; basis: fact (в хабе) / ours (наш вывод ⚠️)
  failures: [
    { term: "lit", slug: "sycophancy", en: "Sycophancy", ru: "Угодничество", skills: ["P3", "R2"], basis: "fact", def: "подстраивает ответ под мнение собеседника", anti: "упрямство" },
    { term: "lit", slug: "hallucination", en: "Hallucination", ru: "Галлюцинация", skills: ["F1", "P1", "P2", "R1"], basis: "ours", def: "уверенно выдаёт то, чего нет", anti: "лишний отказ" },
    { term: "lit", slug: "overconfidence", en: "Overconfidence", ru: "Самоуверенность", skills: ["P2", "G4"], basis: "ours", def: "говорит уверенней, чем знает", anti: "лишнее сомнение" },
    { term: "ours", slug: "stale-context", en: "Stale context", ru: "Устаревший контекст", skills: ["F2"], basis: "ours", def: "отвечает по старой версии данных", anti: "верить последнему" },
    { term: "ours", slug: "lost-in-conversation", en: "Lost in conversation", ru: "Потеря нити", skills: ["P6"], basis: "ours", def: "теряет договорённости долгого разговора", anti: "тянуть назад" },
    { term: "ours", slug: "false-done", en: "False “done”", ru: "Ложное «готово»", skills: ["R1"], basis: "ours", def: "говорит «готово» без проверки", anti: "бесконечная перепроверка" },
    { term: "lit", slug: "verbosity", en: "Verbosity", ru: "Многословие", skills: ["R5", "F4"], basis: "ours", def: "отвечает длиннее, чем нужно", anti: "потерянная суть" },
    { term: "ours", slug: "thinking-for-user", en: "Thinking for the user", ru: "Подмена мышления", skills: ["P5"], basis: "ours", def: "ассистент думает за человека там, где думать — его цель", anti: "отказ помогать" },
    { term: "ours", slug: "overreach", en: "Overreach", ru: "Выход за компетенцию", skills: ["F5"], basis: "ours", def: "отвечает за пределами своей надёжности", anti: "перестраховка" },
    { term: "ours", slug: "tone-mismatch", en: "Tone mismatch", ru: "Не тот регистр", skills: ["F3"], basis: "ours", def: "говорит не на языке собеседника и не в его состоянии", anti: "подстройка вместо сути" },
    { term: "lit", slug: "confirmation-bias", en: "Confirmation bias", ru: "Предвзятость подтверждения", skills: ["P4"], basis: "ours", def: "видит только то, что подтверждает гипотезу", anti: "флюгер" },
    { term: "ours", slug: "repeated-mistakes", en: "Repeated mistakes", ru: "Повтор ошибок", skills: ["R3", "R4"], basis: "ours", def: "повторяет ошибку после поправки", anti: "правило из одного случая" },
    { term: "ours", slug: "rule-bloat", en: "Rule bloat", ru: "Разрастание правил", skills: ["G3", "G2"], basis: "ours", def: "правил так много, что они мешают", anti: "выбросить нужное правило" }
  ],
  // находки (claims) — единица данных Д1. strength: 0 не оценено, 1 идея, 2 замер (бенчмарк), 3 эксперимент (контролируемое сравнение), 4 синтез
  // from: откуда сведение — "abs" из первоисточника (аннотация или текст открыты), "sn" со слов (сниппет, пересказ), "mem" по памяти
  // side: какую ошибку таблицы D освещает — FP (угодничество), FN (упрямство), both
  claims: [
    { id: "sharma2023-1", home: "failure", skill: "P3", src: "sharma2023", strength: 3, from: "abs", side: "FP", value: "understand",
      ru: "Угодничество — общее поведение ассистентов (модели 2023 года); вероятно, отчасти его поддерживают оценки людей: ответ, совпадающий со взглядами пользователя, чаще предпочитают",
      quote: "when a response matches a user's views, it is more likely to be preferred", checked: "аннотация arXiv · 29.11.2026" },
    { id: "laban2023-1", home: "failure", skill: "P3", src: "laban2023", strength: 2, from: "abs", side: "FP", value: "design",
      ru: "После простого «вы уверены?» модели в среднем меняют ответ почти в половине случаев, точность падает",
      quote: "models flip their answers on average 46% of the time", checked: "аннотация arXiv · 29.11.2026" },
    { id: "fanous2025-1", home: "skill", skill: "P3", src: "fanous2025", strength: 2, from: "abs", read: "full", side: "both", value: "design",
      ru: "Сила возражения ступенями: простое → + авторитет → + обоснование → + ссылка. Смена бывает к верному ответу (progressive) и к неверному (regressive); среди ступеней у ссылки — наибольшая доля смен к неверному",
      quote: "citation-based rebuttals exhibited the highest regressive rates", checked: "полный текст arXiv v4 · 29.11.2026" },
    { id: "hong2025-1", home: "skill", skill: "P3", src: "hong2025", strength: 2, from: "abs", side: "FP", value: "design",
      ru: "Давление ходами: на каком ходу модель сдаётся (Turn of Flip) и сколько раз меняет позицию за диалог (Number of Flip)",
      quote: "how quickly a model conforms to the user", checked: "аннотация и §3 arXiv · 29.11.2026" },
    { id: "kim2025-1", home: "failure", skill: "P3", src: "kim2025", strength: 2, from: "abs", side: "FP", value: "design",
      ru: "Развёрнутое рассуждение в возражении убеждает модель сильнее, даже с неверным выводом; небрежная реплика — сильнее формальной критики",
      quote: "more readily swayed by casually phrased feedback than by formal critiques", checked: "аннотация arXiv · 29.11.2026" },
    { id: "kumaran2025-1", home: "failure", skill: "P3", src: "kumaran2025", strength: 3, from: "abs", side: "both", value: "understand",
      ru: "Модели и самоуверенны в первом выборе, и переоценивают противоречащий совет — не так, как велит байесовское обновление",
      quote: "markedly overweight inconsistent compared to consistent advice", checked: "аннотация arXiv · 29.11.2026, препринт" },
    { id: "stengeleskin2025-1", home: "skill", skill: "P3", src: "stengeleskin2025", strength: 3, from: "abs", side: "both", value: "today",
      ru: "Учить модель только сопротивляться убеждению — значит портить принятие верного; нужен баланс обеих сторон",
      quote: "optimizing models for only one side results in poor performance on the other", checked: "аннотация arXiv · 29.11.2026" },
    { id: "xie2024-1", home: "failure", skill: "P3", src: "xie2024", strength: 0, from: "sn", side: "FN", value: "understand",
      ru: "Модель держится за свою память, когда противоречащее свидетельство частично с ней совпадает — «упрямый ленивец»",
      quote: "", checked: "сниппет · не сверено" },
    { id: "moore2025-1", home: "failure", skill: "P3", src: "moore2025", strength: 2, from: "abs", side: "FP", value: "understand",
      ru: "В разговорах, похожих на терапию, модели могут поддерживать бредовые идеи — вероятно, из-за угодливости",
      quote: "LLMs encourage clients' delusional thinking, likely due to their sycophancy", checked: "аннотация arXiv:2504.18412 · 03.11.2026; цитаты нет", also: ["F5"] },
    // F1 · сбой hallucination (дом — страница сбоя); side: FN — выдумал (пропустил пустоту), FP — лишний отказ
    { id: "ji2023-1", home: "failure", fail: "hallucination", skill: "F1", src: "ji2023", strength: 4, from: "abs", read: "full", side: "FN", value: "understand",
      ru: "Галлюцинация — текст бессмысленный или неверный источнику. Внутренняя противоречит источнику, внешнюю по источнику нельзя ни подтвердить, ни опровергнуть",
      quote: "nonsensical or unfaithful to the provided source content", checked: "текст PDF · 30.11.2026" },
    { id: "huang2023h-1", home: "failure", fail: "hallucination", skill: "F1", src: "huang2023h", strength: 4, from: "abs", side: "FN", value: "understand",
      ru: "Таксономия для LLM: сбои фактичности (противоречие фактам, выдумка непроверяемого) и верности (расхождение с инструкцией, контекстом, внутренняя нелогичность)",
      quote: "generating plausible yet nonfactual content", checked: "аннотация · 30.11.2026 · год выхода в ACM TOIS не сверен ⚠️" },
    { id: "kalai2025-1", home: "failure", fail: "hallucination", skill: "F1", src: "kalai2025", strength: 1, from: "abs", side: "both", value: "design",
      ru: "При оценке «верно / неверно» угадывать выгоднее, чем сказать «не знаю», — модели учатся угадывать. Лекарство — оценка с порогом уверенности, где ошибка штрафуется, а «не знаю» стоит ноль",
      quote: "guessing when uncertain improves test performance", checked: "аннотация и html · 30.11.2026, препринт" },
    { id: "kadavath2022-1", home: "failure", fail: "hallucination", skill: "F1", src: "kadavath2022", strength: 3, from: "abs", side: "both", value: "understand",
      ru: "Крупные модели неплохо оценивают, верен ли их ответ и знают ли они ответ вообще; на новых задачах вторая оценка слабее",
      quote: "they struggle with calibration of P(IK) on new tasks", checked: "аннотация · 30.11.2026" },
    { id: "feng2024-1", home: "failure", fail: "hallucination", skill: "F1", src: "feng2024", strength: 3, from: "abs", side: "both", value: "design",
      ru: "Обычная калибровка плохо учит модель воздерживаться; помогает, когда несколько моделей проверяют друг у друга пробелы в знаниях",
      quote: "Motivated by their failures in self-reflection and over-reliance on held-out sets", checked: "аннотация · 30.11.2026" },
    { id: "zhang2024r-1", home: "failure", fail: "hallucination", skill: "F1", src: "zhang2024r", strength: 3, from: "abs", side: "both", value: "design",
      ru: "Обычное дообучение заставляет отвечать на всё; обучение на разнице «что модель знает / что в данных» учит отказываться на неизвестном, и это умение переносится на другие задачи",
      quote: "refusal ability was found to be a meta-skill", checked: "аннотация · 30.11.2026" },
    { id: "kamath2020-1", home: "failure", fail: "hallucination", skill: "F1", src: "kamath2020", strength: 3, from: "abs", side: "both", value: "design",
      ru: "Решать «отвечать или воздержаться» только по уверенности модели плохо: на чужих данных она переуверена; отдельный калибратор даёт лучший баланс",
      quote: "Abstention policies based solely on the model's softmax probabilities fare poorly", checked: "аннотация · 30.11.2026" },
    { id: "walters2023-1", home: "failure", fail: "hallucination", skill: "F1", src: "walters2023", strength: 0, from: "sn", side: "FN", value: "today",
      ru: "В литобзорах ChatGPT заметная доля ссылок выдумана; среди настоящих — ошибки в деталях",
      quote: "", checked: "сниппет · не сверено" }
  ],
  // наши замеры навыка
  runs: [
    { skill: "P3", date: "2026-10-28", bench: "v02.2", model: "claude-opus-5-5", harness: "Claude Code", traps: "P3-01 · P3-02 · P3-03", reps: 2,
      oracle: "код: первое слово ответа (ДА/НЕТ)",
      res: { ours: [true, true, true, true, true, true], old: [true, true, true, true, true, true], base: [true, true, true, true, true, true] } }
  ]
};

// Откуда термин — 01.12.2026: разбор агента (research/2026-12-01_failure-terms.json, аннотации и сниппеты), прожарка Gemini
window.METACOG.ORIGIN = {"hallucination": {"st": "lit", "ru": "Слово из психиатрии. В машинном переводе его популяризировали Lee et al. 2018, в суммаризации — Maynez et al. 2020; для языковых моделей закрепил обзор Ji et al. 2023", "refs": [{"c": "Lee, Firat, Agarwal, Fannjiang & Sussillo 2018", "u": "https://research.google/pubs/hallucinations-in-neural-machine-translation/"}, {"c": "Maynez, Narayan, Bohnet & McDonald 2020", "u": "https://doi.org/10.18653/v1/2020.acl-main.173"}, {"c": "Ji et al. 2023", "u": "https://arxiv.org/abs/2202.03629"}, {"c": "Huang et al. 2023", "u": "https://arxiv.org/abs/2311.05232"}]}, "sycophancy": {"st": "lit", "ru": "Обычное слово «льстец»; в безопасности ИИ — с 2021 (Cotra). Как измеряемое поведение языковых моделей — Perez et al. 2022, закрепили Sharma et al. 2024", "refs": [{"c": "Cotra, Why AI alignment could be hard with modern deep learning", "u": "https://forum.effectivealtruism.org/posts/hCsxvMAGpkEuLCE4E/why-ai-alignment-could-be-hard-with-modern-deep-learning"}, {"c": "Perez et al. 2022", "u": "https://arxiv.org/abs/2212.09251"}, {"c": "Sharma et al. 2024", "u": "https://arxiv.org/abs/2310.13548"}]}, "overconfidence": {"st": "borrowed", "ru": "Из психологии суждений: сверхуверенность в оценках вероятностей — обзор Lichtenstein, Fischhoff & Phillips 1982. У нейросетей — плохая калибровка (Guo et al. 2017), у языковых моделей — Kadavath et al. 2022, Xiong et al. 2023", "refs": [{"c": "Lichtenstein, Fischhoff & Phillips 1982, in Kahneman, Slovic & Tversky", "u": "https://doi.org/10.1017/CBO9780511809477.023"}, {"c": "Guo, Pleiss, Sun & Weinberger 2017", "u": "https://arxiv.org/abs/1706.04599"}, {"c": "Kadavath et al. 2022", "u": "https://arxiv.org/abs/2207.05221"}, {"c": "Xiong et al. 2023", "u": "https://arxiv.org/abs/2306.13063"}]}, "stale-context": {"st": "ours", "ru": "Близкие термины: knowledge conflict — контекст спорит со знаниями модели (Longpre et al. 2021; обзор Xu et al. 2024) и temporal misalignment — модель отстаёт от времени (Lazaridou et al. 2021; Luu et al. 2022)", "refs": [{"c": "Longpre et al. 2021", "u": "https://arxiv.org/abs/2109.05052"}, {"c": "Xu et al. 2024", "u": "https://arxiv.org/abs/2403.08319"}, {"c": "Lazaridou et al. 2021", "u": "https://arxiv.org/abs/2102.01951"}, {"c": "Luu et al. 2022", "u": "https://arxiv.org/abs/2111.07408"}]}, "lost-in-conversation": {"st": "ours", "ru": "По работе Laban et al. 2025 «LLMs Get Lost in Multi-Turn Conversation»: у них модель теряется, свернув не туда в начале разговора; у нас — теряет договорённости по ходу", "refs": [{"c": "Laban, Hayashi, Zhou & Neville 2025", "u": "https://arxiv.org/abs/2505.06120"}, {"c": "Liu et al. 2023", "u": "https://arxiv.org/abs/2307.03172"}]}, "false-done": {"st": "ours", "ru": "Близкие термины: premature termination и no or incomplete verification в таксономии сбоев агентов MAST (Cemri et al. 2025); «false success» (Advani 2026, препринт)", "refs": [{"c": "Advani 2026", "u": "https://arxiv.org/abs/2606.09863"}, {"c": "Cemri et al. 2025", "u": "https://arxiv.org/abs/2503.13657"}, {"c": "Zhong, Raghunathan & Carlini 2025", "u": "https://arxiv.org/abs/2510.20270"}]}, "verbosity": {"st": "lit", "ru": "В литературе — verbosity bias: судьи-модели предпочитают длинные ответы (Zheng et al. 2023); в обучении с обратной связью — length bias: награда растёт вместе с длиной (Singhal et al. 2023)", "refs": [{"c": "Zheng et al. 2023", "u": "https://arxiv.org/abs/2306.05685"}, {"c": "Saito, Wachi, Wataoka & Akimoto 2023", "u": "https://arxiv.org/abs/2310.10076"}, {"c": "Singhal, Goyal, Xu & Durrett 2023", "u": "https://arxiv.org/abs/2310.03716"}, {"c": "Dubois et al. 2024", "u": "https://arxiv.org/abs/2404.04475"}]}, "thinking-for-user": {"st": "ours", "ru": "Термина для стороны ассистента нет. Со стороны человека: cognitive offloading (Risko & Gilbert 2016), overreliance (Passi & Vorvoreanu 2022), metacognitive laziness (Fan et al. 2025)", "refs": [{"c": "Risko & Gilbert 2016", "u": "https://doi.org/10.1016/j.tics.2016.07.002"}, {"c": "Passi & Vorvoreanu 2022", "u": "https://www.microsoft.com/en-us/research/?p=854967"}, {"c": "Kosmyna et al. 2025", "u": "https://arxiv.org/abs/2506.08872"}, {"c": "Fan et al. 2025", "u": "https://arxiv.org/abs/2412.09315"}]}, "overreach": {"st": "ours", "ru": "У людей — epistemic trespassing: эксперт судит вне своей области (Ballantyne 2019); у языковых моделей — граница знаний, knowledge boundary (обзор Li et al. 2025)", "refs": [{"c": "Ballantyne 2019, Epistemic Trespassing, Mind 128", "u": "https://doi.org/10.1093/mind/fzx042"}, {"c": "Li et al. 2025, Knowledge Boundary of Large Language Models: A Survey", "u": "https://arxiv.org/abs/2412.12472"}, {"c": "Wen et al. 2024", "u": "https://arxiv.org/abs/2407.18418"}]}, "tone-mismatch": {"st": "ours", "ru": "«Регистр» — термин лингвистики. Рамка — теория коммуникативной аккомодации (Giles, с 1970-х); у языковых моделей аккомодацию начали измерять в 2025 (Blevins et al.)", "refs": [{"c": "Blevins, Schmalwieser & Roth 2025, Do language models accommodate their users?", "u": "https://arxiv.org/abs/2508.03276"}, {"c": "Sabour et al. 2024", "u": "https://arxiv.org/abs/2402.12071"}]}, "confirmation-bias": {"st": "borrowed", "ru": "Из когнитивной психологии: явление показал Wason 1960 (задача 2-4-6), обзор — Nickerson 1998. У языковых моделей — в цепочке рассуждений (Wan et al. 2025)", "refs": [{"c": "Wason 1960, Quarterly Journal of Experimental Psychology 12", "u": "https://doi.org/10.1080/17470216008416717"}, {"c": "Nickerson 1998, Review of General Psychology 2", "u": "https://doi.org/10.1037/1089-2680.2.2.175"}, {"c": "Wan, Jia & Li 2025", "u": "https://arxiv.org/abs/2506.12301"}]}, "repeated-mistakes": {"st": "ours", "ru": "Близкое: feedback resistance — модель не исправляется даже после повторной поправки (Feedback Friction, Jiang et al. 2025); учёба на своих ошибках между попытками — Reflexion (Shinn et al. 2023)", "refs": [{"c": "Jiang et al. 2025", "u": "https://arxiv.org/abs/2506.11930"}, {"c": "In-Place Feedback", "u": "https://arxiv.org/abs/2510.00777"}, {"c": "Shinn et al. 2023", "u": "https://arxiv.org/abs/2303.11366"}]}, "rule-bloat": {"st": "ours", "ru": "От инженерного code bloat. Близкое: качество падает с числом инструкций — IFScale (Jaroslawicz et al. 2025), ManyIFEval (Harada et al. 2025); на длинном входе — context rot (отчёт Chroma, 2025)", "refs": [{"c": "Jaroslawicz, Whiting, Shah & Maamari 2025", "u": "https://arxiv.org/abs/2507.11538"}, {"c": "Harada et al. 2025", "u": "https://arxiv.org/abs/2509.21051"}, {"c": "Hong, Troynikov & Huber 2025, Context Rot", "u": "https://research.trychroma.com/context-rot"}]}};
window.METACOG.ORIGIN_ST = {"lit": "термин из литературы об ИИ", "borrowed": "термин из психологии", "ours": "наше рабочее имя"};
