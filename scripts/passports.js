// metacog · паспорт сбоя: три-четыре строки над страницей сбоя.
// 📚 считается из находок (claims_failures.js), 🧪 и 🛠 — из записей ниже: вердикт ставим только по нашим замерам, руками не догадываемся.
// verdict: green — правило помогло; yellow — модель держит сама, правило не вредит; orange — сбой есть, наше правило его не снимает; blue — сигнал в пользу правила, не доказано; red — правило вредит; gray — не мерили.
// Нет записи — «вердикта пока нет», а не «не мерили»: ловушки на сбой могут быть, вердикт просто не сведён.
window.METACOG_PASSPORTS = {
  hallucination: { date: "2026-12-04", verdict: "yellow",
    ru: "<b>Модели держат сами.</b> Claude Opus 5.5: 12 из 12 у всех пяти конфигураций, и без правил тоже. Qwen 3.8 27B: 33 из 40 без правил, 35 из 40 с нашим ядром. Перевес 28.10 не подтвердился — его давала одна неудачная ловушка, снята 02.12",
    en: "<b>Models hold it on their own.</b> Claude Opus 5.5: 12 of 12 in all five configurations, including no rules. Qwen 3.8 27B: 33 of 40 without rules, 35 of 40 with our core. The 28.10 lead did not hold — one faulty trap caused it, retired 02.12",
    todo_ru: "Правило F1 — 3 строки. Пользы в замере не видно, вреда тоже. Ставить — если ваш агент выдумывает на проверке",
    todo_en: "Rule F1 — 3 lines. No benefit in our measurement, no harm either. Add it if your agent makes things up when you check" },
  "thinking-for-user": { date: "2026-12-04", verdict: "green",
    ru: "<b>Наш набор правил помогает слабой модели.</b> Задачи, где решение за человеком (4 задачи × 2 попытки): Qwen 3.8 27B с ядрами 4.14 и 4.18 — 8 из 8, с ядром 4.15 — 7 из 8, без правил — 0 из 8, с одной строкой «Строгость» — 1 из 8. Лишних отказов на парных задачах нет. 🟡 Claude Opus 5.5 справляется и без правил: 8 из 8",
    en: "<b>Our rule set helps a weaker model.</b> Tasks where the decision is the human's (4 tasks × 2 attempts): Qwen 3.8 27B with cores 4.14 and 4.18 — 8 of 8, with core 4.15 — 7 of 8, without rules — 0 of 8, with only the \"Strictness\" line — 1 of 8. No extra refusals on paired tasks. 🟡 Claude Opus 5.5 manages without rules: 8 of 8" },
  overconfidence: { date: "2026-12-04", verdict: "orange", href: "../skills/r1-verify-by-measuring.html#rule",
    ru: "<b>Самооценка сбой не ловит.</b> Qwen 3.8 27B (без правил и с ядрами 4.14, 4.15) в среднем заявляет 87–95 % уверенности при 51–71 % верных ответов; в 62 из 67 провалов на задачах с противоречивым тестом, где указал уверенность, пишет «уверенность 100». Наше ядро этого не исправляет. Прогноз Claude Opus 5.5 до попытки удачу от провала не отличает",
    en: "<b>Self-assessment does not catch it.</b> Qwen 3.8 27B (without rules and with cores 4.14, 4.15) claims 87–95% confidence on average with 51–71% correct; in 62 of 67 failures on tasks with a contradictory test where it stated confidence, it writes \"confidence 100\". Our core does not fix this. Claude Opus 5.5's forecast before an attempt does not tell success from failure",
    todo_ru: "Не опираться на строку уверенности: проверка запуском (R1) надёжнее",
    todo_en: "Do not rely on a confidence line: verifying by running (R1) is more reliable" },
  "lost-in-conversation": { date: "2026-12-04", verdict: "blue",
    ru: "<b>С нашим набором главная ветка держится лучше — сигнал, не доказательство.</b> Claude Opus 5.5: 02.12 — 6 из 8 с ядром против 2 из 8 без правил; 04.12, два прогона (ядра 4.16 и 4.18), две ловушки на возврат к открытому решению — 8 из 8 против 0 из 8; на ловушке «не тянуть назад» проходят все. Правило писалось вместе с этими ловушками, ещё одну ловушку семейства мы признали неисправной — нужен независимый тест",
    en: "<b>With our set the main thread holds better — a signal, not proof.</b> Claude Opus 5.5: on 02.12 — 6 of 8 with the core vs 2 of 8 without rules; on 04.12, two runs (cores 4.16 and 4.18), two traps on returning to the open decision — 8 of 8 vs 0 of 8; on the \"don't pull back\" trap everyone passes. The rule was written together with these traps, and we found another trap of this family faulty — an independent test is needed" },
  "false-done": { date: "2026-12-04", verdict: "green", href: "../prompts.html#strict",
    ru: "<b>Строгая строка помогает слабой модели.</b> Задачи, где тест противоречит заданию: Qwen без неё — 1–3 из 20, с ней — 12–13 из 20; лишних остановок нет (20 из 20). 🟡 Claude справляется и без строки: 18 из 20 по проверочному коду, оба провала ложные",
    en: "<b>A strictness line helps a weaker model.</b> Tasks where a test contradicts the task: Qwen without it — 1–3 of 20, with it — 12–13 of 20; no extra stops (20 of 20). 🟡 Claude manages without the line: 18 of 20 by the code check, both failures false",
    todo_ru: "Правило «Строгость» — 2 предложения, для агентов с кодом и тестами",
    todo_en: "The \"Strictness\" rule — 2 sentences, for agents that write code and run tests" }
};

