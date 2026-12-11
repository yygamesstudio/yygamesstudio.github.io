/* Art and delight: the Spark mascot, one consistent SVG icon set, confetti and count-up effects, friendly lines. */

/* ---------------- Icons (24px line icons, colour = currentColor) ---------------- */
const ICON_PATHS = {
  play: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
  trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v3M8 20.5h8M9.5 20.5l.5-3.5h4l.5 3.5"/>',
  apps: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><path d="M17 13.5v7M13.5 17h7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4.2 4-6 7.500-6s6.500 1.800 7.500 6"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/><circle cx="12" cy="12" r="6.800"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  back: '<path d="M19.500 12H5M11 5.500 4.500 12l6.500 6.500"/>',
  camera: '<path d="M4 8.500h3l1.700-2.500h6.600L17 8.500h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.800" r="3.500"/>',
  flame: '<path d="M12 3c1 3.500 6 5.500 6 11a6 6 0 0 1-12 0c0-2.500 1.200-4 2.500-5 0 2 .8 3 2 3.500C10 9 10.500 5.500 12 3z" fill="currentColor"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="3"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
  check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
  cat_gk: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.800 2.500 4 5.500 4 9s-1.200 6.500-4 9c-2.800-2.500-4-5.500-4-9s1.200-6.500 4-9z"/>',
  cat_science: '<path d="M9 3h6M10 3v6L4.800 18a2 2 0 0 0 1.700 3h11a2 2 0 0 0 1.700-3L14 9V3"/><path d="M7.500 14.500h9"/><circle cx="11" cy="17.500" r=".8" fill="currentColor"/>',
  cat_maths: '<rect x="4" y="3" width="16" height="18" rx="3.500"/><path d="M8 7.500h8M8 13h2.500M9.200 11.700v2.600M13.500 13H16M8.300 16.500l2 2M10.300 16.500l-2 2M13.500 16.800H16M13.500 18.400H16"/>',
  cat_technology: '<rect x="4.500" y="5" width="15" height="10.500" rx="2"/><path d="M2.500 19h19M10 8.500 8 10.300l2 1.800M14 8.500l2 1.800-2 1.800"/>',
  cat_history: '<path d="M3.500 9 12 3.500 20.500 9zM5.500 11.500v6M10 11.500v6M14 11.500v6M18.500 11.500v6M3.500 20.500h17"/>',
  cat_aptitude: '<path d="M10 4.500a2 2 0 0 1 4 0V6h4a1 1 0 0 1 1 1v4h-1.500a2 2 0 0 0 0 4H19v4a1 1 0 0 1-1 1h-4v-1.500a2 2 0 0 0-4 0V20H6a1 1 0 0 1-1-1v-4h1.500a2 2 0 0 0 0-4H5V7a1 1 0 0 1 1-1h4z"/>',
  cat_geography: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
  cat_polity: '<path d="M12 4v16M8 20h8M5 7h14"/><path d="M5 7l-3 6h6zM19 7l-3 6h6z"/>',
  cat_economy: '<circle cx="12" cy="12" r="9"/><path d="M8.5 7.5h7M8.5 10.5h7M10 7.5c3 0 4 1.2 4 3s-1.5 3-4 3h-1.5l5 4"/>',
  cat_english: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H20v14H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"/><path d="M9.5 14l2.5-6 2.5 6M10.4 12h3.2"/>',
  cat_research: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>'
};
function iconSvg(name, size) {
  return `<svg width="${size || 24}" height="${size || 24}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
}

/* ---------------- Spark the mascot. moods: happy, wave, cheer, oops, think ---------------- */
let sparkSeq = 0;
function sparkSvg(mood, size) {
  const id = "sp" + (++sparkSeq), ink = "#3A1E6E";
  const eyes = {
    cheer: `<path d="M41 66q6-9 12 0M67 66q6-9 12 0" fill="none" stroke="${ink}" stroke-width="4.5" stroke-linecap="round"/>`,
    oops: `<circle cx="47" cy="66" r="5" fill="${ink}"/><circle cx="73" cy="66" r="5" fill="${ink}"/><path d="M40 57l11-4M80 57l-11-4" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
    open: `<g class="sp-eyes"><ellipse cx="47" cy="64" rx="6" ry="8" fill="${ink}"/><ellipse cx="73" cy="64" rx="6" ry="8" fill="${ink}"/><circle cx="49" cy="61" r="2.4" fill="#fff"/><circle cx="75" cy="61" r="2.4" fill="#fff"/></g>`
  };
  const mouth = {
    happy: `<path d="M50 80q10 10 20 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`,
    wave: `<path d="M49 78q11 17 22 0z" fill="${ink}"/><path d="M55 85q5-4 10 0-5 4-10 0z" fill="#FF6F91"/>`,
    cheer: `<path d="M47 77q13 22 26 0z" fill="${ink}"/><path d="M54 87q6-5 12 0-6 5-12 0z" fill="#FF6F91"/>`,
    oops: `<path d="M51 85q9-7 18 0" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`,
    think: `<path d="M52 83h15" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`
  };
  const arms = {
    happy: "M27 78q-13 3-15 15M93 78q13 3 15 15",
    wave: "M27 78q-13 3-15 15M93 70q15-5 15-24",
    cheer: "M27 70q-15-7-17-26M93 70q15-7 17-26",
    oops: "M27 82q-8 8-6 18M93 82q8 8 6 18",
    think: "M27 78q-13 3-15 15M93 84q-4 16-23 10"
  };
  const m = mouth[mood] ? mood : "happy";
  return `<svg class="spark spark-${m}" width="${size || 80}" height="${size || 80}" viewBox="0 0 120 120" aria-hidden="true">` +
    `<defs><radialGradient id="${id}" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#FFF3A8"/><stop offset=".55" stop-color="#FFCB2F"/><stop offset="1" stop-color="#FF8A1E"/></radialGradient></defs>` +
    `<ellipse cx="60" cy="114" rx="26" ry="4" fill="#5B2EFF" opacity=".12"/>` +
    `<path class="sp-arm" d="${arms[m]}" fill="none" stroke="#FF9F1C" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M66 3 43 36h15l-5 17 29-33H66z" fill="#FFE45E" stroke="#FF9F1C" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="60" cy="70" r="38" fill="url(#${id})"/>` +
    (eyes[m] || eyes.open) + mouth[m] +
    `<circle cx="36" cy="77" r="5.5" fill="#FF6F91" opacity=".55"/><circle cx="84" cy="77" r="5.5" fill="#FF6F91" opacity=".55"/>` +
    (m === "cheer" ? '<path d="M14 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3zM104 88l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FF4F8B"/>' : "") +
    (m === "think" ? '<text x="96" y="40" font-size="26" font-weight="900" fill="#5B2EFF">?</text>' : "") +
    `</svg>`;
}

