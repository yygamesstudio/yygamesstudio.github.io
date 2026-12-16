/* QuizSpark core: strings (English + Hindi), save data, ranks, badges, countries, questions, server client. */

/* ---------------- UI strings ---------------- */
const STR = {
  en: {
    appName: "QuizSpark", tagline: "Play. Learn. Rise.", studio: "yygamesstudio", presents: "presents",
    play: "Play", weekly: "Weekly", ranks: "Ranks", apps: "Apps", me: "Me",
    chooseCat: "Choose a category", lv1: "Class 5", lv2: "Class 6–8", lv3: "Class 9–10", lv4: "Class 11–12", lv5: "Bank & SSC", lv6: "UPSC", lv7: "NET & PhD", question: "Question", of: "of", correct: "Correct!", wrong: "Not quite", timeup: "Time's up!", next: "Next", continue: "Continue",
    rightAnswer: "Right answer", streak: "Streak", xp: "XP", jump: "Go to question", jumpHint: "Enter a question number", go: "Go", cancel: "Cancel", done: "Done",
    allDone: "You have finished every question in this category!", restart: "Start again from Q1", back: "Back", ok: "OK", yes: "Yes", no: "No",
    cat_gk: "General Knowledge", cat_science: "Science", cat_maths: "Maths", cat_technology: "Technology", cat_history: "History", cat_aptitude: "Aptitude",
    cat_geography: "Geography", cat_polity: "Polity", cat_economy: "Economy & Banking", cat_english: "English", cat_research: "Research & Teaching",
    desc_geography: "Rivers, dams, parks, maps and the Earth.", desc_polity: "Constitution, Parliament, rights and courts.", desc_economy: "Money, banks, budget and the RBI.",
    desc_english: "Words, idioms, spelling and grammar for exams.", desc_research: "UGC-NET Paper 1: research, teaching and data.",
    skill: "Your level", skillHint: "Reach a step: answer 10 there with 60% right.", levels: "Level in each subject", notYet: "Not started", forYou: "For you",
    goal: "My goal", chooseGoal: "What are you preparing for?", goalHelp: "We will put your subjects first and start new subjects at the right level. You can change it any time.", changeGoal: "Change goal",
    goal_school5: "School · Class 5–8", goal_school9: "School · Class 9–12", goal_bank: "Bank, SSC, Railway", goal_upsc: "UPSC, State PSC", goal_net: "College, NET, PhD", goal_fun: "Just for fun",
    startStep: "Or start from a level", title0: "Beginner", title1: "Class 5 Champ", title2: "Middle School Master", title3: "Board Exam Ready", title4: "Senior Secondary Star", title5: "Bank & SSC Ready", title6: "UPSC Ready", title7: "Scholar", levelUp: "Level up!",
    desc_gk: "India's states, symbols, sports, festivals and more.", desc_science: "From atoms to planets, the way things work.", desc_maths: "Numbers, shapes and quick thinking.",
    desc_technology: "Computers, internet safety, ISRO and Digital India.", desc_history: "India's kings, heroes and freedom struggle.", desc_aptitude: "Puzzles, series and reasoning.",
    solved: "answered", accuracy: "accuracy",
    rank: "Rank", nextRank: "Next rank", toNext: "{n} XP to go", maxRank: "Top rank reached!", rankUp: "Rank up!", youAre: "You are now", stats: "Your stats",
    totalCorrect: "Correct answers", bestStreak: "Best streak", badges: "Badges", locked: "Locked", unlocked: "{n} of {t} unlocked", newBadge: "New badge!",
    profile: "Profile", yourName: "Your name", nationality: "Nationality", pickCountry: "Choose your country", search: "Search country", noCountry: "Not selected",
    changePhoto: "Change photo", photoSaved: "Photo updated", friendCode: "Your friend code", copy: "Copy", copied: "Copied!",
    leaderboard: "Leaderboard", global: "Global", friends: "Friends", weeklyBoard: "Weekly", overall: "Overall", you: "You", rankNo: "Your rank",
    updatedAt: "Updated daily at 7:30 AM IST", lastUpdated: "Last updated", nextUpdate: "Next update", noRows: "No players yet. Be the first!", noFriends: "Add friends with their code to compete.",
    addFriend: "Add a friend", enterCode: "Friend code", add: "Add", friendAdded: "Added {n}!", offline: "Can't reach the server. Check your connection or server address in Settings.", retry: "Retry",
    notRanked: "You will appear after the next daily update.",
    weeklyTitle: "Weekly Challenge", weeklySub: "Latest current affairs - one attempt per week", startChallenge: "Start challenge", notPublished: "This week's challenge is not published yet. Check back soon!",
    endsIn: "Ends", alreadyDone: "You have already played this week's challenge.", yourResult: "Your result", pastResults: "Your weekly record", noResults: "No weekly results yet.", score: "Score", time: "Time", topThisWeek: "Top this week",
    appsTitle: "More from yygamesstudio", open: "Open", soon: "Coming soon", live: "Live",
    settings: "Settings", language: "Language", sound: "Sound", vibration: "Vibration", on: "On", off: "Off", server: "Server address", serverHint: "Leaderboards need the yygamesstudio server.", save: "Save",
    reset: "Reset progress", resetTitle: "Reset progress?", resetMsg: "This erases your XP, rank, badges and question progress on this phone. Your name, photo and settings stay.", erase: "Erase",
    quitTitle: "Leave this question set?", stay: "Stay", leave: "Leave", exit: "Exit",
    online: "Online", connecting: "Connecting...", version: "v3.0 - Works offline; online features use the yygamesstudio server",
    loadFail: "Could not load these questions.", sync: "Synced", lang_en: "English", lang_hi: "हिन्दी", chooseLang: "Choose your language", changeLater: "You can change this anytime in Settings.", skipIntro: "Tap to skip"
  },
  hi: {
    appName: "क्विज़स्पार्क", tagline: "खेलो। सीखो। आगे बढ़ो।", studio: "yygamesstudio", presents: "प्रस्तुत करता है",
    play: "खेलें", weekly: "साप्ताहिक", ranks: "रैंक", apps: "ऐप्स", me: "मेरा",
    chooseCat: "श्रेणी चुनें", lv1: "कक्षा 5", lv2: "कक्षा 6–8", lv3: "कक्षा 9–10", lv4: "कक्षा 11–12", lv5: "बैंक व SSC", lv6: "UPSC", lv7: "NET व PhD", question: "प्रश्न", of: "/", correct: "सही!", wrong: "गलत", timeup: "समय समाप्त!", next: "आगे", continue: "जारी रखें",
    rightAnswer: "सही उत्तर", streak: "लगातार", xp: "XP", jump: "प्रश्न पर जाएँ", jumpHint: "प्रश्न संख्या लिखें", go: "जाएँ", cancel: "रद्द करें", done: "पूरा",
    allDone: "आपने इस श्रेणी के सभी प्रश्न पूरे कर लिए हैं!", restart: "प्रश्न 1 से फिर शुरू करें", back: "वापस", ok: "ठीक है", yes: "हाँ", no: "नहीं",
    cat_gk: "सामान्य ज्ञान", cat_science: "विज्ञान", cat_maths: "गणित", cat_technology: "प्रौद्योगिकी", cat_history: "इतिहास", cat_aptitude: "अभिक्षमता",
    cat_geography: "भूगोल", cat_polity: "राजव्यवस्था", cat_economy: "अर्थव्यवस्था व बैंकिंग", cat_english: "अंग्रेज़ी", cat_research: "शोध व शिक्षण",
    desc_geography: "नदियाँ, बाँध, उद्यान, नक्शे और पृथ्वी।", desc_polity: "संविधान, संसद, अधिकार और न्यायालय।", desc_economy: "पैसा, बैंक, बजट और आरबीआई।",
    desc_english: "परीक्षाओं के लिए शब्द, मुहावरे, स्पेलिंग और व्याकरण।", desc_research: "UGC-NET पेपर 1: शोध, शिक्षण और आँकड़े।",
    skill: "आपका स्तर", skillHint: "किसी स्तर तक पहुँचें: वहाँ 10 प्रश्न 60% सही करें।", levels: "हर विषय में स्तर", notYet: "शुरू नहीं", forYou: "आपके लिए",
    goal: "मेरा लक्ष्य", chooseGoal: "आप किसकी तैयारी कर रहे हैं?", goalHelp: "हम आपके विषय पहले दिखाएँगे और नए विषय सही स्तर से शुरू करेंगे। इसे कभी भी बदल सकते हैं।", changeGoal: "लक्ष्य बदलें",
    goal_school5: "स्कूल · कक्षा 5–8", goal_school9: "स्कूल · कक्षा 9–12", goal_bank: "बैंक, SSC, रेलवे", goal_upsc: "UPSC, राज्य PSC", goal_net: "कॉलेज, NET, PhD", goal_fun: "बस मज़े के लिए",
    startStep: "या किसी स्तर से शुरू करें", title0: "शुरुआती", title1: "कक्षा 5 चैंपियन", title2: "मिडिल स्कूल मास्टर", title3: "बोर्ड परीक्षा तैयार", title4: "सीनियर सेकेंडरी स्टार", title5: "बैंक व SSC तैयार", title6: "UPSC तैयार", title7: "विद्वान", levelUp: "स्तर बढ़ा!",
    desc_gk: "भारत के राज्य, प्रतीक, खेल, त्योहार और बहुत कुछ।", desc_science: "परमाणु से ग्रहों तक, चीज़ें कैसे काम करती हैं।", desc_maths: "संख्याएँ, आकृतियाँ और तेज़ सोच।",
    desc_technology: "कंप्यूटर, इंटरनेट सुरक्षा, इसरो और डिजिटल इंडिया।", desc_history: "भारत के राजा, वीर और स्वतंत्रता संग्राम।", desc_aptitude: "पहेलियाँ, श्रेणियाँ और तर्क।",
    solved: "हल किए", accuracy: "सटीकता",
    rank: "रैंक", nextRank: "अगली रैंक", toNext: "{n} XP और चाहिए", maxRank: "सर्वोच्च रैंक मिल गई!", rankUp: "रैंक बढ़ी!", youAre: "अब आप हैं", stats: "आपके आँकड़े",
    totalCorrect: "सही उत्तर", bestStreak: "सबसे लंबी लगातार जीत", badges: "बैज", locked: "बंद", unlocked: "{t} में से {n} खुले", newBadge: "नया बैज!",
    profile: "प्रोफ़ाइल", yourName: "आपका नाम", nationality: "राष्ट्रीयता", pickCountry: "अपना देश चुनें", search: "देश खोजें", noCountry: "चुना नहीं गया",
    changePhoto: "फ़ोटो बदलें", photoSaved: "फ़ोटो बदल गई", friendCode: "आपका फ्रेंड कोड", copy: "कॉपी", copied: "कॉपी हो गया!",
    leaderboard: "लीडरबोर्ड", global: "ग्लोबल", friends: "दोस्त", weeklyBoard: "साप्ताहिक", overall: "कुल", you: "आप", rankNo: "आपकी रैंक",
    updatedAt: "रोज़ सुबह 7:30 बजे (IST) अपडेट", lastUpdated: "अंतिम अपडेट", nextUpdate: "अगला अपडेट", noRows: "अभी कोई खिलाड़ी नहीं। पहले आप बनें!", noFriends: "प्रतिस्पर्धा के लिए दोस्तों का कोड जोड़ें।",
    addFriend: "दोस्त जोड़ें", enterCode: "फ्रेंड कोड", add: "जोड़ें", friendAdded: "{n} जुड़ गए!", offline: "सर्वर से संपर्क नहीं हो सका। इंटरनेट या सेटिंग्स में सर्वर पता जाँचें।", retry: "फिर कोशिश करें",
    notRanked: "आप अगले दैनिक अपडेट के बाद दिखेंगे।",
    weeklyTitle: "साप्ताहिक चुनौती", weeklySub: "ताज़ा current affairs - हर सप्ताह एक प्रयास", startChallenge: "चुनौती शुरू करें", notPublished: "इस सप्ताह की चुनौती अभी प्रकाशित नहीं हुई है। जल्द देखें!",
    endsIn: "समाप्त", alreadyDone: "आप इस सप्ताह की चुनौती खेल चुके हैं।", yourResult: "आपका परिणाम", pastResults: "आपका साप्ताहिक रिकॉर्ड", noResults: "अभी कोई साप्ताहिक परिणाम नहीं।", score: "स्कोर", time: "समय", topThisWeek: "इस सप्ताह के शीर्ष",
    appsTitle: "yygamesstudio की और चीज़ें", open: "खोलें", soon: "जल्द आ रहा है", live: "उपलब्ध",
    settings: "सेटिंग्स", language: "भाषा", sound: "ध्वनि", vibration: "कंपन", on: "चालू", off: "बंद", server: "सर्वर पता", serverHint: "लीडरबोर्ड के लिए yygamesstudio सर्वर चाहिए।", save: "सहेजें",
    reset: "प्रगति रीसेट करें", resetTitle: "प्रगति रीसेट करें?", resetMsg: "इस फ़ोन पर आपका XP, रैंक, बैज और प्रश्न-प्रगति मिट जाएगी। नाम, फ़ोटो और सेटिंग्स बनी रहेंगी।", erase: "मिटाएँ",
    quitTitle: "इस प्रश्न-सेट से बाहर जाएँ?", stay: "रुकें", leave: "बाहर जाएँ", exit: "बाहर निकलें",
    online: "ऑनलाइन", connecting: "जुड़ रहा है...", version: "v3.0 - ऑफ़लाइन चलता है; ऑनलाइन सुविधाएँ yygamesstudio सर्वर से",
    loadFail: "प्रश्न लोड नहीं हो सके।", sync: "सिंक हुआ", lang_en: "English", lang_hi: "हिन्दी", chooseLang: "अपनी भाषा चुनें", changeLater: "आप इसे कभी भी सेटिंग्स में बदल सकते हैं।", skipIntro: "छोड़ने के लिए टैप करें"
  }
};

