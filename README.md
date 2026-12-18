<div align="center">

<img src="img/icon.svg" width="120" alt="Magic Academy emblem">

# האקדמיה לקוסמים · The Magic Academy

**תשע פקולטות. סוד אחד בכל שיעור.**<br>
**Nine faculties. One secret per lesson.**

[**כניסה לאקדמיה · Enter the academy**](https://office212.github.io/magic-acadamy/)

`55 שיעורים · lessons` &nbsp; `10 מעבדות · labs` &nbsp; `9 מבחנים · exams` &nbsp; `עברית + English`

</div>

---

<div dir="rtl">

## מה יש באתר

אקדמיה מקוונת ללימוד קסמים, בנויה כמו מוסד לימודים אמיתי: פקולטות, שיעורים, מבחנים, תעודות ופורטל סטודנט. כל האתר זמין בעברית מלאה (RTL) ובאנגלית מלאה, ומחליפים שפה בלחיצה אחת.

### הפקולטות

| | פקולטה | מה לומדים |
|:-:|---|---|
| ★ | יסודות ותיאוריה | אפקט ושיטה, משפחות האפקטים, הסחת דעת, תרגול, קוד הקוסמים, בניית רוטינה |
| ♠ | קסמי קלפים | אחיזות, שליטה, קלף מפתח, כפיות, הרמה כפולה, חיתוכים מזויפים, ספירת אלמסלי, הקלף השאפתן |
| ● | קסמי מטבעות | הסתרות בכף היד, ההפלה הצרפתית, שימור הראייה, החלפת בובו, גלגול מטבע, מטבע דרך השולחן |
| ◉ | מנטליזם | בחירת הקוסם, צעד-אחד-קדימה, 1089, כפיות פסיכולוגיות, קריאה קרה |
| ♦ | קלוז-אפ בחפצים | גומייה קופצת, חבל חתוך ומשוחזר, כוסות וכדורים, כדורי ספוג, מלחייה דרך השולחן |
| ∞ | קסם מתמטי | 21 הקלפים, גילברת, קרוסקל, פארו, קלפים בינאריים, סי סטבינס |
| ♣ | אשליות במה | רוח הרפאים של פפר, אמנות שחורה, הספינקס, ריחוף, ניסור, הימלטות |
| ♥ | אמנות ההופעה | דמות, טקסט, ניהול קהל, תקלות, פחד במה, מופע של עשר דקות |
| ◐ | מדע האשליה | עיוורון קשב, עיוורון שינוי, הכדור הנעלם, עיוורון בחירה, זיכרון |

### בכל שיעור

- האפקט, מה צריך, והשיטה צעד אחר צעד
- "מסך השבועה": הסוד נחשף רק אחרי התחייבות לשמור עליו
- טיפים של מקצוענים, טעויות נפוצות ותרגיל מעשי
- הדגמות מונפשות של מהלכי קלפים ושרטוטים של אשליות במה
- קטע וידאו לצפייה, קישור להדגמות נוספות, ומחברת אישית

### פיצ'רים של אוניברסיטה

- **פורטל סטודנט**: תעודת סטודנט, דרגות (ממתלמד ועד רב-אמן), נקודות, רצף ימים ועשרה אותות
- **מבחן פקולטה** בסוף כל ענף, **גיליון ציונים** ו**דיפלומה להורדה** עם השם שלך
- **יומן תרגול** עם שעון עצר
- **מבחן קבלה** שממליץ מאיפה להתחיל
- **עשר מעבדות אינטראקטיביות**: האתר מנחש את הקלף שלך, מבחן קשב, עיוורון שינוי, סימולטורים של גילברת, קרוסקל ופארו, ומאמן לחפיסה מסודרת
- **היסטוריה**: ציר זמן מפפירוס וסטקאר ועד היום, והיכל תהילה של עשרים קוסמים
- **מוזיאון כרזות**: ליתוגרפיות מקוריות של הודיני, קלאר ות'רסטון
- **ספרייה** של 22 ספרי יסוד, **מילון** של 40 מונחים, **תיאטרון** וידאו
- **חיפוש** בכל האתר (Ctrl/⌘+K), מועדפים, גיבוי וייצוא
- **PWA**: מתקינים כאפליקציה, והשיעורים עובדים גם בלי רשת

</div>

---

## In English

An online academy for learning magic, built like a real school: faculties, lessons, exams, certificates and a student portal. The whole site is available in full Hebrew (RTL) and full English, switched with one press.

**Each lesson** gives the effect, the props, the method step by step behind an "oath curtain", professional tips, common mistakes and a practical drill. Card sleights have animated demonstrations and stage illusions have diagrams.

**University features**: student card, six ranks, points, day streak, ten badges, a faculty exam for every branch, a transcript, a downloadable diploma, a practice journal with a timer, an entrance test, site-wide search, favourites and backup export.

**Ten interactive labs**: the 21 card trick performed on you, binary number cards, 1089, a psychological force, an attention test, change blindness, and simulators for the Gilbreath principle, the Kruskal count, the faro shuffle and the Si Stebbins stack.

## Technology

| | |
|---|---|
| Stack | Plain HTML, CSS and JavaScript. No framework, no build step |
| Hosting | GitHub Pages, straight from the repository root |
| Storage | `localStorage` only. No server, no accounts, no tracking |
| Offline | Service worker caches the app shell and all lessons |
| Fonts | Frank Ruhl Libre and Heebo, self-hosted |

```
index.html          app shell
css/main.css        design system: baize green, poster paper, vermilion, brass
js/data1.js         faculties and lessons: foundations, cards, coins, mentalism
js/data2.js         lessons: close-up, mathematics, stage, showmanship, science
js/data3.js         exams, hall of fame, timeline, library, glossary, media
js/labs.js          the ten interactive labs
js/stage.js         animated card demonstrations and stage diagrams
js/app.js           state, language switch, router and pages
sw.js               offline cache
```

### Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

### Add a lesson

Every text is a `[Hebrew, English]` pair. Add one call in `js/data1.js` or `js/data2.js`:

```js
L("id", "faculty", level, minutes, "s", ["כותרת", "Title"], ["תקציר", "Summary"], {
  fx: ["האפקט", "The effect"], need: ["מה צריך", "What you need"],
  steps: [["צעד", "Step"]], tips: [["טיפ", "Tip"]], err: [["טעות", "Mistake"]],
  drill: ["תרגיל", "Drill"]
});
```

## Credits and licences

- **Video**: [Mixkit](https://mixkit.co/free-stock-video/magic-tricks/), Mixkit Stock Video Free License
- **Posters and photographs**: [Wikimedia Commons](https://commons.wikimedia.org/), public domain (1845 to 1915)
- **Fonts**: Frank Ruhl Libre and Heebo, SIL Open Font License
- **Lesson text**: written for this project. The methods taught are classics of the published literature

## The code

Magic is consensual deception: the audience knows it is an illusion. The academy teaches classic methods to learners, does not teach marketed tricks by working creators, and gives history and principles only for dangerous escapes.

<div align="center">

★

</div>
