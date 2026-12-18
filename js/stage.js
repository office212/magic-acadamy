/* Magic Academy — animated card demonstrations and stage diagrams. */
(() => {
const tx = p => MA.tx(p), esc = s => MA.esc(s);
/* Each element: [label, red?]. Each frame: caption + positions {id: [left %, top px, flags, z, rotation]}.
   flags: d = face down, b = block of cards, h = highlighted, x = hidden */
const D = {
key: { els: { B: ["", 0], A: ["", 0], K: ["7♠", 0], S: ["Q♥", 1] }, fr: [
  [["הצץ בקלף התחתון של החפיסה. זה קלף המפתח: שבע עלה.", "Glimpse the bottom card of the deck. This is the key card: the seven of spades."], { B: [40, 112, "db", 1], A: [40, 98, "db", 2], K: [50, 130, "h", 0], S: [80, 40, "x", 5] }],
  [["הצופה בוחר קלף וזוכר אותו: מלכה לב.", "The spectator takes a card and remembers it: the queen of hearts."], { B: [40, 112, "db", 1], A: [40, 98, "db", 2], K: [40, 116, "d", 0], S: [76, 50, "h", 5] }],
  [["הוא מניח אותו על ראש החפיסה.", "They place it on top of the deck."], { B: [40, 112, "db", 1], A: [40, 98, "db", 2], K: [40, 116, "d", 0], S: [40, 90, "dh", 5] }],
  [["הוא חותך: החצי העליון, עם הקלף שלו, זז הצידה.", "They cut: the top half, with their card on it, moves aside."], { B: [26, 112, "db", 1], A: [62, 104, "db", 2], K: [26, 116, "d", 0], S: [62, 96, "dh", 5] }],
  [["החצי התחתון מונח מעליו. קלף המפתח נוחת ישירות על הקלף הנבחר.", "The bottom half goes on top. The key card lands directly on the selection."], { B: [62, 74, "db", 7], A: [62, 104, "db", 2], K: [62, 86, "dh", 6], S: [62, 96, "dh", 5] }],
  [["פרוס את הקלפים: הקלף שמתחת לשבע עלה הוא הקלף של הצופה.", "Spread the cards: the card beneath the seven of spades is the spectator's."], { B: [14, 112, "db", 1], A: [84, 112, "db", 2], K: [40, 80, "h", 6], S: [54, 80, "h", 7] }]
] },
cross: { els: { B: ["", 0], T: ["", 0], F: ["A♥", 1] }, fr: [
  [["קלף הכפייה, אס לב, נמצא בראש החפיסה.", "The force card, the ace of hearts, is on top of the deck."], { B: [40, 112, "db", 1], T: [40, 98, "db", 2], F: [40, 70, "h", 3] }],
  [["הצופה חותך את החצי העליון ומניח אותו בצד.", "The spectator cuts off the top half and sets it aside."], { B: [26, 112, "db", 1], T: [64, 112, "db", 2], F: [64, 104, "dh", 3] }],
  [["אתה מניח את החצי התחתון במאונך עליו, כדי לסמן את החיתוך.", "You lay the bottom half crosswise on it, to mark the cut."], { B: [64, 92, "db", 5, 90], T: [64, 112, "db", 2], F: [64, 104, "d", 3] }],
  [["עכשיו דבר עשר שניות על משהו אחר. הקהל שוכח איזה חצי היה איפה.", "Now talk for ten seconds about something else. The audience forgets which half was where."], { B: [64, 92, "db", 5, 90], T: [64, 112, "db", 2], F: [64, 104, "d", 3] }],
  [["הרם את החצי העליון והצבע על הקלף שמתחתיו.", "Lift the upper half and point to the card beneath it."], { B: [28, 70, "db", 5, 90], T: [64, 112, "db", 2], F: [64, 104, "dh", 3] }],
  [["הקלף שחתכת אליו: אס לב. זה היה הקלף העליון מההתחלה.", "The card you cut to: the ace of hearts. It was the top card all along."], { B: [28, 70, "db", 5, 90], T: [64, 112, "db", 2], F: [64, 60, "h", 6] }]
] },
double: { els: { D: ["", 0], C2: ["K♦", 1], C1: ["4♣", 0] }, fr: [
  [["הכנה: ברייק בזרת מתחת לשני הקלפים העליונים.", "Get-ready: a little-finger break under the top two cards."], { D: [44, 114, "db", 1], C2: [44, 104, "d", 2], C1: [44, 98, "d", 3] }],
  [["הפוך את שני הקלפים כאחד. הקהל רואה מלך יהלום, שהוא הקלף השני.", "Turn the two cards as one. The audience sees the king of diamonds, which is the second card."], { D: [44, 114, "db", 1], C2: [47, 92, "h", 4], C1: [47, 92, "d", 2] }],
  [["הפוך את הצמד בחזרה עם הגב למעלה.", "Turn the pair face down again."], { D: [44, 114, "db", 1], C2: [44, 104, "d", 2], C1: [44, 98, "d", 3] }],
  [["קח את הקלף העליון, קלף בודד, והנח אותו על השולחן. הקהל בטוח שזה המלך.", "Deal the top card, a single card, onto the table. The audience is sure it is the king."], { D: [44, 114, "db", 1], C2: [44, 104, "d", 2], C1: [74, 108, "dh", 3] }],
  [["חשוף: המלך הפך לארבע תלתן.", "Reveal: the king has become the four of clubs."], { D: [44, 114, "db", 1], C2: [44, 104, "d", 2], C1: [74, 108, "h", 3] }]
] },
elmsley: { els: { d: ["4", 0], c: ["3", 1], b: ["2", 0], a: ["1", 0] }, fr: [
  [["ארבעה קלפים ביד ימין. המטרה: להסתיר את קלף מספר 3.", "Four cards in the right hand. The aim: to hide card number 3."], { a: [28, 70, "", 4], b: [29, 78, "", 3], c: [30, 86, "h", 2], d: [31, 94, "", 1] }],
  [["\"אחת\": האגודל השמאלי מושך את הקלף העליון.", "\"One\": the left thumb draws off the top card."], { a: [64, 90, "", 1], b: [29, 78, "", 3], c: [30, 86, "h", 2], d: [31, 94, "", 1] }],
  [["\"שתיים\": קלף 1 חוזר אל מתחת לחבילה, וקלפים 2 ו-3 נלקחים יחד כקלף אחד.", "\"Two\": card 1 goes back under the packet, and cards 2 and 3 are taken together as one."], { a: [32, 102, "", 0], b: [64, 82, "", 3], c: [64, 86, "h", 2], d: [31, 94, "", 1] }],
  [["\"שלוש\": קלף 4.", "\"Three\": card 4."], { a: [32, 102, "", 0], b: [64, 82, "", 3], c: [64, 86, "h", 2], d: [65, 74, "", 4] }],
  [["\"ארבע\": קלף 1 שוב. הקהל ראה ארבעה קלפים, וקלף 3 נשאר מוסתר בתחתית.", "\"Four\": card 1 again. The audience saw four cards, and card 3 stayed hidden at the bottom."], { a: [66, 66, "", 5], b: [64, 82, "", 3], c: [64, 86, "h", 2], d: [65, 74, "", 4] }]
] }
};

MA.demo = (el, key) => { const d = D[key]; if (!d) return; let i = 0;
  el.innerHTML = `<div class="felt">${Object.entries(d.els).map(([id, e]) => `<div class="pc ${e[1] ? "red" : ""}" data-e="${id}">${esc(e[0])}</div>`).join("")}</div>
    <p class="capn" aria-live="polite"></p><div class="ctl"><button class="btn sm brass" data-p>${MA.t("prev")}</button><button class="btn sm" data-n>${MA.t("next")}</button><span class="dots"></span></div>`;
  const apply = () => { const [cap, pos] = d.fr[i];
    for (const [id, p] of Object.entries(pos)) { const c = el.querySelector(`[data-e="${id}"]`), f = p[2] || "";
      c.style.left = `calc(${p[0]}% - 31px)`; c.style.top = p[1] - 30 + "px"; c.style.zIndex = p[3] || 0; c.style.transform = `rotate(${p[4] || 0}deg)`; c.style.opacity = f.includes("x") ? 0 : 1;
      c.classList.toggle("dn", f.includes("d")); c.classList.toggle("blk", f.includes("b")); c.classList.toggle("hl", f.includes("h")); }
    el.querySelector(".capn").textContent = tx(cap); el.querySelector(".dots").textContent = `${i + 1} / ${d.fr.length}`;
    el.querySelector("[data-n]").textContent = i === d.fr.length - 1 ? MA.t("again") : MA.t("next"); el.querySelector("[data-p]").disabled = i === 0; };
  el.querySelector("[data-n]").onclick = () => { i = i === d.fr.length - 1 ? 0 : i + 1; apply(); };
  el.querySelector("[data-p]").onclick = () => { if (i) i--; apply(); };
  apply(); };

const T = (x, y, p, o = "") => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Heebo,sans-serif" font-size="24" font-weight="700" fill="#EFE3C4" ${o}>${esc(tx(p))}</text>`;
const G = {
pepper: () => `<svg viewBox="0 0 720 400" role="img" aria-label="Pepper's ghost">
  <rect x="300" y="60" width="380" height="170" fill="#174838" stroke="#C9A04A"/>${T(560, 90, ["הבמה", "Stage"])}
  <rect x="300" y="250" width="240" height="130" fill="#07130F" stroke="#C9A04A"/>${T(420, 372, ["חדר חשוך", "Dark room"])}
  <line x1="320" y1="232" x2="480" y2="72" stroke="#BFE9F2" stroke-width="5"/>${T(330, 50, ["זכוכית ב-45°", "Glass at 45°"], 'fill="#BFE9F2"')}
  <circle cx="400" cy="300" r="16" fill="#EFE3C4"/><rect x="388" y="316" width="24" height="34" fill="#EFE3C4"/>${T(350, 285, ["שחקן", "Actor"])}
  <circle cx="500" cy="270" r="9" fill="#E6C77A"/><path d="M491 270l-70 22M491 270l-64 40" stroke="#E6C77A" stroke-dasharray="4 4"/>
  <g opacity=".45"><circle cx="560" cy="150" r="16" fill="#EFE3C4"/><rect x="548" y="166" width="24" height="34" fill="#EFE3C4"/></g>${T(610, 215, ["הרוח", "The ghost"])}
  <circle cx="70" cy="150" r="14" fill="none" stroke="#EFE3C4" stroke-width="3"/><circle cx="74" cy="150" r="5" fill="#EFE3C4"/>${T(70, 190, ["הצופה", "Spectator"])}
  <path d="M400 300L400 152L90 150" fill="none" stroke="#D4381F" stroke-width="3"/><path d="M400 152L544 152" stroke="#D4381F" stroke-width="2" stroke-dasharray="6 5"/>
</svg><p class="cap">${esc(tx(["הקו האדום: האור מהשחקן המואר עולה אל הזכוכית ומשתקף אל עין הצופה, שרואה את הדמות כאילו היא עומדת על הבמה.", "The red line: light from the lit actor rises to the glass and reflects to the spectator's eye, which sees the figure as if standing on the stage."]))}</p>`,
sphinx: () => `<svg viewBox="0 0 720 420" role="img" aria-label="Sphinx illusion, top view">
  <path d="M140 330V50H580V330" fill="none" stroke="#C9A04A" stroke-width="8"/>${T(360, 36, ["קיר אחורי", "Back wall"])}${T(70, 200, ["קיר צד", "Side"])}${T(650, 200, ["קיר צד", "Side"])}
  <path d="M360 270L270 180M360 270L450 180" stroke="#BFE9F2" stroke-width="6"/>${T(240, 260, ["מראה", "Mirror"], 'fill="#BFE9F2"')}${T(480, 260, ["מראה", "Mirror"], 'fill="#BFE9F2"')}
  <circle cx="360" cy="270" r="8" fill="#EFE3C4"/><circle cx="270" cy="180" r="8" fill="#EFE3C4"/><circle cx="450" cy="180" r="8" fill="#EFE3C4"/>
  <circle cx="360" cy="200" r="22" fill="#D4381F"/>${T(360, 150, ["שחקן מוסתר", "Hidden actor"])}
  <circle cx="300" cy="395" r="13" fill="none" stroke="#EFE3C4" stroke-width="3"/>${T(390, 402, ["הצופה", "Spectator"])}
  <path d="M300 382L315 225L144 150" fill="none" stroke="#D4381F" stroke-width="3"/>
</svg><p class="cap">${esc(tx(["מבט מלמעלה. הקו האדום: מבטו של הצופה פוגע במראה ומוחזר אל קיר הצד. הוא חושב שהוא רואה את הקיר האחורי דרך רגלי השולחן.", "Top view. The red line: the spectator's gaze hits the mirror and is returned to the side wall. They believe they see the back wall through the table legs."]))}</p>`
};
MA.diagram = (el, key) => { if (G[key]) el.innerHTML = G[key](); };
})();
