/* YY Games Studio site: footer year, screenshot viewer, sample quiz question, world picker. No dependencies. */
(function () {
  "use strict";
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Screenshot viewer for .shots (buttons wrapping images)
  var shots = Array.from(document.querySelectorAll(".shots button"));
  if (shots.length && window.HTMLDialogElement) {
    var box = document.createElement("dialog"), i = 0;
    box.className = "box";
    box.setAttribute("aria-label", "Screenshot viewer");
    box.innerHTML = '<img alt=""><div><button class="btn sm" data-d="-1">Previous</button><button class="btn sm go" data-d="0">Close</button><button class="btn sm" data-d="1">Next</button></div>';
    document.body.append(box);
    var show = function (n) {
      i = (n + shots.length) % shots.length;
      var s = shots[i].querySelector("img"), t = box.querySelector("img");
      t.src = s.src; t.alt = s.alt;
    };
    shots.forEach(function (b, n) { b.addEventListener("click", function () { show(n); box.showModal(); }); });
    box.addEventListener("click", function (e) {
      var d = e.target.getAttribute("data-d");
      if (e.target === box || d === "0") box.close(); else if (d) show(i + Number(d));
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1);
    });
  }

  // Pick a world: swap the colours and the five pictures standing on the hills
  var stage = document.querySelector(".stage");
  if (stage) {
    var picks = Array.from(stage.querySelectorAll(".picker button")), pics = Array.from(stage.querySelectorAll(".diorama img")), where = stage.querySelector(".where"), turn = 0;
    var root = pics[0].getAttribute("src").replace(/[^/]*$/, "");
    picks.forEach(function (b) {
      b.addEventListener("click", function () {
        var mine = ++turn, c = b.dataset.c.split(","), n = Number(b.dataset.n);
        picks.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        ["--s1", "--s2", "--near", "--far"].forEach(function (k, i) { stage.parentNode.style.setProperty(k, c[i]); });
        stage.style.setProperty("--fg", b.dataset.dark === "1" ? "#fff" : "#2b1f52");
        where.textContent = "World " + n + ", levels " + (n * 20 - 19) + " to " + n * 20;
        b.scrollIntoView({ block: "nearest", inline: "center" });
        b.dataset.pics.split(",").forEach(function (name, i) { // pictures are listed landmark first
          var el = pics[[2, 1, 3, 0, 4][i]], im = new Image();
          im.onload = function () {
            if (mine !== turn) return;
            el.classList.remove("in"); el.width = im.naturalWidth; el.height = im.naturalHeight; el.src = im.src;
            void el.offsetWidth; el.style.animationDelay = i * 0.07 + "s"; el.classList.add("in");
          };
          im.src = root + name + ".webp";
        });
      });
    });
  }

  // Sample quiz card
  var ask = document.getElementById("ask");
  if (ask) {
    var Q = [
      ["Which planet is known as the Red Planet?", ["Venus", "Mars", "Jupiter", "Mercury"], 1, "Rust-coloured iron dust makes Mars look red."],
      ["What is 15% of 240?", ["24", "30", "36", "42"], 2, "10% is 24 and 5% is 12, so 36."],
      ["Which gas do plants take in to make food?", ["Oxygen", "Nitrogen", "Hydrogen", "Carbon dioxide"], 3, "Photosynthesis turns it into sugar and oxygen."]
    ], q = 0, score = 0;
    var title = ask.querySelector("h3"), opts = ask.querySelector(".opts"), note = ask.querySelector(".foot-row p"), next = ask.querySelector("[data-next]");
    var draw = function () {
      title.textContent = Q[q][0]; note.textContent = "Question " + (q + 1) + " of " + Q.length; next.hidden = true; opts.textContent = "";
      Q[q][1].forEach(function (t, n) {
        var b = document.createElement("button");
        b.className = "btn sm"; b.type = "button"; b.textContent = t;
        b.addEventListener("click", function () {
          var ok = n === Q[q][2]; if (ok) score++;
          Array.from(opts.children).forEach(function (o, k) { o.disabled = true; if (k === Q[q][2]) { o.classList.add("right"); o.style.opacity = 1; } });
          if (!ok) { b.classList.add("wrong"); b.style.opacity = 1; }
          var end = q === Q.length - 1;
          note.textContent = (ok ? "Correct! " : "Not quite. ") + Q[q][3] + (end ? " You scored " + score + " of " + Q.length + "." : "");
          next.textContent = end ? "Try again" : "Next"; next.hidden = false;
        });
        opts.append(b);
      });
    };
    next.addEventListener("click", function () { q = (q + 1) % Q.length; if (!q) score = 0; draw(); });
    draw();
  }
})();