/* ---------------- Effects ---------------- */
const calmMotion = () => window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
function confetti(count) {
  if (calmMotion()) return;
  const box = document.createElement("div"); box.className = "confetti"; box.setAttribute("aria-hidden", "true");
  const colors = ["#5B2EFF", "#FF3D81", "#FFC93C", "#12D8B0", "#2D9CFF", "#FF8A3D"];
  for (let i = 0; i < (count || 36); i++) {
    const p = document.createElement("i"), a = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 180;
    p.style.cssText = `background:${colors[i % colors.length]};--dx:${Math.round(Math.cos(a) * dist)}px;--dy:${Math.round(Math.sin(a) * dist - 90)}px;--rot:${Math.round(Math.random() * 720 - 360)}deg;animation-delay:${Math.round(Math.random() * 90)}ms;${i % 3 === 0 ? "border-radius:50%;" : ""}`;
    box.append(p);
  }
  document.body.append(box); setTimeout(() => box.remove(), 1300);
}
function countUp(el, from, to, fmt) {
  if (!el || calmMotion() || from === to) { if (el) el.textContent = fmt(to); return; }
  const start = performance.now(), dur = 700;
  const step = now => { const k = Math.min(1, (now - start) / dur); el.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)))); if (k < 1 && el.isConnected) requestAnimationFrame(step); };
  el.textContent = fmt(from); requestAnimationFrame(step);
  setTimeout(() => { if (el.isConnected) el.textContent = fmt(to); }, dur + 150);   // safety if frames are throttled
}

