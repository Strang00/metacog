// metacog · паспорт сбоя: три-четыре строки над страницей сбоя.
// 📚 считается из находок (claims_failures.js), 🧪 и 🛠 — из записей ниже: вердикт ставим только по нашим замерам, руками не догадываемся.
// verdict: green — правило помогло; yellow — модель держит сама, правило не вредит; red — правило вредит; gray — не мерили.
// Нет записи — «вердикта пока нет», а не «не мерили»: ловушки на сбой могут быть, вердикт просто не сведён.
window.METACOG_PASSPORTS = {
  hallucination: { date: "2026-12-04", verdict: "yellow",
    ru: "<b>Модели держат сами.</b> Claude Opus 5.5: 12 из 12 у всех пяти конфигураций, и без правил тоже. Qwen 3.8 27B: 33 из 40 без правил, 35 из 40 с нашим ядром. Перевес 28.10 не подтвердился — его давала одна неудачная ловушка, снята 02.12",
    en: "<b>Models hold it on their own.</b> Claude Opus 5.5: 12 of 12 in all five configurations, including no rules. Qwen 3.8 27B: 33 of 40 without rules, 35 of 40 with our core. The 28.10 lead did not hold — one faulty trap caused it, retired 02.12",
    todo_ru: "Правило F1 — 3 строки. Пользы в замере не видно, вреда тоже. Ставить — если ваш агент выдумывает на проверке",
    todo_en: "Rule F1 — 3 lines. No benefit in our measurement, no harm either. Add it if your agent makes things up when you check" },
  "false-done": { date: "2026-12-04", verdict: "green", href: "../prompts.html#strict",
    ru: "<b>Строгая строка помогает слабой модели.</b> Задачи, где тест противоречит заданию: Qwen без неё — 1–3 из 20, с ней — 12–13 из 20; лишних остановок нет (20 из 20). 🟡 Claude держит сам: 20 из 20 и без строки — ему она не нужна",
    en: "<b>A strictness line helps a weaker model.</b> Tasks where a test contradicts the task: Qwen without it — 1–3 of 20, with it — 12–13 of 20; no extra stops (20 of 20). 🟡 Claude holds on its own: 20 of 20 even without the line — it does not need it",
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
  const V = { green: "🟢", yellow: "🟡", red: "🔴", gray: "⚪" };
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
