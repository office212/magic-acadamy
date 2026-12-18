/* Magic Academy — application core: state, language, router and pages. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KEY = "magic-academy.v1";
const st = Object.assign({ lang: null, name: "", joined: 0, done: {}, exams: {}, fav: [], notes: {}, journal: [], open: {}, labs: {}, days: [], langSwitched: false },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
if (!st.lang) st.lang = (navigator.language || "he").startsWith("he") ? "he" : (navigator.language ? "en" : "he");
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
const tx = p => Array.isArray(p) ? p[st.lang === "he" ? 0 : 1] : p;
MA.tx = tx; MA.st = st; MA.save = save; MA.esc = esc;

const S = {
  brand: ["האקדמיה לקוסמים", "The Magic Academy"],
  home: ["בית", "Home"], faculties: ["פקולטות", "Faculties"], labs: ["מעבדות", "Labs"], history: ["היסטוריה", "History"], hall: ["היכל התהילה", "Hall of Fame"],
  library: ["ספרייה", "Library"], glossary: ["מילון", "Glossary"], theatre: ["תיאטרון", "Theatre"], museum: ["מוזיאון הכרזות", "Poster Museum"], portal: ["הפורטל שלי", "My Portal"],
  more: ["עוד", "More"], search: ["חיפוש", "Search"], admissions: ["מבחן קבלה", "Entrance Test"], code: ["קוד הקוסמים", "The Code"], about: ["על האקדמיה", "About"],
  over: ["נוסדה למען מי שרוצה לדעת איך", "Founded for those who want to know how"],
  h1a: ["האקדמיה", "The Magic"], h1b: ["לקוסמים", "Academy"], h1c: ["מהסוד הראשון עד הבמה.", "From the first secret to the stage."],
  heroP: ["תואר של שלוש שנים בקסם ובמנטליזם: 14 פקולטות, יותר מ-110 שיעורים, וקורס מנטליזם מלא. כל שיעור פותח במשפט אחד שמגלה את הסוד, ואז מוביל אותך צעד אחר צעד עם סרטון הדגמה.", "A three-year degree in magic and mentalism: 14 faculties, over 110 lessons, and a full mentalism course. Every lesson opens with one sentence that gives the secret, then leads you step by step with a demonstration video."],
  start: ["התחל ללמוד", "Start learning"], enroll: ["הירשם לאקדמיה", "Enrol"], cont: ["המשך מהמקום שעצרת", "Continue where you stopped"],
  heroTag: ["גרור כדי לסובב. לחץ על קלף כדי להיכנס.", "Drag to spin. Press a card to enter."],
  facH: ["הפקולטות", "The faculties"], facP: ["שלוש שנות לימוד. מבחן בסוף כל פקולטה, ודיפלומה בסוף הדרך.", "Three years of study. An exam at the end of each faculty, and a diploma at the end of the road."],
  why: ["למה זה מטעה", "Why it deceives"], script: ["טקסט לדוגמה", "Sample script"], outs: ["אם משהו משתבש", "If something goes wrong"], turn: ["לחץ כדי להפוך", "Press to turn"], planB: ["תוכנית הלימודים", "The study plan"],
  lessons: ["שיעורים", "lessons"], minutes: ["דק׳", "min"], level: ["רמה", "Level"], lv: [["מתחיל", "Beginner"], ["בינוני", "Intermediate"], ["מתקדם", "Advanced"]],
  dailyH: ["האתגר של היום", "Today's challenge"], labsH: ["מעבדות אינטראקטיביות", "Interactive labs"], labsP: ["קסמים שהאתר מבצע עליך, סימולטורים ומבחני קשב.", "Tricks the site performs on you, simulators and attention tests."],
  museumH: ["מתור הזהב של הקסם", "From the golden age of magic"], museumP: ["כרזות ליתוגרפיה ותצלומים מקוריים, 1845 עד 1915. הכול בנחלת הכלל.", "Original lithograph posters and photographs, 1845 to 1915. All in the public domain."],
  all: ["הצג הכול", "See all"], effect: ["האפקט", "The effect"], need: ["מה צריך", "What you need"], method: ["השיטה, צעד אחר צעד", "The method, step by step"], ideas: ["עיקרי השיעור", "Key ideas"],
  tips: ["טיפים של מקצוענים", "Professional tips"], errs: ["טעויות נפוצות", "Common mistakes"], drill: ["התרגיל", "The drill"],
  curtainH: ["מאחורי המסך: הסוד", "Behind the curtain: the secret"], curtainP: ["לפני שהמסך עולה, כל סטודנט מתחייב: לא אחשוף את הסוד למי שאינו לומד, ולא אופיע לפני שתרגלתי.", "Before the curtain rises, every student promises: I will not expose the secret to non-students, nor perform before I have practised."],
  swear: ["אני מתחייב. הרם את המסך", "I promise. Raise the curtain"],
  markDone: ["סיימתי את השיעור", "I finished this lesson"], done: ["הושלם", "Completed"], undo: ["בטל סימון", "Mark as not done"],
  notes: ["המחברת שלי", "My notebook"], notesPh: ["מה למדתי, מה קשה, מה לתרגל מחר", "What I learned, what is hard, what to practise tomorrow"], saved: ["נשמר", "Saved"],
  fav: ["שמור למועדפים", "Save to favourites"], unfav: ["הסר מהמועדפים", "Remove from favourites"],
  demoH: ["הדגמה מונפשת", "Animated demonstration"], diagramH: ["שרטוט", "Diagram"], prev: ["הקודם", "Previous"], next: ["הבא", "Next"], play: ["נגן", "Play"], again: ["מההתחלה", "Restart"],
  ytH: ["הדגמות וידאו", "Video demonstrations"], yt: ["חפש הדגמות ביוטיוב", "Search demonstrations on YouTube"], ytP: ["נפתח בלשונית חדשה. השווה כמה מבצעים שונים.", "Opens in a new tab. Compare several performers."],
  ytWatch: ["צפה בהדגמה", "Watch a demonstration"], ytOpen: ["פתח ביוטיוב", "Open on YouTube"], ytNote: ["הדגמה של מבצע אחר מיוטיוב. הפרטים עשויים להיות שונים מעט מהשיעור.", "A demonstration by another performer on YouTube. Details may differ slightly from the lesson."], ytMethod: ["הדגמת וידאו", "Video demonstration"], ytAlt: ["סרטון", "Video"], keyH: ["הסוד במשפט אחד", "The secret in one sentence"], showAll: ["הצג את כל הצעדים", "Show all steps"], guided: ["צעד אחר צעד", "One step at a time"], nextStep: ["הצעד הבא", "Next step"], prevStep: ["הקודם", "Back"], stepW: ["צעד", "Step"], ofW: ["מתוך", "of"],
  tryLab: ["נסה במעבדה", "Try it in the lab"], watchH: ["צפה והתבונן", "Watch and observe"],
  exam: ["מבחן הפקולטה", "Faculty exam"], examP: ["חמש שאלות. ציון עובר: 4 מתוך 5.", "Five questions. Pass mark: 4 out of 5."], takeExam: ["גש למבחן", "Take the exam"], submit: ["הגש", "Submit"],
  passed: ["עברת", "Passed"], failed: ["עוד לא. חזור על השיעורים ונסה שוב.", "Not yet. Review the lessons and try again."], score: ["ציון", "Score"], retry: ["נסה שוב", "Try again"],
  portalP: ["ההתקדמות נשמרת בדפדפן שלך בלבד.", "Your progress is stored only in this browser."],
  name: ["השם שלך", "Your name"], enrollBtn: ["קבל תעודת סטודנט", "Get my student card"], student: ["סטודנט מספר", "Student no."], since: ["לומד מאז", "Studying since"],
  rank: ["דרגה", "Rank"], xp: ["נקודות", "Points"], streak: ["ימים ברצף", "Day streak"], lessonsDone: ["שיעורים שהושלמו", "Lessons completed"], examsPassed: ["מבחנים שעברת", "Exams passed"], practice: ["דקות תרגול", "Minutes practised"],
  ranks: [["מתלמד", "Apprentice"], ["שוליה", "Journeyman"], ["להטוטן", "Conjurer"], ["אשף", "Adept"], ["מאסטר", "Master"], ["רב-אמן", "Grand Master"]],
  nextRank: ["עד הדרגה הבאה", "to the next rank"], badgesH: ["אותות", "Badges"], transcript: ["גיליון ציונים", "Transcript"], faculty: ["פקולטה", "Faculty"], progress: ["התקדמות", "Progress"], examCol: ["מבחן", "Exam"],
  journalH: ["יומן תרגול", "Practice journal"], timerStart: ["התחל תרגול", "Start practising"], timerStop: ["עצור ושמור", "Stop and save"], what: ["מה תרגלת?", "What did you practise?"], emptyJ: ["היומן ריק. הפעל את השעון ותרגל חמש דקות.", "The journal is empty. Start the timer and practise for five minutes."],
  diploma: ["הורד דיפלומה", "Download diploma"], diplomaP: ["הדיפלומה נפתחת אחרי שעברת שלושה מבחני פקולטה.", "The diploma unlocks once you have passed three faculty exams."], certify: ["מעידה בזאת כי", "hereby certifies that"],
  dipLine: ["השלים בהצלחה את לימודיו ועמד בדרישות לדרגת", "has completed the course of study and met the requirements for the rank of"],
  favs: ["מועדפים", "Favourites"], noFav: ["עדיין לא שמרת שיעורים.", "You have not saved any lessons yet."], reset: ["אפס את כל ההתקדמות", "Reset all progress"], resetQ: ["למחוק את כל ההתקדמות? אי אפשר לבטל.", "Delete all progress? This cannot be undone."],
  exportB: ["ייצא גיבוי", "Export backup"], filterPh: ["סנן לפי מילה", "Filter by word"], allF: ["הכול", "All"], searchPh: ["חפש שיעור, מונח, קוסם או ספר", "Search a lesson, term, magician or book"], noRes: ["לא נמצאו תוצאות. נסה מילה אחרת.", "No results. Try another word."],
  lesson: ["שיעור", "Lesson"], term: ["מונח", "Term"], person: ["קוסם", "Magician"], book: ["ספר", "Book"], labW: ["מעבדה", "Lab"],
  histP: ["ארבעת אלפים שנה של הונאה בהסכמה.", "Four thousand years of consensual deception."], hallP: ["האנשים שעיצבו את האמנות.", "The people who shaped the art."],
  libP: ["הספרים שכל קוסם רציני מכיר. האקדמיה ממליצה ואינה מוכרת.", "The books every serious magician knows. The academy recommends and does not sell."], glP: ["שפת המקצוע, בעברית ובאנגלית.", "The language of the craft, in Hebrew and English."],
  thP: ["קטעי וידאו חופשיים לשימוש של ידיים מיומנות. צפה בהם כמו שמוזיקאי מקשיב: מה הקצב, איפה המתח, לאן הולך המבט.", "Free-to-use clips of trained hands. Watch them as a musician listens: what is the rhythm, where is the tension, where does the gaze go."],
  credits: ["וידאו: Mixkit (רישיון חופשי). כרזות ותצלומים: ויקישיתוף, נחלת הכלל.", "Video: Mixkit (free licence). Posters and photographs: Wikimedia Commons, public domain."],
  footP: ["אתר לימודי עצמאי. הקסם הוא אמנות של בידור בהסכמה.", "An independent educational site. Magic is an art of consensual entertainment."],
  install: ["התקן כאפליקציה", "Install as an app"], welcome: ["ברוך הבא לאקדמיה", "Welcome to the academy"], xpGain: ["נקודות", "points"],
  admH: ["מבחן הקבלה", "The entrance test"], admP: ["חמש שאלות קצרות. בסוף נמליץ לך על הפקולטה שכדאי להתחיל בה.", "Five short questions. At the end we recommend the faculty to begin with."], admR: ["ההמלצה שלנו", "Our recommendation"], goFac: ["עבור לפקולטה", "Go to the faculty"],
  aboutH: ["על האקדמיה", "About the academy"], mcH: ["קורס המנטליזם המלא", "The complete mentalism course"], mcP: ["26 שיעורים בחמישה מודולים, לפי הסדר שבו מנטליסט באמת לומד: להשיג מידע, לכפות ולנבא, לקרוא אנשים, להדגים השפעה, ולבנות מופע.", "26 lessons in five modules, in the order a mentalist really learns: obtaining information, forcing and predicting, reading people, demonstrating influence, and building an act."], mcB: ["התחל את הקורס", "Start the course"], credH: ["קרדיטים ורישוי", "Credits and licences"], faqH: ["שאלות נפוצות", "Common questions"]
};
const t = k => tx(S[k]);
MA.t = t;

/* ── Derived progress ── */
const byId = id => MA.lessons.find(l => l.id === id);
const facById = id => MA.faculties.find(f => f.id === id);
const inFac = id => MA.lessons.filter(l => l.fac === id);
const facPct = id => { const a = inFac(id); return Math.round(100 * a.filter(l => st.done[l.id]).length / a.length); };
const examsPassed = () => Object.values(st.exams).filter(s => s >= 4).length;
const minutes = () => st.journal.reduce((a, j) => a + j.min, 0);
const xp = () => MA.lessons.reduce((a, l) => a + (st.done[l.id] ? 20 * l.lvl : 0), 0) + examsPassed() * 100 + Object.keys(st.labs).length * 15 + Math.min(st.journal.length, 60) * 5;
const RANKS = [0, 120, 350, 700, 1150, 1700];
const rankIx = () => { const x = xp(); let i = 0; RANKS.forEach((r, k) => { if (x >= r) i = k; }); return i; };
const today = () => new Date().toISOString().slice(0, 10);
const touchDay = () => { const d = today(); if (!st.days.includes(d)) { st.days.push(d); st.days = st.days.slice(-400); save(); } };
const streak = () => { let n = 0; const d = new Date(); for (;;) { if (st.days.includes(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); } else break; } return n; };
const BADGES = [
  ["✦", ["צעד ראשון", "First step"], ["סיים שיעור אחד", "Finish one lesson"], () => Object.keys(st.done).length >= 1],
  ["♠", ["עשרה בכיס", "Ten down"], ["סיים עשרה שיעורים", "Finish ten lessons"], () => Object.keys(st.done).length >= 10],
  ["✋", ["שומר הסוד", "Keeper of secrets"], ["הרם את המסך חמש פעמים", "Raise the curtain five times"], () => Object.keys(st.open).length >= 5],
  ["✎", ["נבחן", "Examined"], ["עבור מבחן פקולטה", "Pass a faculty exam"], () => examsPassed() >= 1],
  ["◈", ["בוגר פקולטה", "Faculty graduate"], ["סיים את כל שיעורי פקולטה אחת", "Finish every lesson in one faculty"], () => MA.faculties.some(f => facPct(f.id) === 100)],
  ["⚗", ["איש מעבדה", "Lab regular"], ["נסה חמש מעבדות", "Try five labs"], () => Object.keys(st.labs).length >= 5],
  ["⏱", ["שעה של תרגול", "An hour of practice"], ["צבור שישים דקות ביומן", "Log sixty minutes"], () => minutes() >= 60],
  ["☀", ["שבוע ברצף", "A week running"], ["למד שבעה ימים ברצף", "Study seven days in a row"], () => streak() >= 7],
  ["⇄", ["דו-לשוני", "Bilingual"], ["החלף שפה", "Switch language"], () => st.langSwitched],
  ["♛", ["רב-אמן", "Grand Master"], ["הגע לדרגה העליונה", "Reach the top rank"], () => rankIx() === 5]
];

