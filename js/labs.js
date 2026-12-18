/* Magic Academy — interactive labs. */
(() => {
const tx = p => MA.tx(p), esc = s => MA.esc(s);
const SU = ["♠", "♥", "♣", "♦"], VA = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const fullDeck = () => SU.flatMap(s => VA.map((v, i) => ({ s, v, n: i + 1, red: s === "♥" || s === "♦" })));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mini = (c, cls = "") => `<span class="mini ${c.red ? "red" : ""} ${cls}">${c.v}${c.s}</span>`;
const L = (he, en) => tx([he, en]);
let timers = [];
const later = (f, ms) => { const id = setTimeout(f, ms); timers.push(id); return id; };
const every = (f, ms) => { const id = setInterval(f, ms); timers.push(id); return id; };

MA.labs = [
  { id: "l21", ic: "21", lesson: "x1", t: ["האתר קורא את הקלף שלך", "The site reads your card"], d: ["חשוב על קלף. ענה שלוש פעמים באיזו עמודה הוא. האתר ימצא אותו.", "Think of a card. Say three times which column holds it. The site will find it."] },
  { id: "lbin", ic: "63", lesson: "x5", t: ["המספר שבראש שלך", "The number in your head"], d: ["שישה כרטיסים, מספר אחד בין 1 ל-63.", "Six cards, one number from 1 to 63."] },
  { id: "l1089", ic: "∑", lesson: "n4", t: ["1089", "1089"], d: ["בחר כל מספר תלת-ספרתי. התוצאה כבר ידועה.", "Choose any three-digit number. The result is already known."] },
  { id: "lpsy", ic: "37", lesson: "n5", t: ["כפייה פסיכולוגית", "A psychological force"], d: ["האתר ינסה לנחש מספר שתחשוב עליו.", "The site will try to guess a number you think of."] },
  { id: "lattn", ic: "◉", lesson: "y1", t: ["מבחן הקשב", "The attention test"], d: ["ספור את ההבהובים. זה כל מה שצריך לעשות.", "Count the flashes. That is all you need to do."] },
  { id: "lchg", ic: "⇆", lesson: "y2", t: ["עיוורון שינוי", "Change blindness"], d: ["קלף אחד משתנה שוב ושוב. מצא אותו.", "One card keeps changing. Find it."] },
  { id: "lgil", ic: "RB", lesson: "x2", t: ["סימולטור גילברת", "Gilbreath simulator"], d: ["חתוך איפה שתרצה, טרוף, ובדוק את הזוגות.", "Cut where you like, shuffle, and check the pairs."] },
  { id: "lkru", ic: "↝", lesson: "x3", t: ["ספירת קרוסקל", "The Kruskal count"], d: ["שני שבילים בחפיסה אחת. האם ייפגשו?", "Two paths through one deck. Will they meet?"] },
  { id: "lfaro", ic: "8×", lesson: "x4", t: ["מכונת הפארו", "The faro machine"], d: ["טריפות מושלמות בלחיצה. ספור כמה צריך כדי לחזור להתחלה.", "Perfect shuffles at a click. Count how many bring the deck home."] },
  { id: "lstack", ic: "+3", lesson: "x6", t: ["מאמן סי סטבינס", "Si Stebbins trainer"], d: ["איזה קלף בא אחריו? אמן את המחזור עד שהוא אוטומטי.", "Which card comes next? Drill the cycle until it is automatic."] }
];

const R = {};
R.l21 = el => { let p = shuffle(fullDeck()).slice(0, 21), round = 0;
  const draw = () => { if (round === 3) { MA.labTried("l21"); el.innerHTML = `<h2>${L("הקלף שלך", "Your card")}</h2><div class="big-reveal" dir="ltr">${p[10].v}${p[10].s}</div><p>${L("אחרי שלושה סבבים הקלף נמצא תמיד במקום האחד-עשר.", "After three rounds the card is always in the eleventh position.")}</p><button class="btn">${L("שוב", "Again")}</button>`; el.querySelector("button").onclick = () => R.l21(el); return; }
    const cols = [0, 1, 2].map(j => p.filter((_, i) => i % 3 === j));
    el.innerHTML = `<h2>${L("סבב", "Round")} ${round + 1}/3</h2><p>${round ? L("באיזו עמודה הקלף שלך עכשיו?", "Which column holds your card now?") : L("חשוב על אחד הקלפים, ולחץ על העמודה שבה הוא נמצא.", "Think of one of the cards, then press the column it is in.")}</p>
    <div class="cols3">${cols.map((c, j) => `<button data-c="${j}" aria-label="${L("עמודה", "Column")} ${j + 1}">${c.map(x => mini(x)).join("")}</button>`).join("")}</div>`;
    el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const k = +b.dataset.c, o = [0, 1, 2].filter(x => x !== k); p = [...cols[o[0]], ...cols[k], ...cols[o[1]]]; round++; draw(); }); };
  draw(); };

