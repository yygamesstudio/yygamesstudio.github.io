/* Drawn emblems for badges and ranks (24x24 line art), so they look the same on every phone. */
const GLYPHS = {
  sprout: "M12 21v-8M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 11c0-4 3-7 7-7 0 4-3 7-7 7z",
  ten: "M6 8l3-2v12M17 6c-2.5 0-3.500 2.500-3.500 6s1 6 3.500 6 3.500-2.500 3.500-6-1-6-3.500-6z",
  shield: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM8.500 12l2.500 2.500 4.500-5",
  rocket: "M12 3c4 3 5 7 4 12H8c-1-5 0-9 4-12zM12 8.500a1.500 1.500 0 100 3 1.500 1.500 0 000-3zM8 12l-3 3v4l4-3M16 12l3 3v4l-4-3M12 18v3",
  gem: "M7 4h10l4 5-9 11L3 9zM3 9h18M9 4l-1 5 4 11 4-11-1-5",
  trophy: "M7 4h10v5a5 5 0 01-10 0zM7 6H4c0 3 1 4 3.500 4.500M17 6h3c0 3-1 4-3.500 4.500M12 14v4M8 20h8M9 20l1-2h4l1 2",
  flame: "M12 3c1 4 6 6 6 11a6 6 0 01-12 0c0-3 2-4 2-7 2 1 3 2 3 4 2-2 2-5 1-8z",
  bolt: "M13 2L5 14h6l-1 8 9-13h-6z",
  mountain: "M3 20L10 8l4 6 2-3 5 9zM10 8V4M7 4l3 2 3-2",
  globe: "M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  flask: "M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M7.500 15h9",
  divide: "M5 12h14M12 6.500v.100M12 17.500v.100",
  laptop: "M5 5h14v10H5zM2 19h20M9 9l-2 2 2 2M15 9l2 2-2 2",
  column: "M3 8l9-5 9 5zM6 10v8M10 10v8M14 10v8M18 10v8M3 21h18",
  puzzle: "M4 8h4a2 2 0 114 0h4v4a2 2 0 110 4v4H4v-4a2 2 0 100-4z",
  rainbow: "M3 18a9 9 0 0118 0M6.500 18a5.500 5.500 0 0111 0M10 18a2 2 0 014 0",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M9 15l2 2 4-4",
  news: "M4 5h13v14H6a2 2 0 01-2-2zM17 9h3v8a2 2 0 01-3 2M7 9h7M7 13h7M7 16h4",
  signal: "M12 13a1 1 0 100-2 1 1 0 000 2zM8 8a6 6 0 000 8M16 8a6 6 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14",
  satellite: "M9 9l6 6-3 3-6-6zM5 5l3 3M3 7l4-4M16 16l3 3M17 21l4-4M15 4a5 5 0 015 5",
  camera: "M4 8h4l2-3h4l2 3h4v11H4zM12 10a3.500 3.500 0 100 7 3.500 3.500 0 000-7z",
  flag: "M5 21V4M5 4h13l-3 4 3 4H5",
  people: "M9 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M16 4a3.500 3.500 0 010 7M18 14c3 .500 4 3 4 6",
  apple: "M12 8c-3-2-7 0-7 4s3 9 5 9c1 0 1-.500 2-.500s1 .500 2 .500c2 0 5-5 5-9s-4-6-7-4zM12 8c0-3 1-4 3-5",
  bag: "M6 9a6 6 0 0112 0v12H6zM9 4h6M9 13h6v4H9z",
  book: "M12 6c-2-2-5-2-8-1v13c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v13",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6",
  telescope: "M3 13l13-7 3 5-13 6zM10 15l-3 6M11 15l4 6",
  scroll: "M7 4h12v13a3 3 0 01-3 3H6a3 3 0 01-3-3h10a3 3 0 003 3M7 4v13M10 8h6M10 12h6",
  medal: "M8 3l4 7 4-7M12 10a5.500 5.500 0 100 11 5.500 5.500 0 000-11zM12 13.500v4",
  star: "M12 3l2.700 5.800 6.300.700-4.700 4.300 1.300 6.200-5.600-3.200L6.400 20l1.300-6.200L3 9.500l6.300-.700z",
  twinstar: "M10 5l2 5 5 .500-4 3.500 1.200 5-4.200-2.700L5.800 19 7 14l-4-3.500 5-.500zM18 3v5M15.500 5.500h5",
  lamp: "M12 3c2 2 3 4 1 6h-2c-2-2-1-4 1-6zM4 13h16c-1 5-4 7-8 7s-7-2-8-7z",
  crown: "M3 8l5 4 4-7 4 7 5-4-2 11H5z",
  owl: "M5 10c0-9 14-9 14 0v5c0 8-14 8-14 0zM9 9a2 2 0 100 4 2 2 0 000-4zM15 9a2 2 0 100 4 2 2 0 000-4zM12 14v2M5 6l3 2M19 6l-3 2",
  trident: "M12 3v18M5 4v4a7 7 0 0014 0V4M9 18h6",
  lock: "M6 11h12v10H6zM8.500 11V8a3.500 3.500 0 017 0v3M12 15v2"
};
const BADGE_ART = { first: "sprout", c10: "ten", c100: "shield", c500: "rocket", c1000: "gem", c5000: "trophy", s5: "flame", s10: "bolt", s25: "mountain", gk: "globe", science: "flask", maths: "divide", technology: "laptop", history: "column", aptitude: "puzzle", all: "rainbow", weekly: "calendar", wk2: "news", wk4: "signal", wk8: "satellite", photo: "camera", flag: "flag", friend: "people", teacher: "apple", geography: "mountain", polity: "scroll", economy: "gem", english: "book", research: "cap", board: "news", exam: "medal", upscready: "crown", scholar: "owl", sharp: "star", legend: "trident", goalset: "lamp" };
const RANK_ART = ["bag", "book", "sprout", "flask", "cap", "column", "telescope", "scroll", "medal", "globe", "gem", "apple", "star", "twinstar", "lamp", "shield", "crown", "owl", "trident", "rainbow"];

function glyphSvg(name, size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${GLYPHS[name] || GLYPHS.star}"/></svg>`;
}
function badgeSvg(b, size, locked) {
  const id = "g" + b.id + size + (locked ? "l" : "");
  const c = locked ? ["#D9D6EA", "#B9B5D3"] : b.c;
  return `<svg class="badge-svg" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs>` +
    `<path d="M50 4 L88 18 V50 C88 74 72 90 50 97 C28 90 12 74 12 50 V18 Z" fill="url(#${id})" stroke="#fff" stroke-width="4"/>` +
    `<path d="M50 12 L80 23 V50 C80 69 68 82 50 88 C32 82 20 69 20 50 V23 Z" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2"/>` +
    `<g transform="translate(26 24) scale(2)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${GLYPHS[locked ? "lock" : BADGE_ART[b.id]] || GLYPHS.star}"/></g></svg>`;
}
if (typeof module !== "undefined") module.exports = { GLYPHS, BADGE_ART, RANK_ART };