const I18N = {
  langs: [{ code: "en", native: "English" }, { code: "hi", native: "हिन्दी" }],
  lang: "en",
  t(k, v) {
    let s = (STR[this.lang] || {})[k]; if (s == null) s = STR.en[k]; if (s == null) return k;
    return s.replace(/\{(\w+)\}/g, (m, x) => (v && v[x] != null ? v[x] : m));
  },
  set(code) { this.lang = code === "hi" ? "hi" : "en"; document.documentElement.lang = this.lang; document.title = this.t("appName"); }
};
const t = (k, v) => I18N.t(k, v);

/* ---------------- Categories ---------------- */
const CATS = [
  { id: "gk", icon: "🌍", c1: "#FF8A3D", c2: "#FF3D6E" },
  { id: "science", icon: "🔬", c1: "#12D8B0", c2: "#0A8F9E" },
  { id: "maths", icon: "➗", c1: "#4FA3FF", c2: "#3B3BE0" },
  { id: "technology", icon: "💻", c1: "#9B6CFF", c2: "#5B2EFF" },
  { id: "history", icon: "🏛️", c1: "#FFC93C", c2: "#FF8A00" },
  { id: "aptitude", icon: "🧩", c1: "#FF5CA8", c2: "#C2189B" },
  { id: "geography", icon: "🗺️", c1: "#7BD957", c2: "#1F9D55" },
  { id: "polity", icon: "⚖️", c1: "#6C8CFF", c2: "#2A3A9E" },
  { id: "economy", icon: "💰", c1: "#2BD9A0", c2: "#0B7A5A" },
  { id: "english", icon: "📖", c1: "#FF7B7B", c2: "#C92A4A" },
  { id: "research", icon: "🎓", c1: "#4DD0E1", c2: "#1B5E8C" }
];

