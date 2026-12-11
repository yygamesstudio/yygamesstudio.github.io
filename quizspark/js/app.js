/* QuizSpark v2 UI. Screens: intro, language, home(play), game, weekly, weeklyPlay, ranks, apps, me, settings. */
(function () {
  const $app = document.getElementById("app");
  const TABS = ["home", "weekly", "ranks", "apps", "me"];
  const APP_VERSION = "3.0";
  const TIME = 20;                       // default seconds; each question may carry its own (q.t)
  const limitOf = () => (current === "game" && game && game.item.q.t) || TIME;
  let current = "home", modalEl = null, timer = null, lastTick = 0, paused = false, game = null, wk = null, lb = { scope: "global", period: "weekly" };
  let pendingCele = [], awayLong = false;

  /* ---------- helpers ---------- */
  function h(tag, props, ...kids) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (k === "class") e.className = v; else if (k === "style") e.style.cssText = v; else if (k === "html") e.innerHTML = v;
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else if (v === true) e.setAttribute(k, ""); else if (v !== false && v != null) e.setAttribute(k, v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); });
    return e;
  }
  const ic = (name, size) => h("span", { class: "ic", html: iconSvg(name, size) });
  const spark = (mood, size) => h("span", { class: "spark-wrap", html: sparkSvg(mood, size) });
  const grad = (a, b) => `background:linear-gradient(135deg,${a},${b})`;
  const D = () => Store.data;
  const catName = id => t("cat_" + id);
  const tap = fn => e => { Sfx.play("tap"); Sfx.vibe(8); fn(e); };
  const btn = (label, cls, fn, extra) => h("button", Object.assign({ type: "button", class: "btn " + cls, onclick: tap(fn) }, extra || {}), label);

  function avatarEl(src, name, size, ring) {
    const s = size || 44;
    const box = h("div", { class: "avatar" + (ring ? " ring" : ""), style: `width:${s}px;height:${s}px;font-size:${Math.round(s * .42)}px` });
    const initial = (name || "?").trim().charAt(0).toUpperCase() || "?";
    if (src) { const img = h("img", { src, alt: "" }); img.onerror = () => { img.remove(); box.textContent = initial; }; box.append(img); } else box.textContent = initial;
    return box;
  }

  /* ---------- modal ---------- */
  let focusBack = null;
  function closeModal() { if (modalEl) { modalEl.remove(); modalEl = null; lastTick = performance.now(); if (focusBack && focusBack.isConnected) focusBack.focus(); } }
  function modal(content, opts) {
    closeModal(); focusBack = document.activeElement;
    modalEl = h("div", { class: "overlay", role: "dialog", "aria-modal": "true", onclick: e => { if (e.target === modalEl && !(opts && opts.sticky)) closeModal(); } }, h("div", { class: "sheet" }, content));
    document.body.append(modalEl);
    const first = modalEl.querySelector("button, input"); if (first) first.focus({ preventScroll: true });
  }
  function confirmBox(title, msg, yesLabel, onYes, noLabel) {
    modal([h("h2", {}, title), msg ? h("p", { class: "muted" }, msg) : null,
      h("div", { class: "row-btns" }, btn(noLabel || t("cancel"), "btn-ghost", closeModal), btn(yesLabel, "btn-primary", () => { closeModal(); onYes(); }))]);
  }

  /* ---------- navigation / Android Back ---------- */
  function onBack() {
    if (modalEl) { closeModal(); return; }
    if (current === "game") { leaveGame(); return; }
    if (current === "weeklyPlay") { confirmBox(t("quitTitle"), "", t("leave"), () => { stopTimer(); wk = null; go("weekly"); }, t("stay")); return; }
    if (current === "settings") { go("me"); return; }
    if (current === "ladder") { go(ladderFrom); return; }
    if (current === "mistakes") { go("daily"); return; }
    if (current === "wkResult") { go("weekly"); return; }
    if (current === "language") return;
    if (current !== "home") { go("home"); return; }
    const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (A && A.exitApp) A.exitApp();
  }
  (function () { const A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; if (A && A.addListener) A.addListener("backButton", onBack); })();
  window.addEventListener("popstate", () => {
    if (IS_WEB && current === "home" && !modalEl) { history.back(); return; }      // the browser's Back may leave the site
    onBack(); history.pushState({ d: 1 }, "");
  });
  history.pushState({ d: 1 }, "");

  function go(screen, params) { stopTimer(); current = screen; render(params); }
  document.addEventListener("visibilitychange", () => { if (document.hidden) { paused = true; Store.save(); Net.syncNow().catch(() => {}); } else { paused = false; lastTick = performance.now(); } });
  window.addEventListener("pagehide", () => Store.save());

  let lastScreen = "";
  function render(params) {
    if (current !== lastScreen) window.scrollTo(0, 0);
    const fn = { language: rLanguage, home: rHome, game: rGame, weekly: rWeekly, weeklyPlay: rWeeklyPlay, ranks: rRanks, apps: rApps, me: rMe, settings: rSettings, ladder: rLadder, daily: rDaily, mistakes: rMistakes, wkResult: rWkResult }[current];
    const body = fn(params), changed = current !== lastScreen; if (changed) body.classList.add("enter"); lastScreen = current;
    $app.replaceChildren(...[body, TABS.includes(current) ? navbar() : null].filter(Boolean));
    $app.dataset.screen = current;
    adBanner(current === "game" || current === "weeklyPlay");
    if (window.WebAd) WebAd.show(current === "game" || current === "weeklyPlay");
    focusScreen(body, changed);
    if ((current === "game" && game && !game.answered) || (current === "weeklyPlay" && wk && !wk.answered)) startTimer();
  }
  /* the small ad strip under the game; only while a quiz is on screen (the web version has no native part, so no ad) */
  function adBanner(show) {
    const P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Spark;
    if (P && P.banner) P.banner({ show }).catch(() => {});
  }
  /* in places that need consent for ads, players can change their answer here */
  function adChoicesBtn() {
    const P = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Spark;
    if (!P || !P.adPrivacy) return null;
    const b = btn(t("adChoices"), "btn-light btn-sm", () => P.showAdPrivacy().catch(() => {}));
    b.style.display = "none";
    P.adPrivacy().then(r => { if (r.required) b.style.display = ""; }).catch(() => {});
    return b;
  }
  /* after each draw put focus where a TalkBack or keyboard user needs it: the new question, the Next button, or the page title */
  let focusedQ = "";
  function focusScreen(body, changed) {
    if (modalEl) return;
    let el = null;
    const playing = current === "game" || current === "weeklyPlay";
    if (playing) {
      const next = body.querySelector(".fb .btn"), q = body.querySelector(".qcard h2");
      if (next) el = next; else if (q && q.textContent !== focusedQ) { el = q; focusedQ = q.textContent; }
    } else if (changed) el = body.querySelector("h1");
    if (el) { if (!el.matches("button")) el.tabIndex = -1; el.focus({ preventScroll: true }); }
  }
  function navbar() {
    const items = [["home", "play", t("play")], ["weekly", "calendar", t("weekly")], ["ranks", "trophy", t("ranks")], ["apps", "apps", t("apps")], ["me", "user", t("me")]];
    return h("nav", { class: "tabbar", "aria-label": "Main" }, items.map(([id, name, label]) =>
      h("button", { type: "button", class: "tab" + (current === id ? " on" : ""), "aria-current": current === id ? "page" : null, onclick: tap(() => go(id)) }, h("span", { class: "tab-ic" }, ic(name)), h("span", { class: "tab-lb" }, label))));
  }
  const header = (title, right) => h("header", { class: "topbar" }, h("h1", {}, title), right || null);

  /* ---------- intro (boot animation) ---------- */
  const LOGO_SVG = '<svg viewBox="0 0 120 120" width="120" height="120"><defs><linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7B4DFF"/><stop offset="1" stop-color="#FF4F8B"/></linearGradient><linearGradient id="lg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE45E"/><stop offset="1" stop-color="#FF9F1C"/></linearGradient></defs><rect x="4" y="4" width="112" height="112" rx="30" fill="url(#lg1)"/><path d="M68 14 L34 66 H56 L48 106 L86 50 H63 Z" fill="url(#lg2)" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>';
  function showIntro(done) {
    const quick = !!D().introSeen;
    const word = "yygamesstudio".split("").map((c, i) => h("span", { class: "ch", style: `animation-delay:${quick ? 0.15 + i * 0.02 : 0.9 + i * 0.06}s` }, c));
    let ended = false;
    const finish = () => { if (ended) return; ended = true; ov.classList.add("out"); setTimeout(() => { ov.remove(); done(); }, 450); };
    const ov = h("div", { class: "intro" + (quick ? " quick" : ""), onclick: finish },
      h("div", { class: "blob b1" }), h("div", { class: "blob b2" }), h("div", { class: "blob b3" }),
      h("div", { class: "intro-logo", html: LOGO_SVG }),
      h("div", { class: "intro-word" }, word),
      h("div", { class: "intro-sub" }, t("presents")),
      h("div", { class: "intro-title" }, "QuizSpark"),
      h("div", { class: "intro-skip" }, t("skipIntro")));
    document.body.append(ov);
    D().introSeen = true; Store.save();
    setTimeout(finish, calmMotion() ? 700 : quick ? 1100 : 3300);
  }

  /* ---------- language ---------- */
  function rLanguage() {
    return h("main", { class: "screen center" },
      spark("wave", 120), h("h1", {}, t("chooseLang")), h("p", { class: "muted" }, t("changeLater")),
      h("div", { class: "lang-list" }, I18N.langs.map(l => h("button", { type: "button", class: "lang" + (l.code === I18N.lang ? " on" : ""), lang: l.code, onclick: tap(() => setLanguage(l.code)) }, h("span", {}, l.native), l.code === I18N.lang ? "✓" : ""))),
      btn(t("continue"), "btn-primary btn-big", () => { D().lang = I18N.lang; Store.save(); go("home"); }));
  }
  async function setLanguage(code) {
    I18N.set(code); D().lang = code; Store.save();
    render();
  }

  /* ---------- rank card ---------- */
  function rankCard() {
    const d = D(), i = rankIndex(d.xp), r = RANKS[i], nx = RANKS[i + 1];
    const pct = nx ? Math.round((d.xp - r.xp) / (nx.xp - r.xp) * 100) : 100;
    return h("button", { type: "button", class: "rank-card", style: grad(r.c[0], r.c[1]), "aria-label": t("seeLadder"), onclick: tap(() => { ladderFrom = current; go("ladder"); }) },
      h("div", { class: "rank-ic", html: glyphSvg(RANK_ART[RANKS.indexOf(r)], 30) }),
      h("div", { class: "rank-tx" }, h("div", { class: "rank-k" }, t("rank")), h("div", { class: "rank-n" }, rankName(r)),
        h("div", { class: "bar" }, h("i", { style: `width:${pct}%` })),
        h("div", { class: "rank-s" }, nx ? t("toNext", { n: (nx.xp - d.xp).toLocaleString() }) + " → " + rankName(nx) : t("maxRank"))),
      h("div", { class: "rank-xp" }, d.xp.toLocaleString(), h("small", {}, " XP"), h("span", { class: "rank-go" }, ic("chevron", 18))));
  }

  /* ---------- rank ladder: all ranks, highest at the top ---------- */
  let ladderFrom = "home";
  function rLadder() {
    const d = D(), me = rankIndex(d.xp);
    const rows = RANKS.map((r, i) => {
      const state = i < me ? "done" : i === me ? "now" : "locked", nx = RANKS[i + 1];
      const pct = i === me && nx ? Math.round((d.xp - r.xp) / (nx.xp - r.xp) * 100) : 0;
      return h("li", { class: "step " + state },
        h("span", { class: "step-ic", style: state === "locked" ? "" : grad(r.c[0], r.c[1]), html: glyphSvg(RANK_ART[RANKS.indexOf(r)], 24) }),
        h("span", { class: "grow" }, h("b", {}, rankName(r)), h("small", {}, r.xp.toLocaleString() + " XP"),
          i === me && nx ? h("span", { class: "bar thin" }, h("i", { style: `width:${pct}%` })) : null),
        state === "now" ? h("span", { class: "pill" }, t("youHere")) : state === "done" ? h("span", { class: "step-ok", "aria-label": t("reached") }, ic("check", 20)) : h("span", { class: "step-lock" }, ic("lock", 18)));
    }).reverse();
    setTimeout(() => { const el = document.querySelector(".step.now"); if (el) el.scrollIntoView({ block: "center" }); }, 60);
    return h("main", { class: "screen ladder" }, h("header", { class: "topbar" }, h("button", { type: "button", class: "icon-btn", "aria-label": t("back"), onclick: tap(onBack) }, ic("back")), h("h1", {}, t("ladder")), h("span", { class: "spacer" })),
      h("div", { class: "hello" }, spark("cheer", 72), h("p", { class: "bubble" }, t("ladderSub"))), h("ol", { class: "steps" }, rows));
  }

  /* ---------- home ---------- */
  let helloLine = null;
  function greeting() {
    const d = D(), hr = new Date().getHours(), part = hr < 12 ? "morning" : hr < 17 ? "afternoon" : "evening";
    if (!helloLine || helloLine.lang !== I18N.lang) helloLine = { lang: I18N.lang, text: pickLine(awayLong ? "welcomeBack" : "hello") };
    return h("div", { class: "hello" }, spark(awayLong ? "wave" : "happy", 78),
      h("p", { class: "bubble" }, h("b", {}, `${t(part)}, ${d.name || t("friend")}!`), h("span", {}, helloLine.text)));
  }
  function rHome() {
    const d = D(), gl = goalOf(d), mine = gl ? gl.cats : [];
    if (!d.goal && !d.goalAsked) { d.goalAsked = true; Store.save(); setTimeout(() => { if (current === "home" && !modalEl) goalDialog(); }, 600); }
    const order = [...CATS].sort((a, b) => (mine.includes(a.id) ? mine.indexOf(a.id) : 99) - (mine.includes(b.id) ? mine.indexOf(b.id) : 99));
    const cards = order.map(c => {
      const total = Questions.count(c.id), pos = Math.min(d.prog[c.id] || 1, total);
      const done = Math.min(total, (d.prog[c.id] || 1) - 1), pct = total ? Math.round(done / total * 100) : 0;
      return h("div", { class: "cat pat-" + c.id, style: grad(c.c1, c.c2) },
        h("button", { type: "button", class: "cat-main", onclick: tap(() => startCat(c.id)), "aria-label": catName(c.id) },
          h("span", { class: "cat-art", html: iconSvg("cat_" + c.id, 108) }), h("span", { class: "cat-ic" }, ic("cat_" + c.id, 28)), h("span", { class: "cat-n" }, catName(c.id)), mine.includes(c.id) ? h("span", { class: "cat-tag" }, t("forYou")) : null, h("span", { class: "cat-d" }, t("desc_" + c.id)),
          h("span", { class: "bar light" }, h("i", { style: `width:${pct}%` })),
          h("span", { class: "cat-p" }, total ? `${t("question")} ${Math.min(pos, total)} ${t("of")} ${total.toLocaleString()}` : "...")),
        h("button", { type: "button", class: "cat-jump", "aria-label": t("jump"), onclick: tap(() => jumpDialog(c.id)) }, "#"));
    });
    return h("main", { class: "screen" },
      h("header", { class: "home-head" },
        h("button", { type: "button", class: "who", onclick: tap(() => go("me")) }, avatarEl(d.avatar, d.name, 46, true), h("span", { class: "who-t" }, h("b", {}, d.name || t("appName")), h("small", {}, rankName(RANKS[rankIndex(d.xp)])))),
        h("button", { type: "button", class: "icon-btn", "aria-label": t("settings"), onclick: tap(() => go("settings")) }, ic("gear"))),
      greeting(), guest() ? btn("🏆 " + t("joinCta"), "btn-primary join", () => go("me")) : null, rankCard(), skillCard(), dailyCard(), h("h2", { class: "sec" }, t("chooseCat")), h("div", { class: "cats" }, cards));
  }
  function jumpDialog(cat) {
    const total = Questions.count(cat); const inp = h("input", { type: "number", inputmode: "numeric", min: 1, max: total, placeholder: "1 - " + total, class: "field" });
    const steps = h("div", { class: "steps" }, Array.from({ length: STEPS }, (_, i) => i + 1).map(L => h("button", { type: "button", class: "step-b", style: grad(SKILL_COLORS[L][0], SKILL_COLORS[L][1]), onclick: tap(async () => {
      try { await Questions.ensure(cat); } catch (e) { toast(t("loadFail")); return; }
      closeModal(); D().prog[cat] = Questions.firstAt(cat, L); Store.save(); startCat(cat); }) }, t("lv" + L))));
    modal([h("h2", {}, catName(cat)), h("p", { class: "muted" }, t("jumpHint") + " (1 - " + total.toLocaleString() + ")"), inp,
      h("div", { class: "row-btns" }, btn(t("cancel"), "btn-ghost", closeModal), btn(t("go"), "btn-primary", () => { const n = Math.max(1, Math.min(total, parseInt(inp.value || "1", 10) || 1)); closeModal(); D().prog[cat] = n; Store.save(); startCat(cat); })),
      h("p", { class: "muted small" }, t("startStep")), steps]);
    setTimeout(() => inp.focus(), 50);
  }

  /* ---------- game: straight line Q1..QN per category ---------- */
  function skillCard() {
    const d = D(), k = overallSkill(d), gl = goalOf(d), c = SKILL_COLORS[k];
    return h("button", { type: "button", class: "skill-card", onclick: tap(skillDialog) },
      h("span", { class: "skill-ic", style: grad(c[0], c[1]) }, String(k)),
      h("span", { class: "grow" }, h("small", {}, t("skill")), h("b", {}, t("title" + k)), h("small", {}, gl ? t("goal") + ": " + t("goal_" + gl.id) : t("chooseGoal"))),
      ic("chevron", 18));
  }
  function skillDialog() {
    const d = D();
    modal([h("h2", {}, t("levels")), h("p", { class: "muted small" }, t("skillHint")),
      h("div", { class: "cat-stats" }, CATS.map(c => { const k = skillOf(d, c.id), played = ((d.lvl || {})[c.id] || []).some(x => x && x[0]);
        return h("div", { class: "csr" }, h("span", { class: "csr-n", style: `color:${c.c2}` }, ic("cat_" + c.id, 20), h("span", {}, catName(c.id))), h("b", { class: "lvl-t" }, k ? t("lv" + k) : played ? t("title0") : t("notYet"))); })),
      h("div", { class: "row-btns" }, btn(t("changeGoal"), "btn-ghost", () => { closeModal(); goalDialog(); }), btn(t("ok"), "btn-primary", closeModal))]);
  }
  function goalDialog() {
    const d = D();
    modal([h("h2", {}, t("chooseGoal")), h("p", { class: "muted small" }, t("goalHelp")),
      h("div", { class: "goals" }, GOALS.map(g => h("button", { type: "button", class: "goal-b" + (d.goal === g.id ? " on" : ""), onclick: tap(() => {
        D().goal = g.id; Store.save(); closeModal(); Store.checkBadges().forEach(id => pendingCele.push({ badge: id })); Net.syncSoon(); render(); celebrate(); }) }, t("goal_" + g.id)))),
      btn(t("cancel"), "btn-ghost btn-sm", closeModal)]);
  }
  async function startCat(cat) {
    try { await Questions.ensure(cat); } catch (e) { console.error(e); toast(t("loadFail")); return; }
    const gl = goalOf(D()); if (!D().prog[cat] && gl && gl.start > 1) { D().prog[cat] = Questions.firstAt(cat, gl.start); Store.save(); }
    const cur = Questions.at(cat, D().prog[cat] || 1);
    if (!cur) { confirmBox(catName(cat), t("allDone"), t("restart"), () => { D().prog[cat] = 1; Store.save(); startCat(cat); }, t("back")); return; }
    game = { cat, item: cur, answered: null, spent: 0, streak: 0, session: 0, hidden: [] };
    go("game");
  }
  function leaveGame() { const back = game && game.practice ? "mistakes" : "home"; stopTimer(); game = null; Store.save(); Net.syncNow().catch(() => {}); go(back); }

  /* ---------- daily goal, streak, chest ---------- */
  function dailyCard() {
    const d = D(), n = Daily.todayCount(d), pct = Math.min(100, n / Daily.GOAL * 100);
    return h("button", { type: "button", class: "daily-card" + (Daily.chestReady(d) ? " ready" : ""), onclick: tap(() => go("daily")) },
      h("span", { class: "daily-flame" }, ic("flame", 28), h("b", {}, Daily.streak(d))),
      h("span", { class: "grow" }, h("b", {}, Daily.chestReady(d) ? t("openChest") : n >= Daily.GOAL ? t("goalDone") : t("dailyTitle")),
        h("small", {}, t("todayGoal", { n: Math.min(n, Daily.GOAL), g: Daily.GOAL })), h("span", { class: "bar thin" }, h("i", { style: `width:${pct}%` }))),
      ic("chevron", 18));
  }
  const subHeader = title => h("header", { class: "topbar" }, h("button", { type: "button", class: "icon-btn", "aria-label": t("back"), onclick: tap(onBack) }, ic("back")), h("h1", {}, title), h("span", { class: "spacer" }));
  function rDaily() {
    const d = D(), s = Daily.state(d), n = Daily.todayCount(d), ready = Daily.chestReady(d);
    const cells = Array.from({ length: 28 }, (_, i) => { const k = Daily.shift(i - 27), c = s.days[k] || 0; return h("span", { class: "day" + (c >= Daily.GOAL ? " full" : c ? " some" : "") + (i === 27 ? " today" : ""), title: `${k}: ${c}`, "aria-label": `${k}: ${c}` }, String(+k.slice(8))); });
    return h("main", { class: "screen" }, subHeader(t("dailyTitle")),
      h("div", { class: "card hero-w" }, spark(n >= Daily.GOAL ? "cheer" : "happy", 90), h("h3", {}, t("streakDays", { n: Daily.streak(d) })), h("p", { class: "muted" }, t("todayGoal", { n: Math.min(n, Daily.GOAL), g: Daily.GOAL })),
        h("div", { class: "bar thin" }, h("i", { style: `width:${Math.min(100, n / Daily.GOAL * 100)}%` })),
        ready ? btn(t("openChest"), "btn-primary btn-big", () => { const xp = Daily.openChest(D()); Store.save(); Net.syncSoon(); confetti(80); Sfx.play("win"); toast(t("chestGot", { n: xp })); render(); })
          : h("p", { class: "small muted" }, s.chest === Daily.today() ? t("chestTaken") : t("chestLocked"))),
      h("h2", { class: "sec" }, t("last28")), h("div", { class: "cal" }, cells), h("p", { class: "muted small center-t" }, t("bestDaily", { n: s.best })),
      h("button", { type: "button", class: "daily-card", onclick: tap(() => go("mistakes")) }, spark("think", 48), h("span", { class: "grow" }, h("b", {}, t("mistakes")), h("small", {}, t("mistakesSub", { n: s.mistakes.length }))), ic("chevron", 18)));
  }

  /* ---------- mistakes book ---------- */
  async function loadMistakes() {
    const out = [];
    for (const m of Daily.state(D()).mistakes) {
      const list = await Questions.ensure(m.c);
      const q = list.find(x => x.k === m.k); if (q) out.push(q);
    }
    return out;
  }
  function rMistakes() {
    const box = h("div", { class: "stack" }, h("div", { class: "skeleton" }, "..."));
    loadMistakes().then(qs => {
      if (current !== "mistakes") return;
      if (!qs.length) { box.replaceChildren(h("div", { class: "center-t" }, spark("cheer", 100), h("p", { class: "muted" }, t("noMistakes")))); return; }
      box.replaceChildren(btn(t("practise"), "btn-primary btn-big", () => startPractice(qs)),
        ...qs.slice(0, 50).map(q => h("div", { class: "card mistake" }, h("small", { class: "muted" }, catName(q.c) + " · " + t("question") + " " + q.n), h("p", {}, h("b", {}, q.q)), h("p", { class: "ans" }, "✔ " + q.o[q.a]), h("p", { class: "muted small" }, q.e))));
    }).catch(e => { console.error(e); toast(t("loadFail")); });
    return h("main", { class: "screen" }, subHeader(t("mistakes")), box);
  }
  function startPractice(qs) {
    const list = qs.slice(0, 20);
    game = { practice: list, i: 0, cat: list[0].c, item: { q: list[0], pos: 1, total: list.length }, answered: null, spent: 0, streak: 0, session: 0, hidden: [] };
    go("game");
  }

  /* ---------- helps ---------- */
  function helpRow(g) {
    const d = D(), q = g.item.q;
    const make = (label, count, off, fn) => h("button", { type: "button", class: "help", disabled: off, onclick: tap(fn) }, label, count == null ? null : h("em", {}, String(count)));
    return h("div", { class: "helps" },
      make(t("fifty"), Daily.left(d, "fifty"), !Daily.left(d, "fifty") || g.hidden.length > 1, () => { if (Daily.use(D(), "fifty")) { g.hidden = Daily.fifty(q.a); Store.save(); render(); } }),
      make(t("hintBtn"), Daily.left(d, "hint"), !Daily.left(d, "hint") || g.hidden.length > 1, () => { const x = Daily.hint(q.a, g.hidden); if (x != null && Daily.use(D(), "hint")) { g.hidden = g.hidden.concat(x); Store.save(); render(); } }),
      g.practice ? null : make(t("skip"), null, !Daily.canSkip(d, g.cat), () => { if (Daily.useSkip(D(), g.cat)) { D().prog[g.cat] = q.n + 1; Store.save(); nextQ(); } }));
  }
  function rGame() {
    const g = game, c = CATS.find(x => x.id === g.cat), q = g.item.q, total = g.item.total, d = D();
    const opts = q.o.map((txt, i) => {
      let cls = "opt";
      if (g.answered) { if (i === q.a) cls += " right"; else if (i === g.answered.choice) cls += " wrong"; else cls += " dim"; }
      const gone = !g.answered && g.hidden.includes(i); if (gone) cls += " gone";
      return h("button", { type: "button", class: cls, disabled: !!g.answered || gone, onclick: () => onAnswer(i), "aria-label": "ABCD"[i] + ". " + txt }, h("span", { class: "opt-l" }, "ABCD"[i]), h("span", { class: "opt-t" }, txt), g.answered && i === q.a ? h("span", { class: "opt-m" }, "✔") : g.answered && i === g.answered.choice ? h("span", { class: "opt-m" }, "✖") : null);
    });
    let fb = null;
    if (g.answered) {
      const a = g.answered;
      const ri = rankIndex(d.xp), r = RANKS[ri], nx = RANKS[ri + 1];
      const pctOf = xp => nx ? Math.max(0, Math.min(100, (xp - r.xp) / (nx.xp - r.xp) * 100)) : 100;
      fb = h("div", { class: "fb " + (a.right ? "ok" : "bad"), role: "status" },
        h("div", { class: "fb-top" }, spark(a.right ? "cheer" : a.timeout ? "think" : "oops", 64),
          h("div", {}, h("div", { class: "fb-h" }, a.right ? `${t("correct")}${a.points ? ` +${a.points} XP` : ""}` : (a.timeout ? t("timeup") : t("wrong"))), h("div", { class: "fb-say" }, a.line))),
        a.right && !g.practice ? h("div", { class: "lvl" }, h("small", {}, rankName(r)), h("div", { class: "bar thin" }, h("i", { id: "lvlfill", style: `width:${pctOf(d.xp - a.points)}%`, "data-to": pctOf(d.xp) }))) : a.right ? null : h("div", { class: "fb-a" }, t("rightAnswer") + ": ", h("b", {}, q.o[q.a])),
        /^(Correct answer:|सही उत्तर:)/.test(q.e) ? null : h("p", { class: "fb-e" }, q.e),
        btn(t("next"), "btn-primary btn-big", nextQ));
    }
    return h("main", { class: "screen game", style: `--c1:${c.c1};--c2:${c.c2}` },
      h("header", { class: "game-top" },
        h("button", { type: "button", class: "icon-btn", "aria-label": t("back"), onclick: tap(leaveGame) }, ic("close")),
        h("div", { class: "chip", style: grad(c.c1, c.c2) }, ic("cat_" + c.id, 18), " " + catName(g.cat)),
        h("div", { class: "stat" }, h("span", { id: "streak", class: "streak s" + Math.min(3, Math.floor((g.streak + 2) / 3)) }, ic("flame", 18), " " + g.streak), h("span", { class: "xpv" }, d.xp.toLocaleString() + " XP"))),
      h("div", { class: "qno" }, `${g.practice ? t("practice") + " · " : ""}${t("question")} ${g.item.pos.toLocaleString()} ${t("of")} ${total.toLocaleString()}`, q.d ? h("span", { class: "lv lv" + q.d }, t("lv" + q.d)) : null),
      h("div", { class: "bar thin" }, h("i", { style: `width:${Math.round(g.item.pos / total * 100)}%` })),
      h("div", { class: "timer" + (g.answered ? " off" : "") }, h("div", { class: "tbar" }, h("i", { id: "tfill", style: "width:100%" })), h("span", { id: "tsec" }, (q.t || TIME) + "")),
      h("section", { class: "qcard" }, h("h2", {}, q.q)), h("div", { class: "opts" }, opts), g.answered ? null : helpRow(g), fb);
  }
  function startTimer() { stopTimer(); lastTick = performance.now(); timer = setInterval(tick, 100); }
  function stopTimer() { if (timer) clearInterval(timer); timer = null; }
  function tick() {
    const now = performance.now(), dt = (now - lastTick) / 1000; lastTick = now;
    const ctx = current === "game" ? game : current === "weeklyPlay" ? wk : null;
    if (!ctx || ctx.answered || paused || modalEl) return;
    ctx.spent += Math.min(dt, 1);
    const limit = limitOf(), left = Math.max(0, limit - ctx.spent), f = document.getElementById("tfill"), s = document.getElementById("tsec");
    if (f) { f.style.width = (left / limit * 100) + "%"; f.parentElement.classList.toggle("low", left < 6); } if (s) s.textContent = Math.ceil(left);
    if (left <= 0) (current === "game" ? onAnswer(-1) : wkAnswer(-1));
  }

  function onAnswer(choice) {
    const g = game; if (!g || g.answered) return; stopTimer();
    const q = g.item.q, d = D(), right = choice === q.a, frac = Math.min(1, g.spent / (q.t || TIME));
    const before = rankIndex(d.xp), skBefore = g.practice ? 0 : skillOf(d, g.cat); let points = 0;
    if (g.practice) {                                     // practice: no XP, a right answer clears the mistake
      if (right) { g.streak++; Daily.clearMistake(d, q.k); Sfx.play("correct"); Sfx.vibe(15); } else { g.streak = 0; Sfx.play("wrong"); Sfx.vibe([30, 40, 30]); }
      g.answered = { choice, right, points: 0, timeout: choice === -1, line: right ? pickLine("praise") : pickLine("comfort") };
      Store.save(); render(); if (right) confetti(24); return;
    }
    if (right) {
      g.streak++; points = Daily.points(frac, g.streak);
      d.xp += points; d.correct++; d.cat[g.cat] = (d.cat[g.cat] || 0) + 1; d.week.xp += points; d.bestStreak = Math.max(d.bestStreak, g.streak); g.session += points;
      Sfx.play("correct"); Sfx.vibe(15);
      if (Daily.recordCorrect(d)) pendingCele.push({ goal: true });
    } else { g.streak = 0; d.wrong++; Daily.addMistake(d, q); Sfx.play("wrong"); Sfx.vibe([30, 40, 30]); }
    d.prog[g.cat] = q.n + 1;
    if (!d.lvl) d.lvl = {}; const L = d.lvl[g.cat] || (d.lvl[g.cat] = []), li = Math.max(1, Math.min(STEPS, q.d || 1)) - 1;
    L[li] = [((L[li] || [])[0] || 0) + 1, ((L[li] || [])[1] || 0) + (right ? 1 : 0)];
    const skAfter = skillOf(d, g.cat); if (skAfter > skBefore) pendingCele.push({ skill: g.cat, lvl: skAfter });
    const timeout = choice === -1;
    const line = right ? (g.streak >= 3 ? t("streakMsg", { n: g.streak }) : pickLine("praise")) : timeout ? t("slow") : pickLine("comfort");
    g.answered = { choice, right, points, timeout, line };
    const after = rankIndex(d.xp); if (after > before) pendingCele.push({ rank: after });
    Store.checkBadges().forEach(id => pendingCele.push({ badge: id }));
    Store.save(); Net.syncSoon(); render();
    if (right) {
      confetti(g.streak >= 5 ? 60 : 32);
      countUp(document.querySelector(".xpv"), d.xp - points, d.xp, v => v.toLocaleString() + " XP");
      const bar = document.getElementById("lvlfill"); if (bar) setTimeout(() => { bar.style.width = bar.dataset.to + "%"; }, 60);
    }
    celebrate();
  }
  function nextQ() {
    const g = game; if (!g) return;
    if (g.practice) {
      g.i++;
      if (g.i >= g.practice.length) { game = null; go("mistakes"); toast(t("practiceDone")); return; }
      g.cat = g.practice[g.i].c; g.item = { q: g.practice[g.i], pos: g.i + 1, total: g.practice.length }; g.answered = null; g.spent = 0; g.hidden = []; render(); return;
    }
    const nx = Questions.at(g.cat, D().prog[g.cat] || 1);
    if (!nx) { Store.save(); game = null; go("home"); setTimeout(() => confirmBox(catName(g.cat), t("allDone"), t("restart"), () => { D().prog[g.cat] = 1; Store.save(); startCat(g.cat); }, t("back")), 200); return; }
    g.item = nx; g.answered = null; g.spent = 0; g.hidden = []; render();
  }
  function celebrate() {
    if (!pendingCele.length || modalEl) return; const c = pendingCele.shift(); confetti(70); Sfx.play("win"); Sfx.vibe([20, 30, 20, 30, 60]);
    if (c.goal) { modal([spark("cheer", 120), h("h2", {}, t("goalCele")), h("h1", { class: "big" }, t("streakDays", { n: Daily.streak(D()) })), btn(t("openChest"), "btn-primary btn-big", () => { closeModal(); pendingCele = []; stopTimer(); game = null; go("daily"); }), btn(t("continue"), "btn-ghost btn-big", () => { closeModal(); celebrate(); })], { sticky: true }); return; }
    if (c.skill) { const k = SKILL_COLORS[c.lvl]; modal([h("div", { class: "cele", style: grad(k[0], k[1]) }, h("div", { class: "cele-ic", html: iconSvg("cat_" + c.skill, 64) })), h("h2", {}, t("levelUp")), h("p", {}, catName(c.skill)), h("h1", { class: "big" }, t("lv" + c.lvl)), btn(t("continue"), "btn-primary btn-big", () => { closeModal(); celebrate(); })], { sticky: true }); return; }
    if (c.rank != null) { const r = RANKS[c.rank]; modal([h("div", { class: "cele", style: grad(r.c[0], r.c[1]) }, h("div", { class: "cele-ic", html: glyphSvg(RANK_ART[c.rank], 64) })), h("h2", {}, t("rankUp")), h("p", {}, t("youAre")), h("h1", { class: "big" }, rankName(r)), btn(t("continue"), "btn-primary btn-big", () => { closeModal(); celebrate(); })], { sticky: true }); }
    else { const b = BADGES.find(x => x.id === c.badge); modal([h("div", { class: "cele-badge", html: badgeSvg(b, 128) }), h("h2", {}, t("newBadge")), h("h1", { class: "big" }, b[I18N.lang] || b.en), h("p", { class: "muted" }, b["d_" + I18N.lang]), btn(t("continue"), "btn-primary btn-big", () => { closeModal(); celebrate(); })], { sticky: true }); }
  }

  /* ---------- weekly challenge ---------- */
  const local = () => D().weekly;
  function rWeekly() {
    if (guest()) return h("main", { class: "screen" }, header(t("weeklyTitle")), h("p", { class: "muted lead" }, t("weeklySub")), needAccount());
    const box = h("div", { class: "stack" }, h("div", { class: "skeleton" }, t("connecting")));
    loadWeekly(box);
    return h("main", { class: "screen" }, header(t("weeklyTitle")), h("p", { class: "muted lead" }, t("weeklySub")), box);
  }
  async function loadWeekly(box) {
    let ch = null, res = null, err = null;
    try { ch = await Net.get("/api/weekly"); await sendWeekly(); res = await Net.get("/api/weekly/results"); } catch (e) { err = e; }
    if (current !== "weekly") return;
    const done = ch && local()[ch.week], parts = [];
    if (err && !ch) parts.push(h("div", { class: "card warn center-t" }, spark("oops", 84), h("p", {}, t("offline")), btn(t("retry"), "btn-ghost", () => go("weekly"))));
    else if (!ch.published) parts.push(h("div", { class: "card hero-w" }, spark("think", 90), h("h3", {}, ch.week), h("p", {}, t("notPublished"))));
    else {
      const title = (ch.title && (ch.title[I18N.lang] || ch.title.en)) || t("weeklyTitle");
      parts.push(h("div", { class: "card hero-w" }, h("div", { class: "hero-ic" }, "📰"), h("h3", {}, title), h("p", { class: "muted" }, `${ch.questions.length} Q · ${t("endsIn")} ${fmtIst(ch.ends_at)}`),
        done ? h("div", { class: "done-w" }, h("b", {}, t("alreadyDone")), h("div", {}, `${t("score")}: ${done.score} · ${done.correct}/${done.total}`), btn(t("wkReview"), "btn-ghost", () => { wkShown = ch.week; go("wkResult"); })) : btn(t("startChallenge"), "btn-primary btn-big", () => startWeekly(ch))));
    }
    const mine = (res && res.mine) || Object.entries(local()).map(([week, r]) => Object.assign({ week }, r)).sort((a, b) => b.week.localeCompare(a.week));
    parts.push(h("h2", { class: "sec" }, t("pastResults")));
    parts.push(mine.length ? h("div", { class: "list" }, mine.map(r => h("div", { class: "row" }, h("b", {}, r.week), h("span", { class: "grow" }, `${r.correct}/${r.total}`), h("span", { class: "pill" }, `${r.score} ${t("xp")}`)))) : h("p", { class: "muted" }, t("noResults")));
    if (res && res.top && res.top.length) {
      parts.push(h("h2", { class: "sec" }, t("topThisWeek")));
      parts.push(h("div", { class: "list" }, res.top.slice(0, 10).map((r, i) => h("div", { class: "row" }, h("b", {}, "#" + (i + 1)), h("span", { class: "grow" }, `${flag(r.country)} ${r.name}`), h("span", { class: "pill" }, r.score), r.id === D().net.id ? null : moreBtn(r, "weekly")))));
    }
    box.replaceChildren(...parts);
  }
  function startWeekly(ch) {
    wk = { ch, i: 0, correct: 0, spent: 0, total_ms: 0, answered: null, answers: [], week: ch.week };
    Net.call("/api/weekly/start", {}).catch(() => {});
    go("weeklyPlay");
  }
  const loc = o => (o && typeof o === "object" && !Array.isArray(o)) ? (o[I18N.lang] || o.en) : o;
  function rWeeklyPlay() {
    const q = wk.ch.questions[wk.i], txt = loc(q.q), opts = loc(q.o), ex = loc(q.e);
    const os = opts.map((o, i) => {
      let cls = "opt"; if (wk.answered) cls += i === q.a ? " right" : i === wk.answered.choice ? " wrong" : " dim";
      return h("button", { type: "button", class: cls, disabled: !!wk.answered, onclick: () => wkAnswer(i) }, h("span", { class: "opt-l" }, "ABCD"[i]), h("span", { class: "opt-t" }, o));
    });
    const fb = wk.answered ? h("div", { class: "fb " + (wk.answered.right ? "ok" : "bad"), role: "status" }, h("div", { class: "fb-h" }, wk.answered.right ? "✔ " + t("correct") : "✖ " + t("wrong")), wk.answered.right ? null : h("div", { class: "fb-a" }, t("rightAnswer") + ": ", h("b", {}, opts[q.a])), ex ? h("p", { class: "fb-e" }, ex) : null, btn(t("next"), "btn-primary btn-big", wkNext)) : null;
    return h("main", { class: "screen game", style: "--c1:#12D8B0;--c2:#5B2EFF" },
      h("header", { class: "game-top" }, h("button", { type: "button", class: "icon-btn", onclick: tap(onBack) }, ic("close")), h("div", { class: "chip", style: grad("#12D8B0", "#5B2EFF") }, ic("calendar", 18), " " + t("weeklyTitle")), h("div", { class: "stat" }, h("span", {}, `${wk.correct} ✔`))),
      h("div", { class: "qno" }, `${t("question")} ${wk.i + 1} ${t("of")} ${wk.ch.questions.length}`),
      h("div", { class: "timer" + (wk.answered ? " off" : "") }, h("div", { class: "tbar" }, h("i", { id: "tfill", style: "width:100%" })), h("span", { id: "tsec" }, TIME + "")),
      h("section", { class: "qcard" }, h("h2", {}, txt)), h("div", { class: "opts" }, os), fb);
  }
  function wkAnswer(choice) {
    if (!wk || wk.answered) return; stopTimer(); const q = wk.ch.questions[wk.i], right = choice === q.a;
    wk.total_ms += Math.round(Math.min(wk.spent, TIME) * 1000); if (right) wk.correct++;
    wk.answers[wk.i] = choice;
    wk.answered = { choice, right }; Sfx.play(right ? "correct" : "wrong"); Sfx.vibe(right ? 15 : [30, 40, 30]); render();
  }
  async function wkNext() {
    wk.i++; wk.spent = 0; wk.answered = null;
    if (wk.i < wk.ch.questions.length) { render(); return; }
    const total = wk.ch.questions.length, correct = wk.correct, ms = Math.max(1000, wk.total_ms), week = wk.week, answers = wk.answers;
    const title = wk.ch.title;
    const score = correct ? correct * 100 + Math.max(0, 50 * total - Math.floor(ms / 1000)) : 0;    // the server's score replaces this
    wk = null;
    local()[week] = { score, correct, total, time_ms: ms, sent: false, answers, title }; Store.save();   // saved first, so it cannot be lost
    await sendWeekly();
    Store.checkBadges().forEach(id => pendingCele.push({ badge: id })); Sfx.play("win"); wkShown = week; go("wkResult"); confetti(60); celebrate();
  }

  async function sendWeekly() {
    if (await Daily.flushWeekly(D(), body => Net.call("/api/weekly/submit", body))) Store.save();
  }

  /* ---------- weekly result + share card ---------- */
  let wkShown = null;
  function rWkResult() {
    const week = wkShown || weekId(), r = local()[week];
    if (!r) return h("main", { class: "screen" }, subHeader(t("wkResult")), h("p", { class: "muted" }, t("noResults")));
    let standing = null;
    const info = h("div", { class: "stack center-t" }, r.sent === false ? h("p", { class: "muted small" }, t("wkPending")) : r.sent === "refused" ? h("p", { class: "muted small" }, t("wkRefused")) : null);
    Net.get("/api/weekly/results").then(res => {
      if (res.week !== week || !res.standing) return;
      standing = res.standing;
      info.replaceChildren(h("h3", {}, t("wkRank", { r: standing.rank, n: standing.players })),
        h("p", { class: "muted" }, standing.percentile == null ? t("wkFirst") : t("wkBetter", { p: standing.percentile })),
        res.week_streak > 1 ? h("p", { class: "pill" }, "🔥 " + t("wkWeeks", { n: res.week_streak })) : "");
    }).catch(() => {});
    return h("main", { class: "screen" }, subHeader(t("wkResult")),
      h("div", { class: "card hero-w" }, spark(r.correct * 2 >= r.total ? "cheer" : "happy", 100), h("p", { class: "muted" }, week), h("h1", { class: "big" }, String(r.score)), h("p", {}, `${r.correct}/${r.total} ✔`), info),
      btn(t("wkShare"), "btn-primary btn-big", () => shareResult(week, r, standing)));
  }
  function shareCard(week, r, standing) {
    const c = document.createElement("canvas"); c.width = c.height = 1080; const x = c.getContext("2d");
    const g = x.createLinearGradient(0, 0, 1080, 1080); g.addColorStop(0, "#7B4DFF"); g.addColorStop(1, "#FF4F8B"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
    x.fillStyle = "#fff"; x.beginPath(); if (x.roundRect) x.roundRect(80, 80, 920, 920, 60); else x.rect(80, 80, 920, 920); x.fill();
    const line = (text, y, size, colour) => { x.fillStyle = colour; x.font = `800 ${size}px system-ui, sans-serif`; x.textAlign = "center"; x.fillText(text, 540, y, 840); };
    line("⚡ QuizSpark", 220, 72, "#5B2EFF"); line(t("weeklyTitle") + " · " + week, 310, 44, "#6b6591");
    line(String(r.score), 570, 220, "#FF4F8B"); line(`${r.correct}/${r.total} ✔`, 690, 70, "#231a4d");
    if (standing) line(t("wkRank", { r: standing.rank, n: standing.players }), 790, 52, "#231a4d");
    line((D().name || t("friend")) + " " + flag(D().country), 880, 48, "#6b6591"); line("yygamesstudio.com", 950, 36, "#5B2EFF");
    return c;
  }
  async function shareResult(week, r, standing) {
    const canvas = shareCard(week, r, standing), url = canvas.toDataURL("image/png"), text = t("wkShareText", { s: r.score });
    try {
      if (native()) { await native().shareImage({ base64: url.split(",")[1], text }); return; }
      const blob = await new Promise(ok => canvas.toBlob(ok, "image/png")), file = new File([blob], "quizspark-result.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text }); return; }
      h("a", { href: url, download: "quizspark-result.png" }).click(); toast(t("wkSaved"));
    } catch (e) { console.warn("share", e.message); }
  }

  /* ---------- leaderboard ---------- */
  function rRanks() {
    if (guest()) return h("main", { class: "screen" }, header(t("leaderboard")), needAccount());
    const box = h("div", { class: "stack" }, h("div", { class: "skeleton" }, t("connecting")));
    const seg = (items, cur, set) => h("div", { class: "seg" }, items.map(([k, l]) => h("button", { type: "button", class: k === cur ? "on" : "", onclick: tap(() => { set(k); go("ranks"); }) }, l)));
    loadBoard(box);
    return h("main", { class: "screen" }, header(t("leaderboard")), seg([["global", "🌍 " + t("global")], ["friends", "👥 " + t("friends")]], lb.scope, k => (lb.scope = k)),
      seg([["weekly", t("weeklyBoard")], ["overall", t("overall")]], lb.period, k => (lb.period = k)), box);
  }
  async function loadBoard(box) {
    let r = null, err = null;
    try { await Net.syncNow().catch(() => {}); r = await Net.get(`/api/leaderboard?scope=${lb.scope}&period=${lb.period}`); } catch (e) { err = e; }
    if (current !== "ranks") return;
    const d = D(), parts = [];
    if (err) { box.replaceChildren(h("div", { class: "card warn center-t" }, spark("oops", 84), h("p", {}, t("offline")), btn(t("retry"), "btn-ghost", () => go("ranks")))); return; }
    if (lb.scope === "friends") parts.push(friendBox());
    parts.push(h("div", { class: "meta" }, "🕖 " + t("updatedAt"), h("br"), `${t("lastUpdated")}: ${fmtIst(r.snapshot_at)} · ${t("nextUpdate")}: ${fmtIst(r.next_refresh)}`));
    if (!r.rows.length) parts.push(h("div", { class: "center-t" }, spark("wave", 90), h("p", { class: "muted" }, lb.scope === "friends" ? t("noFriends") : t("noRows"))));
    else parts.push(h("div", { class: "list lb" }, r.rows.map(row => h("div", { class: "row" + (row.you ? " me" : "") },
      h("b", { class: "rk" }, row.rank <= 3 ? ["🥇", "🥈", "🥉"][row.rank - 1] : row.rank),
      avatarEl(row.avatar ? `${Net.base()}/api/avatar/${row.id}?v=${encodeURIComponent(r.snapshot_at)}` : "", row.name, 38), h("span", { class: "grow nm" }, `${flag(row.country)} ${row.name}`, row.you ? h("em", {}, " (" + t("you") + ")") : null), row.you ? null : moreBtn(row, "ranks"), h("span", { class: "pill" }, row.xp.toLocaleString() + " XP")))));
    if (r.my_rank == null) parts.push(h("p", { class: "muted center-t" }, t("notRanked") + " " + (lb.period === "weekly" ? d.week.xp : d.xp).toLocaleString() + " XP"));
    box.replaceChildren(...parts);
  }
  function friendBox() {
    const d = D(), inp = h("input", { class: "field", placeholder: t("enterCode"), maxlength: 6, autocapitalize: "characters", style: "text-transform:uppercase" });
    return h("div", { class: "card" }, h("div", { class: "fc" }, h("small", {}, t("friendCode")), h("b", { class: "code" }, d.net.code || "······"), btn(t("copy"), "btn-ghost btn-sm", () => { try { navigator.clipboard.writeText(d.net.code); } catch (e) {} toast(t("copied")); })),
      h("div", { class: "addrow" }, inp, btn(t("add"), "btn-primary btn-sm", async () => {
        try { const r = await Net.call("/api/friends/add", { code: inp.value.trim() }); d.friends = Math.max(d.friends, 1); Store.save(); Store.checkBadges().forEach(id => pendingCele.push({ badge: id })); toast(t("friendAdded", { n: r.name })); go("ranks"); celebrate(); }
        catch (e) { toast(e.server ? e.message : t("offline")); } })));
  }
  /* ---------- report and block: names and photos are written by players ---------- */
  function moreBtn(who, screen) {
    return h("button", { type: "button", class: "more", "aria-label": t("moreFor", { name: who.name }), onclick: tap(() => playerMenu(who, screen)) }, "⋮");
  }
  function playerMenu(who, screen) {
    const send = async (path, body, done) => {
      closeModal();
      try { await Net.call(path, body); toast(t(done)); if (current === screen) go(screen); }
      catch (e) { toast(e.server ? e.message : t("offline")); }
    };
    modal([h("h2", {}, who.name), h("div", { class: "stack" },
      btn(t("reportName"), "btn-ghost", () => send("/api/report", { id: who.id, reason: "name" }, "reported")),
      btn(t("reportPhoto"), "btn-ghost", () => send("/api/report", { id: who.id, reason: "photo" }, "reported")),
      btn(t("reportOther"), "btn-ghost", () => send("/api/report", { id: who.id, reason: "other" }, "reported")),
      btn(t("block"), "btn-danger", () => confirmBox(t("blockTitle", { name: who.name }), t("blockMsg"), t("block"), () => send("/api/block", { id: who.id }, "blockedDone"))),
      btn(t("cancel"), "btn-ghost", closeModal))]);
  }
  async function blockedList() {
    let list;
    try { list = (await Net.get("/api/blocks")).blocked; } catch (e) { toast(t("offline")); return; }
    modal([h("h2", {}, t("blockedPlayers")),
      list.length ? h("div", { class: "list" }, list.map(p => h("div", { class: "row" }, h("span", { class: "grow nm" }, p.name),
        btn(t("unblock"), "btn-ghost btn-sm", async () => { try { await Net.call("/api/unblock", { id: p.id }); blockedList(); } catch (e) { toast(t("offline")); } }))))
        : h("p", { class: "muted" }, t("noBlocked")),
      btn(t("cancel"), "btn-ghost", closeModal)]);
  }
  function toast(msg) { const x = h("div", { class: "toast" }, msg); document.body.append(x); setTimeout(() => x.remove(), 2400); }

  /* ---------- apps ---------- */
  const BUNDLED_APPS = [{ id: "quizspark-web", name: "QuizSpark (web)", tagline: "The original QuizSpark quiz in your browser", url: "https://yygamesstudio.com/quizspark/", status: "live" }, { id: "more", name: "More games coming soon", tagline: "New casual apps and games from yygamesstudio", url: "https://yygamesstudio.com/", status: "soon" }];
  function rApps() {
    const box = h("div", { class: "stack" });
    const draw = apps => box.replaceChildren(...apps.map((a, i) => h("div", { class: "app-card", style: grad(["#7B4DFF", "#12D8B0", "#FF8A3D", "#FF5CA8"][i % 4], ["#FF4F8B", "#0A8F9E", "#FF3D6E", "#5B2EFF"][i % 4]) },
      h("div", { class: "app-ic" }, a.status === "soon" ? "✨" : "🎮"), h("div", { class: "app-tx" }, h("b", {}, a.name), h("small", {}, a.tagline)),
      a.status === "soon" ? h("span", { class: "pill light" }, t("soon")) : btn(t("open"), "btn-light btn-sm", () => window.open(a.url, "_blank")))));
    draw(BUNDLED_APPS);
    Net.req("/api/apps").then(j => { if (current === "apps" && j.apps && j.apps.length) draw(j.apps); }).catch(() => {});
    return h("main", { class: "screen" }, header(t("appsTitle")), box);
  }

  /* ---------- accounts ---------- */
  const guest = () => IS_WEB && !D().net.id;
  function createCard() {
    const name = h("input", { class: "field", placeholder: t("yourName"), maxlength: 24, value: D().name, "aria-label": t("yourName") });
    const agree = h("input", { type: "checkbox", id: "agree" });
    const go1 = btn(t("createBtn"), "btn-primary", async () => {
      const n = name.value.trim().slice(0, 24);
      if (!n) { toast(t("needName")); name.focus(); return; }
      if (!agree.checked) { toast(t("needAgree")); return; }
      go1.disabled = true;
      try { await Net.create(n); render(); } catch (e) { go1.disabled = false; toast(e.status === 429 ? e.message : t("offline")); }
    });
    return h("div", { class: "card acct" }, h("h3", {}, t("createTitle")), h("p", { class: "muted small" }, t("createHelp")), name,
      h("p", { class: "muted small" }, t("rules")), h("label", { class: "agree" }, agree, h("span", {}, t("agreeRules"))),
      go1, btn(t("haveCode"), "btn-ghost btn-sm", signInDialog));
  }
  function signInDialog() {
    const inp = h("input", { class: "field", placeholder: t("codePaste"), "aria-label": t("codePaste"), autocomplete: "off", autocapitalize: "none", spellcheck: "false" });
    modal([h("h2", {}, t("codeTitle")), h("p", { class: "muted" }, t("codeHelp")), inp,
      h("div", { class: "row-btns" }, btn(t("cancel"), "btn-ghost", closeModal), btn(t("signIn"), "btn-primary", async () => {
        try { await Net.signIn(inp.value); closeModal(); toast(t("signedIn")); render(); }
        catch (e) { toast(t(e.message === "badcode" ? "badCode" : "offline")); }
      }))]);
  }
  function codeCard() {
    if (!D().net.id) return null;
    return h("div", { class: "card acct" }, h("h3", {}, t("myCode")), h("p", { class: "muted small" }, t("myCodeHelp")),
      btn(t("copyCode"), "btn-light btn-sm", async () => {
        try { await navigator.clipboard.writeText(Net.signInCode()); toast(t("copied")); }
        catch (e) { modal([h("h2", {}, t("myCode")), h("p", { class: "code-full" }, Net.signInCode()), btn(t("cancel"), "btn-ghost", closeModal)]); }
      }),
      IS_WEB ? btn(t("signOut"), "btn-ghost btn-sm", () => confirmBox(t("signOut"), t("signOutMsg"), t("signOut"), async () => { await Net.signOut(); go("home"); })) : null);
  }
  const needAccount = () => h("div", { class: "card center-t" }, spark("wave", 84), h("p", {}, t("needAccount")), btn(t("createBtn"), "btn-primary", () => go("me")));

  /* ---------- profile ---------- */
  function rMe() {
    if (guest()) return h("main", { class: "screen" }, header(t("profile"), h("button", { type: "button", class: "icon-btn", "aria-label": t("settings"), onclick: tap(() => go("settings")) }, ic("gear"))), createCard(), rankCard());
    const d = D(), acc = d.correct + d.wrong ? Math.round(d.correct / (d.correct + d.wrong) * 100) : 0, got = BADGES.filter(b => d.badges[b.id]).length;
    const nameIn = h("input", { class: "field", value: d.name, placeholder: t("yourName"), maxlength: 24, onchange: e => {
      const name = e.target.value.trim().slice(0, 24), save = () => { D().name = name; Store.save(); Net.pushProfile().catch(() => {}); };
      if (D().rulesOk || !name) { save(); return; }
      e.target.value = D().name;                         // nothing is saved or sent until the rules are accepted
      confirmBox(t("rulesTitle"), t("rules"), t("agree"), () => { D().rulesOk = true; save(); render(); });
    } });
    const file = h("input", { type: "file", accept: "image/*", hidden: true, onchange: e => pickPhoto(e.target.files[0]) });
    return h("main", { class: "screen" }, header(t("profile"), h("button", { type: "button", class: "icon-btn", "aria-label": t("settings"), onclick: tap(() => go("settings")) }, ic("gear"))),
      h("div", { class: "me-top" }, h("button", { type: "button", class: "photo", "aria-label": t("changePhoto"), onclick: () => { if (D().rulesOk) file.click(); else confirmBox(t("rulesTitle"), t("rules"), t("agree"), () => { D().rulesOk = true; Store.save(); file.click(); }); } }, avatarEl(d.avatar, d.name, 96, true), h("span", { class: "cam" }, ic("camera", 18))), file,
        h("div", { class: "me-f" }, nameIn, h("button", { type: "button", class: "country", onclick: tap(countryPicker) }, h("span", { class: "flag" }, flag(d.country)), h("span", {}, d.country ? countryName(d.country) : t("nationality") + ": " + t("noCountry"))))),
      rankCard(), codeCard(),
      h("h2", { class: "sec" }, t("stats")), h("div", { class: "stats" }, [[d.correct.toLocaleString(), t("totalCorrect")], [acc + "%", t("accuracy")], [d.bestStreak, t("bestStreak")], [d.week.xp.toLocaleString(), t("weekly") + " XP"]].map(([v, l]) => h("div", { class: "stat-card" }, h("b", {}, v), h("small", {}, l)))),
      h("div", { class: "cat-stats" }, CATS.map(c => h("div", { class: "csr" }, h("span", { class: "csr-n", style: `color:${c.c2}` }, ic("cat_" + c.id, 20), h("span", {}, catName(c.id))), h("span", { class: "csr-r" }, skillOf(d, c.id) ? h("small", { class: "lvl-t" }, t("lv" + skillOf(d, c.id))) : null, h("b", {}, (d.cat[c.id] || 0).toLocaleString()))))),
      h("h2", { class: "sec" }, t("badges") + " · " + t("unlocked", { n: got, t: BADGES.length })),
      h("div", { class: "badges" }, BADGES.map(b => { const on = !!d.badges[b.id]; return h("button", { type: "button", class: "bd" + (on ? " on" : ""), onclick: tap(() => modal([h("div", { class: "cele-badge", html: badgeSvg(b, 120, !on) }), h("h2", {}, b[I18N.lang] || b.en), h("p", { class: "muted" }, b["d_" + I18N.lang]), btn(t("ok"), "btn-primary", closeModal)])) }, h("span", { html: badgeSvg(b, 64, !on) }), h("small", {}, b[I18N.lang] || b.en)); })));
  }
  function pickPhoto(f) {
    if (!f) return; const rd = new FileReader();
    rd.onload = () => { const img = new Image(); img.onload = () => {
      const S = 192, c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d"), m = Math.min(img.width, img.height);
      x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, S, S);
      let q = 0.85, out = c.toDataURL("image/jpeg", q); while (out.length > 60000 && q > 0.4) { q -= 0.1; out = c.toDataURL("image/jpeg", q); }
      D().avatar = out; Store.save(); Store.checkBadges().forEach(id => pendingCele.push({ badge: id })); Net.pushProfile().catch(() => {}); toast(t("photoSaved")); render(); celebrate();
    }; img.src = rd.result; }; rd.readAsDataURL(f);
  }
  function countryPicker() {
    const grid = h("div", { class: "countries" }), inp = h("input", { class: "field", placeholder: t("search"), type: "search" });
    const draw = () => { const f = inp.value.trim().toLowerCase(); grid.replaceChildren(...COUNTRIES.filter(c => !f || c.name.toLowerCase().includes(f) || c.code.toLowerCase() === f).map(c => h("button", { type: "button", class: "cn" + (D().country === c.code ? " on" : ""), onclick: tap(() => { D().country = c.code; Store.save(); Store.checkBadges().forEach(id => pendingCele.push({ badge: id })); Net.pushProfile().catch(() => {}); closeModal(); render(); celebrate(); }) }, h("span", { class: "flag" }, flag(c.code)), h("small", {}, c.name)))); };
    inp.addEventListener("input", draw); draw(); modal([h("h2", {}, t("pickCountry")), inp, grid, btn(t("cancel"), "btn-ghost", closeModal)]);
  }

  /* ---------- daily reminder (Android only, off unless the player turns it on) ---------- */
  const native = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Spark;
  async function setReminder(on) {
    const p = native(); if (!p) { toast(t("reminderOnlyApp")); return; }
    try {
      const r = await p.setReminder({ enabled: on, hour: 19, minute: 0, title: t("reminderTitle"), body: t("reminderBody") });
      D().reminder = !!(on && r.enabled); if (on && !r.enabled) toast(t("reminderDenied"));
    } catch (e) { console.warn(e); toast(t("reminderDenied")); }
    Store.save(); render();
  }

  /* ---------- settings ---------- */
  function rSettings() {
    const d = D(), srv = h("input", { class: "field", value: d.server, autocapitalize: "none", autocomplete: "off", spellcheck: "false" });
    const status = h("small", { class: "muted" }, "");
    const row = (label, ctl) => h("div", { class: "set-row" }, h("span", {}, label), ctl);
    const tog = key => h("button", { type: "button", class: "tog" + (d[key] ? " on" : ""), "aria-pressed": String(!!d[key]), onclick: e => { d[key] = !d[key]; Store.save(); const b = e.currentTarget; b.classList.toggle("on", d[key]); b.setAttribute("aria-pressed", String(!!d[key])); b.textContent = d[key] ? t("on") : t("off"); Music.sync(); } }, d[key] ? t("on") : t("off"));
    return h("main", { class: "screen" }, h("header", { class: "topbar" }, h("button", { type: "button", class: "icon-btn", "aria-label": t("back"), onclick: tap(onBack) }, ic("back")), h("h1", {}, t("settings")), h("span", { class: "spacer" })),
      h("div", { class: "card" }, h("h3", {}, t("language")), h("div", { class: "seg" }, I18N.langs.map(l => h("button", { type: "button", class: l.code === I18N.lang ? "on" : "", onclick: tap(() => setLanguage(l.code)) }, l.native)))),
      h("div", { class: "card" }, row(t("goal"), h("button", { type: "button", class: "tog on", onclick: tap(goalDialog) }, goalOf(d) ? t("goal_" + d.goal) : t("chooseGoal")))),
      h("div", { class: "card" }, row(t("sound"), tog("sound")), row(t("music"), tog("music")),
        row(t("volume"), h("input", { type: "range", class: "range", min: 0, max: 100, step: 5, value: Math.round(Sfx.level() * 100), "aria-label": t("volume"), oninput: e => { d.volume = e.target.value / 100; Store.save(); }, onchange: () => Sfx.play("correct") })),
        row(t("vibration"), tog("vibration")),
        IS_WEB ? null : row(t("reminder"), h("button", { type: "button", class: "tog" + (d.reminder ? " on" : ""), "aria-pressed": String(!!d.reminder), onclick: tap(() => setReminder(!D().reminder)) }, d.reminder ? t("on") : t("off"))),
        row(t("bigText"), h("button", { type: "button", class: "tog" + (d.bigText ? " on" : ""), "aria-pressed": String(!!d.bigText), onclick: tap(() => { D().bigText = !D().bigText; Store.save(); applyText(); render(); }) }, d.bigText ? t("on") : t("off"))),
        row(t("reports"), tog("reports")), h("p", { class: "muted small" }, t("reportsHelp"))),
      IS_WEB ? null : h("div", { class: "card" }, h("h3", {}, t("server")), h("p", { class: "muted" }, t("serverHint")), srv,
        h("div", { class: "row-btns" }, btn(t("save"), "btn-primary btn-sm", async () => { d.server = srv.value.trim() || DEFAULT_SERVER; d.serverChosen = true; Store.save(); status.textContent = t("connecting"); try { await Net.req("/api/ping"); status.textContent = "✔ " + t("online"); Net.syncSoon(); } catch (e) { status.textContent = "✖ " + t("offline"); } })), status),
      guest() && !d.offline ? null : h("div", { class: "card" }, h("h3", {}, t("account")), h("p", { class: "muted small" }, t(d.offline ? "accountGone" : "accountHelp")),
        d.offline ? null : btn(t("blockedPlayers"), "btn-ghost btn-sm", blockedList),
        d.offline ? btn(t("goOnline"), "btn-primary btn-sm", () => { D().offline = false; Store.save(); Net.syncSoon(); render(); })
          : btn(t("deleteAccount"), "btn-danger", () => confirmBox(t("deleteAccount"), t("deleteMsg"), t("erase"), async () => {
            try { await Net.deleteAccount(); toast(t("deleted")); } catch (e) { console.warn("delete account", e.message); toast(t("deleteFail")); }
            render();
          }))),
      h("div", { class: "card" }, btn(t("privacy"), "btn-light btn-sm", () => window.open("https://yygamesstudio.com/games/quizspark/privacy.html", "_blank")), adChoicesBtn()),
      h("div", { class: "card" }, btn(t("reset"), "btn-danger", () => confirmBox(t("resetTitle"), t("resetMsg"), t("erase"), () => { Store.resetProgress(); Net.syncNow().catch(() => {}); go("home"); }))),
      h("p", { class: "muted center-t small" }, t("version")));
  }

  window.addEventListener("scroll", () => { if (current === "home" && !calmMotion()) document.documentElement.style.setProperty("--py", Math.round(window.scrollY * -0.06) + "px"); }, { passive: true });

  /* ---------- boot ---------- */
  window.QSApp = { go, onBack, startCat, startPractice, render: () => render(), get game() { return game; }, onAnswer, nextQ };
  /* ---------- crash reports: only when the player turned them on ---------- */
  let reported = 0;
  function report(message, stack) {
    if (!D() || !D().reports || reported >= 5) return;
    reported++;
    Net.req("/api/error", { body: { message: String(message).slice(0, 300), stack: String(stack || "").slice(0, 1000), screen: current, version: APP_VERSION } }).catch(() => {});
  }
  window.addEventListener("error", e => report(e.message, e.error && e.error.stack));
  window.addEventListener("unhandledrejection", e => report(e.reason && e.reason.message || e.reason, e.reason && e.reason.stack));

  const applyText = () => document.documentElement.classList.toggle("big-text", !!D().bigText);
  async function boot() {
    Store.load(); I18N.set(D().lang || "en"); applyText();
    awayLong = !!D().lastSeen && Date.now() - D().lastSeen > 20 * 3600e3; D().lastSeen = Date.now(); Store.save();
    try { await Questions.init(); } catch (e) { console.error(e); }
    showIntro(() => { current = D().lang ? "home" : "language"; render(); });
    Net.syncSoon(); sendWeekly().catch(() => {});
    if (D().reminder && native()) native().setReminder({ enabled: true, hour: 19, minute: 0, title: t("reminderTitle"), body: t("reminderBody") }).catch(() => {});
  }
  boot();
})();
