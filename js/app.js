/* Magic Academy — application core: state, language, router and pages. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KEY = "magic-academy.v1";
const st = Object.assign({ lang: null, name: "", joined: 0, done: {}, exams: {}, fav: [], notes: {}, journal: [], open: {}, seen: {}, labs: {}, days: [], langSwitched: false },
  (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
for (const k of ["done", "exams", "notes", "open", "seen", "labs"]) if (!st[k] || typeof st[k] !== "object") st[k] = {};
for (const k of ["fav", "journal", "days"]) if (!Array.isArray(st[k])) st[k] = [];
if (!st.lang) st.lang = (navigator.language || "he").startsWith("he") ? "he" : (navigator.language ? "en" : "he");
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {} };
const tx = p => Array.isArray(p) ? p[st.lang === "he" ? 0 : 1] : p;
MA.tx = tx; MA.st = st; MA.save = save; MA.esc = esc;

const S = {
  brand: ["האקדמיה לקוסמים", "The Magic Academy"],
  home: ["בית", "Home"], faculties: ["פקולטות", "Faculties"], labs: ["מעבדות", "Labs"], history: ["היסטוריה", "History"], hall: ["היכל התהילה", "Hall of Fame"],
  library: ["ספרייה", "Library"], glossary: ["מילון", "Glossary"], theatre: ["תיאטרון", "Theatre"], museum: ["מוזיאון הכרזות", "Poster Museum"], portal: ["הפורטל שלי", "My Portal"],
  more: ["עוד", "More"], search: ["חיפוש", "Search"], admissions: ["מבחן קבלה", "Entrance Test"], code: ["קוד הקוסמים", "The Code"], about: ["על האקדמיה", "About"],
  over: ["נוסדה למען כל מי שרוצה לדעת איך", "Founded for those who want to know how"],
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
  ytWatch: ["צפה בהדגמות ביוטיוב", "Watch demonstrations on YouTube"], ytOpen: ["פתח ביוטיוב", "Open on YouTube"], ytNote: ["נפתח ביוטיוב בלשונית חדשה, עם כמה מבצעים להשוות. הפרטים עשויים להיות שונים מעט מהשיעור.", "Opens a YouTube search in a new tab, with several performers to compare. Details may differ slightly from the lesson."], ytMethod: ["הדגמת וידאו", "Video demonstration"], demoLiveH: ["הדגמה מונפשת", "Animated walkthrough"], ytAlt: ["סרטון", "Video"], keyH: ["הסוד במשפט אחד", "The secret in one sentence"], showAll: ["הצגת כל הצעדים", "Show all steps"], guided: ["צעד אחר צעד", "One step at a time"], nextStep: ["הצעד הבא", "Next step"], prevStep: ["הקודם", "Back"], stepW: ["צעד", "Step"], ofW: ["מתוך", "of"],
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
/* Round 2 strings: neutral Hebrew for the interface, plus new labels. */
Object.assign(S, {
  start: ["להתחיל ללמוד", "Start learning"], enroll: ["הרשמה לאקדמיה", "Enrol"], cont: ["להמשיך מהמקום האחרון", "Continue where you stopped"],
  heroP: ["תואר של שלוש שנים בקסם ובמנטליזם: 14 פקולטות, יותר מ-110 שיעורים, וקורס מנטליזם מלא. כל שיעור פותח במשפט אחד שמגלה את הסוד, ואז מוביל צעד אחר צעד. כשיש הדגמת וידאו מאומתת, היא מופיעה בשיעור.", "A three-year degree in magic and mentalism: 14 faculties, over 110 lessons, and a full mentalism course. Every lesson opens with one sentence that gives the secret, then leads step by step. Where a verified video demonstration exists, it appears in the lesson."],
  heroTag: ["גרירה מסובבת. לחיצה על קלף נכנסת לפקולטה.", "Drag to spin. Press a card to enter."],
  turn: ["לחיצה הופכת את הכרטיס", "Press to turn"], all: ["הצגת הכול", "See all"],
  curtainP: ["לפני שהמסך עולה, כל מי שלומד כאן מתחייב: לא לחשוף את הסוד למי שאינו לומד, ולא להופיע לפני תרגול.", "Before the curtain rises, everyone who studies here promises: not to expose the secret to non-students, and not to perform before practising."],
  swear: ["זו ההתחייבות שלי. להרים את המסך", "I promise. Raise the curtain"],
  fav: ["שמירה למועדפים", "Save to favourites"], unfav: ["הסרה מהמועדפים", "Remove from favourites"],
  tryLab: ["לנסות במעבדה", "Try it in the lab"], takeExam: ["למבחן", "Take the exam"], submit: ["בדיקת התשובות", "Check answers"],
  failed: ["עוד לא. כדאי לחזור על השיעורים ולנסות שוב.", "Not yet. Review the lessons and try again."],
  retake: ["מבחן חוזר", "Retake the exam"], bestScore: ["הציון הטוב ביותר", "Best score"],
  retakeNote: ["התשובות ננעלו. מבחן חוזר מתחיל מחדש, נשמר הציון הטוב ביותר, ונקודות המבחן ניתנות פעם אחת בלבד.", "The answers are locked. A retake starts afresh, the best score is kept, and exam points are given once only."],
  enrollBtn: ["קבלת תעודת סטודנט", "Get my student card"], student: ["מספר סטודנט", "Student no."], since: ["בלימודים מאז", "Studying since"],
  timerStart: ["התחלת תרגול", "Start practising"], timerStop: ["עצירה ושמירה", "Stop and save"],
  emptyJ: ["היומן ריק. אפשר להפעיל את השעון ולתרגל חמש דקות.", "The journal is empty. Start the timer and practise for five minutes."],
  tooShort: ["פחות מדקה: לא נרשם ביומן ואין נקודות.", "Under a minute: not logged, no points."],
  journalP: ["נקודה לכל דקת תרגול מלאה, עד 30 נקודות ביום.", "One point per full minute of practice, up to 30 points a day."],
  diploma: ["הורדת הדיפלומה", "Download diploma"], shareDip: ["שיתוף הדיפלומה כתמונה", "Share diploma as an image"],
  certify: ["מוענקת בזאת ל", "is hereby awarded to"], dipLine: ["על השלמת מסלול הלימודים ועמידה בדרישות לדרגת", "for completing the course of study and meeting the requirements for the rank of"],
  noFav: ["עדיין אין שיעורים שמורים.", "No saved lessons yet."], reset: ["איפוס כל ההתקדמות", "Reset all progress"],
  exportB: ["ייצוא קובץ גיבוי", "Export backup file"], importB: ["ייבוא מקובץ גיבוי", "Import from backup file"],
  backupH: ["גיבוי והעברה למכשיר אחר", "Backup and moving to another device"],
  backupP: ["ההתקדמות נשמרת רק בדפדפן הזה. לפני החלפת טלפון או ניקוי דפדפן, מייצאים קובץ גיבוי, ובמכשיר החדש מייבאים אותו כאן.", "Progress lives only in this browser. Before changing phone or clearing the browser, export a backup file, and import it here on the new device."],
  importBad: ["הקובץ אינו גיבוי תקין של האקדמיה. שום דבר לא שונה.", "This file is not a valid academy backup. Nothing was changed."],
  importOk: ["הגיבוי יובא.", "Backup imported."],
  importQ: ["הייבוא יחליף את כל ההתקדמות שבמכשיר הזה.", "Importing will replace all progress on this device."], importNow: ["כאן עכשיו", "Here now"], importFile: ["בקובץ", "In the file"],
  filterPh: ["סינון לפי מילה", "Filter by word"], searchPh: ["חיפוש שיעור, מונח, קוסם או ספר", "Search a lesson, term, magician or book"],
  noRes: ["לא נמצאו תוצאות. אפשר לנסות מילה אחרת.", "No results. Try another word."], close: ["סגירה", "Close"],
  welcome: ["ברוכים הבאים לאקדמיה", "Welcome to the academy"],
  admP: ["חמש שאלות קצרות. בסוף תופיע המלצה על הפקולטה שכדאי להתחיל בה.", "Five short questions. At the end we recommend the faculty to begin with."], goFac: ["מעבר לפקולטה", "Go to the faculty"], mcB: ["להתחיל את הקורס", "Start the course"],
  histP: ["4,000 שנות הונאה בהסכמה.", "Four thousand years of consensual deception."],
  libP: ["הספרים שכל מי שלומד קסם ברצינות מכיר. האקדמיה ממליצה ואינה מוכרת. לכל ספר יש קישור חוקי אחד לפחות.", "The books everyone who studies magic seriously knows. The academy recommends and does not sell. Every book has at least one legitimate link."],
  libCount: ["מוצגים", "Showing"], clearF: ["ניקוי הסינון", "Clear filter"],
  kfree: ["חינם, נחלת הכלל", "Free, public domain"], kborrow: ["השאלה דיגיטלית חינם", "Free digital loan"], krecord: ["לא חינמי", "Not free"],
  afree: ["קריאה ב-Archive.org", "Read on Archive.org"], aborrow: ["השאלה ב-Open Library (דורש חשבון חינמי)", "Borrow on Open Library (free account needed)"], arecord: ["מהדורות, ספריות וחנויות ב-Open Library", "Editions, libraries and shops on Open Library"],
  furtherH: ["המשך לקריאה", "Further reading"], toLib: ["לכל הספרייה", "The whole library"],
  thP: ["הדגמות של יוצרים אחרים ביוטיוב, מסודרות לפי שיעור. נגן נטען רק בלחיצה, ורק אחד פועל בכל פעם.", "Demonstrations by other creators on YouTube, arranged by lesson. A player loads only when pressed, and only one runs at a time."],
  ytNote: ["הסרטונים של יוצרים אחרים ביוטיוב. כל סרטון נבדק לפי כותרת וערוץ, והפרטים עשויים להיות שונים מעט מהשיעור. הנגן נטען רק בלחיצה.", "The videos are by other creators on YouTube. Each was checked by title and channel, and details may differ slightly from the lesson. The player loads only when pressed."],
  noDemo: ["לשיעור הזה עדיין אין הדגמת וידאו מאומתת. אפשר לחפש ביוטיוב, והתוצאות שם לא נבדקו.", "This lesson has no verified video demonstration yet. You can search YouTube, and the results there are unchecked."],
  yt: ["חיפוש הדגמות ביוטיוב", "Search demonstrations on YouTube"], play: ["ניגון", "Play"],
  credits: ["הדגמות וידאו: יוצרים ביוטיוב, עם קרדיט ליד כל סרטון. קטעי אווירה: Mixkit (רישיון חופשי). כרזות ותצלומים: ויקישיתוף, נחלת הכלל.", "Video demonstrations: YouTube creators, credited beside each video. Ambient clips: Mixkit (free licence). Posters and photographs: Wikimedia Commons, public domain."],
  doneHintS: ["נפתח אחרי הרמת המסך ומעבר על כל הצעדים.", "Unlocks after raising the curtain and going through every step."], doneHint: ["נפתח אחרי מעבר על כל הצעדים.", "Unlocks after going through every step."],
  nfH: ["העמוד לא נמצא", "Page not found"], nfP: ["אין באקדמיה שיעור או עמוד בכתובת הזאת. אפשר לחפש אותו או לחזור לפקולטות.", "The academy has no lesson or page at this address. Search for it, or go back to the faculties."]
});
const t = k => tx(S[k]);
MA.t = t;

