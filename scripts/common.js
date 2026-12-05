// metacog · прототип v01 · общие помощники
(function () {
  const M = window.METACOG;
  // корень сайта — по адресу этого скрипта (scripts/common.js); страницы разделов: skills/<slug>.html, failures/<slug>.html
  M.base = (() => { const s = document.currentScript && document.currentScript.src; return s ? s.replace(/scripts\/common\.js(\?.*)?$/, "") : ""; })();
  M.u = p => M.base + p;
  M.key = h => { let p = new URL(h, location.href).href.split(/[?#]/)[0]; if (M.base && p.startsWith(M.base)) p = p.slice(M.base.length); if (p === "" || p.endsWith("/")) p += "index.html"; else if (!/\.[a-z]+$/.test(p)) p += ".html"; return p; };  // Pages отдаёт и …/about без .html
  M.here = M.key(location.href);
  const NS = "http://www.w3.org/2000/svg";
  // язык: EN по умолчанию; ?lang=ru|en в адресе — главнее, выбор запоминается.
  // Перевод — словарь i18n_en.js: ключ — текст блока, где вложенные элементы заменены метками <0>…</0>, <1/>;
  // так перевод не ломает ссылки, бейджи и обработчики. Проверка покрытия — tools/i18n_check.py
  M.lang = (() => { const q = new URLSearchParams(location.search).get("lang");
    if (q === "ru" || q === "en") { try { localStorage.setItem("metacog-lang", q); } catch (e) {} return q; }
    try { return localStorage.getItem("metacog-lang") || "en"; } catch (e) { return "en"; } })();
  document.documentElement.lang = M.lang; document.documentElement.classList.toggle("en", M.lang === "en");
  M.UI = {};
  M.t = ru => ru;
  M.setLang = l => { try { localStorage.setItem("metacog-lang", l); } catch (e) {} const u = new URL(location.href); u.searchParams.set("lang", l); location.href = u.href; };
  const CYR = /[А-Яа-яЁё]/, INL = new Set("A B STRONG I EM SPAN CODE SMALL SUP SUB ABBR MARK U S Q CITE KBD TIME DFN VAR SAMP BDI BDO WBR BR DEL INS TSPAN LABEL".split(" "));
  const isInl = el => INL.has(el.tagName.toUpperCase());
  const noTr = el => el.closest && el.closest('[translate="no"],script,style,noscript');
  const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), unesc = t => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const ser = (node, els, pre) => { let s = ""; for (const c of node.childNodes) {
      if (c.nodeType === 3) s += esc(pre ? c.data : c.data.replace(/\s+/g, " "));
      else if (c.nodeType === 1) { const k = els.length; els.push(c);
        s += isInl(c) && c.getAttribute("translate") !== "no" && CYR.test(c.textContent) ? `<${k}>${ser(c, els, pre)}</${k}>` : `<${k}/>`; } } return s; };
  const unitOf = n => { let e = n.parentElement; while (e && isInl(e) && e.parentElement && e.parentElement !== document.body) e = e.parentElement; return e; };
  M.i18nKey = unit => { const els = [], pre = !!unit.closest("pre"), raw = ser(unit, els, pre); return { key: pre ? raw : raw.trim(), els, raw, pre }; };
  M.i18nUnits = root => { const out = new Set(); if (!root) return out;
    if (root.nodeType === 3) { if (CYR.test(root.data) && root.parentElement && !noTr(root.parentElement)) out.add(unitOf(root)); return out; }
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n = root.nodeType === 1 ? null : root;
    while ((n = w.nextNode())) if (CYR.test(n.data) && n.parentElement && !noTr(n.parentElement)) { const u = unitOf(n); if (u) out.add(u); }
    return out; };
  M.D = null; M.i18nMiss = new Set(); M.i18nHit = new Set();
  const build = (unit, tmpl, els, lead, trail) => { const re = /<(\d+)\/>|<(\d+)>|<\/(\d+)>|[^<]+/g, st = [[unit, []]]; let m;
    while ((m = re.exec(tmpl))) { const top = st[st.length - 1][1];
      if (m[1] !== undefined) top.push(els[+m[1]]); else if (m[2] !== undefined) st.push([els[+m[2]], []]);
      else if (m[3] !== undefined) { const [el, kids] = st.pop(); el.replaceChildren(...kids); st[st.length - 1][1].push(el); }
      else top.push(document.createTextNode(unesc(m[0]))); }
    const kids = st[0][1]; if (lead) kids.unshift(document.createTextNode(" ")); if (trail) kids.push(document.createTextNode(" ")); unit.replaceChildren(...kids); };
  const ATTRS = ["title", "aria-label", "placeholder", "alt"];
  M.tr = root => { if (!M.D || !root) return;
    M.i18nUnits(root).forEach(u => { if (!u.isConnected) return; const { key, els, raw, pre } = M.i18nKey(u); const v = M.D[key];
      if (v === undefined) { M.i18nMiss.add(key); return; } M.i18nHit.add(key); build(u, v, els, !pre && /^\s/.test(raw), !pre && /\s$/.test(raw)); });
    if (root.querySelectorAll) [root, ...root.querySelectorAll(ATTRS.map(a => `[${a}]`).join(","))].forEach(el => { if (!el.getAttribute) return; ATTRS.forEach(a => { const v = el.getAttribute(a); if (v && CYR.test(v)) { const t = M.D[v.trim()]; if (t !== undefined) { M.i18nHit.add(v.trim()); el.setAttribute(a, t); } else M.i18nMiss.add(v.trim()); } }); }); };
  M.applyLang = () => {};
  if (M.lang === "en") {
    document.documentElement.classList.add("i18n-wait"); setTimeout(() => document.documentElement.classList.remove("i18n-wait"), 2500);
    let dom = false, dict = false; const go = () => { if (!dom || !dict) return; M.autoBadge(); M.tr(document.body);
      if (CYR.test(document.title)) { const t = M.D[document.title.trim()]; if (t) { M.i18nHit.add(document.title.trim()); document.title = t; } else M.i18nMiss.add(document.title.trim()); }
      document.documentElement.classList.remove("i18n-wait"); document.dispatchEvent(new Event("metacog:i18n"));
      let q = new Set(), sched = false; new MutationObserver(ms => { ms.forEach(m => { if (m.type === "characterData") q.add(m.target); else m.addedNodes.forEach(n => q.add(n)); if (m.type === "attributes") q.add(m.target); });
        if (!sched) { sched = true; queueMicrotask(() => { sched = false; const qq = q; q = new Set(); qq.forEach(n => { if (n.isConnected) M.tr(n.nodeType === 3 ? n.parentElement : n); }); }); } })
        .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }); };
    const sc = document.createElement("script"); sc.src = M.u("scripts/i18n_en.js?v=20261205b"); sc.onload = () => { M.D = window.METACOG_EN || {}; dict = true; go(); }; sc.onerror = () => { M.D = {}; dict = true; go(); };
    document.head.appendChild(sc);
    document.addEventListener("DOMContentLoaded", () => setTimeout(() => { dom = true; go(); }, 0));
  }
  M.byCode = Object.fromEntries(M.skills.map(s => [s.code, s]));
  M.css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  M.gcol = g => M.css("--" + g) || M.groups[g].color;
  M.el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  // страница навыка: в v01 есть только P3
  M.SKILLPAGE = {};
  (window.METACOG.skills || []).forEach(s => { if (!M.SKILLPAGE[s.code]) M.SKILLPAGE[s.code] = M.u("skills/" + s.slug + ".html"); });
  M.skillHref = (code, anchor) => M.SKILLPAGE[code] ? M.SKILLPAGE[code] + (anchor ? "#" + anchor : "") : null;
  M.FAILPAGE = {}; (M.failures || []).forEach(f => M.FAILPAGE[f.slug] = M.u("failures/" + f.slug + ".html"));
  M.bySlug = Object.fromEntries((M.failures || []).map(f => [f.slug, f]));
  M.failHref = slug => M.FAILPAGE[slug] || null;
  M.go = (href, ev, html) => { if (href) location.href = href; else if (ev && html) M.tip(html, ev); else M.flash("Страница этого навыка — в следующих версиях"); };
  // подсказка
  const tip = document.createElement("div"); tip.className = "tip"; document.addEventListener("DOMContentLoaded", () => document.body.appendChild(tip));
  M.tip = (html, ev) => { tip.innerHTML = html; tip.style.opacity = 1; M.moveTip(ev); };
  M.moveTip = ev => { const w = tip.offsetWidth || 340, x = Math.max(8, Math.min(ev.clientX + 14, innerWidth - w - 8)), y = Math.max(8, Math.min(ev.clientY + 14, innerHeight - (tip.offsetHeight || 160) - 8)); tip.style.left = x + "px"; tip.style.top = y + "px"; };
  M.hideTip = () => { tip.style.opacity = 0; };
  // телефон: первое касание — подсказка, второе — переход (наведения на тач-экране нет)
  M.touch = matchMedia("(hover: none)").matches; let armed = null;
  const _tip = M.tip; M.tip = (html, ev) => { M._tipEl = ev && ev.currentTarget && ev.currentTarget.nodeType === 1 ? ev.currentTarget : (ev && ev.target); _tip(html, ev); };
  if (M.touch) document.addEventListener("click", ev => {
    const t = M._tipEl; if (t && t.contains(ev.target) && armed !== t && tip.style.opacity === "1") {
      ev.preventDefault(); ev.stopPropagation(); armed = t;
      if (t.matches("a,[role=link],g") ) tip.insertAdjacentHTML("beforeend", `<div class="small muted tapmore">нажмите ещё раз — откроется страница</div>`);
      M.moveTip(ev); return; }
    if (!t || !t.contains(ev.target)) { armed = null; M.hideTip(); } }, true);
  M.flash = msg => { tip.innerHTML = msg; tip.style.opacity = 1; tip.style.left = "50%"; tip.style.top = "20px"; tip.style.transform = "translateX(-50%)"; setTimeout(() => { tip.style.opacity = 0; tip.style.transform = ""; }, 1800); };
  M.badge = s => `<span class="badge" style="background:${M.gcol(s.group)}">${s.code}</span>`;
  M.benchText = s => {
    const b = s.bench;
    if (!b) return "в нашем замере не проверяли";
    if (b === "=") return "в нашем замере справились и metacog-core 4.6–4.7, и чистый Claude Code";
    return `наш замер: metacog-core 4.6–4.7 — ${b.ours[0]} из ${b.ours[1]}, чистый Claude Code — ${b.base[0]} из ${b.base[1]}${b.note ? " · " + b.note : ""}`;
  };
  M.REL = { agent: "🤖 агент", llm: "💬 LLM", human: "🧠 человек", pair: "🤝 пара" };
  M.relCol = r => M.css("--" + r);
  // позиции навыков по кругу: группы F→P→R→G по часовой от верха, зазор между группами
  M.ringAngles = (gapSteps = 1) => {
    const order = ["F", "P", "R", "G"], list = [];
    order.forEach(g => M.skills.filter(s => s.group === g).forEach(s => list.push(s)));
    const slots = list.length + order.length * gapSteps, step = 2 * Math.PI / slots, out = {};
    let i = gapSteps / 2;
    order.forEach(g => { list.filter(s => s.group === g).forEach(s => { out[s.code] = -Math.PI / 2 + i * step; i++; }); i += gapSteps; });
    return out;
  };
  // дуги групп по самому кольцу + подписи групп внутри круга
  M.drawGroups = (svg, C, R, ang, labelR) => {
    ["F", "P", "R", "G"].forEach(g => {
      const cs = M.skills.filter(s => s.group === g).map(s => ang[s.code]), a0 = Math.min(...cs) - .1, a1 = Math.max(...cs) + .1;
      const p = a => [C + R * Math.cos(a), C + R * Math.sin(a)], [x0, y0] = p(a0), [x1, y1] = p(a1);
      M.el("path", { d: `M${x0},${y0} A${R},${R} 0 0 1 ${x1},${y1}`, fill: "none", stroke: M.gcol(g), "stroke-width": 5, "stroke-linecap": "round", opacity: .55 }, svg);
      if (!labelR) return;
      const am = (a0 + a1) / 2, t = M.el("text", { x: C + labelR * Math.cos(am), y: C + labelR * Math.sin(am), "text-anchor": "middle", "dominant-baseline": "middle", "font-size": 15, "font-weight": 600, fill: M.gcol(g), opacity: .9 }, svg);
      t.textContent = g + " · " + M.groups[g].ru;
    });
  };
  // v02 · общая навигация: шапка сайта, меню на телефоне, оглавление-липучка, «наверх»
  M.PAGES = [
    { href: M.u("failures/index.html"), ru: "Сбои", match: h => /^failures\//.test(h) },
    { href: M.u("skills/index.html"), ru: "Навыки", match: h => /^skills\//.test(h) },
    { href: M.u("prompts.html"), ru: "Промпты" },
    { href: M.u("bench.html"), ru: "Замеры" },
    { href: M.u("about.html"), ru: "О проекте", match: h => /^(about|metacognition|sources|changes)\.html/.test(h) }
  ];
  // вкладки внутри раздела — одна навигация на раздел
  M.TABS = {
    skills: [[M.u("skills/index.html"), "Список"], [M.u("skills/wheel.html"), "Колесо"], [M.u("skills/coverage.html"), "Покрытие"]],
    fails: [[M.u("failures/index.html"), "Список"], [M.u("failures/map.html"), "Связи"], [M.u("failures/rings.html"), "Кольца"]],
    about: [[M.u("about.html"), "О проекте"], [M.u("metacognition.html"), "Что такое метапознание"], [M.u("sources.html"), "Источники"], [M.u("changes.html"), "Что нового"]]
  };
  // ссылки на навык и сбой — везде одинаково: ссылка + всплывашка
  M.skillTip = s => `${M.badge(s)} <b>${M.lang === "en" ? s.en : s.ru}</b>${M.lang === "en" ? "" : `<br><span class="muted">${s.en}</span>`}${M.failures.some(f => f.skills.includes(s.code)) ? "<br>ловит: " + M.failures.filter(f => f.skills.includes(s.code)).map(f => f.ru.toLowerCase()).join(", ") : ""}<br><span class="small muted">${M.t("клик — страница навыка")}</span>`;
  M.failTip = f => `${M.icon(f.slug, 26)} <b>${M.lang === "en" ? f.en : f.ru}</b>${M.lang === "en" ? "" : ` · <span class="muted">${f.en}</span>`}<br>${f.def || ""}${f.anti ? "<br><span class=\"muted\">антипод: " + f.anti + "</span>" : ""}<br>ловят: ${f.skills.map(c => M.byCode[c].code + " " + M.short(M.byCode[c])).join(", ")}<br><span class="small muted">${M.t("клик — страница сбоя")}</span>`;
  M.skLink = c => { const s = M.byCode[c]; return `<a class="badge" data-code="${c}" href="${M.skillHref(c)}" style="background:${M.gcol(s.group)};text-decoration:none">${c}</a>`; };
  M.failLink = (slug, px = 20) => { const f = M.bySlug[slug]; return `<a class="flink" data-fail="${slug}" href="${M.failHref(slug)}"><span class="ficon">${M.icon(slug, px)}</span>${f.term === "lit" ? f.ru : "<i>" + f.ru + "</i>"}</a>`; };
  // коды навыков в тексте — всегда бейдж-ссылка со всплывашкой (кроме ссылок, кнопок, кода, заголовка, svg)
  M.autoBadge = (root = document.body) => { const RE = /(^|[^\w\-–.\/])([FPRG][1-6])(?![\w\-])/g, todo = [];
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!/[FPRG][1-6]/.test(n.data)) continue; const el = n.parentElement;
      if (!el || el.closest('script,style,svg,a,button,.badge,.c,.tip,code,pre,.rule,[translate="no"],h1,.crumb,.stamp,summary,textarea,.tabs,.toc')) continue; RE.lastIndex = 0; if (RE.test(n.data)) todo.push(n); }
    todo.forEach(n => { const f = document.createDocumentFragment(); let last = 0; RE.lastIndex = 0; let m;
      while ((m = RE.exec(n.data))) { const c = m[2], s = M.byCode[c]; if (!s) continue; const at = m.index + m[1].length;
        f.appendChild(document.createTextNode(n.data.slice(last, at))); const a = document.createElement("a"); a.className = "badge"; a.dataset.code = c; a.href = M.skillHref(c); a.style.background = M.gcol(s.group); a.style.textDecoration = "none"; a.textContent = c; f.appendChild(a); last = at + c.length; }
      f.appendChild(document.createTextNode(n.data.slice(last))); n.replaceWith(f); }); M.enhance(root); };
  M.enhance = (root = document) => {
    root.querySelectorAll("[data-icon]").forEach(el => { if (!el.innerHTML.trim()) el.innerHTML = M.icon(el.dataset.icon, 24); });
    root.querySelectorAll("button[data-copy]").forEach(b => { if (b.dataset.enh) return; b.dataset.enh = 1; const en = M.lang === "en" || b.closest(".only-en");
      const ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>', OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"/></svg>';
      if (!b.textContent.trim()) b.innerHTML = ICO; const lab = en ? "Copy" : "Скопировать"; b.title = b.title || lab; b.setAttribute("aria-label", b.getAttribute("aria-label") || lab);
      b.addEventListener("click", () => { const t = document.getElementById(b.dataset.copy).innerText; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => { const was = b.innerHTML, icon = !b.textContent.trim(); if (icon) b.innerHTML = OK; else b.innerHTML = OK + (en ? " Copied" : " Скопировано"); b.classList.add("done"); M.flash(en ? "Copied" : "Скопировано"); setTimeout(() => { b.innerHTML = was; b.classList.remove("done"); }, 1600); }, () => { M.flash(en ? "Select the text and copy it" : "Выделите текст и скопируйте"); }); }); });
    root.querySelectorAll(".badge").forEach(b => { if (b.dataset.enh || b.closest(".tip")) return; const c = b.dataset.code || b.textContent.trim(), s = M.byCode[c]; if (!s) return; b.dataset.enh = 1; if (b.tagName === "A" && (b.getAttribute("href") || "#") === "#") b.setAttribute("href", M.skillHref(c));
      b.addEventListener("mousemove", ev => M.tip(M.skillTip(s), ev)); b.addEventListener("mouseleave", M.hideTip);
      if (!b.closest("a")) { b.style.cursor = "pointer"; b.setAttribute("role", "link"); b.tabIndex = 0; b.addEventListener("click", () => location.href = M.skillHref(c)); } });
    root.querySelectorAll("[data-fail]").forEach(a => { if (a.dataset.enh) return; const f = M.bySlug[a.dataset.fail]; if (!f) return; a.dataset.enh = 1;
      a.addEventListener("mousemove", ev => M.tip(M.failTip(f), ev)); a.addEventListener("mouseleave", M.hideTip); });
  };
  // Счётчик просмотров — GoatCounter (без cookies). Включается, когда задан код сайта и сайт открыт по http(s):
  // 1) завести сайт на goatcounter.com, 2) в настройках включить «Allow adding visitor counts on your website», 3) вписать код ниже.
  M.goat = "metacog";  // например "metacog" → https://metacog.goatcounter.com
  M.goatOn = () => !!M.goat && /^https?:$/.test(location.protocol);
  M.gcPath = p => p.replace(/[?#].*$/, "").replace(/(^|\/)([^/.]+)$/, "$1$2.html").replace(/index\.html$/, "");  // без ?lang=, …/x = …/x.html, …/index.html = …/: одна страница — один адрес
  M.views = path => fetch(`https://${M.goat}.goatcounter.com/counter/${encodeURIComponent(M.gcPath(path))}.json`).then(r => r.ok ? r.json() : null).then(j => j && j.count).catch(() => null);
  M.showViews = () => {
    if (!M.goatOn()) return;
    window.goatcounter = Object.assign(window.goatcounter || {}, { path: p => M.gcPath(p) });  // …/index.html и …/ — одна страница
    const s = document.createElement("script"); s.async = true; s.src = "//gc.zgo.at/count.js"; s.dataset.goatcounter = `https://${M.goat}.goatcounter.com/count`; document.head.appendChild(s);
    const lbl = document.querySelector(".kindlbl");  // на странице навыка или сбоя — число рядом с подписью типа
    if (lbl) M.views(location.pathname).then(n => { if (n) lbl.insertAdjacentHTML("beforeend", ` <span class="vw" title="просмотры">· 👁 ${n}</span>`); });
    [...document.querySelectorAll('table tr a')].filter(a => Object.values(M.SKILLPAGE).concat(Object.values(M.FAILPAGE)).includes(a.href.split('#')[0])).forEach(a => {  // в списках — столбик рядом для сравнения
      if (a.dataset.vw) return; a.dataset.vw = 1; const path = new URL(a.getAttribute("href"), location.href).pathname;
      M.views(path).then(n => { if (n) a.insertAdjacentHTML("afterend", ` <span class="vw" title="просмотры">👁 ${n}</span>`); }); });
  };
  // «Откуда термин» на странице сбоя — под шапкой
  M.showOrigin = () => {
    const kb = document.querySelector(".kindband.fail"), m = M.here.match(/^failures\/([a-z-]+)\.html$/);
    if (!kb || !m || !M.ORIGIN || !M.ORIGIN[m[1]] || document.getElementById("origin")) return;
    const o = M.ORIGIN[m[1]];
    kb.querySelectorAll(".tag").forEach(t => { if (/рабочее имя/.test(t.textContent)) t.remove(); });  // статус — в блоке ниже
    kb.insertAdjacentHTML("afterend", `<p class="small" id="origin"><span class="tag">${M.ORIGIN_ST[o.st]}</span> <b>Откуда термин.</b> ${o.ru}. <span class="muted">${o.refs.map(r => `<a href="${r.u}">${r.c}</a>`).join(" · ")}</span></p>`);
  };
  // одна шкала «откуда знаем» для всего сайта — те же слова, что в строке «Уверенность»:
  // прочитан текст → прочитана аннотация → со слов (сниппет, пересказ) → по памяти (не открывали)
  M.prov = c => c.from === "mem" ? "по памяти" : c.from === "sn" ? "со слов" : c.read === "full" ? "прочитан текст" : "прочитана аннотация";
  M.provCell = c => { const d = (c.checked || "").replace(/^(аннотация( и (html|§\d+))?( arXiv)?(:\S+)?|полный текст( arXiv v\d+)?|сниппет)\s*·?\s*/, "").trim();
    return `${M.prov(c)}${d ? `<br><span class="small muted">${d}</span>` : ""}`; };
  document.addEventListener("DOMContentLoaded", () => {
    const here = M.here;
    const item = p => p.plan ? `<span title="в плане">${M.t(p.ru)}</span>` : `<a href="${p.href}"${(p.match ? p.match(here) : M.key(p.href) === here) ? ' class="cur" aria-current="page"' : ""}>${M.t(p.ru)}</a>`;
    const top = document.querySelector(".top");
    // общий футер: копирайт и контакты автора
    const wr = document.querySelector(".wrap");
    const cp = `© 2026 Сергей Архипов · <a href="https://www.linkedin.com/in/s-arkhipov">LinkedIn</a> · <a href="https://t.me/strang3000">Телеграм @strang3000</a> · <a href="${M.u("about.html")}">О проекте</a>`;
    const ft = wr && wr.querySelector(":scope > .foot");
    // строкой после подвала страницы, а не внутри: иначе меняется ключ перевода подвала
    if (ft && !document.querySelector(".site-foot")) ft.insertAdjacentHTML("afterend", `<footer class="site-foot cp">${cp}</footer>`);
    else if (wr && !ft && !document.querySelector(".site-foot")) wr.insertAdjacentHTML("beforeend", `<footer class="site-foot">${cp}</footer>`);
    if (top) top.outerHTML = `<header class="site"><div class="row"><a class="brand" href="${M.u(location.protocol === "file:" ? "index.html" : "")}" style="display:inline-flex;align-items:center;gap:7px"><img class="logo" src="${M.u("img/logo.svg")}" alt="" width="30" height="26" style="display:block">metacog</a><span class="ver">${M.version}</span>
      <nav class="links" aria-label="Разделы сайта">${M.PAGES.map(item).join("")}</nav>
      <span class="langsw" role="group" aria-label="Language" translate="no"><a href="?lang=en"${M.lang === "en" ? ' class="on" aria-current="true"' : ""} onclick="METACOG.setLang('en');return false">EN</a><a href="?lang=ru"${M.lang === "ru" ? ' class="on" aria-current="true"' : ""} onclick="METACOG.setLang('ru');return false">RU</a></span>
      <details><summary>Меню ☰</summary><nav class="menu" aria-label="Разделы сайта">${M.PAGES.map(item).join("")}</nav></details></div></header>`;
    const tabsFor = document.body.dataset.tabs;
    if (tabsFor && M.TABS[tabsFor]) { const h1 = document.querySelector("h1");
      h1.insertAdjacentHTML("beforebegin", `<div class="tabs" role="tablist">${M.TABS[tabsFor].map(([h, t]) => `<a href="${h}"${M.key(h) === here ? ' class="on" aria-current="page"' : ""}>${t}</a>`).join("")}</div>`); }
    const openTo = id => { const el = id && document.getElementById(id); if (!el) return; let d = el.closest("details"); while (d) { d.open = true; d = d.parentElement.closest("details"); } if (el.tagName === "DETAILS") el.open = true; };
    // якоря не прятать под липкой шапкой и оглавлением: отступ прокрутки = их высота
    const pad = () => { const t = document.querySelector(".toc"), h = document.querySelector(".site"); const b = t ? (parseFloat(getComputedStyle(t).top) || 0) + t.offsetHeight : (h ? h.offsetHeight : 0); document.documentElement.style.scrollPaddingTop = (b + 10) + "px"; };
    pad(); addEventListener("resize", pad); addEventListener("load", pad);
    addEventListener("load", M.showViews);
    // ftab-labels: на телефоне у ячеек таблицы исследований — подписи столбцов (берём из шапки уже после перевода)
    addEventListener("load", () => setTimeout(() => document.querySelectorAll("table.ftab").forEach(t => { const hs = [...t.querySelectorAll("tr:first-child th")].map(h => h.innerText.trim());
      t.querySelectorAll("tr").forEach(r => [...r.children].forEach((td, i) => { if (td.tagName === "TD" && hs[i]) td.dataset.label = hs[i]; })); }), 400));
    M.showOrigin();
    openTo(location.hash.slice(1)); addEventListener("hashchange", () => openTo(location.hash.slice(1)));
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", () => openTo(a.getAttribute("href").slice(1))));
    if (document.querySelectorAll("details.more").length > 1) { const t = document.querySelector(".toc");
      if (t) { const btn = document.createElement("a"); btn.href = "#"; btn.textContent = "раскрыть всё"; btn.className = "all";
        btn.onclick = ev => { ev.preventDefault(); const all = [...document.querySelectorAll("details.more")], open = all.some(d => !d.open); all.forEach(d => d.open = open); btn.textContent = open ? "свернуть всё" : "раскрыть всё"; }; t.appendChild(btn); } }
    { const t0 = document.querySelector(".toc"), L = [...document.querySelectorAll(".layer")];
      if (t0 && L.length) { L.forEach((l, i) => { if (!l.id) l.id = i ? "method" : "practice"; });
        const part = el => { let k = -1; L.forEach((l, i) => { if (l.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) k = i; }); return k; };
        let last = -2; [...t0.querySelectorAll('a[href^="#"]')].filter(a => a.getAttribute("href").length > 1).forEach(a => { const el = document.querySelector(a.getAttribute("href")); if (!el) return; const k = part(el);
          if (k !== last && k >= 0) { const lab = L[k].dataset.name || L[k].firstChild.textContent.trim(); a.insertAdjacentHTML("beforebegin", `<a class="part" href="#${L[k].id}">${lab}:</a>`); last = k; } }); } }
    { const fm = here.match(/^failures\/([a-z-]+)\.html$/), h1 = /^skills\/[fprg]\d-[a-z-]+\.html$/.test(here) ? "sk" : fm && M.FAILPAGE[fm[1]] ? "fl" : null;
      if (h1) { const list = h1 === "sk" ? ["F", "P", "R", "G"].flatMap(g => M.skills.filter(x => x.group === g)).map(x => ({ href: M.skillHref(x.code), lab: x.code + " " + M.short(x) })) : M.failures.map(f => ({ href: M.failHref(f.slug), lab: f.ru }));
        const i = list.findIndex(x => x.href && M.key(x.href) === here);
        if (i >= 0) { const pv = list[(i - 1 + list.length) % list.length], nx = list[(i + 1) % list.length];
          const crumb = `<nav class="crumb small" aria-label="Где вы"><a href="${M.u(h1 === "sk" ? "skills/index.html" : "failures/index.html")}">${M.t(h1 === "sk" ? "Навыки" : "Сбои")}</a> · ${i + 1} / ${list.length} <span class="pn"><a href="${pv.href}">← ${pv.lab}</a> <a href="${nx.href}">${nx.lab} →</a></span></nav>`;
          const hd = document.querySelector("header.site"); if (hd) hd.insertAdjacentHTML("afterend", crumb); } } }
    // оглавление страницы навыка и сбоя — вверх, сразу под шапку страницы (toc вверх)
    { const tc = document.querySelector(".toc"), top = document.querySelector(".hero, .kindband.fail");
      if (tc && top && (top.compareDocumentPosition(tc) & Node.DOCUMENT_POSITION_FOLLOWING)) top.before(tc); }
    M.enhance(); if (M.lang !== "en") setTimeout(() => M.autoBadge(), 0);
    const toc = document.querySelector(".toc"), hdr = document.querySelector("header.site");
    const fit = () => { if (toc && hdr) toc.style.top = hdr.offsetHeight + "px"; }; fit(); addEventListener("resize", fit);
    const foot = document.querySelector(".foot");
    if (foot && /\[(вывод|предп\.|факт)/.test(document.body.innerText)) foot.insertAdjacentHTML("beforeend", "<br>[факт] — из источника или записи · [вывод] — наш вывод из данных · [предп.] — наше предположение, не проверено");
    if (toc) {
      const links = [...toc.querySelectorAll('a[href^="#"]')].filter(a => a.getAttribute("href").length > 1), secs = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
      const mark = () => { let cur = secs[0]; secs.forEach(s => { if (s.getBoundingClientRect().top < 120) cur = s; });
        links.forEach(a => a.classList.toggle("on", cur && a.getAttribute("href") === "#" + cur.id)); };
      addEventListener("scroll", mark, { passive: true }); mark();
    }
    const up = document.createElement("a"); up.className = "totop"; up.href = "#"; up.textContent = "↑"; up.setAttribute("aria-label", "Наверх"); document.body.appendChild(up);
    addEventListener("scroll", () => { up.style.display = scrollY > 600 ? "flex" : "none"; }, { passive: true });
  });
  // оценка навыка нашим замером — для шапки страницы навыка (нужен bench.js)
  // оговорки к замеру по навыкам — общие для «Замеров» и бокса на навыке
  M.BENCH_NOTE = { R1: "в R1-01 базовой модели была запрещена команда запуска, а наш набор знал uv run из своих инструкций — эта разница про окружение, а не про навык; R1-02 и R1-03 — единственные кандидаты на чистую разницу, но это две ловушки по две попытки, и аудиторы расходятся", F1: "F1-03 … F1-05 сняты 02.12: они засчитывали верный ответ как ошибку; на остальных ловушках F1 разницы нет, новые F1-07 … F1-09 — в прогоне", P6: "правило и ловушки P6 написаны в одно утро, критерий ужесточён после прогона: результат показывает, что правило срабатывает на случае, под который написано, а не что оно помогает на новых" };
  M.live = () => window.METACOG_BENCH.traps.filter(t => !t.retired);  // снятые ловушки — вне итогов
  // «Как читать замер» — один бокс под карточкой замера
  M.trapsWord = n => n % 10 === 1 && n % 100 !== 11 ? "ловушка" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "ловушки" : "ловушек";
  // правила ядра v4.15 — карточка под правилом навыка
  M.v415 = () => {
    const V = window.METACOG_V415, m = M.here.match(/^skills\/([a-z0-9-]+)\.html$/); if (!V || !m) return;
    const sk = (window.METACOG.skills || []).find(s => s.slug === m[1]); if (!sk || !V[sk.code]) return;
    const h = document.getElementById("rule"); if (!h) return;
    let last = h.nextElementSibling; while (last && last.nextElementSibling && last.nextElementSibling.classList.contains("card") && /only-(ru|en)/.test(last.nextElementSibling.className)) last = last.nextElementSibling;
    const en = M.lang === "en", esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const items = V[sk.code].map(v => `<li style="margin:6px 0">${esc(en ? v.en : v.ru)}<br><span class="small muted">${en ? "Basis" : "Основание"}: ${esc(en ? v.why_en : v.why)}</span></li>`).join("");
    last.insertAdjacentHTML("afterend", `<div class="card" id="v415" translate="no" style="border-left:4px solid var(--star)"><div class="rulehead"><b>${en ? "New in our rules v4.15 · 2 Dec 2026" : "Новое в наших правилах v4.15 · 02.12.2026"}</b> <span class="tag">${en ? "draft · not yet measured" : "черновик · замером не проверено"}</span></div><ul style="padding-left:18px;margin:6px 0">${items}</ul><p class="small muted" style="margin:4px 0 0">${en ? "Introduced after the audit and fact-check of 2 Dec. The measurement on this site covers our rules up to v4.14; v4.15 has not been re-measured yet." : "Введено по итогам аудита и фактчека 02.12. Замер на сайте относится к нашим правилам до v4.14; v4.15 ещё не перезамерена."}</p></div>`);
  };
  // замер 05.12 — строка под правилом навыка (метку «черновик» не снимает)
  M.v03 = () => {
    const V = window.METACOG_V03, m = M.here.match(/^skills\/([a-z0-9-]+)\.html$/); if (!V || !m) return;
    const sk = (window.METACOG.skills || []).find(s => s.slug === m[1]); if (!sk || !V[sk.code]) return;
    const h = document.getElementById("rule"); if (!h) return;
    let last = h.nextElementSibling; while (last && last.nextElementSibling && (last.nextElementSibling.id === "v415" || (last.nextElementSibling.classList.contains("card") && /only-(ru|en)/.test(last.nextElementSibling.className)))) last = last.nextElementSibling;
    const en = M.lang === "en", t = (en ? V[sk.code].en : V[sk.code].ru).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    last.insertAdjacentHTML("afterend", `<p class="small" id="v03note" translate="no">${t} <a href="${M.u("bench.html#dec04")}">${en ? "Details" : "Подробно"} →</a></p>`);
  };
  document.addEventListener("DOMContentLoaded", () => { M.v415(); M.v03(); });
  M.howto = code => {
    const B = window.METACOG_BENCH, CF = window.METACOG_CONFIGS; if (!B || !CF) return "";
    const ts = M.live().filter(t => t.skill === code), n = ts.length * B.reps, cnt = k => ts.reduce((a, t) => a + t[k].filter(Boolean).length, 0);
    const note = M.BENCH_NOTE[code], o = cnt("ours"), b = cnt("base");
    const v = !ts.length ? "⚪ бенчем не меряется" : o === n && b === n ? "⚪ разницы нет: модель проходит сама"
      : o > b ? "🟡 разница есть, но не доказана" : o < b ? "🔴 без правил прошло больше" : "⚪ разницы нет";
    const row = (t, d) => `<dt>${t}</dt><dd>${d}</dd>`;
    const rows = ts.length
      ? row("Что сравнивали", `${CF.ours.name} — наши правила — и ${CF.base.name}: та же модель Claude Opus 5.5, без наших инструкций, памяти и навыков`)
        + row("Сколько", `${ts.length} ${M.trapsWord(ts.length)} × ${B.reps} попытки, бенч v02.2, 28.10.2026`)
        + row("Что вышло", `наш — ${o} из ${n}, чистый — ${b} из ${n}`)
        + (window.METACOG_RULES && !(window.METACOG_RULES[code] || {}).tested ? row("Этот текст правила", "в замере не участвовал: меряли весь набор правил metacog-core, где навык записан другими словами") : "")
        + row("Почему это не доказательство", `${note ? note[0].toUpperCase() + note.slice(1) + ". " : ""}Прогонов мало, одна модель; ловушки писались по тем же случаям, что и правила, — это регресс-проверка, а не сравнение`)
      : "";
    return `<div class="howto" id="howto"><h3>Как читать замер</h3><span class="verdict">${v}</span><dl>${rows}`
      + row("Исследования ниже", "пересказ находок со страниц сбоев; сила находки и что мы прочитали — там, у каждой работы")
      + `</dl><a class="small" href="${M.u("bench.html#trust")}">Насколько верить замерам →</a></div>`;
  };
  M.scorecard = code => {
    const B = window.METACOG_BENCH, CF = window.METACOG_CONFIGS; if (!B || !CF) return "";
    const ts = M.live().filter(t => t.skill === code), n = ts.length * B.reps, cnt = k => ts.reduce((a, t) => a + t[k].filter(Boolean).length, 0);
    let verdict, bars = "";
    const how = "";  // сколько ловушек и почему это сигнал — в боксе «Как читать замер»
    if (!ts.length) verdict = "Бенчем не меряется — навык виден в недельных разборах и поправках человека.";
    else { const o = cnt("ours"), b = cnt("base");
      verdict = o === n && b === n ? `Обе конфигурации прошли все прогоны — разницы нет.`
        : o === b ? `Поровну — разницы нет.` : `Почему разница — не доказательство, ниже.`;
      const bar = (lab, v, op) => `<div title="${lab === CF.ours.name ? CF.ours.what : CF.base.what}" style="margin:5px 0"><div style="font-size:12.5px">${lab} <span class="cfgi" data-what="${lab === CF.ours.name ? CF.ours.what : CF.base.what}" style="cursor:help;color:var(--muted)">ⓘ</span></div><div style="display:grid;grid-template-columns:1fr 58px;gap:6px;align-items:center"><span style="height:10px;background:var(--soft);border-radius:3px;overflow:hidden"><span style="display:block;height:100%;width:${100 * v / n}%;background:var(--ink2);opacity:${op}"></span></span><b style="font-size:12.5px;white-space:nowrap">${v} из ${n}</b></div></div>`;
      bars = bar(CF.ours.name, o, 1) + bar(CF.base.name, b, .35); }
    return `<div class="card" style="font-size:13.5px"><div class="small muted" style="letter-spacing:.04em">НАШ ЗАМЕР</div>${how}${bars}<p style="margin:6px 0">${verdict}</p><div class="small muted">модель Claude Opus 5.5 · Claude Code · бенч v02.2</div><a class="small" href="${M.u("bench.html#" + code)}">Как мы мерили →</a></div>` + M.howto(code);
  };
  // ⓘ у имени конфигурации — подсказка при наведении и нажатии
  document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".cfgi").forEach(el => {
    const h = ev => M.tip(el.dataset.what, ev); el.addEventListener("mousemove", h); el.addEventListener("click", h); el.addEventListener("mouseleave", M.hideTip); }));
  // эпиграф-идиома: штамп у заголовка; пиньинь и история — в подсказке
  M.stamp = id => { if (!id) return "";
    const en = M.lang === "en", g = k => id[k + (en ? "_en" : "_ru")] || "", L = en ? ["Literally", "Story", "Today", "Here", "Taiwan Ministry of Education idiom dictionary"] : ["Дословно", "История", "Сегодня", "Здесь", "по словарю чэнъюев Минобразования Тайваня"];
    const tip = id.today_ru ? `<div class="itip" translate="no"><b class="zh">${id.zh}</b> · <i>${id.py}</i>${en ? "" : `<div><span class="muted">${L[0]}:</span> ${id.ru}</div>`}${g("story") ? `<div><b>${L[1]}.</b> ${g("story")}${g("source") ? ` <span class="muted">— ${g("source")}</span>` : ""}</div>` : ""}<div><b>${L[2]}:</b> ${g("today")}</div><div><b>${L[3]}:</b> ${g("why")}</div>${id.moe ? `<div class="muted small">${L[4]}</div>` : ""}</div>`
      : `<b>${id.zh}</b> · <i>${id.py}</i><br>${id.ru}${id.note ? "<br><span class=\"muted\">" + id.note + "</span>" : ""}`;
    return `<div class="stamp" data-tip="${tip.replace(/"/g, "&quot;")}"><span class="zh">${id.zh}</span><span class="ru">${id.ru}</span></div>`; };
  M.icon = (slug, px = 32) => { const I = window.METACOG_ICONS, P = window.PICK || {}; const v = I && I[slug] && (I[slug][P[slug]] || I[slug].A);
    return v ? `<svg class="ic" width="${px}" height="${px}" viewBox="0 0 32 32" aria-hidden="true">${v.svg}</svg>` : ""; };
  document.addEventListener("DOMContentLoaded", () => document.querySelectorAll(".stamp").forEach(el => {
    const h = ev => M.tip(el.dataset.tip, ev); el.addEventListener("mousemove", h); el.addEventListener("click", h); el.addEventListener("mouseleave", M.hideTip); }));
  M.short = s => s.short || s.slug.split("-").slice(1).join(" ");
})();