R.lbin = el => { const sel = new Set();
  const draw = shown => { el.innerHTML = `<h2>${L("חשוב על מספר בין 1 ל-63", "Think of a number from 1 to 63")}</h2><p>${L("סמן כל כרטיס שהמספר שלך מופיע בו.", "Mark every card that shows your number.")}</p>
    <div class="bincards">${[0, 1, 2, 3, 4, 5].map(b => `<div class="bincard ${sel.has(b) ? "sel" : ""}"><div class="nums">${Array.from({ length: 63 }, (_, i) => i + 1).filter(n => n >> b & 1).map(n => `<span>${n}</span>`).join("")}</div><button class="btn sm ${sel.has(b) ? "" : "brass"}" data-b="${b}">${sel.has(b) ? L("מופיע ✓", "It is here ✓") : L("המספר שלי כאן", "My number is here")}</button></div>`).join("")}</div>
    <div class="row"><button class="btn" data-go>${L("גלה את המספר", "Reveal the number")}</button></div>${shown ? `<div class="big-reveal">${[...sel].reduce((a, b) => a + (1 << b), 0)}</div><p>${L("הסכום של המספר הראשון בכל כרטיס שסימנת:", "The sum of the first number on each card you marked:")} <span dir="ltr">${[...sel].sort().map(b => 1 << b).join(" + ") || 0}</span></p>` : ""}`;
    el.querySelectorAll("[data-b]").forEach(x => x.onclick = () => { const b = +x.dataset.b; sel.has(b) ? sel.delete(b) : sel.add(b); draw(); });
    el.querySelector("[data-go]").onclick = () => { MA.labTried("lbin"); draw(true); }; };
  draw(); };

R.l1089 = el => { el.innerHTML = `<h2>1089</h2><p>${L("כתוב מספר תלת-ספרתי שהספרה הראשונה והאחרונה שלו נבדלות בשתיים לפחות.", "Enter a three-digit number whose first and last digits differ by at least two.")}</p><div class="row"><input type="number" min="100" max="999" value="741" aria-label="number"><button class="btn">${L("חשב", "Calculate")}</button></div><div data-o></div>`;
  const o = el.querySelector("[data-o]"), rev = n => +String(n).padStart(3, "0").split("").reverse().join("");
  el.querySelector("button").onclick = () => { const n = +el.querySelector("input").value, s = String(n);
    if (!(n >= 100 && n <= 999) || Math.abs(+s[0] - +s[2]) < 2) { o.innerHTML = `<div class="note">${L("הספרה הראשונה והאחרונה חייבות להיבדל בשתיים לפחות. נסה למשל 652.", "The first and last digits must differ by at least two. Try 652, for example.")}</div>`; return; }
    const a = Math.max(n, rev(n)), b = Math.min(n, rev(n)), d = a - b; MA.labTried("l1089");
    o.innerHTML = `<ol class="steps" dir="ltr" style="text-align:left"><li>${a} − ${b} = <b>${d}</b></li><li>${d} + ${String(rev(d)).padStart(3, "0")} = <b>${d + rev(d)}</b></li></ol><div class="big-reveal">1089</div><p>${L("תמיד. ההפרש הוא כפולה של 99, והספרות הקיצוניות שלו מסתכמות ב-9.", "Always. The difference is a multiple of 99, and its outer digits sum to 9.")}</p>`; }; };

R.lpsy = el => { const s = MA.st; s.psy = s.psy || { y: 0, n: 0 };
  el.innerHTML = `<h2>${L("חשוב מהר", "Think fast")}</h2><p class="lead">${L("מספר דו-ספרתי בין 10 ל-50. שתי הספרות אי-זוגיות ושונות זו מזו. יש לך מספר?", "A two-digit number between 10 and 50. Both digits odd and different from each other. Got one?")}</p><button class="btn">${L("יש לי", "I have one")}</button><div data-o></div>`;
  el.querySelector("button").onclick = e => { e.target.hidden = true; el.querySelector("[data-o]").innerHTML = `<div class="big-reveal">37</div><p>${L("צדקתי?", "Was I right?")}</p><div class="row"><button class="btn" data-a="y">${L("כן", "Yes")}</button><button class="btn ghost" data-a="n">${L("לא", "No")}</button></div><div data-s></div>`;
    el.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { s.psy[b.dataset.a]++; MA.save(); MA.labTried("lpsy"); const tot = s.psy.y + s.psy.n;
      el.querySelector("[data-s]").innerHTML = `<div class="note drill">${b.dataset.a === "y" ? L("נשארו רק שמונה אפשרויות, ו-37 היא הנפוצה ביותר.", "Only eight options remain, and 37 is the most common.") : L("זו הסתברות ולא ודאות. לכן קוסם תמיד מכין מוצא.", "It is probability, not certainty. That is why a magician always has an out.")} ${L("אצלך במכשיר:", "On this device:")} ${s.psy.y}/${tot}.</div>`; }); }; };