/* ── Derived progress ── */
const byId = id => MA.lessons.find(l => l.id === id);
const facById = id => MA.faculties.find(f => f.id === id);
const inFac = id => MA.lessons.filter(l => l.fac === id);
const facPct = id => { const a = inFac(id); return Math.round(100 * a.filter(l => st.done[l.id]).length / a.length); };
const examsPassed = () => Object.values(st.exams).filter(s => s >= 4).length;
const minutes = () => st.journal.reduce((a, j) => a + j.min, 0);
/* Practice points. Entries logged before round 2 keep what they earned (5 each, 60 entries at most).
   New entries (v:2) earn one point per full minute, 30 a day at most. */
const jxp = () => { const days = {}; let old = 0; st.journal.forEach(j => { if (j.v === 2) days[j.d] = (days[j.d] || 0) + j.min; else old++; });
  return Math.min(old, 60) * 5 + Object.values(days).reduce((a, m) => a + Math.min(m, 30), 0); };
const xp = () => MA.lessons.reduce((a, l) => a + (st.done[l.id] ? 20 * l.lvl : 0), 0) + examsPassed() * 100 + Object.keys(st.labs).length * 15 + jxp();
const RANKS = [0, 120, 350, 700, 1150, 1700];
const rankIx = () => { const x = xp(); let i = 0; RANKS.forEach((r, k) => { if (x >= r) i = k; }); return i; };
const today = () => new Date().toISOString().slice(0, 10);
const touchDay = () => { const d = today(); if (!st.days.includes(d)) { st.days.push(d); st.days = st.days.slice(-400); save(); } };
const streak = () => { let n = 0; const d = new Date(); for (;;) { if (st.days.includes(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); } else break; } return n; };
const BADGES = [
  ["✦", ["צעד ראשון", "First step"], ["סיום שיעור אחד", "Finish one lesson"], () => Object.keys(st.done).length >= 1],
  ["♠", ["עשרה בכיס", "Ten down"], ["סיום עשרה שיעורים", "Finish ten lessons"], () => Object.keys(st.done).length >= 10],
  ["✋", ["שמירת הסוד", "Keeper of secrets"], ["הרמת המסך חמש פעמים", "Raise the curtain five times"], () => Object.keys(st.open).length >= 5],
  ["✎", ["אחרי מבחן", "Examined"], ["מעבר של מבחן פקולטה", "Pass a faculty exam"], () => examsPassed() >= 1],
  ["◈", ["סיום פקולטה", "Faculty graduate"], ["סיום כל השיעורים בפקולטה אחת", "Finish every lesson in one faculty"], () => MA.faculties.some(f => facPct(f.id) === 100)],
  ["⚗", ["בית במעבדה", "Lab regular"], ["ניסוי בחמש מעבדות", "Try five labs"], () => Object.keys(st.labs).length >= 5],
  ["⏱", ["שעה של תרגול", "An hour of practice"], ["שישים דקות ביומן התרגול", "Log sixty minutes"], () => minutes() >= 60],
  ["☀", ["שבוע ברצף", "A week running"], ["שבעה ימי לימוד ברצף", "Study seven days in a row"], () => streak() >= 7],
  ["⇄", ["דו-לשוני", "Bilingual"], ["החלפת שפה", "Switch language"], () => st.langSwitched],
  ["♛", ["רב-אמן", "Grand Master"], ["הגעה לדרגה העליונה", "Reach the top rank"], () => rankIx() === 5]
];