/* ---------------- Skill levels: one ladder from Class 5 to NET & PhD ---------------- */
const STEPS = 7;
/* a step counts as reached after 10 answers there with at least 60% right */
function skillOf(d, cat) { const L = (d.lvl || {})[cat] || []; let s = 0; for (let i = 0; i < STEPS; i++) { const x = L[i]; if (x && x[0] >= 10 && x[1] / x[0] >= 0.6) s = i + 1; } return s; }
/* overall title: the best step reached in at least two subjects (or the one subject played) */
function overallSkill(d) {
  const played = CATS.filter(c => ((d.lvl || {})[c.id] || []).some(x => x && x[0])), s = CATS.map(c => skillOf(d, c.id)).sort((a, b) => b - a);
  return played.length <= 1 ? s[0] : s[1];
}
const SKILL_COLORS = [["#B9B5D3", "#8E89B5"], ["#7EE8A2", "#1FAF63"], ["#8BD3FF", "#3B8CFF"], ["#12D8B0", "#0A8F9E"], ["#FFC93C", "#FF8A00"], ["#FF9E7A", "#FF3D6E"], ["#C7A6FF", "#6A35E8"], ["#FFE066", "#B8860B"]];
/* goals: subjects shown first, and the level new subjects start from */
const GOALS = [
  { id: "school5", start: 1, cats: ["gk", "maths", "science", "english", "geography", "history"] },
  { id: "school9", start: 3, cats: ["science", "maths", "english", "history", "geography", "polity"] },
  { id: "bank", start: 4, cats: ["aptitude", "maths", "english", "economy", "gk", "technology"] },
  { id: "upsc", start: 5, cats: ["polity", "history", "geography", "economy", "science", "aptitude"] },
  { id: "net", start: 5, cats: ["research", "aptitude", "english", "technology", "economy"] },
  { id: "fun", start: 1, cats: [] }
];
const goalOf = d => GOALS.find(g => g.id === d.goal) || null;