function toast(msg) { const d = document.createElement("div"); d.className = "toast"; d.innerHTML = `<div>${esc(msg)}</div>`; document.body.append(d); setTimeout(() => d.remove(), 2600); }
MA.toast = toast;
MA.labTried = id => { if (!st.labs[id]) { st.labs[id] = 1; save(); toast(`+15 ${t("xpGain")}`); } };

/* ── Small renderers ── */
const pips = n => `<span class="pips" aria-label="${t("level")} ${n}">${"◆".repeat(n)}${"◇".repeat(3 - n)}</span>`;
const lessonCard = l => { const f = facById(l.fac), red = ["♥", "♦", "◉"].includes(f.suit);
  return `<a class="pcard" href="#/l/${l.id}"><span class="idx ${red ? "red" : ""}"><span>${l.lvl}</span><i>${f.suit}</i></span>${st.done[l.id] ? `<span class="tick" title="${t("done")}">✓</span>` : ""}
  <h3>${esc(tx(l.t))}</h3><p>${esc(tx(l.sum))}</p><span class="foot"><span>${esc(tx(S.lv[l.lvl - 1]))}</span><span>${l.min} ${t("minutes")}</span></span></a>`; };
const facCard = f => { const p = facPct(f.id);
  return `<a class="pcard fac" href="#/f/${f.id}"><span class="ph" data-s="${f.suit}"><img src="${f.img}" alt="" loading="lazy" onerror="this.remove()"><b>${f.suit}</b></span>
  <span class="bd"><h3>${esc(tx(f.t))}</h3><p>${esc(tx(f.d))}</p><span class="foot"><span class="bar-p"><i style="width:${p}%"></i></span><span>${inFac(f.id).length} ${t("lessons")}</span></span></span></a>`; };