function toast(msg) { const d = document.createElement("div"); d.className = "toast"; d.innerHTML = `<div>${esc(msg)}</div>`; document.body.append(d); setTimeout(() => d.remove(), 2600); }
MA.toast = toast;
MA.labTried = id => { if (!st.labs[id]) { st.labs[id] = 1; save(); toast(`+15 ${t("xpGain")}`); } };

/* ── Small renderers ── */
const pips = n => `<span class="pips" aria-label="${t("level")} ${n}">${"◆".repeat(n)}${"◇".repeat(3 - n)}</span>`;
const suitC = s => "♥♦".includes(s) ? "s-r" : "♠♣♤".includes(s) ? "s-k" : "s-g";
const lessonCard = l => { const f = facById(l.fac);
  return `<a class="pcard" href="#/l/${l.id}"><span class="idx ${suitC(f.suit)}"><span>${l.lvl}</span><i>${f.suit}</i></span>${st.done[l.id] ? `<span class="tick" title="${t("done")}">✓</span>` : ""}
  <h3>${esc(tx(l.t))}</h3><p>${esc(tx(l.sum))}</p><span class="foot"><span>${esc(tx(S.lv[l.lvl - 1]))}</span><span>${l.min} ${t("minutes")}</span></span></a>`; };
const facCard = f => { const p = facPct(f.id);
  return `<a class="pcard fac" href="#/f/${f.id}"><span class="ph" data-s="${f.suit}"><img src="${f.img}" alt="" loading="lazy" onerror="this.remove()"><b class="${suitC(f.suit)}">${f.suit}</b></span>
  <span class="bd"><h3>${esc(tx(f.t))}</h3><p>${esc(tx(f.d))}</p><span class="foot"><span class="bar-p"><i style="width:${p}%"></i></span><span>${inFac(f.id).length} ${t("lessons")}</span></span></span></a>`; };
const video = (v, auto) => `<figure class="vid"><video src="${v.v}" poster="${v.p}" ${auto ? "autoplay" : 'preload="none" controls'} muted loop playsinline></video></figure>`;
const ytMeta = v => `<span class="ytt" dir="auto">${esc(v.title)}</span><bdi dir="ltr">${esc(v.by)}</bdi> · <a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v.id}">${t("ytOpen")}</a>`;
const ytFace = v => `<div class="ytbox" data-yt="${v.id}" data-title="${esc(v.title)}"><button type="button" class="ytface" style="background-image:url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)" aria-label="${t("play")}: ${esc(v.title)}"><span class="ytgo" aria-hidden="true">▶</span></button></div>`;
const ytReset = box => { const lid = box.closest("[data-lid]"), v = lid && (MA.vid[lid.dataset.lid] || []).find(x => x.id === box.dataset.yt); if (v) box.outerHTML = ytFace(v); };
const ytSet = lid => { const vs = MA.vid[lid]; return `<div class="ytset" data-lid="${lid}">${ytFace(vs[0])}<p class="ytmeta" data-ytmeta>${ytMeta(vs[0])}</p>${vs.length > 1 ? `<div class="ytpick" role="group" aria-label="${t("ytH")}">${vs.map((v, i) => `<button type="button" data-yti="${i}" aria-pressed="${!i}">${t("ytAlt")} ${i + 1}</button>`).join("")}</div>` : ""}<p class="cap">${t("ytNote")}</p></div>`; };
const demoCard = lid => { const l = byId(lid), v = MA.vid[lid][0]; return `<div data-lid="${lid}">${ytFace(v)}<h3><a href="#/l/${lid}">${esc(tx(l.t))}</a></h3><p class="ytmeta">${ytMeta(v)}</p></div>`; };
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
      <div class="ring" style="--n:${MA.faculties.length}">${MA.faculties.map((f, i) => `<a class="rc" href="#/f/${f.id}" style="--i:${i}" aria-label="${esc(tx(f.t))}"><span class="rf"><b class="${suitC(f.suit)}">${f.suit}</b><em>${esc(tx(f.t))}</em><i>${inFac(f.id).length} ${t("lessons")}</i></span></a>`).join("")}</div></div><div class="tag">${t("heroTag")}</div></div>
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
    <div class="theatre">${["c5", "m2", "k3"].filter(k => MA.vid[k]).map(demoCard).join("")}</div></div></section>`;
};
const labCard = l => `<a class="pcard" href="#/lab/${l.id}"><span class="idx"><span>${l.ic}</span></span>${st.labs[l.id] ? `<span class="tick">✓</span>` : ""}<h3>${esc(tx(l.t))}</h3><p>${esc(tx(l.d))}</p><span class="foot"><span>${t("labW")}</span><span>+15</span></span></a>`;

P.faculties = () => head(t("facH"), t("facP")) + `<section class="blk"><div class="wrap">${MA.years.map((y, i) => `<h3 class="year"><span>${i + 1}</span>${esc(tx(y))}</h3><div class="deck">${MA.faculties.filter(f => f.yr === i + 1).map(facCard).join("")}</div>`).join("")}<p class="mt"><a class="btn brass" href="#/l/r1">${t("planB")}</a></p></div></section>`;

P.f = id => { const f = facById(id); if (!f) return notFound(); const ls = inFac(id), sc = st.exams[id];
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/faculties">${t("faculties")}</a></div>
  <div class="lesson-h"><h1>${f.suit} ${esc(tx(f.t))}</h1><p class="sum">${esc(tx(f.d))}</p>
  <div class="chips mt"><span class="chip">${ls.length} ${t("lessons")}</span><span class="chip">${ls.reduce((a, l) => a + l.min, 0)} ${t("minutes")}</span><span class="chip">${facPct(id)}%</span>${sc >= 4 ? `<span class="chip">✓ ${t("passed")}</span>` : ""}</div></div></div>
  <section class="blk"><div class="wrap">${MA.modules && MA.modules[id] ? MA.modules[id].map((m, i) => `<h3 class="year"><span>${i || "★"}</span>${esc(tx(m[0]))}</h3><div class="deck">${m[1].map(byId).filter(Boolean).map(lessonCard).join("")}</div>`).join("") : `<div class="deck">${ls.map(lessonCard).join("")}</div>`}
  <div class="paper mt"><h2>${t("exam")}</h2><p>${t("examP")}${sc != null ? ` ${t("bestScore")}: <bdi>${sc}/5</bdi>.` : ""}</p><a class="btn" href="#/exam/${id}">${t("takeExam")}</a></div></div></section>`; };

