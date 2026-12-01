// Атлас «Связи»: сбои слева, навыки справа, линия — «навык ловит сбой».
// Один компонент для главной и страницы map-skills-failures.html; на телефоне — список.
(function () {
  const M = window.METACOG;
  // общий вид атласа «сбой → навыки» — один для главной и «Связей»
  M.ATLAS = () => ({ heads: true, top: 46, step: 26, xl: 230, xr: 440, minW: 1, tight: true, wrap: M.lang === "en" ? 19 : 0, wrapS: M.lang === "en" ? 41 : 0 });
  M.drawLinks = (svg, opt = {}) => {
    const en = M.lang === "en", order = ["F", "P", "R", "G"], sk = order.flatMap(g => M.skills.filter(s => s.group === g));
    const top = opt.top || 40, step = opt.step || 30, yS = {}; let y = top;
    sk.forEach((s, i) => { if (i && s.group !== sk[i - 1].group) y += step / 2; yS[s.code] = y; y += step; });
    const fs = M.failures.map(f => ({ f, y: f.skills.reduce((a, c) => a + yS[c], 0) / f.skills.length })).sort((a, b) => a.y - b.y);
    const gapF = (y - top) / fs.length; fs.forEach((x, i) => x.y = top + i * gapF + gapF / 2 - step / 2);
    const XL = opt.xl || 250, XR = opt.xr || 600, links = [], nodes = [];
    if (opt.heads) {
      const T = (x, txt, at) => { const t = M.el("text", Object.assign({ x, y: 18, "font-size": 15, "font-weight": 700, fill: "var(--ink)" }, at), svg); t.textContent = txt; };
      T(XL, "Сбои ИИ", { "text-anchor": "end" }); T(XR + 14, "Навыки — вопросы себе", {});
      const t = M.el("text", { x: (XL + XR) / 2, y: 18, "text-anchor": "middle", "font-size": 12, fill: "var(--muted)" }, svg); t.textContent = "линия — навык ловит сбой";
    }
    fs.forEach(({ f, y: fy }) => f.skills.forEach(c => {
      const s = M.byCode[c], p = M.el("path", { d: `M${XL},${fy} C${(XL + XR) / 2},${fy} ${(XL + XR) / 2},${yS[c]} ${XR},${yS[c]}`, fill: "none", stroke: M.gcol(s.group), "stroke-width": f.basis === "fact" ? 3 : 1.8, "stroke-dasharray": f.basis === "fact" || opt.solid ? "" : "6 5", opacity: .7 }, svg);
      links.push({ p, f, c });
    }));
    const put = (t, txt, x, W = opt.wrap || 0) => { if (!W || txt.length <= W || txt.indexOf(" ") < 0) { t.textContent = txt; return; }
      const sp = [...txt].map((c, i) => c === " " ? i : -1).filter(i => i > 0), mid = txt.length / 2, k = sp.reduce((a, b) => Math.abs(b - mid) < Math.abs(a - mid) ? b : a);
      [txt.slice(0, k), txt.slice(k + 1)].forEach((s, j) => { const ts = M.el("tspan", { x, dy: j ? "1.1em" : "-0.55em" }, t); ts.textContent = s; }); };
    fs.forEach(({ f, y: fy }) => {
      const g = M.el("g", { style: "cursor:pointer" }, svg);
      M.el("circle", { cx: XL, cy: fy, r: 13, fill: "var(--card)", stroke: "var(--ink2)", "stroke-width": 1.5 }, g);
      const ic = M.el("g", { transform: `translate(${XL - 10},${fy - 10}) scale(.625)`, class: "ic", style: "color:var(--ink)" }, g);
      ic.innerHTML = (window.METACOG_ICONS[f.slug][(window.PICK || {})[f.slug]] || window.METACOG_ICONS[f.slug].A).svg;
      const t = M.el("text", { x: XL - 20, y: fy + 4.5, "text-anchor": "end", "font-size": 13, fill: "var(--ink)", "font-style": f.term === "lit" ? "normal" : "italic" }, g); put(t, en ? f.en : f.ru, XL - 20);
      g.addEventListener("mouseenter", () => focus(l => l.f === f)); g.addEventListener("mousemove", ev => M.tip(M.failTip(f), ev)); g.addEventListener("mouseleave", () => { focus(null); M.hideTip(); });
      g.addEventListener("click", () => M.go(M.failHref(f.slug))); nodes.push({ g, f });
    });
    sk.forEach(s => {
      const g = M.el("g", { style: "cursor:pointer" }, svg), yy = yS[s.code], n = M.failures.filter(f => f.skills.includes(s.code)).length;
      M.el("circle", { cx: XR, cy: yy, r: 5, fill: M.gcol(s.group) }, g);
      M.el("rect", { x: XR + 12, y: yy - 9, width: 26, height: 18, rx: 5, fill: M.gcol(s.group) }, g);
      const b = M.el("text", { x: XR + 25, y: yy + 4.5, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#fff", "font-family": "JetBrains Mono,monospace" }, g); b.textContent = s.code;
      const t = M.el("text", { x: XR + 46, y: yy + 4.5, "font-size": 13, fill: n ? "var(--ink)" : "var(--muted)" }, g); put(t, en ? s.en : M.short(s), XR + 46, opt.wrapS || opt.wrap || 0);
      g.addEventListener("mouseenter", () => focus(l => l.c === s.code)); g.addEventListener("mousemove", ev => M.tip(M.skillTip(s), ev)); g.addEventListener("mouseleave", () => { focus(null); M.hideTip(); });
      g.addEventListener("click", () => M.go(M.skillHref(s.code))); nodes.push({ g, s });
    });
    function focus(pred) {
      const on = pred ? links.filter(pred) : links, fs2 = new Set(on.map(l => l.f)), cs = new Set(on.map(l => l.c));
      links.forEach(l => l.p.classList.toggle("dim", !!pred && !on.includes(l)));
      nodes.forEach(n => n.g.classList.toggle("dim", !!pred && !(n.f ? fs2.has(n.f) : cs.has(n.s.code))));
    }
    const H = y + 10, fit = () => { const bb = svg.getBBox(); const x0 = opt.tight ? Math.floor(bb.x) - 4 : Math.min(0, Math.floor(bb.x) - 4); svg.setAttribute("viewBox", `${x0} 0 ${Math.max(opt.minW || 900, Math.ceil(bb.x + bb.width + (opt.tight ? 4 : 12))) - x0} ${H}`); };
    svg.setAttribute("viewBox", `0 0 ${opt.minW || 900} ${H}`); requestAnimationFrame(fit);
    document.addEventListener("metacog:i18n", fit); if (document.fonts) document.fonts.ready.then(fit); addEventListener("load", fit);
  };
  // тот же атлас списком: сбой → навыки, которые его ловят; читается на телефоне
  M.drawAtlasList = el => {
    const en = M.lang === "en";
    el.innerHTML = `<div class="small muted" style="margin:0 0 6px">Сбой ИИ → навыки, которые его ловят</div>` + M.failures.map(f =>
      `<div class="arow">${M.failLink(f.slug, 20)}<span class="abadges">${f.skills.map(M.skLink).join(" ")}</span></div>`).join("");
    M.enhance(el);
  };
})();