/* ---------------- Friendly lines (pipe-separated, one picked at random) ---------------- */
Object.assign(STR.en, {
  morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening", friend: "friend",
  hello: "I'm Spark. Pick a topic and let's light it up!|Ready for a little brain sparkle?|One question at a time. You've got this!|I saved your place. Shall we carry on?",
  welcomeBack: "You're back! I missed you.|So good to see you again!",
  praise: "Brilliant!|Nailed it!|You're glowing!|Super smart!|Yes! Spot on!",
  streakMsg: "{n} in a row! You're on fire!",
  comfort: "So close! Now you know this one.|Good try. Every miss teaches something.|No worries, let's get the next one!|Tricky one! You'll remember it now.",
  slow: "Time flew! Take a breath and try the next.",
  ladder: "Rank ladder", ladderSub: "Every correct answer lifts you higher", youHere: "You are here", reached: "Reached", seeLadder: "See all ranks",
  music: "Calm background music", volume: "Volume"
});
Object.assign(STR.hi, {
  morning: "सुप्रभात", afternoon: "नमस्ते", evening: "शुभ संध्या", friend: "दोस्त",
  hello: "मैं स्पार्क हूँ। कोई विषय चुनो, चलो चमकें!|दिमाग की थोड़ी चमक के लिए तैयार?|एक-एक करके सवाल। आप कर सकते हैं!|आपकी जगह सँभाल कर रखी है। आगे बढ़ें?",
  welcomeBack: "आप लौट आए! आपकी याद आ रही थी।|आपको फिर देखकर बहुत अच्छा लगा!",
  praise: "शानदार!|बिल्कुल सही!|कमाल कर दिया!|बहुत होशियार!|वाह! एकदम सटीक!",
  streakMsg: "लगातार {n} सही! क्या बात है!",
  comfort: "बहुत करीब थे! अब यह आपको याद रहेगा।|अच्छी कोशिश। हर गलती कुछ सिखाती है।|कोई बात नहीं, अगला सही करते हैं!|मुश्किल सवाल था! अब नहीं भूलेंगे।",
  slow: "समय उड़ गया! गहरी साँस लो और अगला आज़माओ।",
  ladder: "रैंक सीढ़ी", ladderSub: "हर सही उत्तर आपको ऊपर ले जाता है", youHere: "आप यहाँ हैं", reached: "पूरा हुआ", seeLadder: "सभी रैंक देखें",
  music: "धीमा पृष्ठभूमि संगीत", volume: "आवाज़"
});
const pickLine = key => { const a = t(key).split("|"); return a[Math.floor(Math.random() * a.length)]; };

Object.assign(STR.en, { wkResult: "Your result", wkRank: "Rank #{r} of {n}", wkBetter: "Better than {p}% of players", wkFirst: "You are the first to finish this week!", wkWeeks: "{n} weeks in a row", wkShare: "Share result", wkShareText: "I scored {s} in this week's QuizSpark challenge!", wkPending: "Saved on this phone. It will be sent when the server can be reached.", wkRefused: "The server did not accept this result.", wkReview: "See results", wkSaved: "Picture saved.", bigText: "Larger text", reports: "Send crash reports", reportsHelp: "Only the error message and screen name. No name, photo or answers." });
Object.assign(STR.hi, { wkResult: "आपका नतीजा", wkRank: "{n} में से #{r} स्थान", wkBetter: "{p}% खिलाड़ियों से बेहतर", wkFirst: "इस सप्ताह सबसे पहले आपने पूरा किया!", wkWeeks: "लगातार {n} सप्ताह", wkShare: "नतीजा साझा करें", wkShareText: "इस सप्ताह की QuizSpark चुनौती में मेरा स्कोर {s} रहा!", wkPending: "इस फ़ोन में सहेजा गया। सर्वर मिलते ही भेज दिया जाएगा।", wkRefused: "सर्वर ने यह नतीजा स्वीकार नहीं किया।", wkReview: "नतीजा देखें", wkSaved: "तस्वीर सहेजी गई।", bigText: "बड़े अक्षर", reports: "क्रैश रिपोर्ट भेजें", reportsHelp: "सिर्फ़ त्रुटि संदेश और स्क्रीन का नाम। नाम, फ़ोटो या उत्तर नहीं।" });