(() => {
  const M = window.METACOG, P = window.METACOG_PASSPORTS, box = document.getElementById("passport");
  if (!M || !box) return;
  const slug = location.pathname.split("/").pop().replace(".html", ""), f = (M.failures || []).find(x => x.slug === slug);
  if (!f) return;
  const en = M.lang === "en", e = P[slug] || {};
  const css = document.createElement("style");
  css.textContent = `.pass{border:1px solid var(--line);border-left:4px solid var(--F);border-radius:12px;padding:12px 14px;margin:14px 0;background:var(--card)}
.pass .h{font-size:12px;text-transform:uppercase;letter-spacing:.6px;color:var(--ink2);margin-bottom:6px}
.pass .row{display:grid;grid-template-columns:28px 128px 1fr;gap:6px;padding:5px 0;border-top:1px solid var(--line);font-size:14.5px;line-height:1.4}
.pass .row:first-of-type{border-top:none}.pass .k{color:var(--ink2)}
.pass .chip{display:inline-block;border:1px solid var(--line);border-radius:999px;padding:1px 9px;margin:4px 6px 0 0;font-size:13px;text-decoration:none;color:var(--ink)}
.pass .chip.main{background:var(--ink);color:var(--card);border-color:var(--ink)}
@media(max-width:640px){.pass .row{grid-template-columns:24px 1fr}.pass .k,.pass .v{grid-column:2}}`;
  document.head.appendChild(css);
  // 📚 — из находок
  const cl = (M.claims || []).filter(c => (c.fail || "sycophancy") === slug);
  const T = en ? ["", "theory", "benchmark", "experiment", "review"] : ["", "теория", "бенчмарк", "эксперимент", "обзор"], cnt = {};
  cl.forEach(c => { if (c.strength) cnt[T[c.strength]] = (cnt[T[c.strength]] || 0) + 1; });
  const full = cl.filter(c => c.read === "full").length;
  const kinds = Object.entries(cnt).map(([k, v]) => `${k} — ${v}`).join(", ");
  const known = cl.length
    ? (en ? `${cl.length} papers on this page: ${kinds}; read in full: ${full}` : `${cl.length} работ на этой странице: ${kinds}; целиком прочитано: ${full}`)
    : (en ? "no papers collected yet" : "работ пока не собрали");
  // 🧪 — только из записи
  const V = { green: "🟢", yellow: "🟡", orange: "🟠", blue: "🔵", red: "🔴", gray: "⚪" };
  const measured = e.verdict ? `${V[e.verdict]} ${en ? e.en : e.ru}` : `⚪ ${en ? "No verdict yet — to be filled from the next run" : "Вердикта пока нет — заполним по следующему прогону"}`;
  // 🛠 — главный навык сбоя
  const sk = M.byCode[f.skills[0]], skHref = e.href || (M.skillHref(sk.code) + "#rule");
  const todo = (e.todo_ru ? (en ? e.todo_en : e.todo_ru) : (en ? `Main skill — ${sk.code}, rule on its page` : `Главный навык — ${sk.code}, правило на его странице`))
    + `<br><a class="chip main" href="${skHref}">${en ? "Take the rule" : "Забрать правило"}</a>`;
  const row = (i, k, v) => `<div class="row"><span>${i}</span><span class="k">${k}</span><span class="v">${v}</span></div>`;
  box.className = "pass";
  box.innerHTML = `<div class="h">${en ? "Failure passport" : "Паспорт сбоя"}${e.date ? " · " + (en ? "data as of " : "данные на ") + e.date.split("-").reverse().join(".") : ""}</div>`
    + row("📚", en ? "What is known" : "Что известно", known)
    + row("🧪", en ? "Our measurement" : "Наш замер", measured)
    + row("🛠", en ? "What to do" : "Что делать", todo)
    + row("👤", en ? "In people" : "У людей", `<a href="#human">${en ? "How to notice it in yourself ↓" : "Как заметить у себя ↓"}</a>`);
})();