const video = (v, auto) => `<figure class="vid"><video src="${v.v}" poster="${v.p}" ${auto ? "autoplay" : 'preload="none" controls'} muted loop playsinline></video></figure>`;
const posterFig = (p, i) => `<figure data-poster="${i}" tabindex="0" role="button" aria-label="${esc(tx(p.t))}"><img src="${p.src}" alt="${esc(tx(p.t))}" referrerpolicy="no-referrer" onerror="this.closest('figure').remove()"><figcaption><span>${esc(tx(p.t))}</span><span>${p.y}</span></figcaption></figure>`;
const head = (title, sub) => `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a></div><div class="lesson-h"><h1>${esc(title)}</h1>${sub ? `<p class="sum">${esc(sub)}</p>` : ""}</div></div>`;

/* ── Pages ── */
const P = {};
P.home = () => {
  const nextL = MA.lessons.find(l => !st.done[l.id]) || MA.lessons[0];
  const started = Object.keys(st.done).length > 0;
  const day = MA.daily[Math.floor(Date.now() / 864e5) % MA.daily.length];
  return `<section class="hero"><div class="wrap playbill">
    <div class="bill-type"><div class="over">${t("over")}</div><h1><span>${t("h1a")}</span><span>${t("h1b")}</span><span class="l2">${t("h1c")}</span></h1><div class="rule"></div><p>${t("heroP")}</p>
      <div class="bill-cta"><a class="btn" href="#/l/${nextL.id}">${started ? t("cont") : t("start")}</a><a class="btn ghost" href="#/${st.name ? "portal" : "admissions"}">${st.name ? t("portal") : t("admissions")}</a></div></div>
    <div class="scene" data-ring><div class="world"><div class="arch"><img src="${MA.heroVideo.p}" alt="" onerror="this.remove()"><video src="${MA.heroVideo.v}" autoplay muted loop playsinline></video></div>
      <div class="ring" style="--n:${MA.faculties.length}">${MA.faculties.map((f, i) => `<a class="rc" href="#/f/${f.id}" style="--i:${i}" aria-label="${esc(tx(f.t))}"><span class="rf"><b>${f.suit}</b><em>${esc(tx(f.t))}</em><i>${inFac(f.id).length} ${t("lessons")}</i></span></a>`).join("")}</div></div><div class="tag">${t("heroTag")}</div></div>
  </div></section>
  <section class="blk"><div class="wrap"><div class="sec-h"><div><h2>${t("facH")}</h2><p>${t("facP")}</p></div></div>${MA.years.map((y, i) => `<h3 class="year"><span>${i + 1}</span>${esc(tx(y))}</h3><div class="deck">${MA.faculties.filter(f => f.yr === i + 1).map(facCard).join("")}</div>`).join("")}</div></section>
  <section class="blk"><div class="wrap"><div class="paper"><h2>✺ ${t("mcH")}</h2><p class="lead">${t("mcP")}</p><div class="chips" style="margin:14px 0 18px">${MA.modules.mental2.slice(1).map(m => `<span class="chip">${esc(tx(m[0]))}</span>`).join("")}</div><a class="btn" href="#/l/q0">${t("mcB")}</a> <a class="btn ghost" href="#/f/mental2">${esc(tx(facById("mental2").t))}</a></div></div></section>
  <section class="blk"><div class="wrap two">
    <div class="paper"><h2>${t("dailyH")}</h2><p class="lead">${esc(tx(day))}</p><a class="btn sm" href="#/portal">${t("journalH")}</a></div>
    <div class="paper"><h2>${t("code")}</h2><p class="lead">${esc(tx(byId("f5").steps[0]))}</p><a class="btn sm brass" href="#/l/f5">${esc(tx(byId("f5").t))}</a></div>
  </div></section>
  <section class="blk"><div class="wrap"><div class="sec-h"><div><h2>${t("labsH")}</h2><p>${t("labsP")}</p></div><a class="more" href="#/labs">${t("all")}</a></div>
    <div class="deck">${MA.labs.slice(0, 4).map(labCard).join("")}</div></div></section>
  <section class="blk"><div class="wrap"><div class="sec-h"><div><h2>${t("museumH")}</h2><p>${t("museumP")}</p></div><a class="more" href="#/museum">${t("all")}</a></div>
    <div class="strip">${MA.posters.slice(0, 9).map(posterFig).join("")}</div></div></section>
  <section class="blk"><div class="wrap"><div class="sec-h"><div><h2>${t("theatre")}</h2><p>${t("thP")}</p></div><a class="more" href="#/theatre">${t("all")}</a></div>
    <div class="theatre">${MA.videos.slice(1, 4).map(v => `<div>${video(v)}<h3>${esc(tx(v.t))}</h3><p class="cap">${esc(tx(v.d))}</p></div>`).join("")}</div></div></section>`;
};
const labCard = l => `<a class="pcard" href="#/lab/${l.id}"><span class="idx"><span>${l.ic}</span></span>${st.labs[l.id] ? `<span class="tick">✓</span>` : ""}<h3>${esc(tx(l.t))}</h3><p>${esc(tx(l.d))}</p><span class="foot"><span>${t("labW")}</span><span>+15</span></span></a>`;