P.l = id => { const l = byId(id); if (!l) return notFound(); const f = facById(l.fac), ls = inFac(l.fac), i = ls.indexOf(l), secret = l.kind === "s";
  const all = MA.lessons, gi = all.indexOf(l), pv = all[gi - 1], nx = all[gi + 1];
  const vq = l.yt || (l.t[1] + " magic tutorial"), ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(vq)}`;
  const vid = `<h2>${t("ytMethod")}</h2>` + (MA.vid[l.id] ? ytSet(l.id) : `<div class="nodemo"><p>${t("noDemo")}</p><a class="btn sm brass" target="_blank" rel="noopener" href="${ytUrl}">${t("yt")}</a></div>`);
  const key = MA.keys && MA.keys[l.id] ? `<div class="keycard"><small>${t("keyH")}</small><p>${esc(tx(MA.keys[l.id]))}</p></div>` : "";
  const guided = st.guided !== false, opened = !secret || !!st.open[l.id];
  if (opened && (!guided || l.steps.length < 2) && !st.seen[l.id]) { st.seen[l.id] = 1; save(); }
  const ready = !!st.done[l.id] || (opened && !!st.seen[l.id]);
  const shelf = MA.shelf[l.fac] || l.fac, books = MA.library.filter(b => b.fac === shelf && b.url).slice(0, 3);
  const body = `${key}${vid}${l.idemo ? `<h2>${t("demoLiveH")}</h2><div class="idemo" data-idemo="${l.idemo}"></div>` : ""}${l.demo ? `<h2>${t("demoH")}</h2><div class="demo" data-demo="${l.demo}"></div>` : ""}
    ${l.diagram ? `<h2>${t("diagramH")}</h2><div class="diagram" data-diagram="${l.diagram}"></div>` : ""}
    <h2>${secret ? t("method") : t("ideas")}</h2><div class="stepper ${guided ? "guided" : ""}" data-n="${l.steps.length}" data-i="0" data-lid="${l.id}"><div class="stbar"><span class="stcount">${t("stepW")} <b>1</b> ${t("ofW")} ${l.steps.length}</span><span class="stdots">${l.steps.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</span><button class="stmode" data-act="stmode">${guided ? t("showAll") : t("guided")}</button></div>
    <ol class="steps">${l.steps.map((s, i) => `<li data-n="${i + 1}" class="${i ? "" : "cur"}">${esc(tx(s))}</li>`).join("")}</ol>
    <div class="stnav"><button class="btn sm ghost" data-act="stprev" disabled>${t("prevStep")}</button><button class="btn sm" data-act="stnext">${t("nextStep")}</button></div></div>
    ${l.why ? `<h2>${t("why")}</h2><div class="note deep">${esc(tx(l.why))}</div>` : ""}
    ${l.script ? `<h2>${t("script")}</h2><blockquote class="script">${esc(tx(l.script))}</blockquote>` : ""}
    ${l.outs ? `<h2>${t("outs")}</h2><div class="note">${esc(tx(l.outs))}</div>` : ""}
    ${l.tips ? `<h2>${t("tips")}</h2>${l.tips.map(s => `<div class="note good">${esc(tx(s))}</div>`).join("")}` : ""}
    ${l.err ? `<h2>${t("errs")}</h2>${l.err.map(s => `<div class="note">${esc(tx(s))}</div>`).join("")}` : ""}
    <h2>${t("drill")}</h2><div class="note drill">${esc(tx(l.drill))}</div>
    ${l.lab ? `<p class="mt"><a class="btn sm brass" href="#/lab/${l.lab}">${t("tryLab")}</a></p>` : ""}
    ${books.length ? `<h2>${t("furtherH")}</h2><ul class="reads">${books.map(b => `<li><a target="_blank" rel="noopener" href="${b.url}"><bdi dir="ltr">${esc(b.t)}</bdi></a> <span class="bktag ${b.kind}">${t("k" + b.kind)}</span></li>`).join("")}</ul><p><a href="#/library">${t("toLib")}</a></p>` : ""}`;
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/f/${f.id}">${esc(tx(f.t))}</a> / ${t("lesson")} ${i + 1}</div>
  <div class="lesson-h"><h1>${esc(tx(l.t))}</h1><p class="sum">${esc(tx(l.sum))}</p>
    <div class="chips mt"><span class="chip">${pips(l.lvl)} ${esc(tx(S.lv[l.lvl - 1]))}</span><span class="chip">${l.min} ${t("minutes")}</span><span class="chip">+${20 * l.lvl} ${t("xpGain")}</span></div></div>
  <div class="lesson-grid"><article class="paper">
    ${l.fx ? `<h2>${t("effect")}</h2><p class="lead">${esc(tx(l.fx))}</p>` : ""}${l.need ? `<h2>${t("need")}</h2><p>${esc(tx(l.need))}</p>` : ""}
    ${!opened ? `<div class="curtain"><i class="cl"></i><i class="cr"></i><div class="cin"><h3>${t("curtainH")}</h3><p>${t("curtainP")}</p><button class="btn brass" data-act="open" data-id="${l.id}">${t("swear")}</button></div></div>` : body}
  </article>
  <aside class="side">
    <div class="box"><button class="btn ${st.done[l.id] ? "ghost" : ""}" style="width:100%" data-act="done" data-id="${l.id}" ${ready ? "" : "disabled"}>${st.done[l.id] ? "✓ " + t("done") : t("markDone")}</button>
      <p class="cap" data-donehint ${ready ? "hidden" : ""}>${t(secret ? "doneHintS" : "doneHint")}</p>
      <button class="btn ghost sm" style="width:100%;margin-top:10px" data-act="fav" data-id="${l.id}">${st.fav.includes(l.id) ? "★ " + t("unfav") : "☆ " + t("fav")}</button></div>
    <div class="box"><h3>${t("notes")}</h3><textarea data-note="${l.id}" placeholder="${t("notesPh")}">${esc(st.notes[l.id] || "")}</textarea></div>
  </aside></div>
  <div class="pn">${pv ? `<a class="btn ghost" href="#/l/${pv.id}">${t("prev")}: ${esc(tx(pv.t))}</a>` : "<span></span>"}${nx ? `<a class="btn ghost" href="#/l/${nx.id}">${t("next")}: ${esc(tx(nx.t))}</a>` : ""}</div></div>`; };

