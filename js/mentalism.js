/* Magic Academy — interactive mentalism demonstrations.
   Self-contained walkthroughs that teach the hard-to-picture principles with no external video. */
(() => {
const tx = p => MA.tx(p), esc = s => MA.esc(s), L = (he, en) => tx([he, en]);
const R = {};

/* Generic step-through stage (prev / next / replay). frames: [{v: html, c: [he,en]}] */
function stepper(el, frames) {
  let i = 0;
  el.innerHTML = `<div class="ista"></div><p class="capn" aria-live="polite"></p><div class="ctl"><button class="btn sm brass" data-p>${MA.t("prev")}</button><button class="btn sm" data-n>${MA.t("next")}</button><span class="dots"></span></div>`;
  const stage = el.querySelector(".ista"), cap = el.querySelector(".capn"), dots = el.querySelector(".dots");
  const draw = () => { stage.innerHTML = frames[i].v; cap.textContent = tx(frames[i].c); dots.textContent = `${i + 1} / ${frames.length}`;
    el.querySelector("[data-p]").disabled = i === 0; el.querySelector("[data-n]").textContent = i === frames.length - 1 ? MA.t("again") : MA.t("next"); };
  el.querySelector("[data-n]").onclick = () => { i = i === frames.length - 1 ? 0 : i + 1; draw(); };
  el.querySelector("[data-p]").onclick = () => { if (i) i--; draw(); };
  draw();
}

/* ── Equivoque: the branching that always lands on the key ── */
R.equivoque = el => {
  const objs = [["🔑", L("מפתח", "key")], ["🪙", L("מטבע", "coin")], ["💍", L("טבעת", "ring")]], target = 0;
  let live, log;
  const reset = () => { live = [0, 1, 2]; log = []; };
  const draw = () => {
    const done = live.length === 1;
    el.innerHTML = `<p class="eqlead">${L("אתה הצופה. הקוסם ניבא שתישאר עם המפתח 🔑. נסה להתחמק: הצבע על חפץ.", "You are the spectator. The magician predicted you would end on the key 🔑. Try to escape: point to an object.")}</p>
    <div class="eqrow">${live.map(j => `<button class="eqo" data-j="${j}" ${done ? "disabled" : ""}>${objs[j][0]}<span>${objs[j][1]}</span></button>`).join("")}</div>
    <div class="eqlog">${log.map(l => `<div>${esc(l)}</div>`).join("")}</div>
    ${done ? `<div class="eqwin">${objs[live[0]][0]} ${objs[live[0]][1]}</div><p>${L("תמיד המפתח. הסוד: המילה \"הצבע\" חסרת משמעות קבועה. הקוסם מחליט בכל פעם אם \"הצבעת כדי להשתמש\" או \"הצבעת כדי להסיר\".", "Always the key. The secret: the word \"point\" has no fixed meaning. The magician decides each time whether you \"pointed to use\" or \"pointed to remove\".")}</p><button class="btn sm brass" data-r>${L("שוב", "Again")}</button>` : ""}`;
    el.querySelectorAll(".eqo").forEach(b => b.onclick = () => pick(+b.dataset.j));
    const r = el.querySelector("[data-r]"); if (r) r.onclick = () => { reset(); draw(); };
  };
  const pick = j => {
    const nm = objs[j][1];
    if (j === target) { log.push(L(`הצבעת על המפתח → "מצוין, בזה נשתמש."`, `You pointed to the key → "great, that is the one we use."`)); live = [target]; }
    else if (live.length === 3) { log.push(L(`הצבעת על ${nm} → "נסיר את זה."`, `You pointed to ${nm} → "we remove that."`)); live = live.filter(x => x !== j); }
    else { log.push(L(`הצבעת על ${nm} → "נסיר את זה, ונשאר עם..."`, `You pointed to ${nm} → "we remove that, leaving..."`)); live = [target]; }
    draw();
  };
  reset(); draw();
};

/* ── One-ahead: the shift that makes three predictions ── */
R.oneahead = () => {};
const slip = (txt, sub, hot) => `<div class="slip ${hot ? "hot" : ""}">${txt ? `<b>${esc(txt)}</b>` : `<i>${L("ריק", "blank")}</i>`}${sub ? `<small>${esc(sub)}</small>` : ""}</div>`;
R.oneahead = el => stepper(el, [
  { v: `<div class="bowl"><div class="force">🂷 7♥</div><p>${L("הקלף שייכפה בסוף, וידוע לך מראש", "the card to be forced at the end, known to you now")}</p></div>`,
    c: ["לפני הכול: אתה כבר יודע שהפריט השלישי יהיה שבע לב, כי אתה תכפה אותו.", "Before anything: you already know the third item will be the 7♥, because you will force it."] },
  { v: `<div class="slips">${slip("7♥", L("כאילו: הצבע", "supposedly: the colour"), 1)}${slip("")}${slip("")}</div><div class="say">${L("צופה א׳: \"כחול\"", "Spectator A: \"Blue\"")}</div>`,
    c: ["שואל צבע. כותב על הפתק הראשון את הקלף הכפוי (7♥), אבל הקהל חושב שזה ניבוי הצבע. רק אז הוא אומר \"כחול\".", "Ask for a colour. On slip 1 you write the forced card (7♥), but the audience thinks it is a colour prediction. Only then do they say \"Blue\"."] },
  { v: `<div class="slips">${slip("7♥", "", 0)}${slip("כחול", L("כאילו: העיר", "supposedly: the city"), 1)}${slip("")}</div><div class="say">${L("צופה ב׳: \"פריז\"", "Spectator B: \"Paris\"")}</div>`,
    c: ["שואל עיר. כותב על הפתק השני את הצבע שכבר נאמר, \"כחול\". אתה תמיד כותב את התשובה הקודמת.", "Ask for a city. On slip 2 you write the colour already said, \"Blue\". You always write the previous answer."] },
  { v: `<div class="slips">${slip("7♥", "", 0)}${slip("כחול", "", 0)}${slip("פריז", L("כאילו: הקלף", "supposedly: the card"), 1)}</div><div class="say">${L("אתה כופה: 7♥", "You force: 7♥")}</div>`,
    c: ["כופה את הקלף (7♥) על צופה ג׳. כותב על הפתק השלישי את העיר, \"פריז\".", "Force the card (7♥) on spectator C. On slip 3 you write the city, \"Paris\"."] },
  { v: `<div class="slips">${slip("כחול", "✓ A", 1)}${slip("פריז", "✓ B", 1)}${slip("7♥", "✓ C", 1)}</div>`,
    c: ["פותחים ומערבבים: כחול, פריז, שבע לב. שלושתם נכונים. כל ניבוי נכתב אחרי שהתשובה כבר נודעה.", "Open and mix: Blue, Paris, 7♥. All three correct. Each prediction was written after its answer was already known."] }
]);

/* ── The centre tear: the fold that brings the writing to one corner ── */
const sq = inner => `<svg viewBox="0 0 260 220" class="tsvg">${inner}</svg>`;
const paper = (x, y, w, h, o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#F3E8C6" stroke="#8a7647" stroke-width="2" ${o}/>`;
const fold = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b9a775" stroke-width="2" stroke-dasharray="5 4"/>`;
const words = (x, y) => `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="#D4381F" stroke-width="2"/><text x="${x}" y="${y - 3}" text-anchor="middle" font-family="Heebo" font-size="11" fill="#1A140D">שם</text><text x="${x}" y="${y + 11}" text-anchor="middle" font-family="Heebo" font-size="9" fill="#9E2412">name</text>`;
R.centertear = el => stepper(el, [
  { v: sq(paper(50, 20, 160, 180) + words(130, 110) + `<text x="130" y="212" text-anchor="middle" font-size="12" fill="#C8D6CD">8 × 8 cm</text>`),
    c: ["הצופה כותב את המחשבה במרכז הפתק, בתוך העיגול שציירת מראש.", "The spectator writes the thought at the centre of the slip, inside the circle you drew beforehand."] },
  { v: sq(paper(50, 110, 160, 90) + fold(50, 110, 210, 110) + `<path d="M50 110 h160 v-6 h-160 z" fill="#ddcd9f"/>` + words(130, 155)),
    c: ["קפל לשניים מלמטה למעלה. המרכז, עם הכתב, יורד אל אמצע הקצה התחתון.", "Fold in half, bottom to top. The centre, with the writing, moves to the middle of the bottom edge."] },
  { v: sq(paper(130, 110, 80, 90) + fold(130, 110, 130, 200) + `<path d="M130 110 v90 h6 v-90 z" fill="#ddcd9f"/>` + `<circle cx="140" cy="190" r="16" fill="none" stroke="#D4381F" stroke-width="2.5"/>`),
    c: ["קפל שוב לשניים מימין לשמאל. כל הכתב נמצא עכשיו בפינה אחת בלבד, הפינה שבה נפגשים שני הקיפולים.", "Fold in half again, right to left. All the writing now sits in one corner only, the corner where the two folds meet."] },
  { v: sq(paper(130, 110, 80, 90) + `<path d="M130 180 h20 v20 h-20 z" fill="#F4C7BD" stroke="#D4381F" stroke-width="2.5"/>` + `<text x="110" y="100" font-size="12" fill="#C8D6CD">↙</text>`),
    c: ["הפינה הזו (באדום) היא כל המידע. אתה אוחז בה מתחת לאגודל כשאתה קורע.", "That corner (in red) holds all the information. You hold it under your thumb as you tear."] },
  { v: sq(`<path d="M60 40 h50 v60 h-50 z" fill="#F3E8C6" stroke="#8a7647" transform="rotate(-12 85 70)"/><path d="M150 50 h55 v55 h-55 z" fill="#F3E8C6" stroke="#8a7647" transform="rotate(10 177 77)"/><path d="M70 140 h55 v55 h-55 z" fill="#F3E8C6" stroke="#8a7647" transform="rotate(8 97 167)"/><path d="M175 150 h26 v26 h-26 z" fill="#F4C7BD" stroke="#D4381F" stroke-width="2.5"/><text x="188" y="200" text-anchor="middle" font-size="11" fill="#9E2412">👍</text>`),
    c: ["קרע לחתיכות. את החתיכות השלמות אתה נותן לצופה לשרוף; את פינת המרכז אתה גונב ביד, ומציץ בה כשכל העיניים על האש.", "Tear to pieces. The whole pieces you give the spectator to burn; the centre corner you steal in your hand, and read while all eyes are on the fire."] }
]);

/* ── Dual reality: two experiences of one sentence ── */
R.dualreality = el => stepper(el, [
  { v: `<div class="dr"><div class="drc aud"><h4>${L("מה הקהל שומע", "What the audience hears")}</h4><p>${L("\"חשוב על חיה.\"", "\"Think of an animal.\"")}</p></div><div class="drc vol"><h4>${L("מה המתנדב קורא בכרטיס", "What the volunteer reads on a card")}</h4><p>${L("\"חשוב על החיה הראשונה שמתחילה באות שעל הכרטיס.\"", "\"Think of the first animal starting with the letter on this card.\"")}</p></div></div>`,
    c: ["הוראה אחת, שתי מציאויות. הקהל שומע בקשה חופשית; המתנדב מקבל בחשאי כפייה.", "One instruction, two realities. The audience hears a free request; the volunteer is secretly given a force."] },
  { v: `<div class="dr"><div class="drc aud"><p>${L("\"הוא חשב על חיה חופשית לגמרי.\"", "\"They thought of a completely free animal.\"")}</p></div><div class="drc vol"><p>${L("האות היתה F. המתנדב חשב על Fox. גם הוא לא יודע איך ידעת.", "The letter was F. The volunteer thought of Fox. Even they do not know how you knew.")}</p></div></div>`,
    c: ["אתה כבר יודע את האות שכפית, ולכן את החיה הסבירה. הקהל זוכר \"חיה חופשית\".", "You already know the letter you forced, so the likely animal. The audience remembers \"a free animal\"."] },
  { v: `<div class="dr one"><p>${L("הכלל: כל משפט שאתה אומר חייב להיות אמת בשתי המציאויות. לעולם אל תאמר \"מעולם לא נפגשנו\" אם נפגשתם.", "The rule: every sentence you say must be true in both realities. Never say \"we have never met\" if you have.")}</p></div>`,
    c: ["מציאות כפולה היא הכלי שמאפשר אפקטים בלתי אפשריים בשיטות פשוטות, בלי שאף אחד משקר.", "Dual reality is the tool that allows impossible effects from simple methods, with nobody lying."] }
]);

MA.idemo = (el, id) => (R[id] || (() => {}))(el);
})();