P.faculties = () => head(t("facH"), t("facP")) + `<section class="blk"><div class="wrap">${MA.years.map((y, i) => `<h3 class="year"><span>${i + 1}</span>${esc(tx(y))}</h3><div class="deck">${MA.faculties.filter(f => f.yr === i + 1).map(facCard).join("")}</div>`).join("")}<p class="mt"><a class="btn brass" href="#/l/r1">${t("planB")}</a></p></div></section>`;

P.f = id => { const f = facById(id); if (!f) return P.home(); const ls = inFac(id), sc = st.exams[id];
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/faculties">${t("faculties")}</a></div>
  <div class="lesson-h"><h1>${f.suit} ${esc(tx(f.t))}</h1><p class="sum">${esc(tx(f.d))}</p>
  <div class="chips mt"><span class="chip">${ls.length} ${t("lessons")}</span><span class="chip">${ls.reduce((a, l) => a + l.min, 0)} ${t("minutes")}</span><span class="chip">${facPct(id)}%</span>${sc >= 4 ? `<span class="chip">✓ ${t("passed")}</span>` : ""}</div></div></div>
  <section class="blk"><div class="wrap">${MA.modules && MA.modules[id] ? MA.modules[id].map((m, i) => `<h3 class="year"><span>${i || "★"}</span>${esc(tx(m[0]))}</h3><div class="deck">${m[1].map(byId).filter(Boolean).map(lessonCard).join("")}</div>`).join("") : `<div class="deck">${ls.map(lessonCard).join("")}</div>`}
  <div class="paper mt"><h2>${t("exam")}</h2><p>${t("examP")}${sc != null ? ` ${t("score")}: ${sc}/5.` : ""}</p><a class="btn" href="#/exam/${id}">${t("takeExam")}</a></div></div></section>`; };

P.l = id => { const l = byId(id); if (!l) return P.home(); const f = facById(l.fac), ls = inFac(l.fac), i = ls.indexOf(l), secret = l.kind === "s";
  const all = MA.lessons, gi = all.indexOf(l), pv = all[gi - 1], nx = all[gi + 1];
  const clip = MA.videos.find(v => v.fac === l.fac) || MA.videos[0];
  const vq = l.yt || (l.t[1] + " magic tutorial"), ids = MA.vid && MA.vid[l.id];
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(vq)}`;
  const vid = ids ? `<h2>${t("ytMethod")}</h2><div class="ytbox" data-ids="${ids.join(",")}" data-i="0"><button class="ytface" style="background-image:url(https://i.ytimg.com/vi/${ids[0]}/hqdefault.jpg)" aria-label="${t("ytWatch")}"><span class="ytgo">▶</span></button></div>
    ${ids.length > 1 ? `<div class="yttabs">${ids.map((x, i) => `<button data-yti="${i}" aria-pressed="${i === 0}">${t("ytAlt")} ${i + 1}</button>`).join("")}</div>` : ""}<p class="cap">${t("ytNote")} · <a target="_blank" rel="noopener" href="${ytUrl}">${t("ytOpen")}</a></p>`
    : `<p class="mt"><a class="btn sm ghost" target="_blank" rel="noopener" href="${ytUrl}">▶ ${t("yt")}</a></p>`;
  const key = MA.keys && MA.keys[l.id] ? `<div class="keycard"><small>${t("keyH")}</small><p>${esc(tx(MA.keys[l.id]))}</p></div>` : "";
  const guided = st.guided !== false;
  const body = `${key}${ids ? vid : ""}${l.demo ? `<h2>${t("demoH")}</h2><div class="demo" data-demo="${l.demo}"></div>` : ""}
    ${l.diagram ? `<h2>${t("diagramH")}</h2><div class="diagram" data-diagram="${l.diagram}"></div>` : ""}
    <h2>${secret ? t("method") : t("ideas")}</h2><div class="stepper ${guided ? "guided" : ""}" data-n="${l.steps.length}" data-i="0"><div class="stbar"><span class="stcount">${t("stepW")} <b>1</b> ${t("ofW")} ${l.steps.length}</span><span class="stdots">${l.steps.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</span><button class="stmode" data-act="stmode">${guided ? t("showAll") : t("guided")}</button></div>
    <ol class="steps">${l.steps.map((s, i) => `<li data-n="${i + 1}" class="${i ? "" : "cur"}">${esc(tx(s))}</li>`).join("")}</ol>
    <div class="stnav"><button class="btn sm ghost" data-act="stprev" disabled>${t("prevStep")}</button><button class="btn sm" data-act="stnext">${t("nextStep")}</button></div></div>${ids ? "" : vid}
    ${l.why ? `<h2>${t("why")}</h2><div class="note deep">${esc(tx(l.why))}</div>` : ""}
    ${l.script ? `<h2>${t("script")}</h2><blockquote class="script">${esc(tx(l.script))}</blockquote>` : ""}
    ${l.outs ? `<h2>${t("outs")}</h2><div class="note">${esc(tx(l.outs))}</div>` : ""}
    ${l.tips ? `<h2>${t("tips")}</h2>${l.tips.map(s => `<div class="note good">${esc(tx(s))}</div>`).join("")}` : ""}
    ${l.err ? `<h2>${t("errs")}</h2>${l.err.map(s => `<div class="note">${esc(tx(s))}</div>`).join("")}` : ""}
    <h2>${t("drill")}</h2><div class="note drill">${esc(tx(l.drill))}</div>
    ${l.lab ? `<p class="mt"><a class="btn sm brass" href="#/lab/${l.lab}">${t("tryLab")}</a></p>` : ""}`;
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/f/${f.id}">${esc(tx(f.t))}</a> / ${t("lesson")} ${i + 1}</div>
  <div class="lesson-h"><h1>${esc(tx(l.t))}</h1><p class="sum">${esc(tx(l.sum))}</p>
    <div class="chips mt"><span class="chip">${pips(l.lvl)} ${esc(tx(S.lv[l.lvl - 1]))}</span><span class="chip">${l.min} ${t("minutes")}</span><span class="chip">+${20 * l.lvl} ${t("xpGain")}</span></div></div>
  <div class="lesson-grid"><article class="paper">
    ${l.fx ? `<h2>${t("effect")}</h2><p class="lead">${esc(tx(l.fx))}</p>` : ""}${l.need ? `<h2>${t("need")}</h2><p>${esc(tx(l.need))}</p>` : ""}
    ${secret && !st.open[l.id] ? `<div class="curtain"><i class="cl"></i><i class="cr"></i><div class="cin"><h3>${t("curtainH")}</h3><p>${t("curtainP")}</p><button class="btn brass" data-act="open" data-id="${l.id}">${t("swear")}</button></div></div>` : body}
  </article>
  <aside class="side">
    <div class="box"><button class="btn ${st.done[l.id] ? "ghost" : ""}" style="width:100%" data-act="done" data-id="${l.id}">${st.done[l.id] ? "✓ " + t("done") : t("markDone")}</button>
      <button class="btn ghost sm" style="width:100%;margin-top:10px" data-act="fav" data-id="${l.id}">${st.fav.includes(l.id) ? "★ " + t("unfav") : "☆ " + t("fav")}</button></div>
    <div class="box"><h3>${t("watchH")}</h3>${video(clip)}<p class="cap">${esc(tx(clip.t))}. ${esc(tx(clip.d))}</p></div>
    <div class="box"><h3>${t("notes")}</h3><textarea data-note="${l.id}" placeholder="${t("notesPh")}">${esc(st.notes[l.id] || "")}</textarea></div>
  </aside></div>
  <div class="pn">${pv ? `<a class="btn ghost" href="#/l/${pv.id}">${t("prev")}: ${esc(tx(pv.t))}</a>` : "<span></span>"}${nx ? `<a class="btn ghost" href="#/l/${nx.id}">${t("next")}: ${esc(tx(nx.t))}</a>` : ""}</div></div>`; };

P.exam = id => { const f = facById(id), qs = MA.exams[id]; if (!f) return P.home();
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/f/${id}">${esc(tx(f.t))}</a></div><div class="lesson-h"><h1>${t("exam")}: ${esc(tx(f.t))}</h1><p class="sum">${t("examP")}</p></div>
  <form class="paper quiz mt" data-exam="${id}">${qs.map((q, i) => `<div class="q"><h3>${i + 1}. ${esc(tx(q.q))}</h3>${q.a.map((a, k) => `<label><input type="radio" name="q${i}" value="${k}" required><span>${esc(tx(a))}</span></label>`).join("")}</div>`).join("")}
  <button class="btn">${t("submit")}</button><div data-result class="mt"></div></form></div>`; };