R.lattn = el => { el.innerHTML = `<h2>${L("ספור את ההבהובים הזהובים", "Count the golden flashes")}</h2><p>${L("במשך עשר שניות קלפים יהבהבו בזהב. ספור בדיוק כמה פעמים.", "For ten seconds cards will flash gold. Count exactly how many times.")}</p><div class="attn">${Array.from({ length: 8 }, (_, i) => `<span class="dot" style="left:${6 + (i % 4) * 24}%;top:${i < 4 ? 18 : 132}px"></span>`).join("")}</div><div class="row"><button class="btn">${L("התחל", "Start")}</button></div><div data-o></div>`;
  const box = el.querySelector(".attn"), dots = [...el.querySelectorAll(".dot")], o = el.querySelector("[data-o]");
  el.querySelector("button").onclick = e => { e.target.hidden = true; let n = 0; box.style.background = "#7A190C";
    const iv = every(() => { const d = dots[Math.floor(Math.random() * 8)]; d.classList.add("f"); n++; later(() => d.classList.remove("f"), 260); }, 720);
    later(() => { clearInterval(iv); o.innerHTML = `<div class="row"><label>${L("כמה הבהובים ספרת?", "How many flashes did you count?")} <input type="number" min="0" max="40"></label><button class="btn" data-c>${L("בדוק", "Check")}</button></div>`;
      o.querySelector("[data-c]").onclick = () => { MA.labTried("lattn"); o.innerHTML = `<p>${L("היו", "There were")} <b><bdi>${n}</bdi></b>. ${L("התשובה שניתנה", "You answered")}: <bdi>${MA.esc(o.querySelector("input").value || "?")}</bdi>.</p><div class="note drill"><b>${L("ושאלה אחרת: שמת לב שצבע השולחן השתנה מירוק לאדום?", "A different question: did you notice the table turned from green to red?")}</b><br>${L("מי שעסוק בספירה כמעט אף פעם אינו מבחין בשינוי איטי ברקע. זה עיוורון קשב, וזה מה שקוסם מנצל כשהוא נותן לך משימה.", "People busy counting almost never notice a slow change in the background. That is inattentional blindness, and it is what a magician uses when giving you a task.")}</div><button class="btn sm">${L("שוב", "Again")}</button>`; o.querySelector("button").onclick = () => R.lattn(el); }; }, 10000); }; };

R.lchg = el => { const a = shuffle(fullDeck()).slice(0, 13), k = Math.floor(Math.random() * 12), A = a.slice(0, 12), B = A.map((c, i) => i === k ? a[12] : c); let ph = 0, t0 = Date.now(), over = false;
  el.innerHTML = `<h2>${L("איזה קלף משתנה?", "Which card is changing?")}</h2><p>${L("התצוגה מהבהבת בין שתי גרסאות. לחץ על הקלף שמתחלף.", "The display flickers between two versions. Press the card that changes.")}</p><div class="grid12"></div><div data-o></div>`;
  const g = el.querySelector(".grid12"), o = el.querySelector("[data-o]");
  const show = v => { g.classList.toggle("blank", !v); if (v) g.innerHTML = v.map((c, i) => `<button class="${c.red ? "red" : ""}" data-i="${i}">${c.v}${c.s}</button>`).join(""); };
  show(A); const iv = every(() => { if (over) return; ph = (ph + 1) % 4; show(ph === 0 ? A : ph === 2 ? B : null); }, 420);
  g.onclick = e => { const b = e.target.closest("[data-i]"); if (!b || over) return; if (+b.dataset.i === k) { over = true; clearInterval(iv); show(A); g.children[k].style.outline = "4px solid #D4381F"; MA.labTried("lchg");
      o.innerHTML = `<div class="big-reveal">${((Date.now() - t0) / 1000).toFixed(1)}s</div><p>${L("בלי ההבהוב הריק היית רואה את השינוי מיד. ההפרעה הקצרה מוחקת את אות התנועה שהעין מסתמכת עליו.", "Without the blank flicker you would see the change at once. The brief interruption wipes the motion signal the eye relies on.")}</p><button class="btn sm">${L("שוב", "Again")}</button>`; o.querySelector("button").onclick = () => R.lchg(el); }
    else o.innerHTML = `<p class="note">${L("לא זה. המשך לחפש.", "Not that one. Keep looking.")}</p>`; }; };

