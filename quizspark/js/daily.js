/* Daily streak, daily goal, reward chest, limited helps and the mistakes book. Pure logic: no DOM here, so tests can run it. */
const Daily = {
  GOAL: 10, CHEST_XP: 50, FIFTY_PER_DAY: 3, HINTS_PER_DAY: 3, MISTAKE_LIMIT: 200,
  now: () => new Date(),                                   // tests replace this to simulate other days
  key(d) { const p = n => String(n).padStart(2, "0"); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; },
  today() { return this.key(this.now()); },
  shift(days) { const d = this.now(); return this.key(new Date(d.getFullYear(), d.getMonth(), d.getDate() + days, 12)); },

  state(data) {
    if (!data.daily) data.daily = { days: {}, streak: 0, best: 0, lastGoal: "", chest: "", helps: { date: "", fifty: 0, hint: 0, skip: {} }, mistakes: [] };
    const s = data.daily;
    if (s.helps.date !== this.today()) s.helps = { date: this.today(), fifty: 0, hint: 0, skip: {} };
    return s;
  },
  todayCount(data) { return this.state(data).days[this.today()] || 0; },
  /* the streak shown to the player: it stays alive until a whole day passes without meeting the goal */
  streak(data) { const s = this.state(data); return s.lastGoal === this.today() || s.lastGoal === this.shift(-1) ? s.streak : 0; },

  /* call once per correct answer. returns true at the moment today's goal is reached */
  recordCorrect(data) {
    const s = this.state(data), k = this.today();
    s.days[k] = (s.days[k] || 0) + 1;
    const keys = Object.keys(s.days).sort();
    while (keys.length > 60) delete s.days[keys.shift()];
    if (s.days[k] === this.GOAL && s.lastGoal !== k) {
      s.streak = s.lastGoal === this.shift(-1) ? s.streak + 1 : 1;
      s.lastGoal = k; s.best = Math.max(s.best, s.streak);
      return true;
    }
    return false;
  },
  chestReady(data) { const s = this.state(data); return this.todayCount(data) >= this.GOAL && s.chest !== this.today(); },
  openChest(data) { if (!this.chestReady(data)) return 0; this.state(data).chest = this.today(); data.xp += this.CHEST_XP; data.week.xp += this.CHEST_XP; return this.CHEST_XP; },

  left(data, kind) { const h = this.state(data).helps; return (kind === "fifty" ? this.FIFTY_PER_DAY : this.HINTS_PER_DAY) - h[kind]; },
  use(data, kind) { if (this.left(data, kind) <= 0) return false; this.state(data).helps[kind]++; return true; },
  canSkip(data, cat) { return !this.state(data).helps.skip[cat]; },
  useSkip(data, cat) { if (!this.canSkip(data, cat)) return false; this.state(data).helps.skip[cat] = true; return true; },
  /* 50:50 removes two wrong options */
  fifty(answer, rnd) { const wrong = [0, 1, 2, 3].filter(i => i !== answer); wrong.splice(Math.floor((rnd || Math.random)() * wrong.length), 1); return wrong; },
  /* hint: removes one wrong option */
  hint(answer, hidden, rnd) { const wrong = [0, 1, 2, 3].filter(i => i !== answer && !hidden.includes(i)); return wrong.length > 1 ? wrong[Math.floor((rnd || Math.random)() * wrong.length)] : null; },

  /* weekly challenges taken in a row, ending this week or last week. weeks look like "2026-W50" */
  weekStreak(weeks, thisWeek) {
    const monday = w => { const [y, n] = w.split("-W").map(Number); const jan4 = new Date(Date.UTC(y, 0, 4)); return jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * 864e5 + (n - 1) * 7 * 864e5; };
    const have = new Set(weeks.map(monday)); let cur = monday(thisWeek), n = 0;
    if (!have.has(cur)) cur -= 7 * 864e5;
    while (have.has(cur)) { n++; cur -= 7 * 864e5; }
    return n;
  },

  /* XP for one correct answer: 10, plus up to 5 for speed (timeUsed 0..1), plus up to 5 for a streak */
  points(timeUsed, streak) { return 10 + Math.round(5 * (1 - Math.min(1, Math.max(0, timeUsed)))) + Math.min(5, Math.max(0, streak - 1)); },

  /* send weekly results that could not be uploaded earlier. send(body) talks to the server. true if anything changed */
  sending: false,
  async flushWeekly(data, send) {
    if (this.sending) return false;
    this.sending = true; let changed = false;
    try {
      for (const [week, r] of Object.entries(data.weekly)) {
        if (r.sent !== false || !r.answers) continue;
        try {
          const res = await send({ week, answers: r.answers, time_ms: r.time_ms });
          r.sent = true; if (res && res.score != null) r.score = res.score;
        } catch (e) {
          if (e.status === 409) r.sent = true;                  // the server already has it
          else if (e.status === 400) r.sent = "refused";        // e.g. that week is over: stop trying
          else continue;                                        // offline or busy: try again later
        }
        delete r.answers; changed = true;
      }
    } finally { this.sending = false; }
    return changed;
  },

  addMistake(data, q) {
    const s = this.state(data);
    s.mistakes = s.mistakes.filter(m => m.k !== q.k);
    s.mistakes.unshift({ k: q.k, c: q.c, n: q.n });
    s.mistakes.length = Math.min(s.mistakes.length, this.MISTAKE_LIMIT);
  },
  clearMistake(data, k) { const s = this.state(data); s.mistakes = s.mistakes.filter(m => m.k !== k); }
};
if (typeof module !== "undefined") module.exports = Daily;