/* ---------------- Knowledge ranks (XP ladder, "Knowledge Academy") ---------------- */
const RANKS = [
  { xp: 0, icon: "🎒", c: ["#8BD3FF", "#4FA3FF"], en: "Primary Learner", hi: "प्राथमिक विद्यार्थी" },
  { xp: 300, icon: "📒", c: ["#7EE8A2", "#2FBF71"], en: "Middle Schooler", hi: "मध्य विद्यालय विद्यार्थी" },
  { xp: 800, icon: "📘", c: ["#FFD36B", "#FF9F1C"], en: "Secondary Student", hi: "माध्यमिक विद्यार्थी" },
  { xp: 1600, icon: "🧪", c: ["#FF9E7A", "#FF5E5B"], en: "Higher Secondary", hi: "उच्चतर माध्यमिक" },
  { xp: 3000, icon: "🎓", c: ["#B58CFF", "#6C3CFF"], en: "College 1st Year", hi: "कॉलेज प्रथम वर्ष" },
  { xp: 5000, icon: "📚", c: ["#6FE3FF", "#1E90FF"], en: "College 2nd Year", hi: "कॉलेज द्वितीय वर्ष" },
  { xp: 8000, icon: "🔭", c: ["#FF8FD0", "#D0309E"], en: "College 3rd Year", hi: "कॉलेज तृतीय वर्ष" },
  { xp: 12000, icon: "📜", c: ["#FFE066", "#F5A300"], en: "Graduate", hi: "स्नातक" },
  { xp: 17000, icon: "🏅", c: ["#7BF0C4", "#12A57A"], en: "Post-Graduate", hi: "स्नातकोत्तर" },
  { xp: 24000, icon: "🔬", c: ["#A0B4FF", "#4C5BFF"], en: "Research Scholar", hi: "शोध विद्वान" },
  { xp: 32000, icon: "🧠", c: ["#FF9CB5", "#E5306A"], en: "Doctor of Knowledge", hi: "विद्या वाचस्पति" },
  { xp: 42000, icon: "🍎", c: ["#FFB36B", "#F26B1D"], en: "Teacher", hi: "शिक्षक" },
  { xp: 55000, icon: "⭐", c: ["#FFE45E", "#FFA500"], en: "Super Teacher", hi: "सुपर शिक्षक" },
  { xp: 70000, icon: "🌟", c: ["#C69BFF", "#7A33FF"], en: "Master Teacher", hi: "मास्टर शिक्षक" },
  { xp: 90000, icon: "🪔", c: ["#FFCF70", "#E8590C"], en: "Professor", hi: "प्रोफ़ेसर" },
  { xp: 115000, icon: "🏛️", c: ["#8EE6FF", "#1478D4"], en: "Distinguished Professor", hi: "विशिष्ट प्रोफ़ेसर" },
  { xp: 145000, icon: "👑", c: ["#FFD84D", "#E59400"], en: "Dean of Knowledge", hi: "ज्ञान अधिष्ठाता" },
  { xp: 180000, icon: "🦉", c: ["#D3A6FF", "#8A2BE2"], en: "Chancellor", hi: "कुलाधिपति" },
  { xp: 230000, icon: "🔱", c: ["#6FF2D1", "#0FA3A3"], en: "Quiz Sage", hi: "क्विज़ ऋषि" },
  { xp: 300000, icon: "🌈", c: ["#FF7AB8", "#7A5CFF"], en: "Grandmaster of Wisdom", hi: "प्रज्ञा महागुरु" }
];
function rankIndex(xp) { let i = 0; RANKS.forEach((r, k) => { if (xp >= r.xp) i = k; }); return i; }
const rankName = r => r[I18N.lang] || r.en;

