/* The playable mini carousel on the home page. Drag to spin, tap a peg to lift, tap another to drop.
   Keyboard: left/right choose a peg, Enter lifts or drops. Boards were checked solvable (see README). */
(function () {
  "use strict";
  var BOARDS = [
    [[0, 0, 1], [1, 1, 2], [2, 2, 0, 1], [0, 2], []],
    [[0, 1, 2, 0], [1, 2, 0, 1], [2, 0, 1, 2], [], []],
    [[0, 1, 2, 3], [3, 2, 1, 0], [1, 0, 3, 2], [2, 3, 0, 1], [], []]
  ];
  if (typeof module !== "undefined") { module.exports = BOARDS; return; }
  var cv = document.getElementById("toy"), g = cv && cv.getContext("2d");
  if (!g) return;
  var say = document.getElementById("toy-say"), btn = document.getElementById("toy-btn");
  var W = 640, H = 560, CX = 320, CY = 352, RX = 218, RY = 104, CAP = 4, STEP = 25, INK = "#2b1f52", TAU = Math.PI * 2;
  var COL = [["#ff4f7f", "#d62a60", "#ffb0c6"], ["#ffc93d", "#ee9a1b", "#fff0b0"], ["#3d9bff", "#1f6fd6", "#b8dcff"], ["#3ccf7a", "#1fa257", "#b9f5cf"]];
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var level = 0, pegs, held = -1, focus = -1, rot = 0, vel = 0, won = false, moves = 0, touched = false, conf = [], glow = 0, seen = true, raf = 0, last = 0, time = 0;

  function load() {
    pegs = BOARDS[level].map(function (p, i) { return p.map(function (c, h) { return { c: c, p: i, h: h, lift: 0, a: null }; }); });
    held = -1; won = false; moves = 0; conf = []; glow = 0; rot = Math.PI / 2; vel = 0; btn.textContent = "Restart"; wake();
  }
  function at(i) {
    var a = rot + i * TAU / pegs.length, s = Math.sin(a);
    return { x: CX + RX * Math.cos(a), y: CY + RY * s, s: 0.86 + 0.16 * (s + 1) / 2 * 1.4, d: s };
  }
  function run(p) { var n = 0, c = p.length ? p[p.length - 1].c : -1; for (var i = p.length - 1; i >= 0 && p[i].c === c; i--) n++; return n; }
  function done(p) { return !p.length || (run(p) === p.length); }
  function solved() {
    var home = {};
    return pegs.every(function (p) { if (!p.length) return true; if (!done(p) || home[p[0].c]) return false; return (home[p[0].c] = true); });
  }
  function tap(i) {
    if (won) return; touched = true;
    if (held < 0) {
      if (!pegs[i].length) { say.textContent = "That peg is empty. Pick one with rings on it."; return; }
      held = i; say.textContent = "Now tap an empty peg, or one with the same colour on top.";
    } else if (held === i) { held = -1; say.textContent = "Put back. Tap any peg to lift its top rings."; }
    else {
      var A = pegs[held], B = pegs[i], c = A[A.length - 1].c;
      if (B.length >= CAP || (B.length && B[B.length - 1].c !== c)) {
        say.textContent = B.length >= CAP ? "That peg is full." : "Those colours don't match."; held = i; wake(); return;
      }
      var n = Math.min(run(A), CAP - B.length), mv = A.splice(A.length - n, n);
      mv.forEach(function (r, k) { r.a = { p: held, h: r.h, lift: r.lift, t: still ? 1 : -k * 0.12 }; r.p = i; r.h = B.length; r.lift = 0; B.push(r); });
      held = -1; moves++;
      if (solved()) win(); else say.textContent = done(B) && B.length > 2 ? "Lovely, that peg is one colour." : "Good. Keep going until every peg is one colour.";
    }
    wake();
  }
  function win() {
    won = true; level = (level + 1) % BOARDS.length;
    say.textContent = "Beacon lit in " + moves + " moves! " + (level ? "Ready for a trickier one?" : "There are 1000 more in the game.");
    btn.textContent = level ? "Next board" : "Play again";
    if (!still) for (var i = 0; i < 90; i++) conf.push({ x: CX, y: CY - 70, vx: (Math.random() - .5) * 11, vy: -5 - Math.random() * 9, c: COL[i % 4][0], r: Math.random() * 6 });
  }

  function ell(x, y, rx, ry) { g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); }
  function ring(x, y, s, c) {
    g.save(); g.translate(x, y); g.scale(s, s); var k = COL[c];
    ell(0, 0, 33, 14.5); g.lineWidth = 29; g.strokeStyle = INK; g.stroke();
    g.lineWidth = 23; g.strokeStyle = k[1]; g.stroke();
    ell(0, -2.5, 33, 13.5); g.lineWidth = 17; g.strokeStyle = k[0]; g.stroke();
    g.lineCap = "round"; g.lineWidth = 5; g.strokeStyle = k[2];
    g.beginPath(); g.ellipse(0, -6, 34, 12.5, 0, Math.PI * 1.02, Math.PI * 1.36); g.stroke();
    g.fillStyle = "#fff"; g.strokeStyle = INK; g.lineWidth = 2; g.lineJoin = "round"; g.beginPath();
    if (c === 0) g.arc(0, 13, 5, 0, TAU);
    else if (c === 1) { g.moveTo(0, 7); g.lineTo(6.5, 18); g.lineTo(-6.5, 18); g.closePath(); }
    else if (c === 2) g.rect(-5, 8, 10, 10);
    else { g.moveTo(0, 6); g.lineTo(7, 13); g.lineTo(0, 20); g.lineTo(-7, 13); g.closePath(); }
    g.stroke(); g.fill(); g.restore();
  }
  function pole(x, y, s, top) { // from the base up to `top`
    g.save(); g.translate(x, y); g.scale(s, s); g.lineCap = "round"; g.beginPath(); g.moveTo(0, top); g.lineTo(0, -124);
    g.lineWidth = 17; g.strokeStyle = INK; g.stroke(); g.lineWidth = 11; g.strokeStyle = "#fff1d6"; g.stroke();
    g.beginPath(); g.moveTo(2.5, top); g.lineTo(2.5, -122); g.lineWidth = 4; g.strokeStyle = "#e3bd8f"; g.stroke(); g.restore();
  }
  function hy(h) { return -10 - h * STEP; }
  function disc() {
    ell(CX, CY + 62, 296, 138); g.fillStyle = "rgba(43,31,82,.22)"; g.fill();
    g.lineWidth = 6; g.strokeStyle = INK;
    g.beginPath(); g.ellipse(CX, CY + 40, 290, 142, 0, 0, Math.PI); g.lineTo(CX - 290, CY + 8); g.ellipse(CX, CY + 8, 290, 142, 0, Math.PI, 0, true); g.closePath();
    g.fillStyle = "#ff5d8f"; g.fill(); g.stroke();
    ell(CX, CY + 8, 290, 142); g.fillStyle = "#ffe9b8"; g.fill(); g.stroke();
    for (var i = 0; i < 12; i++) {
      var a = rot + i * TAU / 12; g.beginPath(); g.moveTo(CX, CY + 6);
      g.ellipse(CX, CY + 6, 264, 127, 0, a, a + TAU / 12); g.closePath(); g.fillStyle = i % 2 ? "#7a5cff" : "#6a48ec"; g.fill();
    }
    ell(CX, CY + 6, 264, 127); g.lineWidth = 4; g.stroke();
    for (i = 0; i < 24; i++) { // rim bulbs
      a = rot + i * TAU / 24; if (Math.sin(a) < 0.02) continue;
      ell(CX + 290 * Math.cos(a), CY + 25 + 142 * Math.sin(a), 6.5, 6.5); g.fillStyle = (i + Math.floor(time * 2)) % 2 ? "#ffc93d" : "#fff"; g.fill(); g.lineWidth = 3; g.stroke();
    }
  }
  function beacon() {
    var y = CY - 4;
    if (glow > 0) { var r = g.createRadialGradient(CX, y - 62, 4, CX, y - 62, 190); r.addColorStop(0, "rgba(255,240,150," + .95 * glow + ")"); r.addColorStop(1, "rgba(255,240,150,0)"); g.fillStyle = r; g.fillRect(CX - 200, y - 260, 400, 400); }
    g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = INK;
    g.beginPath(); g.moveTo(CX - 27, y); g.lineTo(CX - 12, y - 32); g.lineTo(CX + 12, y - 32); g.lineTo(CX + 27, y); g.quadraticCurveTo(CX, y + 14, CX - 27, y); g.closePath(); g.fillStyle = "#ff8f3f"; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(CX, y - 100); g.lineTo(CX + 18, y - 62); g.lineTo(CX, y - 32); g.lineTo(CX - 18, y - 62); g.closePath(); g.fillStyle = glow > .3 ? "#fff3a0" : "#d8f1ff"; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(CX, y - 95); g.lineTo(CX + 14, y - 62); g.lineTo(CX, y - 38); g.closePath(); g.fillStyle = glow > .3 ? "#ffd84d" : "#a5d4f5"; g.fill();
  }
  function draw() {
    g.clearRect(0, 0, W, H); disc();
    var order = pegs.map(function (_, i) { return i; }).sort(function (a, b) { return at(a).d - at(b).d; }), fly = [], lit = false;
    order.forEach(function (i) {
      var q = at(i), p = pegs[i];
      if (!lit && q.d > 0) { beacon(); lit = true; }
      ell(q.x, q.y + 4 * q.s, 51 * q.s, 23 * q.s); g.fillStyle = i === held || i === focus ? "#ffc93d" : "#fff"; g.fill(); g.lineWidth = 4; g.strokeStyle = INK; g.stroke();
      pole(q.x, q.y, q.s, -2);
      var top = -2;
      p.forEach(function (r) { if (r.a) { fly.push(r); return; } var y = hy(r.h) - r.lift; ring(q.x, q.y + y * q.s, q.s, r.c); if (!r.lift) top = y - 2; });
      pole(q.x, q.y, q.s, Math.max(top, -120));
      p.forEach(function (r) { if (!r.a && r.lift) ring(q.x, q.y + (hy(r.h) - r.lift) * q.s, q.s, r.c); });
    });
    if (!lit) beacon();
    fly.forEach(function (r) {
      var t = Math.max(0, r.a.t), e = t < .5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2, A = at(r.a.p), B = at(r.p);
      var y0 = A.y + (hy(r.a.h) - r.a.lift) * A.s, y1 = B.y + hy(r.h) * B.s;
      ring(A.x + (B.x - A.x) * e, y0 + (y1 - y0) * e - Math.sin(e * Math.PI) * 90, A.s + (B.s - A.s) * e, r.c);
    });
    conf.forEach(function (f) { g.save(); g.translate(f.x, f.y); g.rotate(f.r); g.fillStyle = f.c; g.fillRect(-6, -4, 12, 8); g.restore(); });
  }
  function tick(now) {
    raf = 0; var dt = Math.min(.05, (now - last) / 1000 || .016); last = now; time += still ? 0 : dt;
    var busy = !still;
    if (!drag) { rot += vel * dt; vel *= Math.pow(.05, dt); if (Math.abs(vel) > .01) busy = true; else vel = 0; if (!touched && !still) rot += dt * .12; }
    pegs.forEach(function (p, i) {
      var n = i === held ? run(p) : 0;
      p.forEach(function (r, h) {
        var goal = h >= p.length - n ? 150 - r.h * STEP + 4 : 0;
        if (r.a) { r.a.t += dt * 2.4; busy = true; if (r.a.t >= 1) r.a = null; }
        else if (r.lift !== goal) { r.lift += (goal - r.lift) * (still ? 1 : Math.min(1, dt * 14)); if (Math.abs(goal - r.lift) < 1) r.lift = goal; busy = true; }
      });
    });
    if (won && glow < 1) { glow = still ? 1 : Math.min(1, glow + dt * 1.5); busy = true; }
    conf = conf.filter(function (f) { f.vy += 17 * dt; f.x += f.vx * dt * 60; f.y += f.vy * dt * 60; f.r += dt * 6; return f.y < H + 20; });
    draw(); if (busy && seen) wake();
  }
  function wake() { if (!raf) raf = requestAnimationFrame(tick); }

  var drag = null;
  function pos(e) { var b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * W / b.width, y: (e.clientY - b.top) * H / b.height }; }
  cv.addEventListener("pointerdown", function (e) { var p = pos(e); drag = { x: p.x, y: p.y, lx: p.x, t: performance.now(), far: false }; vel = 0; focus = -1; touched = true; cv.setPointerCapture(e.pointerId); wake(); });
  cv.addEventListener("pointermove", function (e) {
    if (!drag) return; var p = pos(e), dx = p.x - drag.lx, t = performance.now();
    if (Math.abs(p.x - drag.x) > 12) drag.far = true;
    if (drag.far) { rot -= dx / 190; vel = -dx / 190 / Math.max(.008, (t - drag.t) / 1000); vel = Math.max(-6, Math.min(6, vel)); wake(); }
    drag.lx = p.x; drag.t = t;
  });
  cv.addEventListener("pointerup", function (e) {
    var d = drag; drag = null; if (!d || d.far) { wake(); return; } var p = pos(e), best = -1, score = 1e9;
    pegs.forEach(function (_, i) {
      var q = at(i), dx = Math.abs(p.x - q.x), top = q.y - 165 * q.s, bot = q.y + 34;
      if (dx > 58 || p.y < top || p.y > bot) return; var s = dx + Math.abs(p.y - (q.y - 40)) * .55; if (s < score) { score = s; best = i; }
    });
    if (best >= 0) tap(best); wake();
  });
  cv.addEventListener("pointercancel", function () { drag = null; wake(); });
  cv.addEventListener("keydown", function (e) {
    var n = pegs.length;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      touched = true; focus = focus < 0 ? 0 : (focus + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
      var p = pegs[focus], names = ["pink", "yellow", "blue", "green"];
      say.textContent = "Peg " + (focus + 1) + ": " + (p.length ? p.map(function (r) { return names[r.c]; }).reverse().join(", ") + " from the top" : "empty"); wake(); e.preventDefault();
    } else if ((e.key === "Enter" || e.key === " ") && focus >= 0) { tap(focus); e.preventDefault(); }
  });
  cv.addEventListener("blur", function () { focus = -1; wake(); });
  btn.addEventListener("click", function () { load(); say.textContent = "Tap a peg to lift its top rings. Drag to spin."; });

  function size() { var r = Math.min(2, window.devicePixelRatio || 1), w = Math.max(320, cv.clientWidth); cv.width = Math.round(w * r); cv.height = Math.round(w * r * H / W); g.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0); wake(); }
  new ResizeObserver(size).observe(cv);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen) wake(); }).observe(cv);
  load(); size();
})();