P.labs = () => head(t("labsH"), t("labsP")) + `<section class="blk"><div class="wrap"><div class="deck">${MA.labs.map(labCard).join("")}</div></div></section>`;
P.lab = id => { const l = MA.labs.find(x => x.id === id); if (!l) return P.labs();
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/labs">${t("labs")}</a></div><div class="lesson-h"><h1>${esc(tx(l.t))}</h1><p class="sum">${esc(tx(l.d))}</p></div><div class="lab mt" data-lab="${id}"></div>
  ${l.lesson ? `<p class="mt"><a class="btn ghost" href="#/l/${l.lesson}">${t("lesson")}: ${esc(tx(byId(l.lesson).t))}</a></p>` : ""}</div>`; };

P.history = () => head(t("history"), t("histP")) + `<section class="blk"><div class="wrap"><div class="tl">${MA.timeline.map(e => `<article><h3>${e.y}</h3><p>${esc(tx(e.e))}</p></article>`).join("")}</div>
  <p class="mt"><a class="btn brass" href="#/hall">${t("hall")}</a> <a class="btn ghost" href="#/museum">${t("museum")}</a></p></div></section>`;
P.hall = () => head(t("hall"), t("hallP")) + `<section class="blk"><div class="wrap"><div class="hall">${MA.hall.map(p => `<article class="flip" tabindex="0" role="button" aria-label="${esc(tx(p.n))}"><div class="fin"><div class="ff"><span class="mono">${esc(tx(p.n).replace(/^(ה|The )/, "")[0])}</span><h3>${esc(tx(p.n))}</h3><div class="yr">${p.y}</div><div class="role">${esc(tx(p.r))}</div><small>${t("turn")}</small></div><div class="fb"><h3>${esc(tx(p.n))}</h3><p>${esc(tx(p.b))}</p></div></div></article>`).join("")}</div></div></section>`;
P.library = () => head(t("library"), t("libP")) + `<section class="blk"><div class="wrap"><div class="filter" data-filter="lib"><button aria-pressed="true" data-f="">${t("allF")}</button>${MA.faculties.map(f => `<button aria-pressed="false" data-f="${f.id}">${esc(tx(f.t))}</button>`).join("")}</div>
  <div class="list">${MA.library.map(b => `<div class="it" data-fac="${b.fac}"><h3 dir="ltr" style="text-align:start">${esc(b.t)}</h3><span class="meta">${b.y}</span><p><b dir="ltr">${esc(b.a)}</b> · ${pips(b.lvl)}<br>${esc(tx(b.d))}</p></div>`).join("")}</div></div></section>`;
P.glossary = () => head(t("glossary"), t("glP")) + `<section class="blk"><div class="wrap"><div class="filter"><input type="search" data-gl placeholder="${t("filterPh")}" aria-label="${t("filterPh")}"></div>
  <div class="gl">${[...MA.glossary].sort((a, b) => st.lang === "he" ? a.he.localeCompare(b.he, "he") : a.en.localeCompare(b.en)).map(g => `<dl data-k="${esc((g.he + " " + g.en).toLowerCase())}"><dt>${esc(st.lang === "he" ? g.he : g.en)}<small ${st.lang === "he" ? 'dir="ltr" style="text-align:end"' : 'dir="rtl" style="text-align:end"'}>${esc(st.lang === "he" ? g.en : g.he)}</small></dt><dd>${esc(tx(g.d))}</dd></dl>`).join("")}</div></div></section>`;
P.theatre = () => head(t("theatre"), t("thP")) + `<section class="blk"><div class="wrap"><div class="theatre">${MA.videos.map(v => `<div>${video(v)}<h3>${esc(tx(v.t))}</h3><p class="cap">${esc(tx(v.d))}</p></div>`).join("")}</div><p class="cap mt">${t("credits")}</p></div></section>`;
P.museum = () => head(t("museum"), t("museumP")) + `<section class="blk"><div class="wrap"><div class="museum">${MA.posters.map(posterFig).join("")}</div><p class="cap mt">${t("credits")}</p></div></section>`;

P.portal = () => {
  if (!st.name) return head(t("portal"), t("portalP")) + `<section class="blk"><div class="wrap"><form class="paper form" data-enroll><h2>${t("enroll")}</h2><label>${t("name")}<input name="n" required maxlength="40" autocomplete="given-name"></label><button class="btn">${t("enrollBtn")}</button></form></div></section>`;
  const r = rankIx(), x = xp(), nxt = RANKS[r + 1], base = RANKS[r], pct = nxt ? Math.round(100 * (x - base) / (nxt - base)) : 100;
  const no = String(st.joined).slice(-6);
  return head(t("portal"), t("portalP")) + `<section class="blk"><div class="wrap">
  <div class="idcard"><div class="av">${esc(st.name[0])}</div><div><small>${t("brand")}</small><h2>${esc(st.name)}</h2><small>${t("student")} ${no} · ${t("since")} ${new Date(st.joined).toLocaleDateString(st.lang === "he" ? "he-IL" : "en-GB")}</small><div class="chips" style="margin-top:8px"><span class="chip">${esc(tx(S.ranks[r]))}</span></div></div></div>
  <div class="mt"><div class="xp"><i style="width:${pct}%"></i></div><p class="cap">${x} ${t("xp")}${nxt ? ` · ${nxt - x} ${t("nextRank")}: ${esc(tx(S.ranks[r + 1]))}` : ""}</p></div>
  <div class="stats"><div><b>${Object.keys(st.done).length}/${MA.lessons.length}</b><span>${t("lessonsDone")}</span></div><div><b>${examsPassed()}/${MA.faculties.length}</b><span>${t("examsPassed")}</span></div><div><b>${streak()}</b><span>${t("streak")}</span></div><div><b>${minutes()}</b><span>${t("practice")}</span></div></div>
  <div class="two"><div class="paper"><h2>${t("journalH")}</h2><div class="timer" data-timer>00:00</div><div class="form mt"><label>${t("what")}<input data-what maxlength="80"></label><button class="btn" data-act="timer">${t("timerStart")}</button></div>
    <div class="mt">${st.journal.length ? `<table class="tr">${st.journal.slice(-8).reverse().map(j => `<tr><td>${j.d}</td><td>${esc(j.w || "")}</td><td>${j.min} ${t("minutes")}</td></tr>`).join("")}</table>` : `<p class="mute">${t("emptyJ")}</p>`}</div></div>
  <div class="paper"><h2>${t("transcript")}</h2><table class="tr"><tr><th>${t("faculty")}</th><th>${t("progress")}</th><th>${t("examCol")}</th></tr>${MA.faculties.map(f => `<tr><td><a href="#/f/${f.id}">${esc(tx(f.t))}</a></td><td>${facPct(f.id)}%</td><td>${st.exams[f.id] != null ? st.exams[f.id] + "/5" : "—"}</td></tr>`).join("")}</table>
    <p class="mt mute">${t("diplomaP")}</p><button class="btn brass" data-act="diploma" ${examsPassed() >= 3 ? "" : "disabled style='opacity:.5'"}>${t("diploma")}</button></div></div>
  <h2 class="mt" style="font-size:2rem;margin-bottom:14px">${t("badgesH")}</h2><div class="badges">${BADGES.map(b => `<div class="badge ${b[3]() ? "got" : ""}"><b>${b[0]}</b><span>${esc(tx(b[1]))}</span><small>${esc(tx(b[2]))}</small></div>`).join("")}</div>
  <h2 class="mt" style="font-size:2rem;margin-bottom:14px">${t("favs")}</h2>${st.fav.length ? `<div class="deck">${st.fav.map(byId).filter(Boolean).map(lessonCard).join("")}</div>` : `<p class="cap">${t("noFav")}</p>`}
  <p class="mt"><button class="btn ghost sm" data-act="export">${t("exportB")}</button> <button class="btn ghost sm" data-act="reset">${t("reset")}</button></p></div></section>`; };

const ADM = [
  [["מה מושך אותך יותר?", "What draws you more?"], [["מיומנות אצבעות", "Finger skill"], "cards"], [["לקרוא אנשים", "Reading people"], "mental"], [["פתרון חידות", "Solving puzzles"], "math"], [["במה גדולה", "A big stage"], "stage"]],
  [["איפה תופיע בפעם הראשונה?", "Where will you first perform?"], [["ליד שולחן האוכל", "At the dinner table"], "close"], [["בפאב עם חברים", "At the pub with friends"], "coins"], [["במסיבה", "At a party"], "show"], [["רק לעצמי בינתיים", "Only for myself for now"], "found"]],
  [["כמה זמן תתרגל ביום?", "How long will you practise daily?"], [["חמש דקות", "Five minutes"], "math"], [["רבע שעה", "A quarter of an hour"], "close"], [["חצי שעה ויותר", "Half an hour or more"], "cards"], [["אני מעדיף לקרוא", "I would rather read"], "psy"]],
  [["מה אתה רוצה שיגידו אחרי המופע?", "What should they say after the show?"], [["\"איך הוא ידע?\"", "\"How did he know?\""], "mental"], [["\"איזה ידיים\"", "\"What hands\""], "coins"], [["\"הוא היה מצחיק\"", "\"He was funny\""], "show"], [["\"זה בלתי אפשרי\"", "\"That is impossible\""], "stage"]],
  [["מה מעניין אותך יותר?", "What interests you more?"], [["איך זה עובד", "How it works"], "psy"], [["מי המציא את זה", "Who invented it"], "found"], [["איך עושים את זה", "How to do it"], "cards"], [["למה זה מטעה", "Why it fools us"], "psy"]]
];
P.admissions = () => head(t("admH"), t("admP")) + `<section class="blk"><div class="wrap"><form class="paper quiz" data-adm>${ADM.map((q, i) => `<div class="q"><h3>${i + 1}. ${esc(tx(q[0]))}</h3>${q.slice(1).map(a => `<label><input type="radio" name="a${i}" value="${a[1]}" required><span>${esc(tx(a[0]))}</span></label>`).join("")}</div>`).join("")}<button class="btn">${t("submit")}</button><div data-result class="mt"></div></form></div></section>`;

const FAQ = [
  [["האם האתר חושף סודות?", "Does the site expose secrets?"], ["האתר מלמד שיטות קלאסיות שמופיעות בספרי לימוד מזה עשרות ומאות שנים, לקהל של לומדים. הוא אינו מלמד קסמים מסחריים של יוצרים פעילים.", "The site teaches classic methods found in textbooks for decades and centuries, for an audience of learners. It does not teach marketed tricks by working creators."]],
  [["מאיפה מתחילים?", "Where do I begin?"], ["בפקולטה ליסודות, ואחריה בגומייה הקופצת ובעקרון קלף המפתח. שלושתם אפשריים ביום הראשון.", "With the Foundations faculty, then the jumping rubber band and the key card principle. All three are possible on day one."]],
  [["איפה נשמרת ההתקדמות?", "Where is my progress stored?"], ["בדפדפן שלך בלבד. אין הרשמה לשרת ואין איסוף מידע. אפשר לייצא גיבוי מהפורטל.", "Only in your browser. There is no server sign-up and no data collection. You can export a backup from the portal."]],
  [["האם התעודות רשמיות?", "Are the certificates official?"], ["לא. זו אקדמיה ללימוד עצמי, והתעודות הן מזכרת להישג אישי.", "No. This is a self-study academy and the certificates are a keepsake of personal achievement."]],
  [["למה אין הוראות ביצוע לאשליות ההימלטות?", "Why are there no instructions for the escapes?"], ["כי הן מסוכנות. הפקולטה לאשליות במה מלמדת עקרונות והיסטוריה בלבד.", "Because they are dangerous. The Stage Illusion faculty teaches principles and history only."]]
];
P.about = () => head(t("aboutH"), t("footP")) + `<section class="blk"><div class="wrap two"><div class="paper"><h2>${t("faqH")}</h2>${FAQ.map(f => `<h3 style="font-size:1.15rem;margin-top:16px">${esc(tx(f[0]))}</h3><p>${esc(tx(f[1]))}</p>`).join("")}</div>
  <div class="paper"><h2>${t("credH")}</h2><p>${t("credits")}</p><p dir="ltr" style="text-align:start">Fonts: Frank Ruhl Libre, Heebo (SIL Open Font License).</p><p><a class="btn sm" href="#/l/f5">${t("code")}</a></p></div></div></section>`;
P.code = () => P.l("f5");

/* ── Chrome ── */
const NAV = [["faculties", "♠"], ["labs", "⚗"], ["history", "⌛"], ["hall", "♛"], ["library", "❦"], ["glossary", "א"], ["theatre", "▶"], ["museum", "▣"]];
function chrome(route) {
  const cur = k => route === k ? ' aria-current="page"' : "";
  $("header.bar").innerHTML = `<div class="wrap"><a class="brand" href="#/"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#D4381F" stroke="#C9A04A" stroke-width="2"/><path d="M20 7l3.4 9.2 9.6.4-7.6 6 2.7 9.4-8.1-5.4-8.1 5.4 2.7-9.4-7.6-6 9.6-.4z" fill="#EFE3C4"/></svg><span>${t("brand")}</span></a>
    <nav aria-label="main">${NAV.map(n => `<a href="#/${n[0]}"${cur(n[0])}>${t(n[0])}</a>`).join("")}</nav><span class="spacer"></span>
    <button class="ibtn" data-act="search" aria-label="${t("search")}">⌕</button><button class="ibtn" data-act="lang">${st.lang === "he" ? "EN" : "עב"}</button><a class="ibtn" href="#/portal" aria-label="${t("portal")}">${st.name ? esc(st.name[0]) : "☺"}</a></div>`;
  $("nav.tabs").innerHTML = [["", "★", "home"], ["faculties", "♠", "faculties"], ["labs", "⚗", "labs"], ["portal", "☺", "portal"], ["more", "≡", "more"]].map(x => `<a href="#/${x[0]}"${route === (x[0] || "home") ? ' aria-current="page"' : ""}><b>${x[1]}</b>${t(x[2])}</a>`).join("");
  $("footer").innerHTML = `<div class="wrap"><div class="cols">${[...NAV.map(n => n[0]), "admissions", "about"].map(k => `<a href="#/${k}">${t(k)}</a>`).join("")}</div><p>${t("footP")}<br>${t("credits")}</p></div>`;
}
P.more = () => head(t("more")) + `<section class="blk"><div class="wrap"><div class="deck">${[...NAV.slice(2), ["admissions", "✎"], ["about", "?"]].map(n => `<a class="pcard" style="min-height:120px" href="#/${n[0]}"><span class="idx"><span>${n[1]}</span></span><h3>${t(n[0])}</h3></a>`).join("")}</div></div></section>`;

function render() {
  const [, r = "home", arg] = location.hash.replace(/^#/, "").split("/");
  const route = r || "home";
  document.documentElement.lang = st.lang; document.documentElement.dir = st.lang === "he" ? "rtl" : "ltr";
  document.title = t("brand");
  chrome(route);
  const app = $("#app"); app.innerHTML = (P[route] || P.home)(arg);
  $$("[data-demo]", app).forEach(el => MA.demo(el, el.dataset.demo));
  $$("[data-diagram]", app).forEach(el => MA.diagram(el, el.dataset.diagram));
  $$("[data-lab]", app).forEach(el => MA.runLab(el, el.dataset.lab));
  stopTimer(true); window.scrollTo(0, 0); touchDay(); MA.fx && MA.fx.scan();
  const h = route !== "home" && $("h1", app); if (h) document.title = h.textContent.trim() + " · " + t("brand");
}
MA.render = render;

/* ── Timer ── */
let tm = null, t0 = 0;
function stopTimer(silent) { if (!tm) return; clearInterval(tm); tm = null; if (silent) return;
  const min = Math.max(1, Math.round((Date.now() - t0) / 60000)); st.journal.push({ d: today(), min, w: ($("[data-what]") || {}).value || "" }); save(); toast(`${min} ${t("minutes")} · ${t("saved")}`); render(); }

/* ── Diploma ── */
async function diploma() {
  await document.fonts.ready; const c = document.createElement("canvas"); c.width = 1600; c.height = 1130; const g = c.getContext("2d"), rtl = st.lang === "he";
  g.fillStyle = "#EFE3C4"; g.fillRect(0, 0, 1600, 1130); g.strokeStyle = "#1A140D"; g.lineWidth = 6; g.strokeRect(30, 30, 1540, 1070); g.lineWidth = 2; g.strokeRect(48, 48, 1504, 1034);
  g.strokeStyle = "#C9A04A"; g.lineWidth = 10; g.strokeRect(70, 70, 1460, 990);
  g.textAlign = "center"; g.direction = rtl ? "rtl" : "ltr"; g.fillStyle = "#D4381F"; g.font = "900 110px 'Frank Ruhl Libre'"; g.fillText(t("brand"), 800, 250);
  g.fillStyle = "#1A140D"; g.font = "500 40px 'Frank Ruhl Libre'"; g.fillText(t("certify"), 800, 350);
  g.font = "900 120px 'Frank Ruhl Libre'"; g.fillText(st.name, 800, 510); g.fillStyle = "#C9A04A"; g.fillRect(400, 545, 800, 5);
  g.fillStyle = "#1A140D"; g.font = "400 36px Heebo"; g.fillText(t("dipLine"), 800, 640);
  g.fillStyle = "#9E2412"; g.font = "900 84px 'Frank Ruhl Libre'"; g.fillText(tx(S.ranks[rankIx()]), 800, 760);
  g.fillStyle = "#1A140D"; g.font = "500 30px Heebo";
  g.fillText(`${t("lessonsDone")}: ${Object.keys(st.done).length}/${MA.lessons.length}   ${t("examsPassed")}: ${examsPassed()}/${MA.faculties.length}   ${t("xp")}: ${xp()}`, 800, 860);
  g.fillText(new Date().toLocaleDateString(rtl ? "he-IL" : "en-GB", { year: "numeric", month: "long", day: "numeric" }), 800, 920);
  g.beginPath(); g.arc(800, 1000, 44, 0, 7); g.fillStyle = "#D4381F"; g.fill(); g.fillStyle = "#EFE3C4"; g.font = "900 54px serif"; g.fillText("★", 800, 1019);
  const a = document.createElement("a"); a.download = "magic-academy-diploma.png"; a.href = c.toDataURL("image/png"); a.click();
}

/* ── Search ── */
function openSearch() {
  const idx = [...MA.lessons.map(l => [t("lesson"), tx(l.t), tx(l.sum), "#/l/" + l.id]), ...MA.labs.map(l => [t("labW"), tx(l.t), tx(l.d), "#/lab/" + l.id]),
    ...MA.glossary.map(g => [t("term"), g.he + " / " + g.en, tx(g.d), "#/glossary"]), ...MA.hall.map(p => [t("person"), tx(p.n), tx(p.r), "#/hall"]), ...MA.library.map(b => [t("book"), b.t, b.a, "#/library"])];
  const d = document.createElement("div"); d.className = "search"; d.setAttribute("role", "dialog");
  d.innerHTML = `<div class="in"><input type="search" placeholder="${t("searchPh")}" aria-label="${t("search")}"><div data-out></div></div>`;
  document.body.append(d); const inp = $("input", d), out = $("[data-out]", d); inp.focus();
  const run = () => { const q = inp.value.trim().toLowerCase(); const r = q ? idx.filter(x => (x[1] + " " + x[2]).toLowerCase().includes(q)).slice(0, 14) : idx.slice(0, 6);
    out.innerHTML = r.length ? r.map(x => `<a href="${x[3]}"><small>${esc(x[0])}</small>${esc(x[1])}</a>`).join("") : `<p class="cap" style="padding:14px">${t("noRes")}</p>`; };
  inp.oninput = run; run();
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("a")) d.remove(); });
  d.addEventListener("keydown", e => { if (e.key === "Escape") d.remove(); });
}
function lightbox(i) { const p = MA.posters[i], d = document.createElement("div"); d.className = "lightbox";
  d.innerHTML = `<figure><img src="${p.src}" alt="${esc(tx(p.t))}"><figcaption><h3>${esc(tx(p.t))} · ${p.y}</h3>${esc(tx(p.d))}</figcaption></figure>`; d.onclick = () => d.remove(); document.body.append(d); }

/* ── Events ── */
document.addEventListener("click", e => {
  const yf = e.target.closest(".ytface, [data-yti]"); if (yf) { const tabs = yf.closest(".yttabs"), box = tabs ? tabs.previousElementSibling : yf.closest(".ytbox"), ids = box.dataset.ids.split(",");
    const i = yf.dataset.yti !== undefined ? +yf.dataset.yti : +box.dataset.i; box.dataset.i = i;
    if (tabs) [...tabs.children].forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${ids[i]}?autoplay=1&rel=0&playsinline=1" title="${esc(t("ytMethod"))}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`; return; }
  const sb = e.target.closest("[data-act^=st]"); if (sb) { const sp = sb.closest(".stepper"), n = +sp.dataset.n; let i = +sp.dataset.i;
    if (sb.dataset.act === "stmode") { const g = sp.classList.toggle("guided"); st.guided = g; save(); sb.textContent = g ? t("showAll") : t("guided"); }
    else { i = Math.max(0, Math.min(n - 1, i + (sb.dataset.act === "stnext" ? 1 : -1))); sp.dataset.i = i; }
    sp.querySelectorAll("ol.steps li").forEach((li, k) => li.classList.toggle("cur", k === i)); sp.querySelectorAll(".stdots i").forEach((d, k) => d.classList.toggle("on", k <= i));
    sp.querySelector(".stcount b").textContent = i + 1; sp.querySelector("[data-act=stprev]").disabled = i === 0; sp.querySelector("[data-act=stnext]").disabled = i === n - 1; return; }
  const pf = e.target.closest("[data-poster]"); if (pf) return lightbox(+pf.dataset.poster);
  const fb = e.target.closest("[data-filter] button"); if (fb) { $$("button", fb.parentNode).forEach(b => b.setAttribute("aria-pressed", b === fb)); $$(".list .it").forEach(it => it.hidden = fb.dataset.f && it.dataset.fac !== fb.dataset.f); return; }
  const fl = e.target.closest(".flip"); if (fl) return fl.classList.toggle("on");
  const b = e.target.closest("[data-act]"); if (!b) return; const a = b.dataset.act, id = b.dataset.id;
  if (a === "lang") { st.lang = st.lang === "he" ? "en" : "he"; st.langSwitched = true; save(); render(); }
  else if (a === "search") openSearch();
  else if (a === "open") { const c = b.closest(".curtain"), y = scrollY; c.classList.add("opening"); setTimeout(() => { st.open[id] = 1; save(); render(); scrollTo(0, y); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 900); }
  else if (a === "done") { if (st.done[id]) delete st.done[id]; else { st.done[id] = Date.now(); toast(`+${20 * byId(id).lvl} ${t("xpGain")}`); } save(); const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "fav") { st.fav = st.fav.includes(id) ? st.fav.filter(x => x !== id) : [...st.fav, id]; save(); const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "timer") { if (tm) return stopTimer(); t0 = Date.now(); b.textContent = t("timerStop"); tm = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000), el = $("[data-timer]"); if (el) el.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 500); }
  else if (a === "diploma") diploma();
  else if (a === "reset") { if (confirm(t("resetQ"))) { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); } }
  else if (a === "export") { const x = document.createElement("a"); x.download = "magic-academy-backup.json"; x.href = URL.createObjectURL(new Blob([JSON.stringify(st, null, 1)], { type: "application/json" })); x.click(); }
});
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!$(".search")) openSearch(); }
  if (e.key === "Escape") $(".lightbox")?.remove();
  if (e.key === "Enter" && e.target.matches?.("[data-poster]")) lightbox(+e.target.dataset.poster);
  if (e.key === "Enter" && e.target.matches?.(".flip")) e.target.classList.toggle("on");
});
document.addEventListener("input", e => {
  if (e.target.dataset.note) { st.notes[e.target.dataset.note] = e.target.value; save(); }
  if (e.target.matches("[data-gl]")) { const q = e.target.value.trim().toLowerCase(); $$(".gl dl").forEach(d => d.hidden = q && !d.dataset.k.includes(q)); }
});
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target, fd = new FormData(f);
  if (f.matches("[data-enroll]")) { st.name = String(fd.get("n")).trim(); st.joined = Date.now(); save(); toast(t("welcome")); render(); }
  else if (f.dataset.exam) { const id = f.dataset.exam, qs = MA.exams[id]; let sc = 0;
    qs.forEach((q, i) => { const v = +fd.get("q" + i); if (v === q.c) sc++; $$(`[name=q${i}]`, f).forEach(inp => { inp.disabled = true; const lb = inp.closest("label"); if (+inp.value === q.c) lb.classList.add("ok"); else if (inp.checked) lb.classList.add("no"); }); });
    const first = !(st.exams[id] >= 4); st.exams[id] = Math.max(st.exams[id] || 0, sc); save(); $("button", f).hidden = true;
    $("[data-result]", f).innerHTML = `<div class="big-reveal">${sc}/5</div><p class="lead">${sc >= 4 ? "✓ " + t("passed") : t("failed")}</p><a class="btn" href="#/${sc >= 4 ? "f/" + id : "exam/" + id}" ${sc >= 4 ? "" : 'onclick="setTimeout(MA.render)"'}>${sc >= 4 ? esc(tx(facById(id).t)) : t("retry")}</a>`;
    if (sc >= 4 && first) toast(`+100 ${t("xpGain")}`); }
  else if (f.matches("[data-adm]")) { const c = {}; ADM.forEach((_, i) => { const v = fd.get("a" + i); c[v] = (c[v] || 0) + 1; }); const best = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0], fc = facById(best);
    $("[data-result]", f).innerHTML = `<h2>${t("admR")}</h2><div class="big-reveal">${fc.suit} ${esc(tx(fc.t))}</div><p class="lead">${esc(tx(fc.d))}</p><a class="btn" href="#/f/${best}">${t("goFac")}</a>`; $("[data-result]", f).scrollIntoView({ behavior: "smooth", block: "center" }); }
});
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => { render(); if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {}); });
})();