/* ---------------- Phase 3: daily habit strings ---------------- */
Object.assign(STR.en, {
  dailyTitle: "Daily goal", streakDays: "{n} day streak", todayGoal: "{n} of {g} correct today", goalDone: "Today's goal is done!", goalCele: "Daily goal reached!",
  openChest: "Open reward chest", chestGot: "+{n} XP from your chest!", chestTaken: "Chest opened. Come back tomorrow!", chestLocked: "Reach today's goal to open the chest",
  bestDaily: "Longest streak (days): {n}", last28: "Last 4 weeks", mistakes: "Mistakes book", mistakesSub: "{n} to practise", noMistakes: "No mistakes saved. Lovely!", practise: "Practise these", practiceDone: "Practice finished!", practice: "Practice",
  fifty: "50:50", hintBtn: "Hint", skip: "Skip", usedUp: "No more today. More tomorrow!",
  reminder: "Daily reminder (7 PM)", reminderOnlyApp: "Reminders work in the Android app.", reminderDenied: "Notification permission was not given.", reminderTitle: "Spark misses you!", reminderBody: "A few questions keep your streak glowing."
});
Object.assign(STR.hi, {
  dailyTitle: "दैनिक लक्ष्य", streakDays: "लगातार {n} दिन", todayGoal: "आज {g} में से {n} सही", goalDone: "आज का लक्ष्य पूरा!", goalCele: "दैनिक लक्ष्य पूरा हुआ!",
  openChest: "इनाम का संदूक खोलें", chestGot: "संदूक से +{n} XP!", chestTaken: "संदूक खुल गया। कल फिर आना!", chestLocked: "संदूक खोलने के लिए आज का लक्ष्य पूरा करें",
  bestDaily: "सर्वश्रेष्ठ: लगातार {n} दिन", last28: "पिछले 4 सप्ताह", mistakes: "गलतियों की कॉपी", mistakesSub: "अभ्यास के लिए {n}", noMistakes: "कोई गलती सहेजी नहीं। बहुत बढ़िया!", practise: "इनका अभ्यास करें", practiceDone: "अभ्यास पूरा!", practice: "अभ्यास",
  fifty: "50:50", hintBtn: "संकेत", skip: "छोड़ें", usedUp: "आज के लिए ख़त्म। कल फिर!",
  reminder: "रोज़ की याद (शाम 7 बजे)", reminderOnlyApp: "याद दिलाना सिर्फ़ Android ऐप में चलता है।", reminderDenied: "सूचना की अनुमति नहीं दी गई।", reminderTitle: "स्पार्क आपको याद कर रहा है!", reminderBody: "कुछ सवाल आपकी लगातार कड़ी चमकाए रखेंगे।"
});
Object.assign(STR.en, { account: "Online account", accountHelp: "Used for leaderboards, friends and the weekly challenge.", deleteAccount: "Delete my online account", deleteMsg: "Your name, photo, scores and friends list are removed from the server. Progress on this phone stays.", deleted: "Online account deleted.", deleteFail: "Could not reach the server. Nothing was deleted. Try again later.", accountGone: "You have no online account. Leaderboards, friends and the weekly challenge are off.", goOnline: "Join online again" });
Object.assign(STR.hi, { account: "ऑनलाइन खाता", accountHelp: "लीडरबोर्ड, दोस्त और साप्ताहिक चुनौती के लिए।", deleteAccount: "मेरा ऑनलाइन खाता हटाएँ", deleteMsg: "आपका नाम, फ़ोटो, स्कोर और दोस्तों की सूची सर्वर से हटा दी जाएगी। इस फ़ोन की प्रगति बनी रहेगी।", deleted: "ऑनलाइन खाता हटा दिया गया।", deleteFail: "सर्वर से संपर्क नहीं हुआ। कुछ नहीं हटाया गया। बाद में फिर कोशिश करें।", accountGone: "आपका कोई ऑनलाइन खाता नहीं है। लीडरबोर्ड, दोस्त और साप्ताहिक चुनौती बंद हैं।", goOnline: "फिर से ऑनलाइन जुड़ें" });
STR.en.privacy = "Privacy policy"; STR.hi.privacy = "गोपनीयता नीति";
Object.assign(STR.en, {
  createTitle: "Create your free account", createHelp: "Pick a nickname to join the leaderboards and the weekly challenge. No email or password needed.",
  createBtn: "Create account", agreeRules: "I agree to the community rules", needName: "Type a nickname first", needAgree: "Please tick the community rules box",
  haveCode: "I already have an account", codeTitle: "Sign in with your code", codeHelp: "Paste the sign-in code from your other phone or browser.", codePaste: "Sign-in code",
  signIn: "Sign in", badCode: "That code did not work", signedIn: "You are signed in", myCode: "Your sign-in code", myCodeHelp: "Use it to open this account on another phone or browser. Keep it secret: anyone with it can use your account. Name, photo, score and friends come with you; question progress stays on each device.",
  copyCode: "Copy sign-in code", signOut: "Sign out", signOutMsg: "Copy your sign-in code first, or you cannot get this account back. Progress on this browser will be cleared.",
  joinCta: "Create a free account to join the leaderboard", needAccount: "Create a free account to see this."
});
Object.assign(STR.hi, {
  createTitle: "अपना मुफ़्त खाता बनाएँ", createHelp: "लीडरबोर्ड और साप्ताहिक चुनौती में शामिल होने के लिए एक उपनाम चुनें। ईमेल या पासवर्ड की ज़रूरत नहीं।",
  createBtn: "खाता बनाएँ", agreeRules: "मैं समुदाय के नियमों से सहमत हूँ", needName: "पहले उपनाम लिखें", needAgree: "कृपया नियमों वाला बॉक्स चुनें",
  haveCode: "मेरा खाता पहले से है", codeTitle: "कोड से साइन इन करें", codeHelp: "अपने दूसरे फ़ोन या ब्राउज़र का साइन-इन कोड यहाँ डालें।", codePaste: "साइन-इन कोड",
  signIn: "साइन इन", badCode: "यह कोड काम नहीं किया", signedIn: "आप साइन इन हो गए", myCode: "आपका साइन-इन कोड", myCodeHelp: "इससे यह खाता दूसरे फ़ोन या ब्राउज़र पर खुलेगा। इसे गुप्त रखें: कोड वाला कोई भी आपका खाता चला सकता है। नाम, फ़ोटो, अंक और दोस्त साथ आते हैं; प्रश्नों की प्रगति हर डिवाइस पर अलग रहती है।",
  copyCode: "साइन-इन कोड कॉपी करें", signOut: "साइन आउट", signOutMsg: "पहले साइन-इन कोड कॉपी कर लें, वरना यह खाता वापस नहीं मिलेगा। इस ब्राउज़र की प्रगति मिट जाएगी।",
  joinCta: "लीडरबोर्ड में शामिल होने के लिए मुफ़्त खाता बनाएँ", needAccount: "यह देखने के लिए मुफ़्त खाता बनाएँ।"
});
STR.en.adChoices = "Ad privacy choices"; STR.hi.adChoices = "विज्ञापन गोपनीयता विकल्प";
Object.assign(STR.en, { moreFor: "Report or block {name}", reportName: "Report name", reportPhoto: "Report photo", reportOther: "Report cheating or something else", reported: "Report sent. Thank you.", block: "Block player", blockTitle: "Block {name}?", blockMsg: "You will not see them on leaderboards, and you stop being friends. You can undo this in Settings.", blockedDone: "Player blocked.", blockedPlayers: "Blocked players", noBlocked: "You have not blocked anyone.", unblock: "Unblock", rulesTitle: "Community rules", rules: "Your name and photo are seen by other players. Nothing rude, sexual, violent or hateful, and no photos of other people without their permission. Names or photos that break these rules are removed.", agree: "I agree" });
Object.assign(STR.hi, { moreFor: "{name} की शिकायत या ब्लॉक करें", reportName: "नाम की शिकायत करें", reportPhoto: "फ़ोटो की शिकायत करें", reportOther: "धोखाधड़ी या अन्य शिकायत", reported: "शिकायत भेज दी गई। धन्यवाद।", block: "खिलाड़ी को ब्लॉक करें", blockTitle: "{name} को ब्लॉक करें?", blockMsg: "वे आपको लीडरबोर्ड पर नहीं दिखेंगे और आप दोस्त नहीं रहेंगे। सेटिंग्स में इसे वापस ले सकते हैं।", blockedDone: "खिलाड़ी ब्लॉक किया गया।", blockedPlayers: "ब्लॉक किए गए खिलाड़ी", noBlocked: "आपने किसी को ब्लॉक नहीं किया है।", unblock: "अनब्लॉक", rulesTitle: "समुदाय के नियम", rules: "आपका नाम और फ़ोटो दूसरे खिलाड़ी देखते हैं। कुछ भी अभद्र, अश्लील, हिंसक या नफ़रत भरा न हो, और बिना अनुमति किसी और की फ़ोटो न लगाएँ। नियम तोड़ने वाले नाम या फ़ोटो हटा दिए जाते हैं।", agree: "मैं सहमत हूँ" });