R.lgil = el => { const reds = shuffle(fullDeck().filter(c => c.red)), blacks = shuffle(fullDeck().filter(c => !c.red)), deck = Array.from({ length: 52 }, (_, i) => i % 2 ? blacks[i >> 1] : reds[i >> 1]);
  el.innerHTML = `<h2>${L("עקרון גילברת", "The Gilbreath principle")}</h2><p>${L("החפיסה מסודרת אדום, שחור, אדום, שחור. בחר כמה קלפים לחלק לערימה, וטרוף.", "The deck runs red, black, red, black. Choose how many cards to deal into a pile, then shuffle.")}</p><div class="row"><label>${L("קלפים לחלק:", "Cards to deal:")} <input type="range" min="8" max="44" value="24"> <b data-n>24</b></label><button class="btn">${L("חלק וטרוף", "Deal and riffle")}</button></div><div data-o><div class="tiles">${deck.map(c => mini(c, c.red ? "r" : "b")).join("")}</div></div>`;
  const rng = el.querySelector("input"), o = el.querySelector("[data-o]"); rng.oninput = () => el.querySelector("[data-n]").textContent = rng.value;
  el.querySelector("button").onclick = () => { const n = +rng.value, A = deck.slice(0, n).reverse(), B = deck.slice(n), out = []; let i = 0, j = 0;
    while (i < A.length || j < B.length) { const takeA = j >= B.length || (i < A.length && Math.random() < (A.length - i) / (A.length - i + B.length - j)); out.push(takeA ? A[i++] : B[j++]); }
    let ok = 0; const pairs = []; for (let p = 0; p < 52; p += 2) { const g = out[p].red !== out[p + 1].red; ok += g; pairs.push(`<span style="display:inline-flex;gap:2px;padding:3px;border:2px solid ${g ? "#2D6B57" : "#D4381F"};border-radius:7px">${mini(out[p], out[p].red ? "r" : "b")}${mini(out[p + 1], out[p + 1].red ? "r" : "b")}</span>`); }
    MA.labTried("lgil"); o.innerHTML = `<div class="tiles">${pairs.join("")}</div><div class="big-reveal">${ok}/26</div><p>${L("זוגות עם קלף אדום אחד וקלף שחור אחד, אחרי טריפה אקראית אמיתית. לחץ שוב לטריפה אחרת.", "Pairs holding one red and one black card, after a genuinely random riffle. Press again for a different shuffle.")}</p>`; }; };

R.lkru = el => { let deck = shuffle(fullDeck()), s = 4; const val = c => c.n > 10 ? 5 : c.n;
  const path = (d, st) => { const p = []; let i = st - 1; for (;;) { p.push(i); if (i + val(d[i]) >= 52) break; i += val(d[i]); } return p; };
  const draw = () => { const u = path(deck, s), m = path(deck, 1), same = u.at(-1) === m.at(-1);
    el.innerHTML = `<h2>${L("ספירת קרוסקל", "The Kruskal count")}</h2><p>${L("בחר מספר התחלה סודי. המסגרת האדומה היא השביל שלך, והירוקה היא השביל של הקוסם, שמתחיל תמיד מהקלף הראשון. תמונות שוות 5.", "Pick a secret starting number. The red outline is your path and the green is the magician's, who always starts from the first card. Court cards count 5.")}</p>
    <div class="row">${Array.from({ length: 10 }, (_, i) => `<button class="btn sm ${i + 1 === s ? "" : "brass"}" data-s="${i + 1}">${i + 1}</button>`).join("")}</div>
    <div class="tiles">${deck.map((c, i) => mini(c, (u.includes(i) ? "on " : "") + (m.includes(i) ? "on2" : ""))).join("")}</div>
    <p class="lead">${same ? L("שני השבילים הסתיימו על אותו קלף:", "Both paths ended on the same card:") : L("הפעם השבילים לא נפגשו. זה קורה בערך פעם בשבע.", "This time the paths did not meet. That happens about one time in seven.")} <b dir="ltr">${deck[u.at(-1)].v}${deck[u.at(-1)].s}</b></p>
    <div class="row"><button class="btn" data-new>${L("חפיסה חדשה", "New deck")}</button><button class="btn ghost" data-sim>${L("הרץ 1,000 חפיסות", "Run 1,000 decks")}</button></div><div data-o></div>`;
    el.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { s = +b.dataset.s; MA.labTried("lkru"); draw(); });
    el.querySelector("[data-new]").onclick = () => { deck = shuffle(fullDeck()); draw(); };
    el.querySelector("[data-sim]").onclick = () => { let hit = 0; for (let k = 0; k < 1000; k++) { const d = shuffle(fullDeck()), a = path(d, 1 + Math.floor(Math.random() * 10)), b = path(d, 1); hit += a.at(-1) === b.at(-1); }
      MA.labTried("lkru"); el.querySelector("[data-o]").innerHTML = `<div class="big-reveal">${(hit / 10).toFixed(1)}%</div><p>${L("מהחפיסות הסתיימו על אותו קלף.", "of decks ended on the same card.")}</p>`; }; };
  draw(); };