P.exam = id => { const f = facById(id), qs = MA.exams[id]; if (!f || !qs) return notFound(); const best = st.exams[id];
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/f/${id}">${esc(tx(f.t))}</a></div><div class="lesson-h"><h1>${t("exam")}: ${esc(tx(f.t))}</h1><p class="sum">${t("examP")}${best != null ? ` ${t("bestScore")}: <bdi>${best}/5</bdi>.` : ""}</p></div>
  <form class="paper quiz mt" data-exam="${id}">${qs.map((q, i) => `<fieldset class="q"><legend>${i + 1}. ${esc(tx(q.q))}</legend>${q.a.map((a, k) => `<label><input type="radio" name="q${i}" value="${k}" required><span>${esc(tx(a))}</span></label>`).join("")}</fieldset>`).join("")}
  <button class="btn" data-submit>${t("submit")}</button><div data-result class="mt" aria-live="polite"></div></form></div>`; };

P.labs = () => head(t("labsH"), t("labsP")) + `<section class="blk"><div class="wrap"><div class="deck">${MA.labs.map(labCard).join("")}</div></div></section>`;
P.lab = id => { const l = MA.labs.find(x => x.id === id); if (!l) return notFound();
  return `<div class="wrap"><div class="crumbs"><a href="#/">${t("home")}</a> / <a href="#/labs">${t("labs")}</a></div><div class="lesson-h"><h1>${esc(tx(l.t))}</h1><p class="sum">${esc(tx(l.d))}</p></div><div class="lab mt" data-lab="${id}"></div>
  ${l.lesson ? `<p class="mt"><a class="btn ghost" href="#/l/${l.lesson}">${t("lesson")}: ${esc(tx(byId(l.lesson).t))}</a></p>` : ""}</div>`; };

P.history = () => head(t("history"), t("histP")) + `<section class="blk"><div class="wrap"><div class="tl">${MA.timeline.map(e => `<article><h3>${e.y}</h3><p>${esc(tx(e.e))}</p></article>`).join("")}</div>
  <p class="mt"><a class="btn brass" href="#/hall">${t("hall")}</a> <a class="btn ghost" href="#/museum">${t("museum")}</a></p></div></section>`;
const initials = p => { const w = tx(p.n).replace(/["'׳״.]/g, "").split(/[\s-]+/).filter(x => x && !/^(&|and|the)$/i.test(x));
  let a = w[0] ? w[0][0] : "", b = w.length > 1 ? w[w.length - 1] : ""; if (b) b = (st.lang === "he" && /&/.test(p.n[1]) && b[0] === "ו") ? b[1] : b[0]; return st.lang === "he" && b ? a + "״" + b : (a + b).toUpperCase(); };
P.hall = () => head(t("hall"), t("hallP")) + `<section class="blk"><div class="wrap"><div class="hall">${MA.hall.map(p => `<article class="flip" tabindex="0" role="button" aria-label="${esc(tx(p.n))}"><div class="fin"><div class="ff"><span class="mono">${esc(initials(p))}</span><h3>${esc(tx(p.n))}</h3><div class="yr">${p.y}</div><div class="role">${esc(tx(p.r))}</div><small>${t("turn")}</small></div><div class="fb"><h3>${esc(tx(p.n))}</h3><p>${esc(tx(p.b))}</p></div></div></article>`).join("")}</div></div></section>`;
P.library = () => { const n = MA.library.length, shelves = MA.faculties.filter(f => MA.library.some(b => b.fac === f.id));
  return head(t("library"), t("libP")) + `<section class="blk"><div class="wrap"><div class="filter chipsrow" data-filter="lib" role="group" aria-label="${t("library")}"><button aria-pressed="true" data-f="">${t("allF")} (${n})</button>${shelves.map(f => `<button aria-pressed="false" data-f="${f.id}">${esc(tx(f.t))} (${MA.library.filter(b => b.fac === f.id).length})</button>`).join("")}</div>
  <p class="libstat"><span data-libcount aria-live="polite">${t("libCount")} ${n} ${t("ofW")} ${n}</span> <button class="linkbtn" data-act="clearlib" hidden>${t("clearF")}</button></p>
  <div class="list">${MA.library.map(b => `<div class="it" data-fac="${b.fac}"><h3 dir="ltr" style="text-align:start">${esc(b.t)}</h3><span class="meta">${b.y}</span><p><b dir="ltr">${esc(b.a)}</b> · ${pips(b.lvl)}<br>${esc(tx(b.d))}${b.note ? " " + esc(tx(b.note)) : ""}</p>
    ${b.url ? `<p class="bk"><span class="bktag ${b.kind}">${t("k" + b.kind)}</span><a class="btn sm brass" target="_blank" rel="noopener" href="${b.url}">${t("a" + b.kind)}</a></p>` : ""}</div>`).join("")}</div></div></section>`; };
P.glossary = () => head(t("glossary"), t("glP")) + `<section class="blk"><div class="wrap"><div class="filter"><input type="search" data-gl placeholder="${t("filterPh")}" aria-label="${t("filterPh")}"></div>
  <div class="gl">${[...MA.glossary].sort((a, b) => st.lang === "he" ? a.he.localeCompare(b.he, "he") : a.en.localeCompare(b.en)).map(g => `<dl data-k="${esc((g.he + " " + g.en).toLowerCase())}"><dt>${esc(st.lang === "he" ? g.he : g.en)}<small ${st.lang === "he" ? 'dir="ltr" style="text-align:end"' : 'dir="rtl" style="text-align:end"'}>${esc(st.lang === "he" ? g.en : g.he)}</small></dt><dd>${esc(tx(g.d))}</dd></dl>`).join("")}</div></div></section>`;
P.theatre = () => head(t("theatre"), t("thP")) + `<section class="blk"><div class="wrap"><div class="theatre">${Object.keys(MA.vid).filter(byId).map(demoCard).join("")}</div><p class="cap mt">${t("ytNote")}</p></div></section>`;
P.museum = () => head(t("museum"), t("museumP")) + `<section class="blk"><div class="wrap"><div class="museum">${MA.posters.map(posterFig).join("")}</div><p class="cap mt">${t("credits")}</p></div></section>`;

P.portal = () => {
  if (!st.name) return head(t("portal"), t("portalP")) + `<section class="blk"><div class="wrap"><form class="paper form" data-enroll><h2>${t("enroll")}</h2><label>${t("name")}<input name="n" required maxlength="40" autocomplete="given-name"></label><button class="btn">${t("enrollBtn")}</button></form></div></section>`;
  const r = rankIx(), x = xp(), nxt = RANKS[r + 1], base = RANKS[r], pct = nxt ? Math.round(100 * (x - base) / (nxt - base)) : 100;
  const no = String(st.joined).slice(-6);
  return head(t("portal"), t("portalP")) + `<section class="blk"><div class="wrap">
  <div class="idcard"><div class="av">${esc(st.name[0])}</div><div><small>${t("brand")}</small><h2>${esc(st.name)}</h2><small>${t("student")} ${no} · ${t("since")} ${new Date(st.joined).toLocaleDateString(st.lang === "he" ? "he-IL" : "en-GB")}</small><div class="chips" style="margin-top:8px"><span class="chip">${esc(tx(S.ranks[r]))}</span></div></div></div>
  <div class="mt"><div class="xp"><i style="width:${pct}%"></i></div><p class="cap">${x} ${t("xp")}${nxt ? ` · ${nxt - x} ${t("nextRank")}: ${esc(tx(S.ranks[r + 1]))}` : ""}</p></div>
  <div class="stats"><div><b>${Object.keys(st.done).length}/${MA.lessons.length}</b><span>${t("lessonsDone")}</span></div><div><b>${examsPassed()}/${MA.faculties.length}</b><span>${t("examsPassed")}</span></div><div><b>${streak()}</b><span>${t("streak")}</span></div><div><b>${minutes()}</b><span>${t("practice")}</span></div></div>
  <div class="two"><div class="paper"><h2>${t("journalH")}</h2><p class="mute">${t("journalP")}</p><div class="timer" data-timer>00:00</div><div class="form mt"><label>${t("what")}<input data-what maxlength="80"></label><button class="btn" data-act="timer">${t("timerStart")}</button></div>
    <div class="mt">${st.journal.length ? `<table class="tr">${st.journal.slice(-8).reverse().map(j => `<tr><td>${j.d}</td><td>${esc(j.w || "")}</td><td>${j.min} ${t("minutes")}</td></tr>`).join("")}</table>` : `<p class="mute">${t("emptyJ")}</p>`}</div></div>
  <div class="paper"><h2>${t("transcript")}</h2><table class="tr"><tr><th>${t("faculty")}</th><th>${t("progress")}</th><th>${t("examCol")}</th></tr>${MA.faculties.map(f => `<tr><td><a href="#/f/${f.id}">${esc(tx(f.t))}</a></td><td>${facPct(f.id)}%</td><td>${st.exams[f.id] != null ? `<bdi>${st.exams[f.id]}/5</bdi>` : "—"}</td></tr>`).join("")}</table>
    <p class="mt mute">${t("diplomaP")}</p><div class="bill-cta" style="justify-content:flex-start"><button class="btn brass" data-act="diploma" ${examsPassed() >= 3 ? "" : "disabled"}>${t("diploma")}</button><button class="btn ghost" data-act="sharedip" ${examsPassed() >= 3 ? "" : "disabled"}>${t("shareDip")}</button></div></div></div>
  <h2 class="mt" style="font-size:2rem;margin-bottom:14px">${t("badgesH")}</h2><div class="badges">${BADGES.map(b => `<div class="badge ${b[3]() ? "got" : ""}"><b>${b[0]}</b><span>${esc(tx(b[1]))}</span><small>${esc(tx(b[2]))}</small></div>`).join("")}</div>
  <h2 class="mt" style="font-size:2rem;margin-bottom:14px">${t("favs")}</h2>${st.fav.length ? `<div class="deck">${st.fav.map(byId).filter(Boolean).map(lessonCard).join("")}</div>` : `<p class="cap">${t("noFav")}</p>`}
  <div class="paper mt backup"><h2>${t("backupH")}</h2><p>${t("backupP")}</p><div class="bill-cta" style="justify-content:flex-start"><button class="btn" data-act="export">${t("exportB")}</button><label class="btn brass" tabindex="0">${t("importB")}<input type="file" accept="application/json,.json" data-import class="sr"></label></div><p class="cap" data-importmsg aria-live="polite"></p></div>
  <p class="mt"><button class="btn ghost sm" data-act="reset">${t("reset")}</button></p></div></section>`; };

const ADM = [
  [["מה מושך אותך יותר?", "What draws you more?"], [["מיומנות אצבעות", "Finger skill"], "cards"], [["לקרוא אנשים", "Reading people"], "mental"], [["פתרון חידות", "Solving puzzles"], "math"], [["במה גדולה", "A big stage"], "stage"]],
  [["איפה תהיה ההופעה הראשונה?", "Where will you first perform?"], [["ליד שולחן האוכל", "At the dinner table"], "close"], [["בפאב עם חברים", "At the pub with friends"], "coins"], [["במסיבה", "At a party"], "show"], [["רק לעצמי בינתיים", "Only for myself for now"], "found"]],
  [["כמה זמן תרגול ביום?", "How long will you practise daily?"], [["חמש דקות", "Five minutes"], "math"], [["רבע שעה", "A quarter of an hour"], "close"], [["חצי שעה ויותר", "Half an hour or more"], "cards"], [["עדיף לי לקרוא", "I would rather read"], "psy"]],
  [["מה שיגידו אחרי המופע?", "What should they say after the show?"], [["\"איך זה נודע?\"", "\"How did he know?\""], "mental"], [["\"איזה ידיים\"", "\"What hands\""], "coins"], [["\"זה היה מצחיק\"", "\"He was funny\""], "show"], [["\"זה בלתי אפשרי\"", "\"That is impossible\""], "stage"]],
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

const notFound = () => `<div class="wrap"><div class="lesson-h" style="margin-top:34px"><h1>${t("nfH")}</h1><p class="sum">${t("nfP")}</p><div class="bill-cta" style="justify-content:flex-start"><a class="btn" href="#/faculties">${t("faculties")}</a><button class="btn ghost" data-act="search">${t("search")}</button><a class="btn ghost" href="#/">${t("home")}</a></div></div></div>`;
function render() {
  const [, r = "home", arg] = location.hash.replace(/^#/, "").split("/");
  const route = r || "home";
  document.documentElement.lang = st.lang; document.documentElement.dir = st.lang === "he" ? "rtl" : "ltr";
  document.title = t("brand");
  closeSearch(true); $(".lightbox")?.remove();
  chrome(route);
  const app = $("#app"); app.innerHTML = (Object.prototype.hasOwnProperty.call(P, route) ? P[route] : notFound)(arg);
  $$("[data-demo]", app).forEach(el => MA.demo(el, el.dataset.demo));
  $$("[data-idemo]", app).forEach(el => MA.idemo && MA.idemo(el, el.dataset.idemo));
  $$("[data-diagram]", app).forEach(el => MA.diagram(el, el.dataset.diagram));
  $$("[data-lab]", app).forEach(el => MA.runLab(el, el.dataset.lab));
  stopTimer(true); window.scrollTo(0, 0); touchDay(); MA.fx && MA.fx.scan();
  const h = route !== "home" && $("h1", app); if (h) document.title = h.textContent.trim() + " · " + t("brand");
}
MA.render = render;

/* ── Timer: points for real minutes only ── */
let tm = null, t0 = 0;
function stopTimer(silent) { if (!tm) return; clearInterval(tm); tm = null; if (silent) return;
  const sec = Math.round((Date.now() - t0) / 1000);
  if (sec < 60) { toast(t("tooShort")); return render(); }
  const before = jxp(), min = Math.floor(sec / 60); st.journal.push({ d: today(), min, w: ($("[data-what]") || {}).value || "", v: 2 }); save();
  toast(`${min} ${t("minutes")} · +${jxp() - before} ${t("xpGain")}`); render(); }

/* ── Diploma ── */
async function diplomaCanvas() {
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
  return c;
}
const saveAs = (href, name) => { const a = document.createElement("a"); a.download = name; a.href = href; a.click(); };
async function diploma(share) { const c = await diplomaCanvas();
  if (share) { const blob = await new Promise(r => c.toBlob(r, "image/png")), file = new File([blob], "magic-academy-diploma.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: t("brand") }); } catch {} return; } }
  saveAs(c.toDataURL("image/png"), "magic-academy-diploma.png"); }

/* ── Backup: versioned export, validated import ── */
const BACKUP_VERSION = 2;
function exportBackup() { const body = { app: "magic-academy", version: BACKUP_VERSION, exportedAt: new Date().toISOString(), data: st };
  saveAs(URL.createObjectURL(new Blob([JSON.stringify(body, null, 1)], { type: "application/json" })), `magic-academy-backup-${today()}.json`); }
function readBackup(txt) { let o; try { o = JSON.parse(txt); } catch { return null; }
  const isObj = x => !!x && typeof x === "object" && !Array.isArray(x), isDay = x => /^\d{4}-\d\d-\d\d$/.test(x);
  if (isObj(o) && o.app === "magic-academy" && +o.version > BACKUP_VERSION) return null;
  const d = isObj(o) && o.app === "magic-academy" ? o.data : o;
  if (!isObj(d) || !isObj(d.done) || !isObj(d.exams)) return null;
  const ids = new Set(MA.lessons.map(l => l.id)), facs = new Set(MA.faculties.map(f => f.id)), labs = new Set(MA.labs.map(l => l.id));
  const c = { lang: d.lang === "en" ? "en" : "he", name: String(d.name || "").slice(0, 40), joined: +d.joined || 0, done: {}, exams: {}, fav: [], notes: {}, journal: [], open: {}, seen: {}, labs: {}, days: [], langSwitched: !!d.langSwitched, guided: d.guided !== false };
  for (const k in d.done) if (ids.has(k)) c.done[k] = +d.done[k] || 1;
  for (const k in d.exams) if (facs.has(k)) c.exams[k] = Math.max(0, Math.min(5, Math.round(+d.exams[k]) || 0));
  (Array.isArray(d.fav) ? d.fav : []).forEach(k => ids.has(k) && !c.fav.includes(k) && c.fav.push(k));
  if (isObj(d.notes)) for (const k in d.notes) if (ids.has(k) && d.notes[k]) c.notes[k] = String(d.notes[k]).slice(0, 20000);
  (Array.isArray(d.journal) ? d.journal : []).slice(-2000).forEach(j => { if (isObj(j) && isDay(j.d) && +j.min > 0) { const e = { d: j.d, min: Math.min(600, Math.round(+j.min)), w: String(j.w || "").slice(0, 80) }; if (j.v === 2) e.v = 2; c.journal.push(e); } });
  for (const k in (isObj(d.open) ? d.open : {})) if (ids.has(k)) c.open[k] = 1;
  for (const k in (isObj(d.seen) ? d.seen : {})) if (ids.has(k)) c.seen[k] = 1;
  for (const k in (isObj(d.labs) ? d.labs : {})) if (labs.has(k)) c.labs[k] = 1;
  (Array.isArray(d.days) ? d.days : []).forEach(x => isDay(x) && c.days.push(x));
  if (isObj(d.psy)) c.psy = { y: +d.psy.y || 0, n: +d.psy.n || 0 };
  return c; }
function importBackup(file) { const msg = $("[data-importmsg]"), say = s => { if (msg) msg.textContent = s; toast(s); };
  if (!file || file.size > 5e6) return say(t("importBad"));
  file.text().then(txt => { const c = readBackup(txt); if (!c) return say(t("importBad"));
    const nd = Object.keys(c.done).length, ne = Object.values(c.exams).filter(s => s >= 4).length;
    if (!confirm(`${t("importQ")}\n\n${t("importNow")}: ${Object.keys(st.done).length} ${t("lessons")}, ${examsPassed()} ${t("examsPassed")}\n${t("importFile")}: ${nd} ${t("lessons")}, ${ne} ${t("examsPassed")}${c.name ? " (" + c.name + ")" : ""}`)) return;
    try { localStorage.setItem(KEY + ".before-import", JSON.stringify(st)); } catch {}
    Object.keys(st).forEach(k => delete st[k]); Object.assign(st, c); save(); render(); toast(t("importOk")); }).catch(() => say(t("importBad"))); }

/* ── Search ── */
let searchFrom = null;
function closeSearch(quiet) { const d = $(".search"); if (!d) return; d.remove(); if (!quiet && searchFrom && searchFrom.isConnected) searchFrom.focus(); searchFrom = null; }
function openSearch() { if ($(".search")) return; searchFrom = document.activeElement;
  const idx = [...MA.lessons.map(l => [t("lesson"), tx(l.t), tx(l.sum), "#/l/" + l.id]), ...MA.labs.map(l => [t("labW"), tx(l.t), tx(l.d), "#/lab/" + l.id]),
    ...MA.glossary.map(g => [t("term"), g.he + " / " + g.en, tx(g.d), "#/glossary"]), ...MA.hall.map(p => [t("person"), tx(p.n), tx(p.r), "#/hall"]), ...MA.library.map(b => [t("book"), b.t, b.a, "#/library"])];
  const d = document.createElement("div"); d.className = "search"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-label", t("search"));
  d.innerHTML = `<div class="in"><div class="srow"><input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" placeholder="${t("searchPh")}" aria-label="${t("search")}"><button type="button" class="btn sm brass" data-act="closesearch">${t("close")}</button></div><div data-out></div></div>`;
  document.body.append(d); const inp = $("input", d), out = $("[data-out]", d); inp.focus();
  const run = () => { const q = inp.value.trim().toLowerCase(); const r = q ? idx.filter(x => (x[1] + " " + x[2]).toLowerCase().includes(q)).slice(0, 14) : idx.slice(0, 6);
    out.innerHTML = r.length ? r.map(x => `<a href="${x[3]}"><small>${esc(x[0])}</small>${esc(x[1])}</a>`).join("") : `<p class="cap" style="padding:14px">${t("noRes")}</p>`; };
  inp.oninput = run; run();
  d.addEventListener("click", e => { if (e.target === d) closeSearch(); else if (e.target.closest("a")) closeSearch(true); });
  d.addEventListener("keydown", e => { if (e.key !== "Tab") return; const f = $$("input,button,a[href]", d); if (!f.length) return;
    const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } });
}
function lightbox(i) { const p = MA.posters[i], d = document.createElement("div"); d.className = "lightbox";
  d.innerHTML = `<figure><img src="${p.src}" alt="${esc(tx(p.t))}"><figcaption><h3>${esc(tx(p.t))} · ${p.y}</h3>${esc(tx(p.d))}</figcaption></figure>`; d.onclick = () => d.remove(); document.body.append(d); }