/* ---------------- Badges ---------------- */
const BADGES = [
  { id: "first", e: "🌱", c: ["#7EE8A2", "#1FAF63"], en: "First Steps", hi: "पहला कदम", d_en: "Answer 1 question correctly", d_hi: "1 प्रश्न सही करें", f: s => s.correct >= 1 },
  { id: "c10", e: "🔟", c: ["#8BD3FF", "#3B8CFF"], en: "Warm-up", hi: "वार्म-अप", d_en: "10 correct answers", d_hi: "10 सही उत्तर", f: s => s.correct >= 10 },
  { id: "c100", e: "💯", c: ["#FFD36B", "#FF8A00"], en: "Century", hi: "शतक", d_en: "100 correct answers", d_hi: "100 सही उत्तर", f: s => s.correct >= 100 },
  { id: "c500", e: "🚀", c: ["#FF9E7A", "#FF3D6E"], en: "Rocket", hi: "रॉकेट", d_en: "500 correct answers", d_hi: "500 सही उत्तर", f: s => s.correct >= 500 },
  { id: "c1000", e: "💎", c: ["#7AF0FF", "#2B6BFF"], en: "Diamond Mind", hi: "हीरा दिमाग", d_en: "1,000 correct answers", d_hi: "1,000 सही उत्तर", f: s => s.correct >= 1000 },
  { id: "c5000", e: "🏆", c: ["#FFE066", "#E59400"], en: "Trophy Titan", hi: "ट्रॉफ़ी टाइटन", d_en: "5,000 correct answers", d_hi: "5,000 सही उत्तर", f: s => s.correct >= 5000 },
  { id: "s5", e: "🔥", c: ["#FFB36B", "#F23D1D"], en: "Hot Streak", hi: "हॉट स्ट्रीक", d_en: "5 correct in a row", d_hi: "लगातार 5 सही", f: s => s.bestStreak >= 5 },
  { id: "s10", e: "⚡", c: ["#FFE45E", "#FF9F00"], en: "Lightning", hi: "बिजली", d_en: "10 correct in a row", d_hi: "लगातार 10 सही", f: s => s.bestStreak >= 10 },
  { id: "s25", e: "🌋", c: ["#FF8A6B", "#D6204A"], en: "Unstoppable", hi: "अजेय", d_en: "25 correct in a row", d_hi: "लगातार 25 सही", f: s => s.bestStreak >= 25 },
  { id: "gk", e: "🌍", c: ["#FF8A3D", "#FF3D6E"], en: "Globe Trotter", hi: "विश्व यात्री", d_en: "50 correct in General Knowledge", d_hi: "सामान्य ज्ञान में 50 सही", f: s => (s.cat.gk || 0) >= 50 },
  { id: "science", e: "🔬", c: ["#12D8B0", "#0A8F9E"], en: "Lab Star", hi: "लैब सितारा", d_en: "50 correct in Science", d_hi: "विज्ञान में 50 सही", f: s => (s.cat.science || 0) >= 50 },
  { id: "maths", e: "➗", c: ["#4FA3FF", "#3B3BE0"], en: "Number Ninja", hi: "अंक निंजा", d_en: "50 correct in Maths", d_hi: "गणित में 50 सही", f: s => (s.cat.maths || 0) >= 50 },
  { id: "technology", e: "💻", c: ["#9B6CFF", "#5B2EFF"], en: "Tech Wizard", hi: "टेक जादूगर", d_en: "50 correct in Technology", d_hi: "प्रौद्योगिकी में 50 सही", f: s => (s.cat.technology || 0) >= 50 },
  { id: "history", e: "🏛️", c: ["#FFC93C", "#FF8A00"], en: "Time Traveller", hi: "समय यात्री", d_en: "50 correct in History", d_hi: "इतिहास में 50 सही", f: s => (s.cat.history || 0) >= 50 },
  { id: "aptitude", e: "🧩", c: ["#FF5CA8", "#C2189B"], en: "Puzzle Master", hi: "पहेली उस्ताद", d_en: "50 correct in Aptitude", d_hi: "अभिक्षमता में 50 सही", f: s => (s.cat.aptitude || 0) >= 50 },
  { id: "geography", e: "🗺️", c: ["#7BD957", "#1F9D55"], en: "Map Master", hi: "नक्शा उस्ताद", d_en: "50 correct in Geography", d_hi: "भूगोल में 50 सही", f: s => (s.cat.geography || 0) >= 50 },
  { id: "polity", e: "⚖️", c: ["#6C8CFF", "#2A3A9E"], en: "Constitution Champ", hi: "संविधान चैंपियन", d_en: "50 correct in Polity", d_hi: "राजव्यवस्था में 50 सही", f: s => (s.cat.polity || 0) >= 50 },
  { id: "economy", e: "💰", c: ["#2BD9A0", "#0B7A5A"], en: "Banking Pro", hi: "बैंकिंग प्रो", d_en: "50 correct in Economy & Banking", d_hi: "अर्थव्यवस्था व बैंकिंग में 50 सही", f: s => (s.cat.economy || 0) >= 50 },
  { id: "english", e: "📖", c: ["#FF7B7B", "#C92A4A"], en: "Word Smith", hi: "शब्दों का जादूगर", d_en: "50 correct in English", d_hi: "अंग्रेज़ी में 50 सही", f: s => (s.cat.english || 0) >= 50 },
  { id: "research", e: "🎓", c: ["#4DD0E1", "#1B5E8C"], en: "Research Scholar", hi: "शोधार्थी", d_en: "50 correct in Research & Teaching", d_hi: "शोध व शिक्षण में 50 सही", f: s => (s.cat.research || 0) >= 50 },
  { id: "board", e: "📝", c: ["#12D8B0", "#0A8F9E"], en: "Board Ready", hi: "बोर्ड तैयार", d_en: "Reach the Class 9–10 level in any subject", d_hi: "किसी भी विषय में कक्षा 9–10 स्तर तक पहुँचें", f: s => s.skillMax >= 3 },
  { id: "exam", e: "🏅", c: ["#FF9E7A", "#FF3D6E"], en: "Exam Ready", hi: "परीक्षा तैयार", d_en: "Reach the Bank & SSC level in any subject", d_hi: "किसी भी विषय में बैंक व SSC स्तर तक पहुँचें", f: s => s.skillMax >= 5 },
  { id: "upscready", e: "👑", c: ["#C7A6FF", "#6A35E8"], en: "UPSC Ready", hi: "UPSC तैयार", d_en: "Reach the UPSC level in Polity, History, Geography and Economy", d_hi: "राजव्यवस्था, इतिहास, भूगोल और अर्थव्यवस्था में UPSC स्तर तक पहुँचें", f: s => ["polity", "history", "geography", "economy"].every(c => (s.skill[c] || 0) >= 6) },
  { id: "scholar", e: "🦉", c: ["#FFE066", "#B8860B"], en: "Scholar", hi: "विद्वान", d_en: "Reach the NET & PhD level in any subject", d_hi: "किसी भी विषय में NET व PhD स्तर तक पहुँचें", f: s => s.skillMax >= 7 },
  { id: "sharp", e: "🎯", c: ["#FFB36B", "#D6204A"], en: "Sharp Shooter", hi: "अचूक निशाना", d_en: "90% right over at least 200 answers", d_hi: "कम से कम 200 उत्तरों में 90% सही", f: s => s.answered >= 200 && s.correct / s.answered >= 0.9 },
  { id: "legend", e: "🔱", c: ["#8BE0FF", "#2B3A9E"], en: "Legend", hi: "दिग्गज", d_en: "25 correct at the NET & PhD level", d_hi: "NET व PhD स्तर पर 25 सही", f: s => s.l7 >= 25 },
  { id: "goalset", e: "💡", c: ["#FFE45E", "#FF9F00"], en: "Goal Setter", hi: "लक्ष्य तय", d_en: "Choose your goal", d_hi: "अपना लक्ष्य चुनें", f: s => s.goal },
  { id: "all", e: "🌈", c: ["#FF7AB8", "#7A5CFF"], en: "All-Rounder", hi: "हरफ़नमौला", d_en: "At least 20 correct in every category", d_hi: "हर श्रेणी में कम से कम 20 सही", f: s => CATS.every(c => (s.cat[c.id] || 0) >= 20) },
  { id: "weekly", e: "📅", c: ["#6FF2D1", "#0FA3A3"], en: "Weekly Warrior", hi: "साप्ताहिक योद्धा", d_en: "Complete a weekly challenge", d_hi: "एक साप्ताहिक चुनौती पूरी करें", f: s => s.weeklyDone >= 1 },
  { id: "wk2", e: "🗞️", c: ["#8BE0FF", "#2478E0"], en: "News Regular", hi: "नियमित पाठक", d_en: "Weekly challenge 2 weeks in a row", d_hi: "लगातार 2 सप्ताह साप्ताहिक चुनौती", f: s => s.weekStreak >= 2 },
  { id: "wk4", e: "📡", c: ["#C7A6FF", "#6A35E8"], en: "Month of News", hi: "महीने भर की ख़बर", d_en: "Weekly challenge 4 weeks in a row", d_hi: "लगातार 4 सप्ताह साप्ताहिक चुनौती", f: s => s.weekStreak >= 4 },
  { id: "wk8", e: "🛰️", c: ["#FFD36B", "#D9531E"], en: "Never Misses", hi: "कभी न चूके", d_en: "Weekly challenge 8 weeks in a row", d_hi: "लगातार 8 सप्ताह साप्ताहिक चुनौती", f: s => s.weekStreak >= 8 },
  { id: "photo", e: "📸", c: ["#FFB3D1", "#E5306A"], en: "Say Cheese", hi: "स्माइल प्लीज़", d_en: "Add a profile photo", d_hi: "प्रोफ़ाइल फ़ोटो जोड़ें", f: s => s.photo },
  { id: "flag", e: "🚩", c: ["#FFD36B", "#2FBF71"], en: "Proud Citizen", hi: "गर्वित नागरिक", d_en: "Choose your nationality", d_hi: "अपनी राष्ट्रीयता चुनें", f: s => s.country },
  { id: "friend", e: "🤝", c: ["#A0B4FF", "#4C5BFF"], en: "Team Player", hi: "टीम खिलाड़ी", d_en: "Add a friend", d_hi: "एक दोस्त जोड़ें", f: s => s.friends >= 1 },
  { id: "teacher", e: "🍎", c: ["#FFB36B", "#F26B1D"], en: "Teacher's Pet", hi: "शिक्षक का प्रिय", d_en: "Reach the Teacher rank", d_hi: "शिक्षक रैंक तक पहुँचें", f: s => s.rank >= 11 }
];
/* ---------------- Countries (flag = emoji from ISO code) ---------------- */
const COUNTRIES = "AF Afghanistan|AR Argentina|AU Australia|AT Austria|BD Bangladesh|BE Belgium|BT Bhutan|BR Brazil|BG Bulgaria|KH Cambodia|CA Canada|CL Chile|CN China|CO Colombia|HR Croatia|CU Cuba|CZ Czechia|DK Denmark|EG Egypt|ET Ethiopia|FI Finland|FR France|DE Germany|GH Ghana|GR Greece|HK Hong Kong|HU Hungary|IS Iceland|IN India|ID Indonesia|IR Iran|IQ Iraq|IE Ireland|IL Israel|IT Italy|JP Japan|JO Jordan|KZ Kazakhstan|KE Kenya|KW Kuwait|LA Laos|LB Lebanon|MY Malaysia|MV Maldives|MX Mexico|MN Mongolia|MA Morocco|MM Myanmar|NP Nepal|NL Netherlands|NZ New Zealand|NG Nigeria|NO Norway|OM Oman|PK Pakistan|PE Peru|PH Philippines|PL Poland|PT Portugal|QA Qatar|RO Romania|RU Russia|SA Saudi Arabia|RS Serbia|SG Singapore|ZA South Africa|KR South Korea|ES Spain|LK Sri Lanka|SE Sweden|CH Switzerland|TW Taiwan|TH Thailand|TR Türkiye|UG Uganda|UA Ukraine|AE United Arab Emirates|GB United Kingdom|US United States|UZ Uzbekistan|VE Venezuela|VN Vietnam|ZM Zambia|ZW Zimbabwe"
  .split("|").map(s => ({ code: s.slice(0, 2), name: s.slice(3) })).sort((a, b) => (b.code === "IN") - (a.code === "IN"));