R.lfaro = el => { let n = 52, ord, cnt;
  const reset = () => { ord = Array.from({ length: n }, (_, i) => i); cnt = 0; };
  const faro = inn => { const h = n / 2, a = ord.slice(0, h), b = ord.slice(h), r = []; for (let i = 0; i < h; i++) inn ? r.push(b[i], a[i]) : r.push(a[i], b[i]); ord = r; cnt++; MA.labTried("lfaro"); };
  const draw = () => { const home = cnt > 0 && ord.every((v, i) => v === i);
    el.innerHTML = `<h2>${L("מכונת הפארו", "The faro machine")}</h2><div class="row"><label>${L("קלפים:", "Cards:")} <select>${[8, 16, 32, 52, 64].map(x => `<option ${x === n ? "selected" : ""}>${x}</option>`).join("")}</select></label>
    <button class="btn" data-f="0">${L("פארו חיצוני", "Out-faro")}</button><button class="btn brass" data-f="1">${L("פארו פנימי", "In-faro")}</button><button class="btn ghost" data-r>${L("אפס", "Reset")}</button></div>
    <p class="lead">${L("טריפות:", "Shuffles:")} <b>${cnt}</b> ${home ? "· " + L("החפיסה חזרה לסדרה המקורי", "the deck is back in its original order") : ""}</p>
    <div class="tiles" dir="ltr">${ord.map(v => `<span class="mini" style="min-width:34px;background:hsl(${Math.round(v / n * 150)} 55% ${home ? 78 : 70}%)">${v + 1}</span>`).join("")}</div>
    <p>${L("הצבע מראה את המקום המקורי של כל קלף. צפה איך הסדר מתפרק ונבנה מחדש.", "Colour shows each card's original position. Watch the order dissolve and rebuild.")}</p>`;
    el.querySelector("select").onchange = e => { n = +e.target.value; reset(); draw(); };
    el.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { faro(b.dataset.f === "1"); draw(); });
    el.querySelector("[data-r]").onclick = () => { reset(); draw(); }; };
  reset(); draw(); };

