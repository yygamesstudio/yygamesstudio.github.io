/* Chroma Carousel level finder. Data: games/chroma-carousel/levels.json, one row per level:
   [par, colours, pegs, rings per peg, frosted, locks, tinted pegs, gold rings, bomb countdown] */
(function () {
  "use strict";
  var form = document.getElementById("finder"), out = form.querySelector(".found"), input = form.lv, data;
  var names = Array.from(document.querySelectorAll(".tbl.wide tbody th")).map(function (t) { return t.textContent.replace(/^\d+\. /, ""); });
  function kind(n) {
    if (n > 500 && n % 20 === 0) return "Boss level";
    if (n >= 10 && n % 5 === 0) return "Rest level, a little easier";
    if (n <= 200) return "Classic";
    return ["", "Classic", "Frost", "Locks", "Storm"][n % 5];
  }
  function show(n) {
    var r = data[n - 1], rows = [["Three stars", "up to " + r[0] + " moves"], ["Two stars", "up to " + Math.floor(r[0] * 1.5) + " moves"],
      ["Type", kind(n)], ["Colours", r[1]], ["Pegs", r[2] + ", each holding " + r[3]], ["Frosted rings", r[4] || "none"], ["Colour locks", r[5] || "none"]];
    if (r[6]) rows.push(["Tinted pegs", r[6]]);
    if (r[7]) rows.push(["Gold rings", r[7]]);
    if (r[8]) rows.push(["Bomb", "finish its colour within " + r[8] + " moves"]);
    out.replaceChildren();
    var h = document.createElement("h3"), dl = document.createElement("dl"), w = Math.floor((n - 1) / 20);
    h.textContent = "Level " + n + ": " + names[w] + " (world " + (w + 1) + ")";
    rows.forEach(function (x) {
      var d = document.createElement("div"), t = document.createElement("dt"), v = document.createElement("dd");
      t.textContent = x[0]; v.textContent = x[1]; d.append(t, v); dl.append(d);
    });
    out.append(h, dl);
  }
  function go() {
    var n = Math.round(Number(input.value));
    if (!data || !(n >= 1 && n <= 1000)) return;
    show(n); history.replaceState(null, "", "#" + n);
  }
  form.addEventListener("submit", function (e) { e.preventDefault(); go(); });
  var h = Number(location.hash.slice(1)); if (h >= 1 && h <= 1000) input.value = Math.round(h);
  fetch("../levels.json?v=5").then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { data = d; show(Number(input.value)); })
    .catch(function () { out.textContent = "The level data did not load. Please refresh the page."; });
})();