const flag = code => code && /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map(c => 127397 + c.charCodeAt(0))) : "🏳️";
const countryName = code => (COUNTRIES.find(c => c.code === code) || {}).name || "";

/* ---------------- Time helpers (IST, ISO week like the server) ---------------- */
function istDate() { return new Date(Date.now() + 5.5 * 3600e3); }
function weekId() {
  const d = istDate(); const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = (date.getUTCDay() + 6) % 7; date.setUTCDate(date.getUTCDate() - day + 3);
  const y = date.getUTCFullYear(), jan4 = new Date(Date.UTC(y, 0, 4));
  const wk = 1 + Math.round(((date - jan4) / 864e5 - 3 + ((jan4.getUTCDay() + 6) % 7)) / 7);
  return y + "-W" + String(wk).padStart(2, "0");
}
function fmtIst(iso) {
  if (!iso) return ""; const d = new Date(iso); if (isNaN(d)) return iso;
  const x = new Date(d.getTime() + 5.5 * 3600e3), p = n => String(n).padStart(2, "0");
  const h = x.getUTCHours(), ap = h >= 12 ? "PM" : "AM";
  return `${p(x.getUTCDate())}/${p(x.getUTCMonth() + 1)} ${p(h % 12 || 12)}:${p(x.getUTCMinutes())} ${ap} IST`;
}