R.lstack = el => { const cyc = ["♣", "♥", "♠", "♦"]; let run = 0, best = 0;
  const card = (n, si) => ({ n, v: VA[n - 1], s: cyc[si], red: si % 2 === 1 }), nextOf = (n, si) => card((n + 2) % 13 + 1, (si + 1) % 4);
  const draw = msg => { const n = 1 + Math.floor(Math.random() * 13), si = Math.floor(Math.random() * 4), cur = card(n, si), ans = nextOf(n, si);
    const opts = shuffle([ans, card(ans.n, (si + 2) % 4), card((n + 3) % 13 + 1, (si + 1) % 4), card((n + 1) % 13 + 1, (si + 3) % 4)]);
    el.innerHTML = `<h2>${L("מה הקלף הבא?", "Which card is next?")}</h2><p>${L("הוסף 3 לערך. הסדרות במחזור: תלתן, לב, עלה, יהלום.", "Add 3 to the value. Suits cycle: clubs, hearts, spades, diamonds.")}</p><div class="big-reveal" dir="ltr" style="color:${cur.red ? "#D4381F" : "#1A140D"}">${cur.v}${cur.s}</div>
    <div class="row">${opts.map(o => `<button class="btn brass" dir="ltr" data-ok="${o.n === ans.n && o.s === ans.s ? 1 : 0}" style="color:${o.red ? "#9E2412" : "#1A140D"};font-size:1.3rem">${o.v}${o.s}</button>`).join("")}</div>
    <p>${msg || ""} ${L("רצף:", "Streak:")} <b>${run}</b> · ${L("שיא:", "Best:")} <b>${best}</b></p>`;
    el.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => { if (b.dataset.ok === "1") { run++; best = Math.max(best, run); if (run === 5) MA.labTried("lstack"); draw("✓"); } else { run = 0; draw(`${L("התשובה הייתה", "The answer was")} <b dir="ltr">${ans.v}${ans.s}</b>.`); } }); };
  draw(); };

/* ── Advanced labs ── */
MA.labs.push(
  { id: "lsq", ic: "▦", lesson: "h4", t: ["ריבוע קסם מיידי", "Instant magic square"], d: ["בחר מספר וקבל ריבוע שכל שורה, עמודה ואלכסון שלו מסתכמים בו. אחר כך תרגל בעצמך.", "Pick a number and get a square whose every row, column and diagonal totals it. Then drill it yourself."] },
  { id: "lday", ic: "ז׳", lesson: "h5", t: ["מאמן התאריכים", "The date trainer"], d: ["באיזה יום בשבוע חל התאריך? עם פירוק החישוב אחרי כל תשובה.", "Which weekday was this date? With the calculation broken down after each answer."] },
  { id: "lcube", ic: "∛", lesson: "h6", t: ["שורש שלישי בהרף עין", "Lightning cube roots"], d: ["מספר בן שש ספרות על המסך. מצא את השורש לפני השעון.", "A six-digit number on screen. Find the root before the clock."] },
  { id: "lmatrix", ic: "⊞", lesson: "g7", t: ["מטריצת הכפייה", "The forcing matrix"], d: ["הקף ארבעה מספרים כרצונך. הסכום נקבע מראש.", "Circle four numbers as you please. The total was fixed in advance."] }
);
const sqOf = N => [[N - 20, 1, 12, 7], [11, 8, N - 21, 2], [5, 10, 3, N - 18], [4, N - 19, 6, 9]];
const sqCss = `display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:320px;margin:14px 0;direction:ltr`;
R.lsq = el => { let N = 67, hl = "", quiz = false;
  const GROUPS = { r: [[0, 0], [0, 1], [0, 2], [0, 3]], c: [[0, 1], [1, 1], [2, 1], [3, 1]], d: [[0, 0], [1, 1], [2, 2], [3, 3]], k: [[0, 0], [0, 3], [3, 0], [3, 3]], m: [[1, 1], [1, 2], [2, 1], [2, 2]] };
  const draw = () => { const g = sqOf(N), on = (r, c) => (GROUPS[hl] || []).some(p => p[0] === r && p[1] === c), v = (r, c) => g[r][c] > 12;
    el.innerHTML = `<h2>${L("ריבוע קסם ל-", "Magic square for ")}${N}</h2><div class="row"><label>${L("מספר (34 עד 100):", "Number (34 to 100):")} <input type="number" min="34" max="100" value="${N}"></label><button class="btn" data-go>${L("בנה", "Build")}</button><button class="btn brass" data-q>${quiz ? L("הצג פתרון", "Show solution") : L("בחן אותי", "Test me")}</button></div>
    <div style="${sqCss}">${g.map((row, r) => row.map((x, c) => `<span class="mini ${on(r, c) ? "on" : ""}" style="height:58px;font-size:1.35rem;${v(r, c) ? "background:#F4C7BD" : ""}">${quiz && v(r, c) ? "?" : x}</span>`).join("")).join("")}</div>
    <div class="row">${[["r", L("שורה", "Row")], ["c", L("עמודה", "Column")], ["d", L("אלכסון", "Diagonal")], ["k", L("פינות", "Corners")], ["m", L("מרכז", "Centre")]].map(b => `<button class="btn sm ghost" data-h="${b[0]}">${b[1]}</button>`).join("")}</div>
    <p>${hl ? `${L("הסכום של המשבצות המסומנות:", "The marked cells total:")} <b>${GROUPS[hl].reduce((a, p) => a + g[p[0]][p[1]], 0)}</b>` : L("המשבצות האדמדמות הן הארבע שתלויות במספר: N-20, N-21, N-18, N-19. כל השאר קבועות.", "The tinted cells are the four that depend on the number: N-20, N-21, N-18, N-19. All the rest are fixed.")}</p>`;
    el.querySelector("[data-go]").onclick = () => { const x = +el.querySelector("input").value; if (x >= 34 && x <= 100) { N = x; hl = ""; MA.labTried("lsq"); } draw(); };
    el.querySelector("[data-q]").onclick = () => { quiz = !quiz; if (quiz) { N = 34 + Math.floor(Math.random() * 67); hl = ""; } draw(); };
    el.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { hl = b.dataset.h; draw(); }); };
  draw(); };

const MC = [0, 3, 3, 6, 1, 4, 6, 2, 5, 0, 3, 5];
const DAYS = [["ראשון", "Sunday"], ["שני", "Monday"], ["שלישי", "Tuesday"], ["רביעי", "Wednesday"], ["חמישי", "Thursday"], ["שישי", "Friday"], ["שבת", "Saturday"]];
const MONTHS = [["ינואר", "January"], ["פברואר", "February"], ["מרץ", "March"], ["אפריל", "April"], ["מאי", "May"], ["יוני", "June"], ["יולי", "July"], ["אוגוסט", "August"], ["ספטמבר", "September"], ["אוקטובר", "October"], ["נובמבר", "November"], ["דצמבר", "December"]];
R.lday = el => { let run = 0, best = 0;
  const draw = msg => { const y = 1930 + Math.floor(Math.random() * 100), m = Math.floor(Math.random() * 12), d = 1 + Math.floor(Math.random() * 28), ans = new Date(y, m, d).getDay();
    const yy = y % 100, yc = (yy + Math.floor(yy / 4)) % 7, cc = y >= 2000 ? 6 : 0, leap = (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0)) && m < 2;
    const work = `${d} + ${MC[m]} + ${yc} + ${cc}${leap ? " − 1" : ""} = ${d + MC[m] + yc + cc - (leap ? 1 : 0)} → ${(d + MC[m] + yc + cc - (leap ? 1 : 0)) % 7}`;
    el.innerHTML = `<h2>${L("באיזה יום בשבוע?", "Which day of the week?")}</h2><div class="big-reveal">${d} ${tx(MONTHS[m])} ${y}</div>
    <div class="row">${DAYS.map((x, i) => `<button class="btn brass sm" data-d="${i}">${tx(x)}</button>`).join("")}</div>
    <div>${msg || ""}</div><p>${L("רצף:", "Streak:")} <b>${run}</b> · ${L("שיא:", "Best:")} <b>${best}</b></p>
    <p class="mute" style="font-size:.9rem">${L("יום + קוד חודש + קוד שנה + קוד מאה, שארית בחלוקה לשבע. 0 הוא ראשון.", "Day + month code + year code + century code, remainder by seven. 0 is Sunday.")}</p>`;
    el.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const ok = +b.dataset.d === ans; run = ok ? run + 1 : 0; best = Math.max(best, run); if (run === 3) MA.labTried("lday");
      draw(`<div class="note ${ok ? "good" : ""}">${ok ? "✓" : L("לא.", "No.")} ${d} ${tx(MONTHS[m])} ${y}: <b>${L("יום ", "")}${tx(DAYS[ans])}</b>. <span dir="ltr">${work}</span></div>`); }); };
  draw(); };

R.lcube = el => { let run = 0, best = 0;
  const draw = msg => { const n = 11 + Math.floor(Math.random() * 89), cube = n ** 3, t0 = Date.now();
    el.innerHTML = `<h2>${L("מה השורש השלישי?", "What is the cube root?")}</h2><div class="big-reveal" dir="ltr">${cube.toLocaleString("en-US")}</div>
    <form class="row"><input type="number" min="10" max="99" aria-label="root" autofocus><button class="btn">${L("בדוק", "Check")}</button></form><div>${msg || ""}</div>
    <p>${L("רצף:", "Streak:")} <b>${run}</b> · ${L("שיא:", "Best:")} <b>${best}</b></p><p class="mute" style="font-size:.9rem">${L("אחדות: לפי הספרה האחרונה (2↔8, 3↔7). עשרות: החזקה הגדולה ביותר שאינה עולה על האלפים, מתוך 1, 8, 27, 64, 125, 216, 343, 512, 729.", "Units: from the last digit (2↔8, 3↔7). Tens: the largest cube not above the thousands, from 1, 8, 27, 64, 125, 216, 343, 512, 729.")}</p>`;
    el.querySelector("form").onsubmit = e => { e.preventDefault(); e.stopPropagation(); const ok = +el.querySelector("input").value === n, s = ((Date.now() - t0) / 1000).toFixed(1); run = ok ? run + 1 : 0; best = Math.max(best, run); if (run === 3) MA.labTried("lcube");
      draw(`<div class="note ${ok ? "good" : ""}">${ok ? `✓ ${s}s` : `${L("התשובה:", "The answer:")} <b>${n}</b>`}</div>`); }; };
  draw(); };

R.lmatrix = el => { let T = 38, rows, cols, pick, dead;
  const build = () => { const parts = []; let left = T; for (let i = 0; i < 7; i++) { const mx = Math.max(1, Math.floor(left / (8 - i) * 1.6)), v = 1 + Math.floor(Math.random() * Math.min(mx, left - (7 - i))); parts.push(v); left -= v; } parts.push(left); const s = shuffle(parts); rows = s.slice(0, 4); cols = s.slice(4); pick = []; dead = new Set(); };
  const draw = () => { const sum = pick.reduce((a, p) => a + rows[p[0]] + cols[p[1]], 0);
    el.innerHTML = `<h2>${L("הקף ארבעה מספרים", "Circle four numbers")}</h2><div class="row"><label>${L("סכום הכפייה (20 עד 99):", "Force total (20 to 99):")} <input type="number" min="20" max="99" value="${T}"></label><button class="btn" data-go>${L("טבלה חדשה", "New grid")}</button></div>
    <p>${L("לחץ על מספר כלשהו. השורה והעמודה שלו יימחקו. חזור עד שיש ארבעה.", "Press any number. Its row and column are crossed out. Repeat until there are four.")}</p>
    <div style="${sqCss}">${rows.map((r, i) => cols.map((c, j) => { const pk = pick.some(p => p[0] === i && p[1] === j), dd = !pk && (dead.has("r" + i) || dead.has("c" + j));
      return `<button class="mini ${pk ? "on" : ""}" data-c="${i},${j}" ${dd || pk ? "disabled" : ""} style="height:58px;font-size:1.3rem;${dd ? "opacity:.28;text-decoration:line-through" : ""}">${r + c}</button>`; }).join("")).join("")}</div>
    ${pick.length === 4 ? `<div class="big-reveal">${sum}</div><p>${L("תמיד. כל משבצת היא סכום של מספר שורה ומספר עמודה נסתרים, ובחירה של אחד מכל שורה ועמודה אוספת את כל השמונה:", "Always. Each cell is the sum of a hidden row number and column number, and picking one per row and column gathers all eight:")}</p><p dir="ltr" style="text-align:center;font-weight:700">${[...rows, ...cols].join(" + ")} = ${T}</p>` : `<p>${L("נבחרו:", "Chosen:")} ${pick.length}/4</p>`}`;
    el.querySelector("[data-go]").onclick = () => { const x = +el.querySelector("input").value; if (x >= 20 && x <= 99) T = x; build(); draw(); };
    el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const [i, j] = b.dataset.c.split(",").map(Number); pick.push([i, j]); dead.add("r" + i); dead.add("c" + j); if (pick.length === 4) MA.labTried("lmatrix"); draw(); }); };
  build(); draw(); };

MA.labs.push({ id: "lana", ic: "♈", lesson: "q2", t: ["האתר מגלה את המזל שלך", "The site divines your star sign"], d: ["חשוב על המזל שלך וענה כן או לא על כמה אותיות. זו האנגרמה המתקדמת בפעולה.", "Think of your star sign and answer yes or no to a few letters. This is the progressive anagram at work."] });
const ANA = { en: ["I", ["A", "Leo", ["C", "Taurus", "Cancer"]], ["R", ["C", "Gemini", "Pisces"], ["A", ["C", "Virgo", "Scorpio"], ["S", ["B", "Capricorn", "Libra"], ["U", "Aries", ["G", "Aquarius", "Sagittarius"]]]]]],
  he: ["י", ["ר", ["ה", "קשת", ["ב", "טלה", "בתולה"]], ["ב", ["ו", "סרטן", "שור"], "עקרב"]], ["א", ["ג", "דלי", ["ם", "גדי", "דגים"]], ["ם", "אריה", ["ו", "מאזניים", "תאומים"]]]] };
R.lana = el => { const he = MA.st.lang === "he", list = he ? "טלה, שור, תאומים, סרטן, אריה, בתולה, מאזניים, עקרב, קשת, גדי, דלי, דגים" : "Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces"; let node, path;
  const draw = () => { if (typeof node === "string") { MA.labTried("lana"); el.innerHTML = `<h2>${L("המזל שלך", "Your sign")}</h2><div class="big-reveal">${node}</div><p>${L("האותיות ששאלתי:", "The letters I asked:")} <b dir="ltr">${path.join(" · ")}</b>. ${L("ה\"לא\" שלך הוא שגילה לי את התשובה. על במה, אלה אינן שאלות אלא הצהרות: \"אני רואה י'\".", "Your \"no\" is what gave me the answer. On stage these are not questions but statements: \"I see an I\".")}</p><button class="btn">${L("שוב", "Again")}</button>`; el.querySelector("button").onclick = start; return; }
    el.innerHTML = `<h2>${L("חשוב על המזל שלך", "Think of your star sign")}</h2><p class="mute">${L("לפי הכתיב הזה:", "Spelled like this:")} ${list}</p><p class="lead">${L("האם יש במילה את האות", "Does the word contain the letter")}</p><div class="big-reveal" dir="ltr">${node[0]}</div><div class="row"><button class="btn" data-a="2">${L("כן", "Yes")}</button><button class="btn brass" data-a="1">${L("לא", "No")}</button></div>`;
    el.querySelectorAll("[data-a]").forEach(b => b.onclick = () => { path.push(node[0] + (b.dataset.a === "2" ? "✓" : "✗")); node = node[+b.dataset.a]; draw(); }); };
  const start = () => { node = ANA[he ? "he" : "en"]; path = []; draw(); }; start(); };

MA.runLab = (el, id) => { timers.forEach(x => { clearTimeout(x); clearInterval(x); }); timers = []; (R[id] || (() => {}))(el); };
})();