/* ── Events ── */
const markSeen = lid => { if (!lid) return; if (!st.seen[lid]) { st.seen[lid] = 1; save(); } const b = $("[data-act=done]"); if (b && b.dataset.id === lid) b.disabled = false; $("[data-donehint]")?.setAttribute("hidden", ""); };
const libFilter = f => { const its = $$(".list .it"); let n = 0; its.forEach(it => { const hide = !!f && it.dataset.fac !== f; it.hidden = hide; if (!hide) n++; });
  $$("[data-filter=lib] button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f));
  const c = $("[data-libcount]"); if (c) c.textContent = `${t("libCount")} ${n} ${t("ofW")} ${its.length}`; const x = $("[data-act=clearlib]"); if (x) x.hidden = !f; };
document.addEventListener("click", e => {
  const yf = e.target.closest(".ytface"); if (yf) { const box = yf.closest(".ytbox"); $$(".ytbox.playing").forEach(ytReset); box.classList.add("playing");
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${box.dataset.yt}?autoplay=1&rel=0&playsinline=1" title="${esc(box.dataset.title)}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`; return; }
  const yi = e.target.closest("[data-yti]"); if (yi) { const set = yi.closest(".ytset"), v = MA.vid[set.dataset.lid][+yi.dataset.yti]; $$("[data-yti]", set).forEach(b => b.setAttribute("aria-pressed", b === yi));
    $(".ytbox", set).outerHTML = ytFace(v); $("[data-ytmeta]", set).innerHTML = ytMeta(v); return; }
  const sb = e.target.closest("[data-act^=st]"); if (sb) { const sp = sb.closest(".stepper"), n = +sp.dataset.n; let i = +sp.dataset.i;
    if (sb.dataset.act === "stmode") { const g = sp.classList.toggle("guided"); st.guided = g; save(); sb.textContent = g ? t("showAll") : t("guided"); }
    else { i = Math.max(0, Math.min(n - 1, i + (sb.dataset.act === "stnext" ? 1 : -1))); sp.dataset.i = i; }
    sp.querySelectorAll("ol.steps li").forEach((li, k) => li.classList.toggle("cur", k === i)); sp.querySelectorAll(".stdots i").forEach((d, k) => d.classList.toggle("on", k <= i));
    sp.querySelector(".stcount b").textContent = i + 1; sp.querySelector("[data-act=stprev]").disabled = i === 0; sp.querySelector("[data-act=stnext]").disabled = i === n - 1;
    if (i === n - 1 || !sp.classList.contains("guided")) markSeen(sp.dataset.lid); return; }
  const pf = e.target.closest("[data-poster]"); if (pf) return lightbox(+pf.dataset.poster);
  const fb = e.target.closest("[data-filter=lib] button"); if (fb) return libFilter(fb.dataset.f);
  const fl = e.target.closest(".flip"); if (fl) return fl.classList.toggle("on");
  const b = e.target.closest("[data-act]"); if (!b || b.disabled) return; const a = b.dataset.act, id = b.dataset.id;
  if (a === "lang") { st.lang = st.lang === "he" ? "en" : "he"; st.langSwitched = true; save(); render(); }
  else if (a === "search") openSearch();
  else if (a === "closesearch") closeSearch();
  else if (a === "clearlib") { libFilter(""); $("[data-filter=lib] button")?.focus(); }
  else if (a === "retake") render();
  else if (a === "open") { const c = b.closest(".curtain"), y = scrollY; c.classList.add("opening"); setTimeout(() => { st.open[id] = 1; save(); render(); scrollTo(0, y); }, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 900); }
  else if (a === "done") { if (st.done[id]) delete st.done[id]; else { st.done[id] = Date.now(); toast(`+${20 * byId(id).lvl} ${t("xpGain")}`); } save(); const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "fav") { st.fav = st.fav.includes(id) ? st.fav.filter(x => x !== id) : [...st.fav, id]; save(); const y = scrollY; render(); scrollTo(0, y); }
  else if (a === "timer") { if (tm) return stopTimer(); t0 = Date.now(); b.textContent = t("timerStop"); tm = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000), el = $("[data-timer]"); if (el) el.textContent = String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }, 500); }
  else if (a === "diploma") diploma(false);
  else if (a === "sharedip") diploma(true);
  else if (a === "reset") { if (confirm(t("resetQ"))) { localStorage.removeItem(KEY); location.hash = "#/"; location.reload(); } }
  else if (a === "export") exportBackup();
});
document.addEventListener("keydown", e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
  if (e.key === "Escape") { if ($(".lightbox")) $(".lightbox").remove(); else closeSearch(); }
  if (e.key === "Enter" && e.target.matches?.("[data-poster]")) lightbox(+e.target.dataset.poster);
  if (e.key === "Enter" && e.target.matches?.(".flip")) e.target.classList.toggle("on");
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("label.btn")) { e.preventDefault(); e.target.querySelector("input")?.click(); }
});
document.addEventListener("input", e => {
  if (e.target.dataset.note) { st.notes[e.target.dataset.note] = e.target.value; save(); }
  if (e.target.matches("[data-gl]")) { const q = e.target.value.trim().toLowerCase(); $$(".gl dl").forEach(d => d.hidden = !!q && !d.dataset.k.includes(q)); }
});
document.addEventListener("change", e => { if (e.target.matches("[data-import]")) { importBackup(e.target.files[0]); e.target.value = ""; } });
document.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target, fd = new FormData(f);
  if (f.matches("[data-enroll]")) { st.name = String(fd.get("n")).trim(); st.joined = Date.now(); save(); toast(t("welcome")); render(); }
  else if (f.dataset.exam) { if (f.dataset.locked) return; const id = f.dataset.exam, qs = MA.exams[id]; let sc = 0;
    if (qs.some((_, i) => fd.get("q" + i) === null)) return;
    f.dataset.locked = "1";
    qs.forEach((q, i) => { const v = +fd.get("q" + i); if (v === q.c) sc++; $$(`[name=q${i}]`, f).forEach(inp => { inp.disabled = true; const lb = inp.closest("label"); if (+inp.value === q.c) lb.classList.add("ok"); else if (inp.checked) lb.classList.add("no"); }); });
    const was = st.exams[id] || 0; st.exams[id] = Math.max(was, sc); save();
    const sbtn = $("[data-submit]", f); sbtn.disabled = true; sbtn.hidden = true;
    $("[data-result]", f).innerHTML = `<div class="big-reveal"><bdi>${sc}/5</bdi></div><p class="lead">${sc >= 4 ? "✓ " + t("passed") : t("failed")}</p>${st.exams[id] > sc ? `<p>${t("bestScore")}: <bdi>${st.exams[id]}/5</bdi></p>` : ""}
      <div class="bill-cta" style="justify-content:flex-start"><a class="btn" href="#/f/${id}">${esc(tx(facById(id).t))}</a><button type="button" class="btn ghost" data-act="retake">${t("retake")}</button></div><p class="cap">${t("retakeNote")}</p>`;
    if (sc >= 4 && was < 4) toast(`+100 ${t("xpGain")}`); }
  else if (f.matches("[data-adm]")) { const c = {}; ADM.forEach((_, i) => { const v = fd.get("a" + i); c[v] = (c[v] || 0) + 1; }); const best = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0], fc = facById(best);
    $("[data-result]", f).innerHTML = `<h2>${t("admR")}</h2><div class="big-reveal">${fc.suit} ${esc(tx(fc.t))}</div><p class="lead">${esc(tx(fc.d))}</p><a class="btn" href="#/f/${best}">${t("goFac")}</a>`; $("[data-result]", f).scrollIntoView({ behavior: "smooth", block: "center" }); }
});
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => { render(); if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {}); });
})();