/* ---------------- Save data ---------------- */
const DEFAULT_SERVER = "https://quiz-api.yygamesstudio.com";
/* true on the website; the Android app has Capacitor */
const IS_WEB = typeof window !== "undefined" && !window.Capacitor;
const Store = {
  KEY: "qs_v2",
  data: null,
  fresh() {
    return { offline: false, lang: null, reminder: false, reports: false, bigText: false, daily: null, sound: true, music: false, volume: 0.7, lastSeen: 0, vibration: true, server: DEFAULT_SERVER, name: "", country: "", avatar: "", xp: 0, correct: 0, wrong: 0, bestStreak: 0,
      prog: {}, cat: {}, lvl: {}, goal: "", week: { id: "", xp: 0 }, weekly: {}, badges: {}, net: { id: "", token: "", code: "" }, friends: 0, introSeen: false };
  },
  load() {
    try { this.data = Object.assign(this.fresh(), JSON.parse(localStorage.getItem(this.KEY) || "{}")); } catch (e) { this.data = this.fresh(); }
    // saves from test builds still hold the old USB address: move them over unless the player typed it themselves
    if (this.data.server === "http://localhost:8787" && !this.data.serverChosen) this.data.server = DEFAULT_SERVER;
    const w = weekId(); if (this.data.week.id !== w) this.data.week = { id: w, xp: 0 };
    // a new question set: start each category from question 1 again (XP, rank, badges and streaks stay)
    if (this.data.bank !== BANK) { this.data.prog = {}; if (this.data.daily && this.data.daily.mistakes) this.data.daily.mistakes = []; this.data.bank = BANK; }
    return this.data;
  },
  save() { try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); } catch (e) { console.warn("save failed", e); } },
  resetProgress() { const d = this.data; Object.assign(d, { xp: 0, correct: 0, wrong: 0, bestStreak: 0, prog: {}, cat: {}, lvl: {}, week: { id: weekId(), xp: 0 }, badges: {}, daily: null }); this.save(); },
  stats() { const d = this.data; return { correct: d.correct, bestStreak: d.bestStreak, cat: d.cat, weeklyDone: Object.keys(d.weekly).length, weekStreak: Daily.weekStreak(Object.keys(d.weekly), weekId()), photo: !!d.avatar, country: !!d.country, friends: d.friends, rank: rankIndex(d.xp),
    skill: Object.fromEntries(CATS.map(c => [c.id, skillOf(d, c.id)])), skillMax: Math.max(0, ...CATS.map(c => skillOf(d, c.id))), answered: d.correct + d.wrong,
    l7: CATS.reduce((n, c) => n + ((((d.lvl || {})[c.id] || [])[6] || [0, 0])[1]), 0), goal: !!d.goal }; },
  /* returns list of newly unlocked badge ids */
  checkBadges() {
    const s = this.stats(), out = [];
    BADGES.forEach(b => { if (!this.data.badges[b.id] && b.f(s)) { this.data.badges[b.id] = Date.now(); out.push(b.id); } });
    if (out.length) this.save(); return out;
  }
};

/* ---------------- Questions ---------------- */
const BANK = "v4";                              // the question set; a new one starts every category again from question 1
const Questions = {
  index: null, cache: {},                       // cache["en/science"] = [questions]
  async init() {
    if (!this.index) { const r = await fetch("data/" + BANK + "/index.json"); if (!r.ok) throw new Error("question index"); this.index = await r.json(); this.remap(); }
    return this.index;
  },
  /* the bank grew: move each saved place to the same level and the same step inside that level (done once per bank rev) */
  remap() {
    const ix = this.index, d = Store.data; if (!ix || !ix.rev || !ix.was || !ix.now || !d || (d.bankRev || 1) >= ix.rev) return;
    for (const c of Object.keys(d.prog || {})) {
      const w = ix.was[c], nw = ix.now[c], p = d.prog[c]; if (!w || !nw || !p) continue;
      let L = 6; while (L > 0 && p < w[L]) L--;
      d.prog[c] = Math.max(1, Math.min(nw[L] + (p - w[L]), nw[L + 1]));
    }
    d.bankRev = ix.rev; Store.save();
  },
  /* load one category in one language, only when it is first needed */
  async ensure(cat, lang) {
    const key = (lang || I18N.lang) + "/" + cat;
    if (!this.cache[key]) {
      const r = await fetch("data/" + BANK + "/" + key + ".json"); if (!r.ok) throw new Error("questions " + key);
      this.cache[key] = (await r.json()).questions;
    }
    return this.cache[key];
  },
  count(cat) { return this.index ? (this.index[I18N.lang] || this.index.en)[cat] : 0; },
  list(cat) { return this.cache[I18N.lang + "/" + cat] || []; },
  /* the next question at or after pointer n (straight line 1..N). Call ensure(cat) first. */
  /* pointer of the first question at or above a level */
  firstAt(cat, lvl) { const q = this.list(cat).find(x => x.d >= lvl); return q ? q.n : 1; },
  at(cat, ptr) { const l = this.list(cat); const i = l.findIndex(q => q.n >= ptr); return i < 0 ? null : { q: l[i], pos: i + 1, total: l.length }; }
};

/* ---------------- Server client (laptop server; every call is optional) ---------------- */
const Net = {
  base() { return (Store.data.server || "").replace(/\/+$/, ""); },
  ok: null,
  async req(path, opt = {}) {
    const d = Store.data, ctl = new AbortController(), to = setTimeout(() => ctl.abort(), opt.timeout || 7000);
    const h = { "Content-Type": "application/json" }; if (d.net.id) { h["X-Player"] = d.net.id; h["X-Token"] = d.net.token; }
    try {
      const r = await fetch(this.base() + path, { method: opt.body ? "POST" : "GET", headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined, signal: ctl.signal });
      const j = await r.json().catch(() => ({})); this.ok = true;
      if (!r.ok) { const e = new Error(j.error || "http " + r.status); e.status = r.status; e.server = true; throw e; }
      return j;
    } catch (e) { if (!e.server) this.ok = false; throw e; } finally { clearTimeout(to); }
  },
  async ensure() {
    const d = Store.data; if (d.offline) throw new Error("offline");        // account deleted: do not make a new one
    if (d.net.id) return true;
    if (IS_WEB) throw new Error("noaccount");                              // on the website the player creates it first
    const j = await this.req("/api/register", { body: { name: d.name || "Player", country: d.country } });
    d.net = { id: j.id, token: j.token, code: j.friend_code }; Store.save();
    if (d.avatar) this.req("/api/profile", { body: { avatar: d.avatar, name: d.name || "Player", country: d.country } }).catch(() => {});
    return true;
  },
  /* website: make a new account with the chosen nickname */
  async create(name) {
    const d = Store.data, j = await this.req("/api/register", { body: { name, country: d.country } });
    d.net = { id: j.id, token: j.token, code: j.friend_code }; d.name = name; d.rulesOk = true; d.offline = false; Store.save();
    this.syncNow().catch(() => {});
  },
  /* one code that signs the same account in on another phone or browser */
  signInCode() { const n = Store.data.net; return n.id ? n.id + "." + n.token : ""; },
  async signIn(text) {
    const m = /^(p[0-9a-f]{16})\.([A-Za-z0-9_-]{20,})$/.exec(String(text).trim()), d = Store.data;
    if (!m) throw new Error("badcode");
    const before = d.net; d.net = { id: m[1], token: m[2], code: "" };
    let me;
    try { me = await this.req("/api/me"); } catch (e) { d.net = before; throw e.status === 401 ? new Error("badcode") : e; }
    d.net.code = me.friend_code; d.name = me.name; d.country = me.country; d.friends = me.friends;
    d.xp = Math.max(d.xp, me.xp); d.avatar = ""; d.rulesOk = true; d.offline = false; Store.save();
    try {                                                                   // bring the photo along, if there is one
      const r = await fetch(this.base() + "/api/avatar/" + d.net.id);
      if (r.ok) { const blob = await r.blob(); d.avatar = await new Promise(done => { const f = new FileReader(); f.onload = () => done(f.result); f.readAsDataURL(blob); }); Store.save(); }
    } catch (e) { console.warn("photo", e.message); }
  },
  /* website: forget this account on this browser (it stays on the server) */
  async signOut() {
    clearTimeout(this.syncTimer); await this.syncNow().catch(() => {});
    const d = Store.data, keep = { lang: d.lang, sound: d.sound, music: d.music, volume: d.volume, bigText: d.bigText, introSeen: d.introSeen, server: d.server };
    Store.data = Object.assign(Store.fresh(), keep); Store.data.week.id = weekId(); Store.save();
  },
  async call(path, body, opt) { await this.ensure(); try { return await this.req(path, Object.assign({ body }, opt)); } catch (e) { if (e.status === 401) { Store.data.net = { id: "", token: "", code: "" }; Store.save(); await this.ensure(); return this.req(path, Object.assign({ body }, opt)); } throw e; } },
  async get(path) { await this.ensure(); return this.req(path); },
  syncTimer: null,
  syncSoon() { clearTimeout(this.syncTimer); this.syncTimer = setTimeout(() => this.syncNow().catch(() => {}), 2500); },
  async syncNow() { const d = Store.data; if (!d.net.id && !d.xp) return; await this.call("/api/sync", { xp: d.xp, correct: d.correct, week_xp: d.week.xp }); },
  async deleteAccount() {
    const d = Store.data; clearTimeout(this.syncTimer);
    if (d.net.id) {
      try { await this.req("/api/delete", { body: {} }); } catch (e) { if (e.status !== 401) throw e; }     // 401: already gone
    }
    d.net = { id: "", token: "", code: "" }; d.friends = 0; d.offline = true; Store.save();
  },
  async pushProfile() { const d = Store.data; await this.call("/api/profile", { name: d.name || "Player", country: d.country, avatar: d.avatar || undefined }); }
};
