/* Academy data, part 4: the advanced schools. Professional mentalism, memory feats,
   advanced cards, professional close-up and the road to the stage. */
(() => {
const L = (id, fac, lvl, min, kind, t, sum, o) => MA.lessons.push(Object.assign({ id, fac, lvl, min, kind, t, sum }, o));
const TH = (id, ts) => `https://assets.mixkit.co/active_storage/video_items/${id}/${ts}/${id}-video-thumb-720-0.jpg`;
const YR = { found: 1, cards: 1, coins: 1, close: 1, math: 1, mental: 2, show: 2, psy: 2, stage: 2 };
MA.faculties.forEach(f => f.yr = YR[f.id]);
MA.faculties.push(
  { id: "cards2", yr: 2, suit: "♤", color: "#EFE3C4", t: ["קלפים: רמה מקצועית", "Cards: professional level"],
    d: ["הכפייה הקלאסית, הסתרה בכף היד, הפאס, קרימפ, וחמש רוטינות שלמות שקוסמים עובדים איתן.", "The classic force, palming, the pass, crimps, and five complete routines that working magicians use."], img: TH(100388, 1723577663) },
  { id: "close2", yr: 2, suit: "◆", color: "#D4381F", t: ["קלוז-אפ: רמה מקצועית", "Close-up: professional level"],
    d: ["האן פינג צ'יין, שלושה מטבעות עוברים, ספלבאונד, צ'ינק-א-צ'ינק ואגודל הקסמים.", "Han Ping Chien, three coins across, Spellbound, Chink-a-Chink and the thumb tip."], img: TH(100405, 1723582216) },
  { id: "mental2", yr: 3, suit: "✺", color: "#D4381F", t: ["מנטליזם מקצועי", "Professional mentalism"],
    d: ["פתקים וקריעת המרכז, כותב הציפורן, עבודת טרום-מופע, מבחן הספר של הוי, קריאת שרירים, מוצאים מרובים וכיפוף מתכת.", "Billets and the centre tear, the nail writer, pre-show work, the Hoy book test, muscle reading, multiple outs and metal bending."], img: "https://assets.mixkit.co/videos/45080/45080-thumb-360-4.jpg" },
  { id: "mem", yr: 3, suit: "❂", color: "#C9A04A", t: ["זיכרון ופלאי מוח", "Memory and mental feats"],
    d: ["יכולות אמיתיות שנראות כמו קסם: שיטות זיכרון, חפיסה בעל פה, ריבוע קסם מיידי, יום בשבוע לכל תאריך.", "Real abilities that look like magic: memory systems, a memorised deck, an instant magic square, the weekday of any date."], img: TH(100402, 1723581843) },
  { id: "pro", yr: 3, suit: "♚", color: "#C9A04A", t: ["הדרך לבמה", "The road to the stage"],
    d: ["תוכנית לימודים של 36 שבועות, שני מופעים שלמים עם סדר וטקסט, עבודת שולחנות, והמעבר להופעה בתשלום.", "A 36-week study plan, two complete acts with running order and script, table work, and the move to paid performance."], img: TH(100363, 1723574243) }
);
MA.years = [["שנה א׳: יסודות", "Year one: foundations"], ["שנה ב׳: מיומנות", "Year two: skill"], ["שנה ג׳: מקצוע", "Year three: profession"]];

/* ───────── Cards: professional ───────── */
L("d1", "cards2", 3, 16, "s", ["הכפייה הקלאסית", "The classic force"],
  ["הכפייה שנראית כמו בחירה חופשית לגמרי, כי היא כמעט כזו. דורשת אומץ יותר ממיומנות.", "The force that looks like an entirely free choice, because it almost is. It asks for nerve more than skill."], {
  fx: ["אתה פורס את הקלפים בין הידיים, והצופה שולף אחד. זה הקלף שרצית.", "You spread the cards between your hands and the spectator pulls one out. It is the card you wanted."],
  need: ["חפיסה. קלף הכפייה באמצע, עם ברייק בזרת מעליו.", "A deck. The force card is near the centre, with a little-finger break above it."],
  steps: [
    ["הבא את קלף הכפייה לראש החפיסה, חתוך את החפיסה ושמור ברייק בזרת בין שני החצאים. קלף הכפייה הוא העליון של החצי התחתון.", "Bring the force card to the top, cut the deck and hold a little-finger break between the halves. The force card is the top card of the lower half."],
    ["התחל לפרוס קלפים מיד שמאל לימין לפני שהצופה מושיט יד. אמור: \"תוך כדי שאני עובר, קח אחד\".", "Start spreading cards from left hand to right before the spectator reaches. Say: \"as I run through, take one\"."],
    ["פרוס בקצב קבוע. הברייק מאפשר לך להרגיש מתי אתה מתקרב לקלף הכפייה. אל תסתכל על הקלפים, הסתכל על היד שלו.", "Spread at a steady rate. The break lets you feel when you are nearing the force card. Do not watch the cards, watch their hand."],
    ["תזמן: קלף הכפייה צריך להגיע אל מתחת לאצבעותיו בדיוק כשהן נסגרות. אם היד שלו מהירה, האץ את הפריסה. אם היא איטית, האט.", "Time it: the force card must arrive under their fingers just as they close. If their hand is quick, speed the spread. If slow, slow down."],
    ["ברגע האחרון פרוס את קלף הכפייה מעט רחב יותר משכניו, והזז את הידיים סנטימטר לקראת אצבעותיו. האצבעות נוחתות על הקלף החשוף ביותר.", "At the last moment expose the force card slightly more than its neighbours, and move your hands a centimetre toward their fingers. Fingers land on the most exposed card."],
    ["אל תעצור ואל תציע את הקלף. המשך את תנועת הפריסה גם אחרי שלקח.", "Do not stop and do not offer the card. Let the spreading motion continue after they take one."]
  ],
  why: ["אנשים לוקחים את מה שנוח לקחת. הצופה לא מחליט איזה קלף, הוא מחליט מתי לסגור את היד, ואת התזמון הזה אתה מנהל.", "People take what is convenient. The spectator does not decide which card, only when to close the hand, and that timing is yours to manage."],
  outs: ["אם לקח קלף אחר, אל תגיב. בצע קסם שאינו דורש כפייה (קלף מפתח, קלף שאפתן), ונסה שוב את הכפייה בקסם הבא. לכן כפייה קלאסית מבצעים תמיד כשיש לך תוכנית חלופית.", "If they take another card, do not react. Do a trick that needs no force (key card, ambitious card) and try the force again in the next trick. So the classic force is always done with a fallback ready."],
  tips: [["תרגל על כל אדם שעובר, בלי קסם אחריו: \"קח קלף. תודה\". מאה ניסיונות ילמדו אותך יותר מכל ספר.", "Practise on everyone, with no trick after: \"take a card. Thanks\". A hundred attempts teach more than any book."],
         ["אדישות מוחלטת. ברגע שנראה שאכפת לך איזה קלף ייבחר, הצופה ילך נגדך.", "Total indifference. The moment you seem to care which card is taken, the spectator will go against you."]],
  err: [["לדחוף את הקלף לידו. זה מורגש מיד.", "Pushing the card into their hand. It is felt at once."]],
  drill: ["עשרה ניסיונות ביום על אנשים אמיתיים, ורישום אחוז ההצלחה ביומן. שבעים אחוזים אחרי חודש הם הישג טוב.", "Ten attempts a day on real people, logging your success rate. Seventy percent after a month is a good result."],
  yt: "classic force card tutorial"
});
L("d2", "cards2", 3, 15, "s", ["הסתרת קלף בכף היד, וקלף לכיס", "Palming a card, and the card to pocket"],
  ["המהלך שמפחיד כל מתחיל ופותח את האפקטים החזקים ביותר: קלף חתום שמופיע בכיס, בארנק או בנעל.", "The sleight that scares every beginner and unlocks the strongest effects: a signed card that turns up in a pocket, a wallet or a shoe."], {
  fx: ["קלף חתום אבוד בחפיסה. אתה מראה שתי ידיים ריקות ומוציא אותו מהכיס הפנימי.", "A signed card is lost in the deck. You show both hands empty and draw it from your inside pocket."],
  need: ["חפיסה, כיס, ושליטה בקלף אל ראש החפיסה.", "A deck, a pocket, and a control of the card to the top."],
  steps: [
    ["הקלף הנבחר בראש החפיסה, והחפיסה באחיזת מחלק ביד שמאל. יד ימין באה מעל כדי ליישר את החפיסה, באחיזת בידל.", "The selection is on top, deck in left dealer's grip. The right hand comes over to square the deck, in Biddle grip."],
    ["האגודל השמאלי דוחף את הקלף העליון כסנטימטר ימינה. קצהו הימני נוגע בבסיס אצבעות יד ימין.", "The left thumb pushes the top card about a centimetre to the right. Its right edge touches the base of the right fingers."],
    ["האצבעות השמאליות, מתחת, דוחפות את הקצה הימני של הקלף כלפי מעלה. הקלף מתרומם כמנוף אל תוך כף יד ימין.", "The left fingers, from beneath, press the right edge of the card upward. The card levers up into the right palm."],
    ["יד ימין מתעקלת מעט ואוחזת את הקלף בין כרית בסיס האגודל לקצות האצבעות. היא נשארת על החפיסה ומיישרת אותה עוד שנייה. אסור לה לברוח.", "The right hand curves slightly and holds the card between the base of the thumb and the fingertips. It stays on the deck, squaring for another second. It must not flee."],
    ["יד ימין מעבירה את החפיסה לצופה או מניחה אותה על השולחן. יד שמחזיקה משהו נראית טבעית. יד ריקה ומעוקלת נראית חשודה.", "The right hand passes the deck to a spectator or sets it on the table. A hand holding something looks natural. An empty curved hand looks guilty."],
    ["בקש ממנו לטרוף. רק אז היד נכנסת לכיס ויוצאת עם הקלף, בקצות האצבעות, לאט.", "Ask them to shuffle. Only then does the hand go to the pocket and come out with the card, at the fingertips, slowly."]
  ],
  why: ["הצופה טורף את החפיסה בעצמו אחרי שהקלף כבר יצא ממנה. בזיכרון שלו הקלף היה בחפיסה בזמן הטריפה, ולכן המעבר לכיס נראה בלתי אפשרי.", "The spectator shuffles the deck themselves after the card has already left it. In their memory the card was in the deck during the shuffle, so its journey to the pocket seems impossible."],
  script: ["\"אתה טורף, לא אני. אני לא נוגע. עכשיו, בלי לחפש: כמה קלפים יש שם? חמישים ושניים? ספור.\" (חמישים ואחד.) \"אחד חסר. הוא יצא לפני שהתחלת.\"", "\"You shuffle, not me. I do not touch it. Now, without looking for it: how many cards are there? Fifty-two? Count.\" (Fifty-one.) \"One is missing. It left before you began.\""],
  tips: [["אגודל צמוד לכף היד. אגודל זקור הוא הסימן המוכר להסתרה.", "Keep the thumb against the hand. A sticking-out thumb is the known sign of a palm."],
         ["אל תמהר לכיס. ככל שעובר יותר זמן בין ההסתרה לבין היציאה מהחפיסה, כך טוב יותר.", "Do not hurry to the pocket. The longer the gap between the palm and leaving the deck, the better."]],
  err: [["יד ימין שקופצת מהחפיסה ברגע שהקלף בפנים.", "The right hand jumping off the deck the moment the card is in."]],
  drill: ["צפה בטלוויזיה עם קלף בכף היד במשך חצי שעה, תוך שימוש ביד: שלט, כוס, טלפון.", "Watch television with a card palmed for half an hour, using the hand: remote, glass, phone."],
  yt: "top palm card tutorial card to pocket"
});
L("d3", "cards2", 3, 14, "s", ["הפאס הקלאסי", "The classic pass"],
  ["חיתוך בלתי נראה של החפיסה. המהלך שהיה סימן ההיכר של קוסמי המאה התשע-עשרה.", "An invisible cut of the deck. The sleight that was the hallmark of nineteenth-century conjurers."], {
  fx: ["הקלף מוחזר לאמצע החפיסה. בלי טריפה ובלי חיתוך נראה, הוא בראש.", "The card is returned to the centre. With no shuffle and no visible cut, it is on top."],
  need: ["חפיסה. חודשים של תרגול.", "A deck. Months of practice."],
  steps: [
    ["הקלף מוחזר לאמצע, והזרת השמאלית נכנסת כולה לרווח שמעליו, עד המפרק הראשון. זו כבר לא רק כרית האצבע.", "The card is returned to the centre and the left little finger goes fully into the gap above it, up to the first joint. No longer just the pad."],
    ["יד ימין מכסה את החפיסה מלמעלה באחיזת בידל, אבל אוחזת רק את החצי התחתון: אגודל בקצה הקרוב, אמה וקמיצה בקצה הרחוק.", "The right hand covers the deck from above in Biddle grip, but grips only the lower half: thumb at the near end, middle and ring fingers at the far end."],
    ["החצי העליון מוחזק בין הזרת השמאלית מתחת לבין הקמיצה והאמה השמאליות מעל.", "The upper half is held between the left little finger below and the left ring and middle fingers above."],
    ["האצבעות השמאליות נפתחות ומושכות את החצי העליון ימינה ולמטה, סביב הצד הימני של החצי התחתון.", "The left fingers open, drawing the upper half to the right and down, around the right side of the lower half."],
    ["באותו זמן יד ימין מטה את הקצה השמאלי של החצי התחתון כלפי מעלה, כדי לפנות דרך. שני החצאים חולפים זה על פני זה כמו שתי דלתות.", "At the same time the right hand tilts the left edge of the lower half upward to clear the way. The halves pass each other like two doors."],
    ["האצבעות השמאליות נסגרות ומביאות את החצי העליון המקורי אל מתחת. החפיסה מתיישרת. הקלף הנבחר בראש.", "The left fingers close, bringing the original upper half underneath. The deck squares. The selection is on top."]
  ],
  why: ["הפאס עצמו לעולם אינו בלתי נראה לגמרי. מה שמסתיר אותו הוא תנועה גדולה יותר: סיבוב הגוף אל הצופה, הנמכת הידיים, או ריפל של הקלפים. ארדנייז כתב שהמומחה נמנע מהפאס כשיש דרך אחרת.", "The pass itself is never fully invisible. What hides it is a larger motion: turning the body to the spectator, lowering the hands, or riffling the cards. Erdnase wrote that the expert avoids the pass when another way exists."],
  tips: [["בצע את הפאס ברגע שאתה פונה לדבר עם מישהו בצד השני. הגוף זז, הידיים זזות איתו.", "Do the pass as you turn to speak to someone on the other side. The body moves, the hands move with it."],
         ["הקשב לרעש. פאס טוב שקט.", "Listen for noise. A good pass is silent."]],
  err: [["להדק את יד ימין. היא רק מכסה ומטה, היא לא עושה את העבודה.", "Clamping the right hand. It only covers and tilts, it does not do the work."]],
  drill: ["מאה פאסים ביום, לאט, מול מראה מהזווית של הקהל. המטרה אחרי שלושה חודשים: פחות מחצי שנייה ובלי הבזק.", "A hundred passes a day, slowly, before a mirror at audience angle. The goal after three months: under half a second with no flash."],
  yt: "classic pass card tutorial"
});
L("d4", "cards2", 2, 12, "s", ["הצצות והפיק של הצופה", "Glimpses and the spectator peek"],
  ["איך לדעת איזה קלף נבחר בלי שהצופה מוציא אותו מהחפיסה בכלל.", "How to know which card was chosen without the spectator ever removing it from the deck."], {
  fx: ["הצופה רק מציץ בקלף בזמן שאתה מדפדף בפינת החפיסה. הוא לא נוגע בכלום. אתה יודע את הקלף.", "The spectator merely peeks at a card as you riffle the corner of the deck. They touch nothing. You know the card."],
  need: ["חפיסה.", "A deck."],
  steps: [
    ["הצצה בתחתית: אחוז את החפיסה באחיזת בידל והטה אותה מעט כשאתה מיישר אותה על כף היד. הקלף התחתון נראה לך לשבריר שנייה.", "Bottom glimpse: hold the deck in Biddle grip and tilt it slightly as you square it on the palm. The bottom card shows for a fraction of a second."],
    ["הצצה בטריפה: בטריפת יד-על-יד, הקלף התחתון של החבילה שביד ימין פונה אליך. הצץ בו בזריקה האחרונה.", "Shuffle glimpse: in an overhand shuffle the bottom card of the right-hand packet faces you. Glimpse it on the last throw."],
    ["הפיק: החזק את החפיסה זקופה מול עיני הצופה, פנים אליו. האצבע המורה הימנית מדפדפת בפינה הימנית העליונה. \"אמור עצור\".", "The peek: hold the deck upright before the spectator's eyes, faces toward them. The right index finger riffles the upper right corner. \"Say stop\"."],
    ["כשהוא עוצר, פתח את החפיסה מעט בנקודה הזו כדי שיראה את האינדקס של הקלף. הוא זוכר אותו.", "When they stop, open the deck slightly at that point so they see the index of the card. They remember it."],
    ["כשאתה סוגר את הפתח, כרית הזרת השמאלית נלחצת אל הרווח בצד הימני התחתון ושומרת ברייק זעיר מתחת לקלף שהוא ראה.", "As you close the gap, the pad of the left little finger presses into the opening at the lower right side and holds a tiny break below the card they saw."],
    ["עכשיו חתוך בברייק: הקלף שלו בתחתית החצי העליון. הצצה בתחתית בזמן החיתוך, ואתה יודע מה הוא.", "Now cut at the break: their card is at the bottom of the upper half. A bottom glimpse during the cut, and you know what it is."]
  ],
  why: ["בעיני הצופה לא קרה שום דבר שאפשר לעקוב אחריו: לא שלף קלף, לא החזיר, ואתה לא ראית את הפנים. זה התנאי הקרוב ביותר ל\"רק חשבתי על קלף\".", "To the spectator nothing trackable happened: no card removed, none returned, and you never saw the faces. It is the nearest condition to \"I merely thought of a card\"."],
  script: ["\"אל תיקח. אל תיגע. רק תראה אחד, ותנעל אותו בראש.\"", "\"Do not take one. Do not touch. Just see one, and lock it in your head.\""],
  tips: [["אחרי ההצצה, אל תגלה מיד. טרוף, דבר, ורק אחר כך \"קרא\" את מחשבתו אות אחר אות.", "After the glimpse, do not reveal at once. Shuffle, talk, and only then \"read\" their mind letter by letter."]],
  err: [["להוריד את המבט לחפיסה ברגע ההצצה. הצץ בזמן שאתה מדבר ומרים את החפיסה במחווה.", "Dropping your eyes to the deck at the glimpse. Glimpse as you talk and lift the deck in a gesture."]],
  drill: ["בצע פיק עשרים פעם, ובדוק בכל פעם שהברייק תפס בדיוק מתחת לקלף שנראה.", "Do the peek twenty times and check each time that the break caught exactly below the card seen."],
  yt: "spectator peek card glimpse tutorial"
});
L("d5", "cards2", 2, 10, "s", ["קרימפ וקלף נושם", "The crimp and the breather"],
  ["קלף אחד מכופף בעדינות הופך לנקודת ציון שאפשר לחתוך אליה בעיניים עצומות.", "One gently bent card becomes a landmark you can cut to with your eyes closed."], {
  fx: ["הצופה טורף וחותך כרצונו. אתה חותך פעם אחת, והקלף שלו בראש.", "The spectator shuffles and cuts at will. You cut once, and their card is on top."],
  need: ["חפיסה משלך.", "A deck of your own."],
  steps: [
    ["קרימפ פינה: כופף את הפינה הפנימית של הקלף התחתון כלפי מטה בעזרת הזרת. נוצר רווח זעיר שנראה מאחור ומורגש באגודל.", "Corner crimp: bend the inner corner of the bottom card downward with the little finger. A tiny gap appears, visible from the back and felt by the thumb."],
    ["שימוש כקלף מפתח: הקלף הנבחר מוחזר לראש, החפיסה נחתכת, והקרימפ נוחת מעליו. אחרי חיתוכים נוספים, חתוך מתחת לקרימפ: הנבחר בראש.", "As a key card: the selection is returned to the top, the deck is cut, and the crimp lands above it. After further cuts, cut below the crimp: the selection is on top."],
    ["הקלף הנושם (Breather), לפי דאי ורנון: קח קלף, אחוז אותו בין האגודלים מלמעלה לאצבעות מלמטה, ומשוך באלכסון מפינה לפינה כדי ליצור קימור עדין כלפי מעלה.", "The breather, after Dai Vernon: take a card, hold it between thumbs above and fingers below, and stroke diagonally corner to corner to make a gentle upward bow."],
    ["חזור על כך באלכסון השני. נוצרת כיפה עדינה במרכז הקלף, בצורת X. הקצוות נשארים שטוחים, ולכן שום דבר לא נראה מהצד.", "Repeat along the other diagonal. A soft dome forms at the centre of the card, in an X. The edges stay flat, so nothing shows from the side."],
    ["בתוך החפיסה, כיס האוויר שמתחת לכיפה גורם לחפיסה להיחתך בדיוק שם כשמרימים אותה ברכות מהצדדים. הקלף הנושם נשאר בתחתית החצי המורם.", "Inside the deck, the air pocket under the dome makes the deck break exactly there when lifted lightly by the sides. The breather stays at the bottom of the lifted half."],
    ["כופף הפוך, והקלף הנושם יישאר בראש החצי התחתון. קלף כזה שורד טריפות ונשאר בחפיסה חודשים.", "Bend it the other way and the breather stays on top of the lower half. Such a card survives shuffles and lives in the deck for months."]
  ],
  why: ["הצופה טרף בעצמו, ולכן הוא משוכנע שאין שום סדר. הוא לא יודע שקלף אחד מסמן לך את עצמו במגע.", "The spectator shuffled themselves, so they are sure no order remains. They do not know that one card announces itself to your touch."],
  tips: [["עשה את הג'וקר לקלף נושם. כך יש לך תמיד נקודת ציון בחפיסה, והכפייה הופכת לחיתוך פשוט.", "Make the joker a breather. You then always have a landmark in the deck, and a force becomes a simple cut."]],
  err: [["קיפול חד. קרימפ הוא עיקול, לא קמט.", "A sharp fold. A crimp is a curve, not a crease."]],
  drill: ["הכן קלף נושם, טרוף עשר פעמים, וחתוך אליו עשר פעמים בלי להסתכל.", "Make a breather, shuffle ten times, and cut to it ten times without looking."],
  yt: "breather crimp card tutorial"
});
L("d6", "cards2", 3, 12, "s", ["שינוי הצבע של ארדנייז", "The Erdnase colour change"],
  ["יד עוברת על פני הקלף, והוא הופך לקלף אחר. השינוי החזותי הקלאסי מ-1902.", "A hand passes over the face of a card and it becomes another. The classic visual transformation from 1902."], {
  fx: ["החפיסה עם הפנים למעלה. אתה מעביר כף יד מעל הקלף העליון, והוא משתנה מול העיניים.", "The deck is face up. You pass a palm over the face card and it changes before their eyes."],
  need: ["חפיסה, עם הפנים למעלה ביד שמאל.", "A deck, face up in the left hand."],
  steps: [
    ["החפיסה באחיזת מחלק ביד שמאל, פנים למעלה. יד ימין שטוחה מכסה את הקלף העליון, האצבעות מכוונות קדימה.", "The deck is in left dealer's grip, face up. The flat right hand covers the face card, fingers pointing forward."],
    ["יד ימין נעה קדימה. קצות האצבעות גוררות את הקלף העליון קדימה כשניים-שלושה סנטימטרים.", "The right hand moves forward. The fingertips drag the face card forward two or three centimetres."],
    ["עכשיו חלקו האחורי של הקלף השני חשוף, ועקב כף יד ימין נח עליו.", "Now the rear part of the second card is exposed, and the heel of the right hand rests on it."],
    ["יד ימין נעה אחורה: האצבע המורה השמאלית דוחפת את הקלף העליון חזרה למקומו, ועקב כף היד גורר את הקלף השני אחורה עד שהוא משתחרר מהחפיסה.", "The right hand moves back: the left index finger pushes the face card back into place while the heel drags the second card backward until it clears the deck."],
    ["יד ימין נעה שוב קדימה ונושאת את הקלף השני, שמוסתר מתחת לכף היד, אל מעל הקלף העליון.", "The right hand moves forward again, carrying the second card, hidden under the palm, over the face card."],
    ["יישר, והרם את היד לאט: קלף חדש. היד ריקה.", "Square up and lift the hand slowly: a new card. The hand is empty."]
  ],
  why: ["היד אינה מחזיקה דבר בסוף, ולכן אין מה לחשוד בה. התנועה הקדמית-אחורית נראית כמו שפשוף, לא כמו החלפה.", "The hand holds nothing at the end, so there is nothing to suspect. The forward and back motion reads as rubbing, not as an exchange."],
  tips: [["זוויות: השינוי חשוף מהצד השמאלי שלך ומלמעלה. הטה את החפיסה מעט לכיוון הקהל.", "Angles: the change is exposed from your left side and from above. Tilt the deck slightly toward the audience."]],
  err: [["יד מקומרת. היא חייבת להיות שטוחה ורפויה, כאילו אתה מלטף את הקלף.", "A cupped hand. It must be flat and loose, as though stroking the card."]],
  drill: ["חמישים שינויים מול מראה. בדוק שהקלף השני אינו בולט מאחורי עקב כף היד.", "Fifty changes before a mirror. Check that the second card does not peek out behind the heel of the hand."],
  yt: "erdnase color change tutorial"
});
L("d7", "cards2", 2, 14, "s", ["טריומף", "Triumph"],
  ["הקלפים מעורבבים פנים למעלה ופנים למטה, ובהרף עין כולם מתיישרים, חוץ מהקלף הנבחר. העלילה של ורנון, בשיטת הטריפה המרושלת של סיד לוריין.", "Cards are mixed face up and face down, and in an instant all straighten out except the chosen card. Vernon's plot, with Sid Lorraine's slop shuffle."], {
  fx: ["אתה מערבב את החפיסה בבלגן גמור, חצי פנים למעלה וחצי למטה. פריסה אחת: כל הקלפים עם הגב למעלה, ורק הקלף של הצופה פונה אליו.", "You mix the deck into chaos, half face up and half face down. One spread: every card is face down and only the spectator's card looks up at them."],
  need: ["חפיסה. הקלף הנבחר נשלט אל התחתית.", "A deck. The selection is controlled to the bottom."],
  steps: [
    ["הקלף הנבחר בתחתית, והחפיסה עם הגב למעלה ביד שמאל. האגודל השמאלי דוחף חבילה קטנה ימינה, ויד ימין לוקחת אותה כשהאגודל מעל.", "The selection is on the bottom, deck face down in the left hand. The left thumb pushes a small batch to the right and the right hand takes it, thumb on top."],
    ["יד ימין הופכת את כף היד כלפי מטה, כך שהחבילה שלה פונה פנים למעלה, ולוקחת חבילה שנייה מיד שמאל אל מתחת לקלפים שהיא מחזיקה.", "The right hand turns palm down, so its batch is face up, and takes a second batch from the left hand beneath the cards it holds."],
    ["יד ימין הופכת חזרה ולוקחת חבילה שלישית, שוב אל מתחת. וכך הלאה: היפוך, חבילה מתחת, היפוך, חבילה מתחת.", "The right hand turns back and takes a third batch, again beneath. And so on: turn, batch beneath, turn, batch beneath."],
    ["זה נראה כמו בלגן, אבל בפועל נוצרים רק שני גושים: כל החבילות האי-זוגיות פונות לכיוון אחד, והזוגיות לכיוון ההפוך. שני הגושים גב אל גב.", "It looks like chaos, yet only two blocks form: all the odd batches face one way and the even ones the other. The two blocks are back to back."],
    ["כשנשאר ביד שמאל קלף אחד, הקלף הנבחר, הנח אותו על ראש הכול בלי להפוך את היד, כשגבו למעלה.", "When one card remains in the left hand, the selection, place it on top of everything without turning the hand, back upward."],
    ["פרוס מעט כדי להראות קלפים לשני הכיוונים. אחר כך חתוך בנקודה שבה שני הגושים נפגשים גב אל גב, והפוך את החצי העליון כולו על התחתון, \"עוד ערבוב אחד\".", "Spread a little to show cards both ways. Then cut at the point where the two blocks meet back to back, and turn the whole upper half over onto the lower, \"one more mix\"."],
    ["נקישה. פרוס את החפיסה בסרט על השולחן: כל הגבים למעלה, וקלף אחד עם הפנים למעלה במרכז.", "Snap. Ribbon-spread the deck on the table: all backs up and one card face up at the centre."]
  ],
  why: ["הקהל רואה במו עיניו שהמצב חסר תקנה, ולכן הפתרון נראה כמו נס כפול: גם הסדר חזר, וגם הקלף נמצא. החיתוך וההיפוך האחרונים נתפסים כהחמרת הבלגן.", "The audience sees with its own eyes that the state is hopeless, so the resolution reads as a double miracle: order returns and the card is found. The final cut and turn are taken for making the mess worse."],
  script: ["\"פעם שיחקתי עם מישהו שערבב ככה: חצי למעלה, חצי למטה. הוא אמר שאי אפשר למצוא ככה קלף. הוא צדק לגבי כל הקלפים, חוץ מאחד.\"", "\"I once played with a man who shuffled like this: half up, half down. He said no card could be found that way. He was right about every card but one.\""],
  outs: ["אם איבדת את נקודת המפגש, פרוס בין הידיים עד שאתה רואה גב ליד גב שאינם ממשיכים זה את זה, וחתוך שם.", "If you lose the meeting point, spread between the hands until you see the place where the facing changes, and cut there."],
  tips: [["החפיסה מתקמרת באופן טבעי בנקודת המפגש, כי שני הגושים מכופפים לכיוונים מנוגדים. החיתוך כמעט נעשה מעצמו.", "The deck bows naturally at the meeting point because the two blocks curve opposite ways. The cut nearly makes itself."]],
  err: [["להראות את הבלגן יותר מדי זמן. מי שמתבונן יראה שיש רק שני גושים.", "Showing the mess too long. A careful observer will see only two blocks."]],
  drill: ["בצע עם קלף ידוע בתחתית עשר פעמים, ובדוק בכל פעם שרק הוא הפוך.", "Run it ten times with a known card on the bottom and check each time that it alone is reversed."],
  yt: "triumph slop shuffle tutorial"
});
L("d8", "cards2", 1, 10, "s", ["עשה כמוני", "Do As I Do"],
  ["שתי חפיסות, שני אנשים, אותן פעולות. שניכם בוחרים אותו קלף. אחד הקסמים החזקים ביותר בלי שום להטוט.", "Two decks, two people, the same actions. You both choose the same card. One of the strongest tricks there is, with no sleight at all."], {
  fx: ["אתה והצופה טורפים כל אחד חפיסה, מחליפים, בוחרים קלף, מחליפים שוב. שני הקלפים שבחרתם זהים.", "You and the spectator each shuffle a deck, exchange, choose a card, exchange again. The two cards you chose are identical."],
  need: ["שתי חפיסות, רצוי בצבעי גב שונים.", "Two decks, ideally with different back colours."],
  steps: [
    ["כל אחד טורף את החפיסה שלו. בסוף הטריפה שלך, הצץ בקלף התחתון של החפיסה שלך. נניח: תשע תלתן.", "Each shuffles their own deck. At the end of your shuffle, glimpse the bottom card of your deck. Say: the nine of clubs."],
    ["\"כדי שיהיה הוגן, נחליף חפיסות.\" עכשיו אצלו החפיסה שבתחתיתה תשע תלתן.", "\"To be fair, let us swap decks.\" He now holds the deck with the nine of clubs on the bottom."],
    ["\"עשה בדיוק כמוני.\" כל אחד שולף קלף מאמצע החפיסה שבידו, מסתכל עליו, ומניח אותו על ראש החפיסה. אתה רק מעמיד פנים שאתה זוכר את שלך.", "\"Do exactly as I do.\" Each draws a card from the middle of the deck in hand, looks at it, and places it on top. You only pretend to remember yours."],
    ["כל אחד חותך את החפיסה ומשלים את החיתוך. אצלו, תשע תלתן נחת ישירות על הקלף שבחר.", "Each cuts the deck and completes the cut. In his deck the nine of clubs has landed directly on the card he chose."],
    ["\"נחליף שוב. מצא בחפיסה הזאת את הקלף שראית, ואני אמצא את שלי.\" אתה מחפש את תשע תלתן, ומוציא את הקלף שמתחתיו.", "\"Swap again. Find in this deck the card you saw, and I will find mine.\" You look for the nine of clubs and remove the card beneath it."],
    ["שניכם מניחים קלף עם הגב למעלה. \"שתי חפיסות, שני אנשים. מה הסיכוי?\" הפכו יחד.", "You both lay a card face down. \"Two decks, two people. What are the odds?\" Turn them over together."]
  ],
  why: ["הצופה עשה הכול בעצמו, בחפיסה שהוא טרף. הוא אינו מבחין בין \"הקלף שאני ראיתי\" לבין \"הקלף שהקוסם ראה\", כי ההוראה \"עשה כמוני\" גורמת לו להניח שהמצב סימטרי.", "The spectator did everything himself, in a deck he shuffled. He does not separate \"the card I saw\" from \"the card the magician saw\", because the instruction \"do as I do\" makes him assume the situation is symmetrical."],
  tips: [["האט לפני ההיפוך. זה קסם של רגע אחד, והרגע הזה שווה שלוש שניות של שתיקה.", "Slow down before the turnover. This is a one-moment trick and that moment is worth three seconds of silence."]],
  err: [["לתת לו לטרוף אחרי שהניח את הקלף. רק חיתוך שלם.", "Letting him shuffle after placing the card. A complete cut only."]],
  drill: ["בצע לבד עם שתי חפיסות, ושחק את שני התפקידים, עד שההוראות יוצאות בלי היסוס.", "Run it alone with two decks, playing both parts, until the instructions come without hesitation."],
  yt: "do as I do card trick two decks tutorial"
});
L("d9", "cards2", 3, 15, "s", ["הפתיחה של שיקגו", "The Chicago Opener"],
  ["קלף אחד משנה את צבע הגב שלו, ואחר כך משנה את הפנים. רוטינת הפתיחה של דורות של קוסמי שולחנות.", "One card changes its back colour, then changes its face. The opening routine of generations of table magicians."], {
  fx: ["בחפיסה כחולה, הקלף שהצופה בחר מתגלה עם גב אדום. הוא מונח בצד. צופה שני בוחר קלף, והקלף האדום הופך לקלף שלו.", "In a blue deck, the spectator's chosen card turns up with a red back. It is set aside. A second spectator chooses a card, and the red card becomes theirs."],
  need: ["חפיסה כחולה, וקלף אחד עם גב אדום שיש לו כפיל בחפיסה. נניח חמש לב. הכנה: חמש לב האדום בתחתית, חמש לב הכחול בראש.", "A blue deck, and one red-backed card that has a duplicate in the deck. Say the five of hearts. Set-up: red-backed five of hearts on the bottom, blue five of hearts on top."],
  steps: [
    ["פרוס את הקלפים וצופה א' בוחר קלף חופשי. אל תחשוף את הקלף העליון ואת התחתון.", "Spread the cards and spectator A takes a free choice. Do not expose the top or bottom card."],
    ["חתוך את החצי העליון ליד שמאל, ובקש ממנו להחזיר את הקלף עליו. הנח את החצי התחתון מעל. הקלף האדום נחת ישירות על הקלף שלו, וחמש לב הכחול נמצא ישירות מתחתיו.", "Cut the top half into the left hand and have the card returned onto it. Drop the bottom half on top. The red card has landed directly on their card, and the blue five of hearts lies directly beneath it."],
    ["נקישה. פרוס את החפיסה עם הגב למעלה: באמצע יש קלף אחד עם גב אדום. חתוך כך שהקלף האדום בראש החפיסה.", "Snap. Spread the deck face down: one card in the middle has a red back. Cut so the red card is on top."],
    ["הרמה כפולה: הפוך את הקלף האדום יחד עם הקלף שמתחתיו. הקהל רואה גב אדום שהופך לפנים של הקלף שנבחר.", "Double lift: turn the red card together with the card beneath it. The audience sees a red back turn into the face of the chosen card."],
    ["הפוך את הצמד בחזרה, והנח את הקלף העליון, האדום, על השולחן. הם בטוחים שזה הקלף שנבחר. בפועל זה חמש לב.", "Turn the pair down again and deal the top card, the red one, onto the table. They are sure it is the chosen card. In fact it is the five of hearts."],
    ["בראש החפיסה נמצא עכשיו הקלף של צופה א', ומתחתיו חמש לב הכחול. קח את העליון ותחוב אותו לאמצע. חמש לב הכחול בראש.", "On top of the deck is now spectator A's card, with the blue five of hearts under it. Take the top card and push it into the middle. The blue five of hearts is on top."],
    ["כפה את חמש לב על צופה ב' בחיתוך צולב או בכפיית ריפל. \"זוכרים את הקלף האדום?\" צופה א' הופך אותו בעצמו: חמש לב.", "Force the five of hearts on spectator B with a cross-cut or riffle force. \"Remember the red card?\" Spectator A turns it over themselves: the five of hearts."]
  ],
  why: ["השלב הראשון מפתיע ומשכנע את הקהל שהקלף האדום הוא הקלף הראשון. השלב השני מנצל את האמונה הזאת. הקלף האדום שוכב על השולחן לאורך כל הזמן, ואף אחד לא נוגע בו.", "Phase one surprises and convinces the audience that the red card is the first selection. Phase two exploits that belief. The red card lies on the table throughout and nobody touches it."],
  script: ["\"כשמישהו נוגע בקלף, הוא משאיר עליו משהו. חום. תראו, אפילו הגב שלו הסמיק.\"", "\"When someone touches a card they leave something on it. Warmth. Look, even its back has blushed.\""],
  tips: [["תן לצופה א' להניח יד על הקלף האדום \"לשמור עליו\". זה מחזק את השיא וגם מונע בדיקה מוקדמת.", "Have spectator A rest a hand on the red card \"to guard it\". It strengthens the climax and prevents an early look."]],
  err: [["לחשוף את פני הקלף האדום כשמניחים אותו על השולחן. הנח אותו נמוך ושטוח.", "Flashing the face of the red card as it is tabled. Deal it low and flat."]],
  drill: ["הרץ את כל הרוטינה עשר פעמים, ובכל פעם בדוק את סדר שלושת הקלפים העליונים אחרי החיתוך.", "Run the whole routine ten times, each time checking the order of the top three cards after the cut."],
  yt: "chicago opener red hot mama tutorial"
});
L("d10", "cards2", 2, 14, "s", ["מחוץ לעולם הזה", "Out of This World"],
  ["הצופה מפריד את כל החפיסה לאדומים ושחורים בלי לראות פנים של קלף. פול קרי, 1942.", "The spectator separates the whole deck into reds and blacks without seeing a single face. Paul Curry, 1942."], {
  fx: ["הצופה מחלק קלפים עם הגב למעלה לשתי ערימות לפי תחושה: \"זה אדום, זה שחור\". בסוף הוא צדק בכולם.", "The spectator deals cards face down into two piles by feel: \"this is red, this is black\". At the end they were right about every one."],
  need: ["חפיסה שהופרדה מראש: כל האדומים למעלה וכל השחורים למטה. הוצא שני אדומים ושני שחורים כקלפי סימון.", "A deck separated in advance: all reds on top and all blacks below. Remove two reds and two blacks as marker cards."],
  steps: [
    ["הנח על השולחן שני קלפי סימון עם הפנים למעלה: אדום משמאל, שחור מימין. \"מתחת לאדום תניח קלפים שאתה מרגיש שהם אדומים, ומתחת לשחור את השחורים.\"", "Lay two markers face up on the table: red on the left, black on the right. \"Under the red, place cards you feel are red, and under the black the black ones.\""],
    ["הגש לו קלפים מראש החפיסה אחד אחד, עם הגב למעלה. הוא מניח כל קלף בעמודה שבחר. כל הקלפים בשלב הזה אדומים, בשתי העמודות.", "Hand them cards from the top one at a time, face down. They place each in the column they choose. Every card at this stage is red, in both columns."],
    ["אחרי עשרים וארבעה קלפים האדומים נגמרו. \"כדי שלא תתרגל לצד אחד, נחליף.\" הנח קלף סימון שחור על העמודה השמאלית, וקלף סימון אדום על הימנית.", "After twenty-four cards the reds are finished. \"So you do not get used to one side, we switch.\" Lay a black marker on the left column and a red marker on the right."],
    ["הוא ממשיך עם שאר הקלפים, שכולם שחורים, ומניח אותם מתחת לקלפי הסימון החדשים לפי תחושה.", "They continue with the remaining cards, all black, placing them under the new markers by feel."],
    ["העמודה השמאלית נכונה לגמרי: סימון אדום, אדומים, סימון שחור, שחורים. הפוך אותה ראשונה ותן לתגובה לקרות.", "The left column is entirely correct: red marker, reds, black marker, blacks. Turn it over first and let the reaction happen."],
    ["העמודה הימנית הפוכה: מתחת לסימון השחור יש אדומים, ומתחת לסימון האדום יש שחורים. בזמן שהקהל מגיב לעמודה הראשונה, אסוף את שני קלפי הסימון של העמודה הימנית \"כדי לפנות מקום\", והנח אותם בחזרה בסדר הפוך כשאתה פורס את הקלפים.", "The right column is reversed: reds lie under the black marker and blacks under the red. While the audience reacts to the first column, pick up the right column's two markers \"to make room\" and lay them back the other way round as you spread the cards."],
    ["הפוך את העמודה הימנית: גם היא נכונה.", "Turn over the right column: it too is correct."]
  ],
  why: ["הצופה עושה את הכול בעצמו ואינו יכול לטעות, כי כל קלף שהוא מקבל מתאים לכל אחת משתי העמודות. החלפת קלפי הסימון באמצע נראית כמו הקשחת התנאים.", "The spectator does everything themselves and cannot be wrong, because every card received suits either column. The marker switch midway looks like a tightening of conditions."],
  script: ["\"אל תחשוב. מי שחושב טועה. פשוט תרגיש לאן הקלף רוצה ללכת.\"", "\"Do not think. People who think get it wrong. Just feel where the card wants to go.\""],
  tips: [["כדי להגיע לחפיסה מופרדת באמצע מופע, בצע קודם קסם שבו אתה עובר על הפנים, והפרד תוך כדי.", "To reach a separated deck mid-show, first do a trick in which you run through the faces, and separate as you go."],
         ["טריפה מזויפת אחת בהתחלה, כמו החיתוך המזויף, הופכת את האפקט לבלתי מוסבר.", "One false shuffle at the start, such as the false cut, makes the effect inexplicable."]],
  err: [["לספור בקול עד עשרים וארבעה. ספור בשקט, או סמן את האדום האחרון בקרימפ.", "Counting aloud to twenty-four. Count silently, or mark the last red card with a crimp."]],
  drill: ["בצע לבד, כולל תיקון העמודה הימנית, עד שהחלפת קלפי הסימון נראית כמו סידור של השולחן.", "Run it alone, including the fix of the right column, until the marker switch looks like tidying the table."],
  yt: "out of this world card trick tutorial"
});
L("d11", "cards2", 2, 10, "s", ["החפיסה הבלתי נראית", "The invisible deck"],
  ["הצופה אומר שם של קלף, כל קלף. בחפיסה, רק הקלף הזה הפוך. עקרון המחוספס-וחלק של ג'ו ברג, 1936.", "The spectator names a card, any card. In the deck, that card alone is reversed. Joe Berg's rough-and-smooth principle, 1936."], {
  fx: ["צופה \"בוחר\" קלף מחפיסה דמיונית ומחזיר אותו הפוך. אתה מוציא חפיסה אמיתית ופורס: קלף אחד הפוך, וזה הקלף שנאמר.", "A spectator \"chooses\" a card from an imaginary deck and returns it reversed. You bring out a real deck and spread: one card is reversed, and it is the card named."],
  need: ["חפיסה מוכנה (נמכרת בכל חנות קסמים בשם Invisible Deck או Ultra Mental). כדאי להבין איך היא בנויה.", "A prepared deck (sold in every magic shop as the Invisible Deck or Ultra Mental). It is worth understanding how it is built."],
  steps: [
    ["הקלפים מסודרים בזוגות, גב אל גב. הגבים מצופים בנוזל מחספס, ולכן כל זוג נצמד ומתנהג כקלף אחד כשפורסים בלחץ קל.", "The cards are arranged in pairs, back to back. The backs are coated with roughing fluid, so each pair clings and behaves as one card when spread with light pressure."],
    ["כל האי-זוגיים פונים לצד אחד, וכל הזוגיים לצד השני. נסיך נחשב 11, מלכה 12, מלך 13.", "All the odd values face one way and all the even values the other. Jack counts 11, queen 12, king 13."],
    ["הזיווג: בכל זוג הערכים מסתכמים ב-13, ומלך מזווג עם מלך. הסדרות מזווגות לב עם עלה ותלתן עם יהלום. שלוש לב צמוד לעשר עלה.", "The pairing: in each pair the values add to 13, and king pairs with king. Suits pair hearts with spades and clubs with diamonds. The three of hearts clings to the ten of spades."],
    ["הצופה אומר \"שלוש לב\". קלף אי-זוגי: הוצא את החפיסה מהקופסה כשהצד הזוגי פונה למעלה, ופרוס עד שאתה מגיע לעשר עלה.", "The spectator says \"three of hearts\". An odd card: take the deck from its case with the even side up, and spread until you reach the ten of spades."],
    ["לחץ באגודל על עשר עלה והחלק אותו הצידה. הזוג נפרד, ומאחוריו מתגלה גב של קלף אחד בתוך פריסה של פנים.", "Press with the thumb on the ten of spades and slide it aside. The pair separates, and behind it the back of one card appears within a spread of faces."],
    ["שלוף את הקלף ההפוך והפוך אותו לאט: שלוש לב.", "Draw out the reversed card and turn it slowly: the three of hearts."]
  ],
  why: ["השם נאמר לפני שהחפיסה נראתה, ואין שום בחירה פיזית. זה אחד האפקטים היחידים שבהם התנאי \"כל קלף, בלי שום הגבלה\" מתקיים באמת.", "The name is spoken before the deck is seen, and there is no physical choice. It is one of the few effects in which \"any card, no restriction\" is actually true."],
  script: ["(מושיט חפיסה דמיונית.) \"קח אותה. טרוף. אל תפיל. עכשיו הוצא קלף אחד, הסתכל עליו, והחזר אותו הפוך. תגיד בקול מה היה הקלף, כדי שכולם יידעו שלא עבדנו ביחד.\"", "(Holding out an imaginary deck.) \"Take it. Shuffle. Do not drop any. Now remove one card, look at it, and put it back reversed. Say aloud what the card was, so everyone knows we are not working together.\""],
  tips: [["המשחק עם החפיסה הדמיונית הוא הקסם עצמו. החפיסה האמיתית היא רק ההוכחה.", "The play with the imaginary deck is the trick itself. The real deck is only the proof."],
         ["אל תיתן את החפיסה לבדיקה. החלף אותה אחר כך בחפיסה רגילה אם אתה ממשיך בקלפים.", "Do not hand the deck out. Switch it later for an ordinary deck if you continue with cards."]],
  err: [["חישוב איטי של בן הזוג. תרגל עד שהוא מיידי: שבע תלתן, שש יהלום.", "Slow calculation of the partner card. Drill until instant: seven of clubs, six of diamonds."]],
  drill: ["בקש מחבר לקרוא שלושים שמות קלפים, ואמור לכל אחד את בן הזוג ואת הצד בתוך שנייה.", "Have a friend call thirty card names and state for each the partner and the side within a second."],
  yt: "invisible deck tutorial how it works"
});

/* ───────── Close-up: professional ───────── */
L("e1", "close2", 3, 13, "s", ["האן פינג צ'יין", "The Han Ping Chien move"],
  ["המהלך שקרוי על שם הקוסם הסיני שהביא אותו למערב בתחילת המאה העשרים. מטבעות מיד אחת נראים כאילו הגיעו מהשנייה.", "The move named for the Chinese magician who brought it west in the early 1900s. Coins from one hand seem to have come from the other."], {
  fx: ["מטבע בכל יד. יד שמאל מכה במטבע שלה על השולחן, ויד ימין נפתחת: המטבע שלה עבר אל היד השנייה.", "A coin in each hand. The left hand slaps its coin onto the table, and the right hand opens: its coin has joined the other."],
  need: ["שני מטבעות זהים ושולחן עם מפה או משטח רך.", "Two identical coins and a table with a cloth or soft surface."],
  steps: [
    ["מטבע בכל אגרוף. האגרופים מוחזקים מעל השולחן במרחק של כעשרים סנטימטר זה מזה, גב היד למטה.", "A coin in each fist. The fists are held above the table about twenty centimetres apart, backs of the hands down."],
    ["\"המטבע הזה\", ויד שמאל מתהפכת ומכה שטוחה על השולחן, כאילו הניחה את המטבע שלה.", "\"This coin\", and the left hand turns over and slaps flat on the table, as if setting down its coin."],
    ["בפועל, יד שמאל אינה משחררת. האצבעות מחזיקות את המטבע צמוד לכף היד גם כשהיא שטוחה על השולחן.", "In fact the left hand does not let go. The fingers keep the coin against the palm even as it lies flat on the table."],
    ["באותו רגע יד ימין, שנעה קלות שמאלה כאילו כדי לפנות מקום, משחררת את המטבע שלה. הוא נזרק אל מתחת ליד שמאל שיורדת.", "At that instant the right hand, moving slightly left as if to make room, releases its coin. It is thrown under the descending left hand."],
    ["יד שמאל מתרוממת: מטבע על השולחן. הקהל מניח שזה המטבע שלה. יד ימין סגורה, והם מניחים שהמטבע שלה עדיין בפנים.", "The left hand lifts: a coin on the table. The audience takes it for the left hand's coin. The right hand is closed and they assume its coin is still inside."],
    ["יד שמאל אוספת את המטבע מהשולחן ונסגרת, ועכשיו יש בה שניים. מחווה מיד ימין אל שמאל. יד ימין נפתחת ריקה, ויד שמאל מפילה שני מטבעות.", "The left hand picks up the tabled coin and closes, now holding two. A gesture from right to left. The right hand opens empty and the left drops two coins."]
  ],
  why: ["הצליל והמראה של מטבע מתחת ליד שהכתה מספיקים למוח כדי להשלים את הסיפור. אף אחד לא שואל מאיזו יד הגיע מטבע שנמצא בדיוק במקום הצפוי.", "The sound and sight of a coin under the hand that slapped are enough for the brain to complete the story. Nobody asks which hand supplied a coin lying exactly where expected."],
  tips: [["שתי הידיים חייבות לזוז יחד, ברגע אחד. אם יד ימין משחררת לפני או אחרי, המטבע נראה עף.", "Both hands must move together, in one beat. If the right releases early or late, the coin is seen flying."],
         ["אותו מהלך עובד עם שלושה מטבעות בכל יד, לרוטינת מטבעות דרך השולחן.", "The same move works with three coins in each hand, for a coins-through-the-table routine."]],
  err: [["ידיים רחוקות מדי. המטבע צריך לעבור עשרה סנטימטרים, לא שלושים.", "Hands too far apart. The coin should travel ten centimetres, not thirty."]],
  drill: ["חמישים חזרות מעל מפה, בצילום מגובה העיניים של צופה שיושב מולך.", "Fifty repetitions over a cloth, filmed at the eye level of a spectator seated opposite."],
  yt: "han ping chien coin move tutorial"
});
L("e2", "close2", 3, 16, "s", ["שלושה מטבעות עוברים", "Three coins across"],
  ["שלושה מטבעות עוברים אחד אחד מיד ליד. רוטינה שלמה בשלושה שלבים, שכל אחד מהם משתמש בהעברה מזויפת אחרת.", "Three coins travel one at a time from hand to hand. A complete three-phase routine, each phase using a different false transfer."], {
  fx: ["שלושה מטבעות ביד שמאל. אחד אחד הם נעלמים ממנה ומופיעים ביד ימין.", "Three coins in the left hand. One by one they vanish from it and arrive in the right."],
  need: ["שלושה מטבעות זהים. שליטה בהעלמת שימור הראייה ובהפלה הצרפתית.", "Three identical coins. Command of the retention vanish and the French drop."],
  steps: [
    ["שלושת המטבעות בשורה על השולחן. יד ימין מרימה אותם אחד אחד ומניחה ביד שמאל, תוך ספירה בקול.", "The three coins lie in a row on the table. The right hand picks them up one at a time and places them into the left, counting aloud."],
    ["שלב ראשון: את הראשון והשני היא מניחה באמת. את השלישי היא מניחה בהעלמת שימור הראייה, והוא נשאר בהסתרת אצבעות ביד ימין. יד שמאל נסגרת על שניים.", "Phase one: the first and second are really placed. The third is placed with the retention vanish and stays in right finger palm. The left hand closes on two."],
    ["יד ימין נסגרת לאגרוף. מחווה. יד ימין נפתחת: מטבע אחד. יד שמאל נפתחת: שניים. הנח את כולם על השולחן, אחד מימין ושניים משמאל.", "The right hand closes into a fist. A gesture. The right hand opens: one coin. The left opens: two. Lay them all on the table, one on the right and two on the left."],
    ["שלב שני: יד ימין מרימה את שני המטבעות השמאליים. את הראשון היא מניחה ביד שמאל באמת. את השני היא לוקחת בהפלה צרפתית הפוכה: היא נראית מניחה אותו, אך הוא נשאר אצלה.", "Phase two: the right hand picks up the two left-side coins. The first is really placed into the left hand. The second is apparently placed, yet a false transfer keeps it in the right."],
    ["יד ימין, עם מטבע מוסתר, מרימה את המטבע הבודד שלה ונסגרת. מחווה. יד ימין מפילה שני מטבעות, ויד שמאל נפתחת על אחד.", "The right hand, with a coin hidden, picks up its single coin and closes. A gesture. The right hand drops two coins and the left opens on one."],
    ["שלב שלישי: האט. יד ימין מציגה את המטבע האחרון בקצות האצבעות, ומניחה אותו ביד שמאל בהעלמת שימור הראייה האיטית והנקייה ביותר שלך.", "Phase three: slow down. The right hand displays the last coin at the fingertips and places it into the left with your slowest, cleanest retention vanish."],
    ["יד ימין אוספת את שני המטבעות שלה. יד שמאל נפתחת אצבע אחר אצבע: ריקה. יד ימין מפילה שלושה מטבעות על השולחן, אחד אחד.", "The right hand gathers its two coins. The left hand opens finger by finger: empty. The right hand drops three coins onto the table, one at a time."]
  ],
  why: ["שלוש חזרות על אותו אפקט מזמינות את הקהל לתפוס אותך. לכן השיטה משתנה בכל שלב, והשלב האחרון הוא האיטי והפתוח ביותר: זו תיאוריית הפתרונות הכוזבים של טמריס בפעולה.", "Three repetitions of one effect invite the audience to catch you. So the method changes each phase, and the last phase is the slowest and most open: Tamariz's theory of false solutions in action."],
  script: ["\"מטבעות לא אוהבים להיות לבד. שימו לב לראשון.\" (אחרי השלב השני:) \"עכשיו אתם יודעים מה הולך לקרות. זה לא יעזור לכם.\"", "\"Coins dislike being alone. Watch the first one.\" (After phase two:) \"Now you know what is going to happen. It will not help you.\""],
  tips: [["צליל: כשיד ימין נסגרת על שני מטבעות, תן להם להקיש. האוזן משכנעת את העין.", "Sound: when the right hand closes on two coins, let them click. The ear convinces the eye."]],
  err: [["אותו קצב בשלושת השלבים. השלב השלישי צריך להיות איטי פי שניים.", "The same tempo in all three phases. The third should be twice as slow."]],
  drill: ["הרץ את הרוטינה בקול, עם הטקסט, עשרים פעם. צלם את הפעם העשרים.", "Run the routine aloud, with the script, twenty times. Film the twentieth."],
  yt: "three coins across routine tutorial beginner"
});
L("e3", "close2", 3, 12, "s", ["ספלבאונד", "Spellbound"],
  ["מטבע כסף הופך לנחושת בקצות האצבעות, וחוזר. הרוטינה של דאי ורנון מתוך Stars of Magic.", "A silver coin turns to copper at the fingertips, and back. Dai Vernon's routine from Stars of Magic."], {
  fx: ["אתה מחזיק מטבע כסף בקצות האצבעות. היד השנייה חולפת מעליו, והוא נחושת.", "You hold a silver coin at the fingertips. The other hand passes over it and it is copper."],
  need: ["מטבע כסף ומטבע נחושת באותו גודל. למשל חצי דולר ומטבע פני אנגלי ישן.", "A silver coin and a copper coin of the same size. For example a half dollar and an old English penny."],
  steps: [
    ["עמדת ספלבאונד: יד שמאל מוחזקת בגובה החזה, כף היד פונה אליך. מטבע הכסף אחוז בקצותיו בין האגודל מלמטה לקצות האצבעות מלמעלה, ופניו אל הקהל.", "Spellbound position: the left hand is at chest height, palm toward you. The silver coin is held by its edges between the thumb below and the fingertips above, its face to the audience."],
    ["מטבע הנחושת מוסתר בהסתרת אצבעות ביד ימין.", "The copper coin is hidden in right finger palm."],
    ["יד ימין חולפת מימין לשמאל לפני מטבע הכסף, והאצבעות שלה מסתירות אותו לרגע.", "The right hand passes from right to left in front of the silver coin, its fingers screening it for a moment."],
    ["מאחורי המסך, האגודל השמאלי מרפה. מטבע הכסף נופל אל בסיס האצבעות של יד שמאל, להסתרת אצבעות.", "Behind the screen the left thumb relaxes. The silver coin falls to the base of the left fingers, into finger palm."],
    ["באותו רגע האגודל הימני דוחף את מטבע הנחושת אל בין האגודל השמאלי לקצות האצבעות השמאליות, בדיוק במקום שבו היה הכסף.", "At the same instant the right thumb pushes the copper coin between the left thumb and fingertips, exactly where the silver was."],
    ["יד ימין ממשיכה בתנועתה ויוצאת ריקה באמת. היא יכולה להיפתח לגמרי. הכסף מוסתר ביד שמאל, מאחורי הנחושת.", "The right hand continues and comes away truly empty. It can open fully. The silver lies hidden in the left hand, behind the copper."]
  ],
  why: ["היד שחלפה ריקה, והיד שמחזיקה לא זזה. הקהל בודק את היד שנעה, ושם אין דבר.", "The hand that passed is empty, and the hand that holds did not move. The audience checks the moving hand, and nothing is there."],
  tips: [["לשינוי חזרה: יד ימין לוקחת את הנחושת, מראה אותו משני צדדיו, ומחזירה אותו לעמדה תוך גניבת הכסף אליה. ואז חוזרים על המהלך.", "For the change back: the right hand takes the copper, shows both its sides, and returns it to position while stealing the silver. Then the move is repeated."]],
  err: [["תנועה מהירה מול המטבע. זו חליפה איטית, כמו ענן שעובר על הירח.", "A fast pass over the coin. It is a slow wipe, like a cloud crossing the moon."]],
  drill: ["מול מראה: חמישים שינויים, ובדוק שהכסף אינו מבצבץ מתחת לאצבעות השמאליות.", "Before a mirror: fifty changes, checking that the silver does not peek below the left fingers."],
  yt: "spellbound coin change vernon tutorial"
});
L("e4", "close2", 2, 11, "s", ["צ'ינק-א-צ'ינק", "Chink-a-Chink"],
  ["ארבעה חפצים קטנים בפינות של ריבוע מתקבצים לפינה אחת מתחת לידיים. הקסם של מקס מליני.", "Four small objects at the corners of a square gather to one corner beneath the hands. Max Malini's trick."], {
  fx: ["ארבעה פקקי בקבוק בריבוע. אתה מכסה שניים בידיים, מרים, ואחד עבר. שוב, ושוב, עד שכל הארבעה בפינה אחת.", "Four bottle caps in a square. You cover two with your hands, lift, and one has moved. Again, and again, until all four sit in one corner."],
  need: ["חמישה חפצים זהים שנוח להסתיר בכף יד: פקקים, קוביות סוכר או מטבעות. הקהל רואה ארבעה.", "Five identical objects that palm easily: caps, sugar cubes or coins. The audience sees four."],
  steps: [
    ["ארבעה פקקים בריבוע על השולחן. החמישי מוסתר בכף יד ימין, אחוז בין בסיס האגודל לבסיס הזרת.", "Four caps in a square on the table. The fifth is hidden in the right palm, gripped between the base of the thumb and the base of the little finger."],
    ["יד ימין מכסה את הפקק הימני העליון, ויד שמאל את השמאלי העליון. יד ימין משחררת את הפקק המוסתר. יד שמאל תופסת את הפקק שלה בכף היד.", "The right hand covers the upper right cap and the left the upper left. The right hand releases its hidden cap. The left hand grips its cap in the palm."],
    ["הרם את שתי הידיים יחד: שניים בפינה הימנית העליונה, ואפס בשמאלית. יד שמאל מחזיקה עכשיו פקק מוסתר.", "Lift both hands together: two at the upper right corner and none at the upper left. The left hand now holds a hidden cap."],
    ["הצלב ידיים: יד שמאל מכסה את הפינה הימנית העליונה ומשחררת שם את הפקק שלה. יד ימין מכסה את הפקק השמאלי התחתון ותופסת אותו.", "Cross the hands: the left covers the upper right corner and releases its cap there. The right covers the lower left cap and grips it."],
    ["הרם: שלושה בפינה, והשמאלי התחתון נעלם. עכשיו יד ימין מכסה את הפינה ומשחררת, ויד שמאל מכסה את הפקק האחרון ותופסת אותו.", "Lift: three at the corner and the lower left gone. Now the right covers the corner and releases, and the left covers the last cap and grips it."],
    ["הרם: ארבעה בפינה אחת. יד שמאל, עם הפקק העודף, אוספת את הארבעה ומפילה את כולם לכיס או לקופסה.", "Lift: four in one corner. The left hand, with the extra cap, sweeps up the four and drops them all into a pocket or box."]
  ],
  why: ["בכל רגע הקהל רואה בדיוק ארבעה חפצים, ולכן אינו מעלה בדעתו חמישי. היד שנראית ריקה היא תמיד זו שסיימה את עבודתה.", "At every moment the audience sees exactly four objects, so a fifth never occurs to them. The hand that looks empty is always the one that has finished its work."],
  tips: [["שתי הידיים יורדות ועולות תמיד יחד ובאותה צורה: שטוחות ורפויות.", "Both hands always go down and come up together and in the same shape: flat and relaxed."]],
  err: [["כף יד מכווצת כשהיא מחזיקה חפץ. היא צריכה להיראות זהה ליד הריקה.", "A cramped palm when holding an object. It must look identical to the empty hand."]],
  drill: ["הרץ את שלושת המעברים עשר פעמים, ובדוק במראה שאי אפשר לדעת איזו יד מחזיקה.", "Run the three passes ten times and check in a mirror that no one could tell which hand is holding out."],
  yt: "chink a chink tutorial bottle caps"
});
L("e5", "close2", 2, 12, "s", ["אגודל הקסמים", "The thumb tip"],
  ["האביזר הסודי השימושי ביותר שהומצא: כיסוי אגודל חלול בצבע העור. מטפחת נעלמת, מלח נעלם, שטר מוחלף.", "The most useful secret device ever invented: a hollow flesh-coloured cap for the thumb. A silk vanishes, salt vanishes, a note is switched."], {
  fx: ["אתה דוחף מטפחת משי לתוך האגרוף, פותח את היד, והיא ריקה. שתי הידיים ריקות.", "You push a silk handkerchief into your fist, open the hand, and it is empty. Both hands are empty."],
  need: ["אגודל קסמים במידה שלך ומטפחת משי קטנה, כעשרים סנטימטר.", "A thumb tip in your size and a small silk handkerchief, about twenty centimetres."],
  steps: [
    ["האגודל מולבש על האגודל הימני מראש. כשהאגודל מכוון ישר אל הקהל, רואים רק את קצהו, והכיסוי אינו נראה.", "The tip is on the right thumb beforehand. When the thumb points straight at the audience only its end shows, and the cap is unseen."],
    ["סגור את יד שמאל לאגרוף רפוי. האגודל הימני נכנס לאגרוף \"כדי ליצור חור\", ויוצא בלי הכיסוי. האגודל הקסום נשאר בתוך האגרוף.", "Close the left hand into a loose fist. The right thumb goes into the fist \"to make a hole\" and comes out without the cap. The tip stays inside the fist."],
    ["דחוף את המטפחת לתוך האגרוף באצבע המורה הימנית, קצת בכל פעם. היא נכנסת לתוך הכיסוי.", "Push the silk into the fist with the right index finger, a little at a time. It goes into the tip."],
    ["לדחיפה האחרונה השתמש באגודל הימני: הוא נכנס עמוק ויוצא כשהכיסוי עליו, עם המטפחת בפנים.", "For the last push use the right thumb: it goes in deep and comes out wearing the tip, with the silk inside."],
    ["יד ימין מתרחקת ומצביעה על האגרוף, אגודל מאחורי האצבעות או מכוון אל הקהל. כל העיניים על אגרוף שמאל.", "The right hand moves away and points at the fist, thumb behind the fingers or aimed at the audience. All eyes are on the left fist."],
    ["פתח את יד שמאל לאט: ריקה. הראה את שתי הידיים, אצבעות פרוסות, בתנועה. להחזרת המטפחת, חזור על הפעולות בסדר הפוך.", "Open the left hand slowly: empty. Show both hands, fingers spread, in motion. To bring the silk back, reverse the actions."]
  ],
  why: ["אנשים אינם סופרים את עובי האגודל. יד פתוחה עם חמש אצבעות נתפסת כריקה, והמוח אינו בודק מעבר לזה.", "People do not measure the thickness of a thumb. An open hand with five fingers is perceived as empty, and the brain checks no further."],
  tips: [["שלושה כללים: האגודל תמיד בתנועה, לעולם לא בצדודית מול הקהל, ולעולם אינך מסתכל עליו.", "Three rules: the thumb is always moving, never in profile to the audience, and you never look at it."],
         ["אותו אביזר מעלים מלח, נוזל או סיגריה, ומחליף שטר מקופל בשטר אחר.", "The same device vanishes salt, liquid or a cigarette, and switches a folded banknote for another."]],
  err: [["אגודל גדול מדי שמתנדנד, או בהיר מהעור שלך. התאם מידה וגוון.", "A tip too large that wobbles, or lighter than your skin. Match size and shade."]],
  drill: ["לבש את האגודל חצי יום בבית בזמן פעילות רגילה. אם אף אחד לא שם לב, אתה מוכן.", "Wear the tip for half a day at home during ordinary activity. If nobody notices, you are ready."],
  yt: "thumb tip silk vanish tutorial"
});
L("e6", "close2", 2, 12, "s", ["מפית קרועה ומשוחזרת, עם הסבר", "The torn and restored napkin, with the explanation"],
  ["רוטינת \"אני אלמד אתכם איך עושים את זה\" הקלאסית: אתה חושף שיטה, ואז מטעה את הקהל דווקא בה.", "The classic \"I will teach you how it is done\" routine: you expose a method, then fool the audience with that very method."], {
  fx: ["אתה מסביר לקהל איך משחזרים מפית קרועה בעזרת מפית נוספת שמוסתרת ביד. ואז מתברר שגם החתיכות הקרועות, שכולם ראו שהסתרת, חזרו להיות מפית שלמה.", "You explain to the audience how a torn napkin is restored using an extra napkin hidden in the hand. Then it turns out that the torn pieces too, which everyone saw you hide, have become a whole napkin."],
  need: ["שלוש מפיות נייר זהות. שתיים מהן מגולגלות מראש לכדורים הדוקים: כדור סודי, וכדור שתחשוף.", "Three identical paper napkins. Two are rolled beforehand into tight balls: a secret ball, and a ball you will expose."],
  steps: [
    ["הכדור הסודי מוסתר בהסתרת אצבעות ביד ימין מההתחלה. הקהל לעולם לא יידע עליו. הכדור השני בכיס שמאל.", "The secret ball is in right finger palm from the start. The audience will never know of it. The second ball is in the left pocket."],
    ["\"אני אלמד אתכם קסם.\" הוצא את הכדור מכיס שמאל והראה אותו בגלוי: \"הסוד הוא מפית נוספת, שמוסתרת ביד שמאל. אף פעם אל תתנו לקהל לראות אותה.\" סגור עליו את יד שמאל.", "\"I will teach you a trick.\" Take the ball from the left pocket and show it openly: \"the secret is an extra napkin, hidden in the left hand. Never let the audience see it.\" Close the left hand over it."],
    ["קרע את המפית השלישית לחתיכות וגלגל אותן לכדור בקצות אצבעות ימין. הצמד אותו אל הכדור הסודי, והחזק את שניהם כאחד.", "Tear the third napkin to pieces and roll them into a ball at the right fingertips. Press it against the secret ball and hold both as one."],
    ["\"עכשיו מחליפים בסתר.\" באיטיות מופגנת, יד ימין מניחה את \"החתיכות הקרועות\" ביד שמאל ולוקחת ממנה את המפית השלמה. בפועל היא משאירה ביד שמאל את הכדור הסודי השלם, והחתיכות הקרועות נשארות אצלה בהסתרת אצבעות.", "\"Now you switch them secretly.\" With exaggerated slowness the right hand puts \"the torn pieces\" into the left hand and takes the whole napkin from it. In fact it leaves the whole secret ball in the left hand, and the torn pieces stay in right finger palm."],
    ["פתח את המפית שביד ימין: שלמה. \"כולם מוחאים כפיים, ואתם משתחווים.\" יד ימין נכנסת לכיס \"להביא אבקת קסם\" ומשאירה שם את החתיכות הקרועות.", "Open the napkin in the right hand: whole. \"Everyone applauds, and you bow.\" The right hand goes to the pocket \"for magic dust\" and leaves the torn pieces there."],
    ["\"ומה עושים אם מישהו רואה את החתיכות ביד שמאל?\" פזר עליהן אבקה דמיונית ופתח את יד שמאל: מפית שלמה. שתי הידיים ריקות.", "\"And what if someone spots the pieces in your left hand?\" Sprinkle imaginary dust on them and open the left hand: a whole napkin. Both hands are empty."]
  ],
  why: ["קהל שמאמין שהוא יודע את הסוד מפסיק לחפש. כשהסוף סותר את ההסבר שקיבל, הוא נשאר בלי שום תיאוריה, וזה חזק יותר מקסם רגיל.", "An audience that believes it knows the secret stops looking. When the ending contradicts the explanation it was given, it is left with no theory at all, which is stronger than an ordinary trick."],
  script: ["\"קוסמים לא אמורים לגלות. אבל אתם נראים כמו אנשים ששומרים סוד. הכול תלוי במפית השנייה.\"", "\"Magicians are not meant to tell. But you look like people who keep a secret. It all depends on the second napkin.\""],
  tips: [["תרגל קודם עם שלושה צבעים שונים של נייר, כדי לראות איזה כדור נמצא איפה. רק אחר כך עבור למפיות זהות.", "First rehearse with three different colours of paper, to see which ball is where. Only then move to identical napkins."]],
  err: [["כדורים רופפים שנפתחים ביד. גלגל אותם הדוק מאוד.", "Loose balls that open in the hand. Roll them very tight."]],
  drill: ["כתוב טבלה: בכל שלב, איזה כדור בכל יד ומה הקהל חושב. הרץ לפיה חמש פעמים.", "Write a table: at each stage, which ball is in each hand and what the audience believes. Run it five times from the table."],
  yt: "torn and restored napkin sucker trick tutorial"
});

/* ───────── Professional mentalism ───────── */
L("g1", "mental2", 3, 16, "s", ["פתקים וקריעת המרכז", "Billets and the centre tear"],
  ["הצופה כותב מחשבה על פתק, והפתק נקרע ונשרף. אתה יודע מה נכתב. הטכניקה החשובה ביותר במנטליזם קלאסי.", "The spectator writes a thought on a slip, and the slip is torn and burned. You know what was written. The most important technique in classic mentalism."], {
  idemo: "centertear",
  fx: ["צופה כותב שם של אדם שהוא חושב עליו. הפתק מקופל, נקרע לחתיכות ונשרף במאפרה. אתה אומר את השם.", "A spectator writes the name of a person they are thinking of. The slip is folded, torn to pieces and burned in an ashtray. You speak the name."],
  need: ["פתק נייר מרובע, כשמונה על שמונה סנטימטר, עט, מאפרה ומצית. צייר מראש עיגול או קו במרכז הפתק.", "A square slip of paper, about eight by eight centimetres, a pen, an ashtray and a lighter. Draw a circle or line at the centre of the slip beforehand."],
  steps: [
    ["בקש מהצופה לכתוב את המילה בתוך העיגול שבמרכז, ולקפל את הפתק לשניים ואז שוב לשניים, כשהכתב בפנים. הסתובב בזמן שהוא כותב.", "Ask the spectator to write the word inside the central circle, then fold the slip in half and in half again, writing inside. Turn away while they write."],
    ["קח את הפתק המקופל. הפינה שבה שני הקיפולים נפגשים היא מרכז הדף, ובה נמצא כל הכתוב. החזק את הפתק כשהפינה הזו בצד ימין למעלה, מתחת לאגודל הימני.", "Take the folded slip. The corner where the two folds meet is the centre of the sheet, and holds all the writing. Hold the slip with that corner at the upper right, under the right thumb."],
    ["קרע את הפתק לשניים לאורכו. הנח את החצי השמאלי לפני הימני, כך שהחצי עם הפינה המקופלת נשאר הקרוב אליך.", "Tear the slip in half lengthwise. Place the left half in front of the right, so the half with the folded corner stays nearest you."],
    ["סובב רבע סיבוב וקרע שוב לשניים. שוב הנח את החתיכות הרחוקות מלפנים. החתיכה שמתחת לאגודל הימני היא המרכז המקופל, ובה כל המילה.", "Turn a quarter and tear in half again. Again put the far pieces in front. The piece under the right thumb is the folded centre, holding the whole word."],
    ["האגודל הימני מושך את חתיכת המרכז לאחור אל בסיס האצבעות, בזמן שיד שמאל לוקחת את שאר החתיכות ומפילה אותן למאפרה.", "The right thumb draws the centre piece back to the base of the fingers as the left hand takes the remaining pieces and drops them into the ashtray."],
    ["יד ימין, עם החתיכה, נכנסת לכיס להוציא מצית. הגש את המצית לצופה שיבעיר את החתיכות. כל העיניים על האש.", "The right hand, with the piece, goes to the pocket for a lighter. Hand the lighter to the spectator to burn the pieces. All eyes are on the fire."],
    ["בזמן שהוא מדליק, פתח את החתיכה ביד אחת מאחורי פנקס, מתחת לשולחן, או בכף היד כשאתה \"מגן על העיניים\". מספיק מבט אחד.", "While they light it, open the piece one-handed behind a pad, below the table, or in the palm as you \"shield your eyes\". One glance is enough."],
    ["אל תאמר את המילה. גלה אותה בשלבים: \"זה אדם... אישה. שם קצר. מתחיל ב-ר'?\"", "Do not just say the word. Reveal it by stages: \"it is a person... a woman. A short name. It begins with R?\""]
  ],
  why: ["קריעה היא הרס, והקהל רואה בה את סוף המידע. אף אחד אינו סופר חתיכות. השריפה מוסיפה סופיות, וגם נותנת לך סיבה טבעית להכניס יד לכיס ולהסיט את כל המבטים.", "Tearing is destruction, and the audience takes it as the end of the information. Nobody counts pieces. The burning adds finality, and gives you a natural reason to reach into a pocket and to draw every gaze away."],
  script: ["\"אני לא רוצה לראות את זה. קפל. עוד פעם. למעשה, אני לא רוצה שזה יהיה קיים בכלל.\" (קורע.) \"שרוף את זה בעצמך. ועכשיו, כשאין נייר, נשארת רק המחשבה.\"", "\"I do not want to see it. Fold it. Again. In fact I do not want it to exist at all.\" (Tearing.) \"Burn it yourself. And now that there is no paper, only the thought remains.\""],
  outs: ["אם הכתב יצא מחוץ לעיגול וחסרה לך אות, השתמש בזה: \"האות האחרונה לא ברורה לי. תתרכז בה.\" חוסר שלמות נראה אמין יותר מדיוק מושלם.", "If the writing ran outside the circle and you lack a letter, use it: \"the last letter is unclear to me. Concentrate on it.\" Imperfection reads as more real than a perfect hit."],
  tips: [["הקריאה היא הרגע המסוכן, לא הגניבה. תכנן מראש איפה ומתי אתה מציץ.", "The read is the dangerous moment, not the steal. Plan in advance where and when you look."],
         ["בלי אש: זרוק את החתיכות לכוס מים, או תן לצופה להחזיק אותן באגרוף.", "Without fire: drop the pieces into a glass of water, or have the spectator hold them in a fist."]],
  err: [["להסתכל על החתיכה ביד מיד אחרי הקריעה. חכה עד שתשומת הלב נמצאת במקום אחר.", "Looking at the piece in your hand right after the tear. Wait until attention is elsewhere."]],
  drill: ["קרע חמישים פתקים. המטרה: לדעת בלי להסתכל איזו חתיכה היא המרכז, ולפתוח אותה ביד אחת בתוך שתי שניות.", "Tear fifty slips. The goal: to know without looking which piece is the centre, and to open it one-handed within two seconds."],
  yt: "center tear mentalism tutorial"
});
L("g2", "mental2", 3, 15, "s", ["החלפת פתק ומופע שאלות ותשובות", "The billet switch and the question-and-answer act"],
  ["שלושה צופים כותבים שאלות על פתקים. אתה מחזיק כל פתק מקופל למצח, עונה על השאלה, ורק אז פותח.", "Three spectators write questions on slips. You hold each folded slip to your forehead, answer the question, and only then open it."], {
  fx: ["פתקים מקופלים בקערה. אתה שולף אחד, קורא את תוכנו בלי לפתוח, עונה, ופותח כדי לאשר. וכך לכל הפתקים.", "Folded slips in a bowl. You draw one, read its content without opening it, answer, and open it to confirm. And so for every slip."],
  need: ["פתקים זהים, עטים, קערה, ופתק ריק אחד מקופל בדיוק כמו האחרים, מוסתר בהסתרת אצבעות.", "Identical slips, pens, a bowl, and one blank slip folded exactly like the others, hidden in finger palm."],
  steps: [
    ["החלפת הפתק: הפתק הריק מוסתר בבסיס האצבעות של יד ימין. קח פתק אמיתי מצופה בין האגודל לקצות האצבעות של אותה יד.", "The billet switch: the blank slip is hidden at the base of the right fingers. Take a real slip from a spectator between the thumb and fingertips of that hand."],
    ["בתנועה של הנחת הפתק בקערה, האגודל מושך את הפתק האמיתי לאחור אל בסיס האצבעות ודוחף קדימה את הריק. הריק הוא זה שנופל לקערה.", "In the action of dropping the slip into the bowl, the thumb draws the real slip back to the base of the fingers and pushes the blank forward. The blank is the one that falls into the bowl."],
    ["אסוף את שאר הפתקים באמת. בקערה יש עכשיו פתק ריק ושני פתקים אמיתיים. אצלך ביד פתק אמיתי אחד, מוסתר.", "Collect the other slips for real. The bowl now holds a blank and two real slips. In your hand is one real slip, hidden."],
    ["קרא את הפתק המוסתר בסתר: כשאתה מסתובב להביא כיסא, מאחורי הקערה, או בתוך הכיס. נניח שכתוב בו \"האם אעבור דירה?\".", "Read the hidden slip secretly: as you turn to fetch a chair, behind the bowl, or inside a pocket. Say it reads \"will I move house?\"."],
    ["שלוף מהקערה פתק אמיתי, מקופל. הצמד אותו למצח. \"מישהו שואל על שינוי מקום. בית. מי כתב על מעבר דירה?\" צופה מאשר. ענה לו בזהירות ובחום.", "Draw a real slip from the bowl, folded. Hold it to your forehead. \"Someone is asking about a change of place. A home. Who wrote about moving?\" A spectator confirms. Answer warmly and with care."],
    ["פתח את הפתק שבידך \"כדי לאשר\", והנהן. בפועל אתה קורא עכשיו שאלה חדשה. זה עקרון הצעד-אחד-קדימה. קמט אותו והנח בצד.", "Open the slip in your hand \"to confirm\", and nod. In fact you are now reading a new question. This is the one-ahead principle. Crumple it and set it aside."],
    ["שלוף פתק נוסף, הצמד למצח, וענה על השאלה שקראת זה עתה. את הפתק הריק אתה משאיר לסוף: \"עליו\" אתה עונה על השאלה האחרונה שקראת, והוא לעולם אינו נפתח לעיני הקהל.", "Draw another slip, hold it to the forehead, and answer the question you just read. Keep the blank for last: \"on it\" you answer the final question you read, and it is never opened in view."]
  ],
  why: ["כל תשובה מאושרת מיד על ידי אדם בקהל, והפתיחה של הפתק נראית כמו הוכחה. הקהל אינו יכול לדעת שהפתק שנפתח אינו הפתק שנענה.", "Each answer is confirmed at once by a person in the audience, and opening the slip looks like proof. The audience cannot know that the slip opened is not the slip answered."],
  outs: ["אם שלפת בטעות את הריק באמצע, הצמד אותו למצח, ענה על השאלה שבזיכרון שלך, והשלך אותו בלי לפתוח: \"את זה אני לא צריך לבדוק\".", "If you draw the blank by mistake midway, hold it to the forehead, answer the question in your memory, and discard it unopened: \"this one I need not check\"."],
  tips: [["התשובות הן המופע. ענה באמפתיה ובלי הבטחות. אל תייעץ בענייני בריאות, כסף או משפט.", "The answers are the act. Answer with empathy and without promises. Give no advice on health, money or legal matters."],
         ["סמן את הפתק הריק בקיפול זעיר בפינה, כדי שתזהה אותו במגע.", "Mark the blank with a tiny corner bend, so you know it by touch."]],
  err: [["לקרוא את הפתק הפתוח יותר מדי זמן. מבט אחד, הנהון, וקימוט.", "Reading the opened slip too long. One glance, a nod, and crumple."]],
  drill: ["תרגל עם שלושה פתקים שכתבת בעצמך, כולל שלוש תשובות בקול, עד שהסדר זורם בלי מחשבה.", "Rehearse with three slips you wrote yourself, including three spoken answers, until the sequence flows without thought."],
  yt: "billet switch one ahead question answer mentalism"
});
L("g3", "mental2", 3, 13, "s", ["כותב הציפורן", "The nail writer"],
  ["עיפרון זעיר על האגודל. הניבוי נכתב אחרי שהתשובה נאמרה, בזמן שכולם משוכנעים שהוא נכתב מזמן.", "A tiny pencil on the thumb. The prediction is written after the answer is spoken, while everyone is sure it was written long before."], {
  fx: ["אתה כותב ניבוי על כרטיס ומחזיק אותו צמוד לחזה. צופה אומר מספר כלשהו. אתה מסובב את הכרטיס: זה המספר.", "You write a prediction on a card and hold it against your chest. A spectator calls any number. You turn the card: it is the number."],
  need: ["כותב ציפורן (נקרא גם סוואמי או בון), בגרסה שמתלבשת על קצה האגודל או נצמדת לציפורן. כרטיסי ביקור ועיפרון באותו עובי קו.", "A nail writer (also called a swami or boon), the kind that fits on the thumb tip or clips to the nail. Business cards and a pencil of the same line weight."],
  steps: [
    ["הכותב מולבש על האגודל הימני מראש, או ממתין בכיס ליד העיפרון.", "The writer is on the right thumb beforehand, or waits in the pocket beside the pencil."],
    ["קח כרטיס ועיפרון רגיל, והעמד פנים שאתה כותב עליו ניבוי, כשהכרטיס מוטה אליך. בפועל אינך כותב דבר, או שאתה כותב \"המספר שלך הוא:\" ומשאיר מקום.", "Take a card and an ordinary pencil and pretend to write a prediction, card tilted toward you. In fact you write nothing, or you write \"your number is:\" and leave a space."],
    ["החזר את העיפרון לכיס, והשאר שם את היד רגע כדי להלביש את הכותב אם אינו עליך. החזק את הכרטיס ביד ימין בגובה החזה, פניו אליך, אצבעות מלפנים ואגודל מאחור.", "Return the pencil to the pocket, leaving the hand there a moment to put on the writer if not yet worn. Hold the card in the right hand at chest height, face toward you, fingers in front and thumb behind."],
    ["בקש מהצופה לומר מספר בין אחת למאה. הוא אומר \"שישים ושמונה\".", "Ask the spectator to name a number between one and a hundred. They say \"sixty-eight\"."],
    ["בזמן שאתה חוזר על המספר ושואל \"יכולת לבחור כל מספר אחר?\", האגודל כותב 68 על הכרטיס. רק האגודל זז. היד והכרטיס דוממים.", "As you repeat the number and ask \"could you have chosen any other?\", the thumb writes 68 on the card. Only the thumb moves. The hand and card are still."],
    ["סלק את הכותב: הורד את היד לצד הגוף ותן לו להחליק לכיס או לכף היד השנייה. רק אז סובב את הכרטיס, לאט.", "Get rid of the writer: drop the hand to your side and let it slide into a pocket or the other palm. Only then turn the card, slowly."]
  ],
  why: ["הקהל ראה אותך כותב, ראה אותך מחזיר את העיפרון, ורק אחר כך שמע את המספר. סדר האירועים בזיכרון שלו חד-משמעי, ולכן אין לו שום הסבר.", "The audience saw you write, saw you put the pencil away, and only then heard the number. The order of events in their memory is unambiguous, so they have no explanation."],
  script: ["\"כתבתי משהו. אני לא אגע בזה יותר. עכשיו, מספר. לא מה שעלה ראשון, תחליף אותו. מה המספר הסופי?\"", "\"I have written something. I will not touch it again. Now, a number. Not the first that came, change it. What is the final number?\""],
  tips: [["כתוב ספרות גדולות ופשוטות, בקווים ישרים. תרגל כתיבה בלי לראות עד שהיא דומה לכתב היד שלך.", "Write large simple digits in straight strokes. Practise blind writing until it resembles your handwriting."],
         ["השיטה מתאימה למספרים, ראשי תיבות, סימון וי, או הקפת אפשרות אחת מתוך רשימה מודפסת. לא למילים ארוכות.", "The method suits numbers, initials, a tick mark, or circling one option on a printed list. Not long words."]],
  err: [["להסתכל על הכרטיס בזמן הכתיבה. הסתכל על הצופה ודבר.", "Looking at the card while writing. Look at the spectator and talk."]],
  drill: ["כתוב חמישים מספרים דו-ספרתיים ביום בלי להסתכל, והשווה לכתב היד הרגיל שלך.", "Write fifty two-digit numbers a day without looking and compare with your normal handwriting."],
  yt: "nail writer swami gimmick tutorial"
});
L("g4", "mental2", 3, 13, "s", ["טרום-מופע ומציאות כפולה", "Pre-show work and dual reality"],
  ["חלק מהמופע קורה לפני שהוא מתחיל. הקהל והמתנדב חווים שני אירועים שונים, ושניהם מופלאים.", "Part of the show happens before it starts. The audience and the volunteer experience two different events, and both are astonishing."], {
  idemo: "dualreality",
  fx: ["אתה מצביע על אישה בקהל: \"את חושבת על מקום שמעולם לא סיפרת לי עליו.\" היא מאשרת. אתה אומר את שם המקום.", "You point to a woman in the audience: \"you are thinking of a place you never told me about.\" She confirms. You name the place."],
  need: ["גישה לקהל לפני המופע, פנקס, ודרך להשיג את המידע: קריעת מרכז, פתק מוחלף או לוח כתיבה עם העתק.", "Access to the audience before the show, a pad, and a way to obtain the information: a centre tear, a switched billet or an impression pad."],
  steps: [
    ["לפני המופע, גש לאדם אחד בנפרד: \"אני צריך מישהו עם דמיון טוב לקטע מאוחר יותר. חשוב על מקום שהיית בו, וכתוב אותו כאן כדי שתתחייב אליו. אל תראה לי.\"", "Before the show, approach one person privately: \"I need someone with a good imagination for a piece later. Think of a place you have been, and write it here to commit to it. Do not show me.\""],
    ["השג את המילה באחת השיטות שלמדת. אמור: \"שמור את זה אצלך. כשאשאל אותך בזמן המופע, פשוט תתרכז.\"", "Obtain the word by a method you have learned. Say: \"keep that with you. When I ask you during the show, simply concentrate.\""],
    ["על הבמה, פנה אליו: \"לפני המופע ביקשתי ממך לחשוב על מקום. לא אמרת לי מהו, נכון?\" הוא מאשר בכנות.", "On stage, address them: \"before the show I asked you to think of a place. You did not tell me what it was, correct?\" They truthfully confirm."],
    ["הקהל שומע: הוא רק חשב על מקום. המתנדב יודע שהוא כתב אותו, אבל גם הוא אינו יודע איך ראית. שתי המציאויות נכונות, ואף אחד לא שיקר.", "The audience hears: he merely thought of a place. The volunteer knows he wrote it down, yet he too does not know how you saw it. Both realities are true and nobody lied."],
    ["מציאות כפולה על הבמה: הוראה שנלחשת או מוצגת רק למתנדב. למשל כרטיס שכתוב עליו \"חשוב על החיה הראשונה שעולה בדעתך שמתחילה באות שעל הכרטיס הזה\", כשהקהל שומע רק \"חשוב על חיה\".", "Dual reality on stage: an instruction whispered or shown only to the volunteer. For instance a card reading \"think of the first animal that comes to mind beginning with the letter on this card\", while the audience hears only \"think of an animal\"."],
    ["נסח כל משפט כך שיהיה נכון בשתי המציאויות. אל תבקש מהמתנדב לשקר, ואל תעמיד אותו במצב שבו הוא מרגיש שרומה.", "Phrase every sentence to be true in both realities. Never ask the volunteer to lie, and never leave them feeling tricked."]
  ],
  why: ["הקהל שופט רק לפי מה שראה ושמע באולם. מה שקרה במסדרון חצי שעה קודם אינו חלק מהסיפור שלו, וזה מאפשר שיטות פשוטות ובטוחות לאפקטים שנראים בלתי אפשריים.", "The audience judges only by what it saw and heard in the room. What happened in the corridor half an hour earlier is not part of its story, which allows simple, safe methods for effects that seem impossible."],
  tips: [["הגבל את הטרום-מופע לקטע אחד או שניים. מופע שכולו טרום-מופע נשמע חשוד כשהצופים מדברים ביניהם אחר כך.", "Limit pre-show to one or two pieces. A show that is all pre-show sounds suspect when spectators compare notes afterwards."],
         ["בחר אדם רגוע וחם. המתנדב בטרום-מופע צריך לרצות שתצליח.", "Choose someone calm and warm. The pre-show volunteer must want you to succeed."]],
  err: [["לומר על הבמה \"מעולם לא נפגשנו\". זה שקר שהמתנדב יתקן בקול.", "Saying on stage \"we have never met\". It is a lie the volunteer will correct aloud."]],
  drill: ["כתוב את שני התסריטים זה לצד זה: מה המתנדב חווה ומה הקהל חווה. בדוק שכל משפט שלך אמת בשניהם.", "Write the two scripts side by side: what the volunteer experiences and what the audience experiences. Check that every line of yours is true in both."]
});
L("g5", "mental2", 2, 12, "s", ["מבחן הספר של הוי", "The Hoy book test"],
  ["שלושה ספרים שאולים, בלי שום הכנה. הצופה בוחר עמוד וחושב על מילה. דייוויד הוי, 1963.", "Three borrowed books, no preparation at all. The spectator chooses a page and thinks of a word. David Hoy, 1963."], {
  fx: ["צופה אחד בוחר ספר. צופה שני עוצר אותך בעמוד אקראי בספר אחר. הראשון פותח את הספר שלו באותו עמוד, חושב על המילה הראשונה, ואתה אומר אותה.", "One spectator chooses a book. A second stops you at a random page in another book. The first opens their book at that page, thinks of the first word, and you name it."],
  need: ["שלושה ספרים כלשהם, רצוי שאולים מהמארח.", "Any three books, ideally borrowed from the host."],
  steps: [
    ["קח את שלושת הספרים והצג אותם. בזמן שאתה מדפדף באחד מהם \"כדי להראות שהוא רגיל\", הצץ במילה הראשונה בעמוד כלשהו וזכור אותה ואת מספר העמוד. נניח עמוד 84, המילה \"מדרגות\".", "Take the three books and show them. While riffling one \"to show it is ordinary\", glimpse the first word on some page and remember it with the page number. Say page 84, the word \"stairs\"."],
    ["הגש את שלושת הספרים לצופה א' ובקש ממנו לבחור אחד. אם בחר את הספר שלך, מצוין. אם לא, השתמש בבחירת הקוסם: \"תן אחד לחבר שלך\", עד שהספר שהצצת בו נמצא ביד של צופה.", "Offer the three books to spectator A to choose one. If they pick your book, good. If not, use equivoque: \"hand one to your friend\", until the book you glimpsed is in a spectator's hands."],
    ["קח ספר אחר. דפדף בפינות העמודים מול צופה ב' ובקש: \"אמור עצור\".", "Take another book. Riffle the page corners before spectator B and ask: \"say stop\"."],
    ["כשהוא עוצר, פתח את הספר בנקודה הזו, הסתכל על מספר העמוד, ואמור בקול ובביטחון: \"עמוד שמונים וארבע\". אינך מראה לאיש. סגור את הספר והנח אותו.", "When they stop, open the book at that point, look at the page number, and say aloud with confidence: \"page eighty-four\". Show no one. Close the book and put it down."],
    ["פנה לצופה א': \"פתח את הספר שלך בעמוד שמונים וארבע. הסתכל על המילה הראשונה. אל תאמר אותה.\"", "Turn to spectator A: \"open your book at page eighty-four. Look at the first word. Do not say it.\""],
    ["גלה את המילה בהדרגה: \"אני רואה משהו שעולים בו... לא מעלית. מדרגות.\"", "Reveal the word gradually: \"I see something one climbs... not a lift. Stairs.\""]
  ],
  why: ["השקר כולו הוא מספר אחד שנאמר בקול. הוא עובד כי לאף אחד אין סיבה לחשוד בפעולה כל כך פשוטה, וכי אתה סוגר את הספר לפני שמישהו חושב לבדוק.", "The entire lie is one number spoken aloud. It works because nobody has reason to doubt so simple an act, and because you close the book before anyone thinks to check."],
  script: ["\"הספרים לא שלי. הבחירה לא שלי. העמוד לא שלי. הדבר היחיד שלי כאן הוא מה שאני עומד לעשות.\"", "\"The books are not mine. The choice is not mine. The page is not mine. The only thing of mine here is what I am about to do.\""],
  tips: [["הצץ במילה ארוכה ומוחשית. \"מדרגות\" טובה מ\"של\".", "Glimpse a long, concrete word. \"Stairs\" beats \"of\"."],
         ["אל תמהר אחרי שאמרת את מספר העמוד. הנח את הספר ברוגע. מהירות תסגיר אותך.", "Do not hurry after calling the page. Put the book down calmly. Haste would betray you."]],
  err: [["להראות את העמוד לצופה ב'. הוא עצר, ותפקידו הסתיים.", "Showing the page to spectator B. They stopped you, and their part is over."]],
  drill: ["תרגל את ההצצה: פתח ספר, סגור, ואמור את המילה ואת העמוד. שלושים פעם, עד שמבט של חצי שנייה מספיק.", "Drill the glimpse: open a book, close it, and state the word and page. Thirty times, until a half-second look suffices."],
  yt: "hoy book test tutorial"
});
L("g6", "mental2", 3, 13, "s", ["מוצאים מרובים ואינדקס", "Multiple outs and the index"],
  ["ניבוי אחד שתמיד נכון, כי הכנת כמה ניבויים, והקהל רואה רק את זה שמתאים.", "One prediction that is always right, because you prepared several and the audience sees only the one that fits."], {
  fx: ["שלושה חפצים על השולחן. הצופה בוחר אחד בחופשיות מוחלטת, ומשנה את דעתו אם ירצה. הניבוי שלך חיכה שם כל הזמן.", "Three objects on the table. The spectator chooses one with complete freedom, changing their mind if they wish. Your prediction was waiting there all along."],
  need: ["שלושה חפצים, למשל כוס, ספר ושעון. מעטפה, שלושה פתקים וסרט דביק.", "Three objects, say a glass, a book and a watch. An envelope, three slips and tape."],
  steps: [
    ["ניבוי א': בתוך מעטפה שמונחת על השולחן, פתק: \"אתה תבחר בכוס\".", "Prediction A: inside an envelope lying on the table, a slip: \"you will choose the glass\"."],
    ["ניבוי ב': מודבק מתחת לספר, פתק: \"ידעתי שתבחר בספר\".", "Prediction B: taped beneath the book, a slip: \"I knew you would choose the book\"."],
    ["ניבוי ג': כתוב על גב המעטפה עצמה, שמונחת עם הגב למטה: \"השעון\".", "Prediction C: written on the back of the envelope itself, which lies back down: \"the watch\"."],
    ["תן לצופה לבחור, לשנות את דעתו ולהחליט סופית. אל תיגע בדבר.", "Let the spectator choose, change their mind and decide finally. Touch nothing."],
    ["בחר בכוס: \"פתח את המעטפה\". בחר בספר: \"הרם את הספר והסתכל מתחתיו\". בחר בשעון: \"הפוך את המעטפה\".", "They chose the glass: \"open the envelope\". The book: \"lift the book and look beneath\". The watch: \"turn the envelope over\"."],
    ["אחרי הגילוי, אסוף את החפצים ואת המעטפה בעצמך, בטבעיות, לפני שמישהו בודק את השאר.", "After the reveal, gather the objects and envelope yourself, naturally, before anyone examines the rest."],
    ["אינדקס כיס: אותו עיקרון ל-52 אפשרויות. מחיצות קרטון בכיס מחזיקות פתקים מקופלים בסדר ידוע, ואתה שולף במגע את הפתק של הקלף שנאמר.", "The pocket index: the same principle for 52 options. Cardboard dividers in a pocket hold folded slips in a known order, and you draw by touch the slip for the card named."]
  ],
  why: ["הקהל אינו יודע איפה הניבוי עד שאתה אומר לו. מקום הגילוי נראה כאילו נקבע מראש, ולכן אף אחד אינו מחפש מקומות נוספים.", "The audience does not know where the prediction is until you tell it. The place of revelation seems fixed in advance, so nobody looks for others."],
  tips: [["כל מוצא חייב להיות חזק באותה מידה. אם אחד מהם חלש, הקהל ירגיש שזה הפתרון הפחות טוב.", "Every out must be equally strong. If one is weak, the audience will sense it as the lesser solution."],
         ["שלב עם כפייה פסיכולוגית: הנח את החפץ שהכי סביר שייבחר במרכז, ותן לו את הגילוי הנקי ביותר.", "Combine with a psychological force: put the likeliest object in the centre and give it the cleanest reveal."]],
  err: [["לחזור על הקסם. בפעם השנייה הניבוי יהיה במקום אחר, וזה חושף הכול.", "Repeating the trick. The second time the prediction is elsewhere, which exposes everything."]],
  drill: ["הכן את שלושת המוצאים ותרגל את שלושת משפטי הגילוי עד שכל אחד נשמע כמו הסוף היחיד האפשרי.", "Set up the three outs and rehearse the three reveal lines until each sounds like the only possible ending."]
});
L("g7", "mental2", 2, 12, "s", ["כפיית PATEO ומטריצת הכפייה", "The PATEO force and the forcing matrix"],
  ["שתי כפיות שנראות כמו תהליך הוגן לחלוטין: אחת לחפצים ואחת למספרים.", "Two forces that look like a wholly fair procedure: one for objects and one for numbers."], {
  fx: ["מתוך חמישה חפצים, אתה והצופה מסלקים לסירוגין עד שנשאר אחד. או: הצופה מקיף מספרים בטבלה, מחבר, ומגיע לסכום שניבאת.", "From five objects, you and the spectator eliminate in turn until one is left. Or: the spectator circles numbers in a grid, adds them, and reaches the total you predicted."],
  need: ["חמישה חפצים וניבוי. לטבלה: נייר ועט.", "Five objects and a prediction. For the grid: paper and pen."],
  steps: [
    ["PATEO, לפי רוי בייקר: Pick Any Two, Eliminate One. אחד מצביע על שני חפצים, והשני מסלק אחד מהם. מתחלפים בתפקידים בכל סבב.", "PATEO, after Roy Baker: Pick Any Two, Eliminate One. One person points to two objects and the other removes one of them. Roles alternate each round."],
    ["כשאתה מצביע: הצבע תמיד על שני חפצים שאינם חפץ הכפייה. הצופה מסלק אחד מהם.", "When you point: always point to two objects that are not the force object. The spectator removes one."],
    ["כשהצופה מצביע: אם אחד מהשניים הוא חפץ הכפייה, סלק את השני. אם לא, סלק איזה שתרצה.", "When the spectator points: if one of the two is the force object, remove the other. If not, remove either."],
    ["מי מתחיל: עם מספר אי-זוגי של חפצים, אתה מצביע ראשון. עם מספר זוגי, הצופה מצביע ראשון. כך בסבב האחרון הצופה מצביע על שני הנותרים, ואתה מסלק.", "Who starts: with an odd number of objects, you point first. With an even number, the spectator points first. Then in the last round the spectator points to the final two and you remove."],
    ["מטריצת כפייה: בחר שמונה מספרים שסכומם הוא הניבוי, למשל 1, 4, 7, 2 ו-10, 3, 6, 5, שסכומם 38. כתוב ארבעה מהם מעל ארבע עמודות, וארבעה לצד ארבע שורות.", "The forcing matrix: pick eight numbers that total your prediction, such as 1, 4, 7, 2 and 10, 3, 6, 5, totalling 38. Write four above four columns and four beside four rows."],
    ["מלא כל משבצת בסכום של מספר השורה ומספר העמודה שלה, ומחק את מספרי השוליים. נשארת טבלה של שישה-עשר מספרים שנראים אקראיים.", "Fill each cell with the sum of its row number and column number, then erase the margin numbers. A grid of sixteen random-looking numbers remains."],
    ["הצופה מקיף מספר כלשהו ומוחק את כל השורה והעמודה שלו. הוא חוזר על כך עד שיש ארבעה מספרים מוקפים. סכומם תמיד 38.", "The spectator circles any number and crosses out its whole row and column. They repeat until four numbers are circled. Their total is always 38."]
  ],
  why: ["בשני המקרים הצופה מקבל החלטות אמיתיות בכל שלב. הכפייה נמצאת במבנה ולא בבחירה: ב-PATEO אינך מסכן את החפץ לעולם, ובטבלה כל בחירה של אחד מכל שורה ועמודה אוספת את כל שמונת המספרים המקוריים.", "In both cases the spectator makes real decisions at every step. The force lives in the structure, not the choice: in PATEO you never risk the object, and in the grid any pick of one per row and column gathers all eight original numbers."],
  tips: [["בנה את הטבלה סביב מספר בעל משמעות: שנת הלידה של חתן השמחה, או סכום שיוביל לעמוד ומילה בספר.", "Build the grid around a meaningful number: the guest of honour's birth year, or a total leading to a page and word in a book."],
         ["נסה את שתי השיטות במעבדת מטריצת הכפייה באתר.", "Try both methods in the site's forcing matrix lab."]],
  err: [["ב-PATEO, להסס כשאתה מסלק. החלט מהר, כאילו זה לא משנה.", "In PATEO, hesitating when you remove. Decide quickly, as if it did not matter."]],
  drill: ["שחק PATEO לבד עם חמישה, שישה ושבעה חפצים, ובדוק שחפץ הכפייה שורד תמיד.", "Play PATEO alone with five, six and seven objects and confirm the force object always survives."],
  lab: "lmatrix", yt: "PATEO force mentalism tutorial"
});
L("g8", "mental2", 3, 14, "s", ["שכפול ציור", "Drawing duplication"],
  ["הצופה מצייר ציור פשוט בסתר. אתה מצייר את אותו ציור. ארבע שיטות קלאסיות, מהפשוטה לנועזת.", "The spectator secretly makes a simple drawing. You draw the same thing. Four classic methods, from the simple to the bold."], {
  fx: ["צופה מצייר משהו על כרטיס ומכניס אותו למעטפה. אתה מצייר על לוח גדול. שני הציורים זהים.", "A spectator draws something on a card and seals it in an envelope. You draw on a large board. The two drawings match."],
  need: ["כרטיסים, טוש עבה, מעטפות אטומות, ולוח ציור גדול.", "Cards, a thick marker, opaque envelopes and a large drawing board."],
  steps: [
    ["מעטפת החלון: בצד הכתובת של מעטפה אטומה, חתוך חלון מלבני. החזק את המעטפה כשהחלון פונה אליך, מכוסה באצבעות.", "The window envelope: on the address side of an opaque envelope, cut a rectangular window. Hold the envelope with the window toward you, covered by your fingers."],
    ["הצופה מצייר ומגיש לך את הכרטיס עם הציור כלפי מטה. הכנס אותו למעטפה כשהציור פונה אל החלון. כשאתה סוגר את הדש ומרים את המעטפה, הציור גלוי לך.", "The spectator draws and hands you the card drawing-side down. Slide it into the envelope with the drawing facing the window. As you seal the flap and raise the envelope, the drawing is in your view."],
    ["קריאת עיפרון: אם אתה עומד במרחק ומסתכל כאילו הצידה, קצה העט העליון משרטט באוויר את תנועת היד. עיגול, קו ישר ומשולש קלים לזיהוי.", "Pencil reading: standing at a distance and apparently looking aside, the top of the pen traces the hand's motion in the air. A circle, a straight line and a triangle are easy to recognise."],
    ["העתק לחץ: הצופה מצייר על כרטיס שמונח על פנקס. בדף שמתחת נשאר חריץ. מבט באור צידי, או שפשוף עדין בעיפרון רך, מגלה את הציור.", "Impression: the spectator draws on a card resting on a pad. The sheet beneath keeps a groove. A look in raking light, or a soft pencil rubbed gently across, reveals the drawing."],
    ["קריעת מרכז: הציור נעשה במרכז פתק שנקרע, בדיוק כמו בשיעור על הפתקים.", "The centre tear: the drawing is made at the centre of a slip that is torn, exactly as in the billet lesson."],
    ["הגילוי: צייר לאט, עם היסוס. התחל מצורה כללית: \"משהו עגול... ויש קווים שיוצאים ממנו\". אל תעתיק בדיוק מושלם. ציור כמעט זהה משכנע יותר.", "The reveal: draw slowly, with hesitation. Begin from a general shape: \"something round... with lines coming out\". Do not copy perfectly. A nearly identical drawing convinces more."],
    ["הצג את שני הציורים זה לצד זה רק בסוף, ותן לצופה להוציא את שלו מהמעטפה בעצמו.", "Show the two drawings side by side only at the end, and let the spectator take theirs out of the envelope themselves."]
  ],
  why: ["ציור הוא אישי ובלתי צפוי, שלא כמו קלף או מספר, ולכן הקהל שולל מיד כפייה. מה שנשאר לו הוא רק \"הוא ראה\", ואת זה המעטפה האטומה שוללת.", "A drawing is personal and unpredictable, unlike a card or number, so the audience at once rules out a force. All that is left is \"he saw it\", and the opaque envelope rules that out."],
  script: ["\"אל תצייר משהו מסובך. משהו שילד היה מצייר. ואל תחשוב על המילה, תחשוב על הצורה, על הקווים.\"", "\"Do not draw anything complicated. Something a child would draw. And do not think of the word, think of the shape, the lines.\""],
  outs: ["אם ראית רק חלק מהציור, צייר את החלק הזה וכתוב לידו מילה שמתארת את התחושה. \"לא קיבלתי את הכול, אבל קיבלתי את זה\" הוא סוף טוב.", "If you saw only part of the drawing, draw that part and write beside it a word describing the feeling. \"I did not get all of it, but I got this\" is a good ending."],
  tips: [["בקש \"ציור פשוט\". רוב האנשים מציירים בית, שמש, עץ, פרח, לב, דג, חתול או סירה.", "Ask for \"a simple drawing\". Most people draw a house, sun, tree, flower, heart, fish, cat or boat."]],
  err: [["להחזיק את המעטפה מול העיניים. ההצצה נעשית בגובה המותן, בדרך אל השולחן.", "Holding the envelope before your eyes. The glimpse is made at waist height, on the way to the table."]],
  drill: ["בקש מחבר לצייר עשרה ציורים על כרטיסים, ותרגל את ההצצה במעטפת החלון. כמה זיהית במבט אחד?", "Have a friend make ten drawings on cards and drill the window envelope glimpse. How many did you catch in one look?"],
  yt: "drawing duplication mentalism window envelope"
});
L("g9", "mental2", 3, 14, "s", ["קריאת שרירים", "Contact mind reading"],
  ["חפץ מוסתר באולם בזמן שאתה בחוץ. צופה אוחז בפרק היד שלך וחושב על המקום. אתה מוביל אותו אליו. מיומנות אמיתית, בלי שום טריק.", "An object is hidden in the room while you are outside. A spectator holds your wrist and thinks of the place. You lead them to it. A genuine skill, with no trick at all."], {
  fx: ["אתה יוצא מהחדר. הקהל מחביא סיכה. אתה חוזר, צופה אוחז בידך, ובתוך דקה אתה מוצא אותה.", "You leave the room. The audience hides a pin. You return, a spectator holds your hand, and within a minute you find it."],
  need: ["חפץ קטן, חדר, ומתנדב שרוצה שתצליח.", "A small object, a room, and a volunteer who wants you to succeed."],
  steps: [
    ["הרקע: ושינגטון אירווינג בישופ וסטיוארט קמברלנד הופיעו כך בשנות השמונים של המאה התשע-עשרה. המנגנון הוא התגובה האידאומוטורית: מי שחושב על כיוון מזיז שרירים לעברו בלי לדעת.", "Background: Washington Irving Bishop and Stuart Cumberland performed this in the 1880s. The mechanism is the ideomotor response: someone thinking of a direction moves muscles toward it unawares."],
    ["בחר מתנדב שראה איפה החפץ הוחבא. בקש ממנו לאחוז בחוזקה בפרק יד שמאל שלך, מעל היד.", "Choose a volunteer who saw where the object was hidden. Ask them to grip your left wrist firmly, above the hand."],
    ["ההוראה היא העיקר: \"אל תחשוב על החפץ. חשוב על הכיוון. בכל רגע חשוב: ימינה, ישר, עצור. תכוון אותי במחשבה בלבד.\"", "The instruction is everything: \"do not think of the object. Think of the direction. At every moment think: right, straight, stop. Direct me by thought alone.\""],
    ["התחל ללכת מהר, כמעט בחוסר שיווי משקל. כשאתה נע בכיוון הנכון, היד שלו הולכת איתך בקלות. כשאתה טועה, אתה מרגיש התנגדות, כמו בלם עדין.", "Start walking fast, almost off balance. When you move the right way, their hand goes with you easily. When you go wrong you feel resistance, like a gentle brake."],
    ["נסה כיוונים בתנועות קצרות ומהירות: ימינה, שמאלה. הכיוון שבו אין התנגדות הוא הנכון.", "Test directions in short quick moves: right, left. The direction without resistance is the right one."],
    ["כשאתה מגיע לאזור הנכון, המתנדב נעצר מעצמו או שידו נרגעת. הושט את היד הפנויה מעלה ומטה: ההתנגדות תיעלם בגובה הנכון.", "When you reach the right area the volunteer stops of their own accord, or their hand relaxes. Move your free hand up and down: the resistance fades at the right height."],
    ["אחרי שהחפץ נמצא, שחרר את המתנדב בתודה. הוא ישבע שלא עזר לך.", "Once the object is found, release the volunteer with thanks. They will swear they gave you no help."]
  ],
  why: ["המתנדב אכן אינו מודע לתנועות שלו. המחשבה \"ימינה\" מייצרת דחף זעיר ימינה. ההליכה המהירה מגדילה את האותות, כי הוא צריך לעבוד כדי להישאר איתך.", "The volunteer truly is unaware of their movements. The thought \"right\" produces a tiny impulse to the right. Fast walking amplifies the signals, because they must work to stay with you."],
  outs: ["אם המתנדב אינו נותן שום אות, עצור: \"אתה חושב על החפץ ולא על הכיוון. תן לי מישהו אחר שראה.\" החלפת מתנדב היא חלק לגיטימי מההצגה.", "If the volunteer gives no signal, stop: \"you are thinking of the object, not the direction. Give me someone else who saw.\" Changing volunteer is a legitimate part of the presentation."],
  tips: [["התחל את התרגול כשאתה אוחז בפרק היד של המתנדב, במקום שהוא יאחז בשלך. האותות חזקים יותר.", "Begin practice by holding the volunteer's wrist, rather than having them hold yours. The signals are stronger."],
         ["זו אינה שיטה בטוחה במאה אחוזים. היא משתפרת מאוד עם ניסיון, ולכן מנטליסטים מתרגלים אותה שנים.", "This is not a hundred percent method. It improves greatly with experience, which is why mentalists practise it for years."]],
  err: [["ללכת לאט ובזהירות. האיטיות מעלימה את האותות.", "Walking slowly and carefully. Slowness wipes out the signals."]],
  drill: ["תרגל עם בן משפחה: עשר הסתרות בחדר אחד. רשום כמה מצאת וכמה זמן לקח.", "Practise with a family member: ten hidings in one room. Log how many you found and how long each took."],
  yt: "contact mind reading muscle reading hellstromism tutorial"
});
L("g10", "mental2", 2, 11, "s", ["ראייה בלי עיניים", "The blindfold act"],
  ["עיניים מכוסות, ובכל זאת אתה מתאר חפצים, קורא מספרים והולך בין הכיסאות. הקלאסיקה של קודה בוקס.", "Eyes covered, and still you describe objects, read numbers and walk between the chairs. Kuda Bux's classic."], {
  fx: ["צופה קושר מטפחת על עיניך. צופים מרימים חפצים, ואתה אומר מה הם, כולל מספר סידורי של שטר.", "A spectator ties a cloth over your eyes. Spectators hold up objects and you say what they are, down to the serial number of a banknote."],
  need: ["מטפחת בד עבה, או כיסוי עיניים רגיל של שינה.", "A thick cloth handkerchief, or an ordinary sleep mask."],
  steps: [
    ["העיקרון הפשוט ביותר: שום כיסוי עיניים שנקשר על הפנים אינו אוטם את הרווח שבין הלחי לאף. במבט חד כלפי מטה רואים רצועה צרה של העולם.", "The simplest principle: no blindfold tied on the face seals the gap between cheek and nose. Looking sharply downward one sees a narrow strip of the world."],
    ["בזמן הקשירה, כווץ את המצח והרם גבות. כשתרפה אחר כך, הבד יעלה מעט והרווח יגדל.", "During the tying, furrow the brow and raise the eyebrows. When you relax afterwards the cloth rides up slightly and the gap grows."],
    ["אל תטה את הראש לאחור כדי לראות. במקום זה, בקש שיחזיקו את החפץ נמוך: \"החזק אותו מעל כף היד שלי\", והושט יד בגובה המותן.", "Do not tilt your head back to see. Instead ask for the object to be held low: \"hold it above my palm\", and extend a hand at waist height."],
    ["שחק את העיוורון: הושט יד מהוססת, גע בחפץ, סובב את הפנים הצידה כאילו אתה מקשיב. המשחק חשוב מהשיטה.", "Act the blindness: reach hesitantly, touch the object, turn your face aside as if listening. The acting matters more than the method."],
    ["תאר בהדרגה: \"מתכת... עגול... יש עליו כיתוב\". קרא מספר סידורי ספרה אחר ספרה, בהפסקות.", "Describe by degrees: \"metal... round... it has writing\". Read a serial number digit by digit, with pauses."],
    ["קודה בוקס כיסה את עיניו בבצק, בצמר גפן ובתחבושות, ועדיין קרא. גם בשכבות האלה נשאר נתיב ראייה לאורך האף, והוא שיחק את השאר.", "Kuda Bux covered his eyes with dough, cotton wool and bandages, and still read. Even under those layers a sightline remained along the nose, and he acted the rest."]
  ],
  why: ["הקהל בודק את מה שמול העיניים: האם הבד אטום, האם הוא הדוק. הוא אינו חושב על הכיוון היחיד שבו עין יכולה להסתכל בלי להזיז את הראש.", "The audience tests what is in front of the eyes: is the cloth opaque, is it tight. It does not think of the one direction an eye can look without the head moving."],
  tips: [["תן לצופה לבדוק את המטפחת על עיניו שלו קודם. הוא יאשר שאינו רואה דרכה, וזה נכון.", "Let a spectator test the cloth over their own eyes first. They will confirm they cannot see through it, which is true."],
         ["שלב עם שיטות אחרות: קוד מילולי עם עוזר, או מידע מטרום-מופע. כך לא כל הגילויים תלויים בהצצה.", "Mix in other methods: a verbal code with an assistant, or pre-show information. Then not every reveal depends on the peek."]],
  err: [["ללכת בביטחון מלא. עיוור אמיתי בודק את הדרך.", "Walking with full confidence. A truly blind person checks the way."]],
  drill: ["קשור מטפחת, ותרגל לקרוא כותרות עיתון שמונחות על שולחן בלי להזיז את הראש.", "Tie on a cloth and practise reading newspaper headlines lying on a table without moving your head."],
  yt: "blindfold act mentalism method"
});
L("g11", "mental2", 2, 12, "s", ["כיפוף מתכת", "Metal bending"],
  ["כפית מתרככת ומתכופפת בין האצבעות, ומפתח מתעקם ביד של הצופה. השיטות שמאחורי התופעה משנות השבעים.", "A spoon softens and bends between the fingers, and a key curls in a spectator's hand. The methods behind the phenomenon of the 1970s."], {
  fx: ["אתה משפשף בעדינות את צוואר הכפית, והיא מתכופפת לאט כלפי מטה מול העיניים.", "You gently rub the neck of a spoon and it slowly bends downward before their eyes."],
  need: ["כפיות מתכת זולות ומפתח ישן ורך. לעולם לא רכוש של מישהו אחר בלי רשות.", "Cheap metal spoons and an old soft key. Never someone else's property without permission."],
  steps: [
    ["אשליית הכיפוף: אחוז את ידית הכפית בשני אגרופים, זה מעל זה, כשקערת הכפית נשענת על השולחן. האגרוף העליון מסתיר את קצה הידית.", "The bending illusion: grip the spoon's handle in two fists, one above the other, with the bowl resting on the table. The upper fist hides the end of the handle."],
    ["לחץ כלפי מטה. בפועל, תן לידית להחליק ולצנוח בתוך האגרופים, כשרק הזרת התחתונה אוחזת בה. מלפנים זה נראה בדיוק כמו כפית שמתכופפת בזווית ישרה.", "Press downward. In fact let the handle slide and drop inside the fists, held only by the lower little finger. From the front it looks exactly like a spoon bending to a right angle."],
    ["הכיפוף האמיתי: נעשה מראש או ברגע של הסחת דעת, בלחיצה אחת חזקה של האגודל על צוואר הכפית כנגד השולחן או כנגד היד השנייה. זה לוקח חצי שנייה.", "The real bend: done beforehand or in a moment of misdirection, by one strong push of the thumb on the neck of the spoon against the table or the other hand. It takes half a second."],
    ["הסתרת הכיפוף: כפית מכופפת שמוחזקת בצדודית מדויקת מול הקהל, כשהכיפוף פונה אליהם, נראית ישרה.", "Hiding the bend: a bent spoon held exactly edge-on to the audience, with the bend pointing at them, looks straight."],
    ["הגילוי האיטי: שפשף את הצוואר וסובב את הכפית באיטיות רבה בין האצבעות. הכיפוף נכנס לשדה הראייה בהדרגה, ונראה כאילו המתכת מתרככת ונופלת.", "The slow reveal: rub the neck and rotate the spoon very slowly between the fingers. The bend enters view by degrees, and the metal seems to soften and droop."],
    ["מפתח: כופף אותו מראש בסתר, על ידי הכנסת קצהו לחריץ של מפתח אחר או כנגד קצה שולחן. הנח אותו בכף ידו של הצופה כשהכיפוף מוסתר באצבעותיך, סגור את ידו, ובקש שיתרכז.", "A key: bend it secretly beforehand by setting its tip in the slot of another key or against a table edge. Place it in the spectator's palm with the bend hidden by your fingers, close their hand, and ask them to concentrate."]
  ],
  why: ["העין אינה מסוגלת להבחין בין מתכת שמתכופפת לבין מתכת מכופפת שמסתובבת לאט. הזמן הארוך של השפשוף מרחיק את רגע הכיפוף האמיתי מרגע האפקט.", "The eye cannot tell metal that is bending from bent metal that is slowly rotating. The long rubbing separates the moment of the real bend from the moment of the effect."],
  script: ["\"אני לא יודע למה זה קורה. זה מרגיש כמו חמאה שיצאה מהמקרר. תסתכלו על הצוואר, שם זה מתחיל.\"", "\"I do not know why this happens. It feels like butter out of the fridge. Watch the neck, that is where it starts.\""],
  tips: [["הצג זאת כתופעה מוזרה ולא כהוכחה לכוחות. אתה מבדר, לא מגייס מאמינים.", "Present it as a strange phenomenon, not as proof of powers. You are entertaining, not recruiting believers."]],
  err: [["לכופף מהר מול הקהל. הכיפוף האמיתי לעולם אינו נראה. רק תוצאתו מתגלה.", "Bending fast in view. The real bend is never seen. Only its result is revealed."]],
  drill: ["מול מראה: מצא את הזווית המדויקת שבה כפית מכופפת נראית ישרה, ותרגל את הסיבוב האיטי.", "Before a mirror: find the exact angle at which a bent spoon looks straight, and drill the slow rotation."],
  yt: "spoon bending trick tutorial mentalism"
});
L("g12", "mental2", 3, 12, "s", ["החפיסה המושלכת", "The tossed-out deck"],
  ["שלושה אנשים בקהל מציצים כל אחד בקלף, בחפיסה שנזרקת ביניהם. אתה קורא את מחשבות שלושתם בבת אחת. דייוויד הוי.", "Three people in the audience each peek at a card in a deck tossed among them. You read all three minds at once. David Hoy."], {
  fx: ["חפיסה כרוכה בגומיות נזרקת לקהל. שלושה אנשים פותחים פינה ומציצים בקלף. אתה מבקש מהם לעמוד, מונה כמה קלפים, ושלושתם מתיישבים.", "A deck bound with rubber bands is tossed into the audience. Three people lift a corner and peek at a card. You ask them to stand, name some cards, and all three sit down."],
  need: ["חפיסה שמורכבת משלושה קלפים בלבד שחוזרים על עצמם שוב ושוב, למשל שבע לב, מלך תלתן וארבע יהלום, ושתי גומיות רחבות.", "A deck made of only three cards repeated over and over, say the seven of hearts, king of clubs and four of diamonds, and two wide rubber bands."],
  steps: [
    ["כרוך את החפיסה בגומיות לאורך ולרוחב, כך שאי אפשר לפרוס אותה, רק לפתוח פינה ולהציץ בקלף אחד.", "Bind the deck with the bands lengthwise and across, so it cannot be spread, only opened at a corner to peek at one card."],
    ["זרוק את החפיסה לאדם בקהל. \"פתח במקום כלשהו, הצץ בקלף אחד, וזכור אותו. זרוק אותה למישהו רחוק ממך.\" וכך לשלושה אנשים.", "Toss the deck to someone in the audience. \"Open it anywhere, peek at one card, and remember it. Toss it to someone far from you.\" And so for three people."],
    ["בקש שהחפיסה תוחזר אליך או תונח בצד. בקש משלושת הצופים לעמוד ולהתרכז.", "Have the deck returned or set aside. Ask the three spectators to stand and concentrate."],
    ["\"אני מקבל כמה קלפים בבת אחת, וקשה לי להפריד. אני אגיד את מה שאני רואה. אם שמעתם את הקלף שלכם, שבו.\"", "\"I am getting several cards at once and cannot separate them. I will say what I see. If you hear your card, sit down.\""],
    ["אמור חמישה קלפים: שלושת הקלפים שבחפיסה, ושניים אחרים ביניהם: \"שבע לב... תשע עלה... מלך תלתן... שניים... לא, ארבע יהלום.\"", "Name five cards: the three in the deck, with two others among them: \"seven of hearts... nine of spades... king of clubs... a two... no, the four of diamonds.\""],
    ["שלושתם מתיישבים. הקהל מסיק שקראת שלוש מחשבות. שני הקלפים העודפים נתפסים כטעויות קטנות שמוכיחות שזה אמיתי.", "All three sit. The audience concludes you read three minds. The two extra cards are taken as small misses proving it is real."]
  ],
  why: ["כל צופה חושב שרק הוא ראה את הקלף שלו, והקהל חושב שנבחרו שלושה קלפים שונים מתוך חמישים ושניים. הישיבה המשותפת מאשרת הכול בלי שאף אחד אמר מילה.", "Each spectator thinks only they saw their card, and the audience thinks three different cards were chosen from fifty-two. The shared sitting-down confirms everything without anyone saying a word."],
  outs: ["אם מישהו נשאר לעמוד, שאל: \"איזה קלף היה לך?\" אם זה אחד מהשלושה, הוא פשוט לא שמע. אם זה קלף אחר, הוא טועה בזיכרון: \"ראית אדום, נכון? התבלבלנו שנינו.\" והמשך.", "If someone stays standing, ask: \"which card did you have?\" If it is one of the three, they simply did not hear. If another card, their memory slipped: \"you saw red, right? We both got muddled.\" And move on."],
  tips: [["פנה לכל אחד מהשלושה בנפרד אחרי שהתיישבו, ואמור לו פרט נוסף על הקלף שלו בעזרת קריאה קרה: \"שלך היה אדום, נכון?\"", "Address each of the three after they sit and give one more detail about their card by cold reading: \"yours was red, was it not?\""],
         ["אל תשאיר את החפיסה בהישג יד אחרי הקטע.", "Do not leave the deck within reach after the piece."]],
  err: [["לומר רק את שלושת הקלפים. בלי שני הקלפים העודפים, מישהו יבין שכולם ראו מאותה רשימה קצרה.", "Naming only the three cards. Without the two extras someone will realise all saw from the same short list."]],
  drill: ["תרגל את משפט חמשת הקלפים עד שהוא נשמע כמו חיפוש אמיתי, עם הפסקות ותיקון עצמי.", "Rehearse the five-card line until it sounds like genuine searching, with pauses and a self-correction."],
  yt: "tossed out deck mentalism explained"
});

/* ───────── Memory and mental feats ───────── */
L("h1", "mem", 1, 11, "t", ["שיטת הקישור וארמון הזיכרון", "The link system and the memory palace"],
  ["הזיכרון אינו שריר, הוא טכניקה. שתי השיטות שמאחורי כל מופע זיכרון.", "Memory is not a muscle, it is a technique. The two systems behind every memory act."], {
  steps: [
    ["העיקרון: המוח זוכר תמונות, מקומות וסיפורים, ושוכח רשימות. כל שיטת זיכרון הופכת מידע יבש לתמונה מוזרה במקום מוכר.", "The principle: the brain remembers pictures, places and stories, and forgets lists. Every memory system turns dry information into a strange picture in a familiar place."],
    ["שיטת הקישור: כדי לזכור רשימה, קשר כל פריט לבא אחריו בתמונה מוגזמת. חלב, מפתח, מטרייה: קרטון חלב ענק ננעל במפתח זהב, והמפתח נפתח כמו מטרייה.", "The link system: to remember a list, tie each item to the next in an exaggerated image. Milk, key, umbrella: a giant milk carton is locked with a golden key, and the key opens out like an umbrella."],
    ["כללי התמונה: גדולה מהחיים, בתנועה, מצחיקה או מבהילה, ואתה נמצא בתוכה. תמונה הגיונית נשכחת.", "Rules for an image: larger than life, in motion, funny or alarming, and you are inside it. A sensible image is forgotten."],
    ["ארמון הזיכרון: בחר מסלול קבוע בבית שלך עם עשר תחנות: דלת, מתלה, ספה, טלוויזיה, שולחן וכן הלאה. הנח תמונה אחת בכל תחנה.", "The memory palace: choose a fixed route through your home with ten stations: door, coat rack, sofa, television, table and so on. Place one image at each station."],
    ["לשליפה, לך במסלול בדמיון. התחנות מחזירות את התמונות לפי הסדר, ואפשר גם לקפוץ ישר לתחנה שבע.", "To recall, walk the route in imagination. The stations return the images in order, and you can also jump straight to station seven."],
    ["מופע: בקש מהקהל עשרים חפצים, כתוב אותם על לוח עם מספרים, ואז הפנה את הגב ללוח ואמור את כולם קדימה, אחורה ולפי מספר.", "An act: ask the audience for twenty objects, write them on a board with numbers, then turn your back to the board and recite them forward, backward and by number."]
  ],
  tips: [["הרחב את הארמון בהדרגה: עשר תחנות בכל חדר, חמישה חדרים, ויש לך חמישים מקומות.", "Extend the palace gradually: ten stations per room, five rooms, and you have fifty places."]],
  drill: ["בקש ממישהו עשרים מילים אקראיות. שנן אותן בארמון, וחזור עליהן אחרי שעה ואחרי יום.", "Ask someone for twenty random words. Memorise them in the palace and recite them after an hour and after a day."]
});
L("h2", "mem", 2, 12, "t", ["שיטת המייג'ור: מספרים שהופכים למילים", "The Major system: numbers that become words"],
  ["קוד בן ארבע מאות שנה שהופך כל מספר למילה, וכל מילה לתמונה. הבסיס לזכירת מספרי טלפון, תאריכים וחפיסות.", "A four-hundred-year-old code that turns any number into a word, and any word into a picture. The basis for memorising phone numbers, dates and decks."], {
  steps: [
    ["כל ספרה מקבלת צליל של עיצור. התנועות אינן נספרות, ולכן אפשר להוסיף אותן בחופשיות כדי ליצור מילים.", "Each digit gets a consonant sound. Vowels do not count, so they can be added freely to make words."],
    ["הקוד המקובל באנגלית: 0 הוא s או z. 1 הוא t או d. 2 הוא n. 3 הוא m. 4 הוא r. 5 הוא l. 6 הוא j, sh או ch. 7 הוא k או g. 8 הוא f או v. 9 הוא p או b.", "The standard code in English: 0 is s or z. 1 is t or d. 2 is n. 3 is m. 4 is r. 5 is l. 6 is j, sh or ch. 7 is k or g. 8 is f or v. 9 is p or b."],
    ["עוגנים לזכירה: ל-t יש קו אנכי אחד, ל-n שתי רגליים, ל-m שלוש. r היא האות האחרונה של four. L היא חמישים בספרות רומיות. p היא תשע הפוכה.", "Anchors: t has one downstroke, n has two legs, m has three. R is the last letter of four. L is fifty in Roman numerals. P is a mirrored nine."],
    ["אפשר להתאים לעברית באותו היגיון: ס/ז, ט/ת/ד, נ, מ, ר, ל, ש/ג', ק/כ/ג, פ רפה/ו, פ דגושה/ב. העיקר שתבחר קוד אחד ותדבק בו.", "The code adapts to Hebrew by the same logic of sounds. What matters is choosing one code and keeping to it."],
    ["בנה מאה מילות יתד, אחת לכל מספר מ-00 עד 99. למשל 32 הוא moon, 41 הוא road, 97 הוא book. אלה התמונות הקבועות שלך.", "Build a hundred peg words, one for each number from 00 to 99. For example 32 is moon, 41 is road, 97 is book. These are your fixed images."],
    ["כדי לזכור 324197, קשר ירח, דרך וספר: ירח מתגלגל על דרך ונוחת על ספר פתוח.", "To remember 324197, link moon, road and book: a moon rolls down a road and lands on an open book."],
    ["מופע: צופה כותב מספר בן עשרים ספרות על לוח. אתה מסתכל עליו דקה, מפנה את הגב, ואומר אותו קדימה ואחורה.", "An act: a spectator writes a twenty-digit number on a board. You study it for a minute, turn your back, and recite it forward and backward."]
  ],
  tips: [["למד עשר מילות יתד ביום. בתוך עשרה ימים הרשימה כולה שלך.", "Learn ten peg words a day. Within ten days the whole list is yours."]],
  drill: ["כתוב את מאה מילות היתד שלך, ותרגל המרה בשני הכיוונים עד שכל מספר מעלה תמונה בפחות משנייה.", "Write out your hundred peg words and drill conversion both ways until each number raises an image in under a second."]
});
L("h3", "mem", 3, 14, "s", ["חפיסה בעל פה", "The memorised deck"],
  ["חמישים ושניים קלפים בסדר קבוע שאתה יודע כמו את האלף-בית. הכלי החזק ביותר בקסמי קלפים, כי החפיסה נראית מעורבבת באמת.", "Fifty-two cards in a fixed order that you know like the alphabet. The most powerful tool in card magic, because the deck really does look mixed."], {
  fx: ["צופה אומר מספר, ואתה אומר איזה קלף נמצא שם. הוא אומר קלף, ואתה חותך ישר אליו. הוא שולף קלף מהאמצע, ואתה יודע מהו בלי להסתכל.", "A spectator calls a number and you say which card lies there. They name a card and you cut straight to it. They pull a card from the middle and you know it without looking."],
  need: ["חפיסה, וחודש של שינון.", "A deck, and a month of memorising."],
  steps: [
    ["טרוף חפיסה היטב ורשום את הסדר שיצא. זה הסטאק שלך. אפשר גם ללמוד סטאק מפורסם כמו של אהרונסון או טמריס מהספרים שלהם.", "Shuffle a deck well and write down the order. This is your stack. You can also learn a published stack such as Aronson's or Tamariz's from their books."],
    ["תן לכל קלף תמונה קבועה. שיטה נפוצה: האות הראשונה של הסדרה ועוד צליל המייג'ור של הערך. שלוש לב באנגלית: h ועוד m, כלומר ham.", "Give each card a fixed image. A common method: the first letter of the suit plus the Major sound of the value. Three of hearts in English: h plus m, giving ham."],
    ["לכל מיקום מ-1 עד 52 יש כבר תמונת יתד משיטת המייג'ור. קשר את תמונת המיקום לתמונת הקלף: במקום 32 (ירח) נמצא שלוש לב (חזיר): חזיר מרחף על הירח.", "Each position from 1 to 52 already has a Major peg image. Link the position image to the card image: at position 32 (moon) lies the three of hearts (ham): a ham floating on the moon."],
    ["למד שבעה קלפים ביום וחזור על כל הקודמים. אחרי שבוע תדע את כולם לאט. אחרי חודש של חזרות יומיות, התמונות נעלמות ונשארת ידיעה ישירה.", "Learn seven cards a day and review all earlier ones. After a week you know them all slowly. After a month of daily review the images fade and direct knowledge remains."],
    ["שימוש ראשון: צופה חותך ולוקח את הקלף העליון. הצצה בקלף התחתון אומרת לך את מיקומו, והקלף שנלקח הוא הבא בסטאק.", "First use: a spectator cuts and takes the top card. A glimpse of the bottom card tells you its position, and the card taken is the next in the stack."],
    ["שימוש שני: צופה אומר קלף. אתה יודע את מיקומו, למשל 32, מעריך את העובי וחותך קרוב, ומתקן בכמה קלפים אחרי הצצה אחת.", "Second use: a spectator names a card. You know its position, say 32, estimate the thickness and cut near, then adjust by a few cards after one glimpse."],
    ["חיתוכים שלמים אינם מקלקלים את הסדר המעגלי, וטריפות מזויפות שומרות עליו. לעולם אל תיתן לצופה לטרוף.", "Complete cuts do not harm the cyclic order and false shuffles preserve it. Never let a spectator shuffle."]
  ],
  why: ["חפיסה מסודרת כמו סי סטבינס נחשפת כשפורסים אותה. חפיסה בעל פה היא אקראית באמת, ואפשר לפרוס אותה עם הפנים למעלה מול מומחה.", "A patterned deck like Si Stebbins is exposed when spread. A memorised deck is truly random and can be spread face up before an expert."],
  tips: [["תרגל עם אפליקציית כרטיסיות או עם החפיסה עצמה: הפוך קלף, אמור את מספרו.", "Drill with a flashcard app or the deck itself: turn a card, say its number."]],
  err: [["להפסיק לחזור. סטאק שלא מתרגלים שבועיים מתחיל להתפורר.", "Stopping the reviews. A stack left unpractised for two weeks starts to crumble."]],
  drill: ["שבוע ראשון: שבעה קלפים ביום. בסוף כל יום, אמור את כל מה שלמדת קדימה ואחורה.", "Week one: seven cards a day. At the end of each day recite everything learned forward and backward."],
  yt: "memorized deck how to memorize a stack"
});
L("h4", "mem", 2, 10, "s", ["ריבוע קסם מיידי", "The instant magic square"],
  ["צופה אומר מספר, ואתה ממלא בתוך שניות טבלה של ארבע על ארבע שכל שורה, עמודה ואלכסון שלה מסתכמים בו.", "A spectator calls a number and within seconds you fill a four-by-four grid whose every row, column and diagonal adds up to it."], {
  fx: ["\"מספר בין 34 ל-100.\" הוא אומר 67. אתה כותב שישה-עשר מספרים במהירות. כל שורה: 67. כל עמודה: 67. האלכסונים: 67. ארבע הפינות: 67.", "\"A number between 34 and 100.\" They say 67. You write sixteen numbers at speed. Every row: 67. Every column: 67. The diagonals: 67. The four corners: 67."],
  need: ["לוח וטוש. זיכרון של תבנית אחת.", "A board and a marker. One memorised template."],
  steps: [
    ["שנן את התבנית. שורה ראשונה: N-20, 1, 12, 7. שורה שנייה: 11, 8, N-21, 2. שורה שלישית: 5, 10, 3, N-18. שורה רביעית: 4, N-19, 6, 9.", "Memorise the template. Row one: N-20, 1, 12, 7. Row two: 11, 8, N-21, 2. Row three: 5, 10, 3, N-18. Row four: 4, N-19, 6, 9."],
    ["שנים-עשר מספרים קבועים תמיד. רק ארבע משבצות תלויות במספר שנאמר: N פחות 20, פחות 21, פחות 18 ופחות 19.", "Twelve numbers are always fixed. Only four cells depend on the number called: N minus 20, minus 21, minus 18 and minus 19."],
    ["עבור 67 ארבע המשבצות הן 47, 46, 49 ו-48.", "For 67 the four cells are 47, 46, 49 and 48."],
    ["מלא את הטבלה בסדר מפוזר ולא שורה אחר שורה. כך זה נראה כמו חישוב ולא כמו תבנית.", "Fill the grid in scattered order, not row by row. It then looks like calculation, not a template."],
    ["הוכח: חבר שורה, עמודה ואלכסון עם הקהל. אחר כך הראה שגם ארבע הפינות, ארבע המשבצות המרכזיות וכל רביע של ארבע משבצות נותנים את אותו סכום.", "Prove it: add a row, a column and a diagonal with the audience. Then show that the four corners, the four central cells and each quadrant of four also give the same total."],
    ["מדוע 34 ומעלה: מתחת ל-34 חלק מהמספרים יוצאים קטנים מהקבועים או חוזרים עליהם. מעל 100 המספרים הגדולים בולטים מדי.", "Why 34 and up: below 34 some numbers fall under the fixed ones or repeat them. Above 100 the large numbers stand out too much."]
  ],
  why: ["הקהל רואה שישה-עשר מספרים ועשרות סכומים שמתאימים. הוא אינו מעלה בדעתו ששלושה רבעים מהטבלה נכתבו לפני שהמספר נאמר.", "The audience sees sixteen numbers and dozens of matching sums. It never occurs to them that three quarters of the grid was fixed before the number was called."],
  script: ["\"אני לא טוב בחשבון. אבל יש מספרים שפשוט מסתדרים לי. תנו לי מספר, ואל תהיו נחמדים.\"", "\"I am no good at arithmetic. But some numbers simply fall into place for me. Give me a number, and do not be kind.\""],
  tips: [["זה סוגר מצוין למופע מנטליזם: חזותי, מהיר, וכולם יכולים לבדוק אותו.", "This makes a fine closer for a mentalism act: visual, quick, and everyone can check it."],
         ["תרגל במעבדת ריבוע הקסם באתר עד שאתה ממלא טבלה בפחות מעשרים שניות.", "Drill in the site's magic square lab until you fill a grid in under twenty seconds."]],
  err: [["לטעות בחיסור תחת לחץ. חשב את ארבעת המספרים בראש לפני שאתה מתחיל לכתוב.", "Slipping on the subtraction under pressure. Work out the four numbers in your head before you start writing."]],
  drill: ["עשרה ריבועים ביום למספרים אקראיים, עם שעון.", "Ten squares a day for random numbers, against a clock."],
  lab: "lsq", yt: "instant magic square any number tutorial"
});
L("h5", "mem", 2, 12, "s", ["יום בשבוע לכל תאריך", "The day of the week for any date"],
  ["צופה אומר את תאריך הלידה שלו, ואתה אומר מיד באיזה יום בשבוע הוא נולד. חישוב אמיתי שכל אחד יכול ללמוד.", "A spectator states their date of birth and you say at once which weekday it was. A genuine calculation anyone can learn."], {
  fx: ["\"מתי נולדת?\" \"18 בדצמבר 1987.\" \"יום שישי.\" הוא בודק בטלפון. נכון.", "\"When were you born?\" \"18 December 1987.\" \"A Friday.\" They check on a phone. Correct."],
  need: ["זיכרון של שנים-עשר קודים, ותרגול.", "Twelve memorised codes, and practice."],
  steps: [
    ["קודי החודשים, מינואר עד דצמבר: 0, 3, 3, 6, 1, 4, 6, 2, 5, 0, 3, 5. שנן אותם כשלושה מספרים: 033, 614, 625, 035.", "Month codes, January to December: 0, 3, 3, 6, 1, 4, 6, 2, 5, 0, 3, 5. Memorise them as four numbers: 033, 614, 625, 035."],
    ["קוד השנה: קח את שתי הספרות האחרונות של השנה, הוסף להן רבע מהן (מעוגל כלפי מטה), וחשב את השארית בחלוקה לשבע. עבור 87: 87 ועוד 21 הם 108, ושארית החלוקה בשבע היא 3.", "Year code: take the last two digits of the year, add a quarter of them (rounded down), and find the remainder on division by seven. For 87: 87 plus 21 is 108, and the remainder by seven is 3."],
    ["קוד המאה: לשנות ה-1900 הוסף 0. לשנות ה-2000 הוסף 6.", "Century code: for the 1900s add 0. For the 2000s add 6."],
    ["חבר: היום בחודש, קוד החודש, קוד השנה וקוד המאה. עבור 18 בדצמבר 1987: 18 ועוד 5 ועוד 3 ועוד 0 הם 26.", "Add: the day of the month, month code, year code and century code. For 18 December 1987: 18 plus 5 plus 3 plus 0 is 26."],
    ["חשב את השארית בחלוקה לשבע: 26 נותן 5. אפס הוא יום ראשון, 1 שני, 2 שלישי, 3 רביעי, 4 חמישי, 5 שישי, 6 שבת. התשובה: יום שישי.", "Find the remainder by seven: 26 gives 5. Zero is Sunday, 1 Monday, 2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday. The answer: Friday."],
    ["תיקון לשנה מעוברת: אם התאריך בינואר או בפברואר של שנה מעוברת, הפחת אחד מהתוצאה.", "Leap year correction: if the date falls in January or February of a leap year, subtract one from the result."],
    ["קיצור: הפחת כפולות של שבע בכל שלב. 18 הופך ל-4 מיד, ואז 4 ועוד 5 ועוד 3 הם 12, כלומר 5.", "Shortcut: cast out sevens at every step. 18 becomes 4 at once, then 4 plus 5 plus 3 is 12, which is 5."]
  ],
  why: ["זה אינו טריק, וזה כוחו: כל אחד בקהל יכול לבדוק את התשובה בטלפון, ואין שום דבר להסתיר. מופע שמשלב יכולת אמיתית מחזק את האמינות של כל השאר.", "This is no trick, and that is its strength: anyone in the audience can check the answer on a phone and there is nothing to hide. An act that includes a real ability lends credibility to all the rest."],
  tips: [["שנן מראש את קוד השנה של השנים הנפוצות בקהל שלך, למשל 1970 עד 2010. זה חוסך את רוב החישוב.", "Memorise in advance the year codes for the years common in your audience, say 1970 to 2010. It saves most of the sum."],
         ["תרגל במאמן התאריכים במעבדה.", "Drill with the date trainer in the lab."]],
  err: [["לשכוח את תיקון השנה המעוברת. זו הטעות היחידה שחוזרת אצל כולם.", "Forgetting the leap year correction. It is the one mistake everyone repeats."]],
  drill: ["עשרים תאריכים ביום במעבדה. המטרה: פחות מחמש שניות לתאריך.", "Twenty dates a day in the lab. The goal: under five seconds a date."],
  lab: "lday", yt: "day of the week any date mental calculation"
});
L("h6", "mem", 2, 9, "s", ["שורש שלישי בהרף עין", "Lightning cube roots"],
  ["צופה מעלה בשלישית מספר דו-ספרתי במחשבון ואומר את התוצאה. אתה אומר את המספר המקורי לפני שהוא מסיים לדבר.", "A spectator cubes a two-digit number on a calculator and states the result. You name the original number before they finish speaking."], {
  fx: ["\"שלוש מאות שמונים ותשעה אלף, ושבע-עשרה.\" \"שבעים ושלוש.\"", "\"Three hundred and eighty-nine thousand and seventeen.\" \"Seventy-three.\""],
  need: ["זיכרון של תשעה מספרים.", "Nine memorised numbers."],
  steps: [
    ["שנן את החזקות השלישיות של 1 עד 9: 1, 8, 27, 64, 125, 216, 343, 512, 729.", "Memorise the cubes of 1 to 9: 1, 8, 27, 64, 125, 216, 343, 512, 729."],
    ["שים לב לספרה האחרונה של כל אחת: 1, 8, 7, 4, 5, 6, 3, 2, 9. כל ספרה מופיעה פעם אחת בלבד.", "Note the last digit of each: 1, 8, 7, 4, 5, 6, 3, 2, 9. Each digit appears exactly once."],
    ["לכן הספרה האחרונה של התוצאה מגלה את ספרת האחדות של המספר המקורי: 1, 4, 5, 6, 9 ו-0 נשארות כמות שהן. 2 ו-8 מתחלפות. 3 ו-7 מתחלפות.", "So the last digit of the result reveals the units digit of the original: 1, 4, 5, 6, 9 and 0 stay as they are. 2 and 8 swap. 3 and 7 swap."],
    ["עבור 389,017: הספרה האחרונה 7, ולכן ספרת האחדות היא 3.", "For 389,017: the last digit is 7, so the units digit is 3."],
    ["לספרת העשרות, הסתכל רק על האלפים: 389. מצא את החזקה השלישית הגדולה ביותר שאינה עולה עליו: 343, שהיא 7 בשלישית. ספרת העשרות היא 7.", "For the tens digit, look only at the thousands: 389. Find the largest cube not exceeding it: 343, which is 7 cubed. The tens digit is 7."],
    ["התשובה: 73. למעשה אתה צריך לשמוע רק את האלפים ואת הספרה האחרונה.", "The answer: 73. In fact you need to hear only the thousands and the last digit."]
  ],
  why: ["הקהל מניח שחילצת שורש שלישי של מספר בן שש ספרות. בפועל זיהית ספרה אחת והשווית מספר אחד לרשימה של תשעה.", "The audience assumes you extracted the cube root of a six-digit number. In fact you recognised one digit and compared one number with a list of nine."],
  tips: [["בקש מכמה צופים בבת אחת לחשב ולקרוא תוצאות בזה אחר זה. המהירות היא האפקט.", "Have several spectators calculate at once and call results one after another. Speed is the effect."]],
  err: [["לקבל מספר שאינו חזקה שלישית מדויקת. הקפד שהצופה משתמש במחשבון.", "Being given a number that is not a perfect cube. Make sure the spectator uses a calculator."]],
  drill: ["במעבדה: שלושים שורשים ברצף, פחות משלוש שניות לכל אחד.", "In the lab: thirty roots in a row, under three seconds each."],
  lab: "lcube", yt: "cube root mental math trick"
});

/* ───────── The road to the stage ───────── */
L("r1", "pro", 1, 12, "t", ["תוכנית לימודים של 36 שבועות", "A thirty-six week study plan"],
  ["מפה מהשיעור הראשון עד מופע של עשרים דקות. חצי שעה ביום, שלושה סמסטרים, וארבע הופעות חובה.", "A map from the first lesson to a twenty-minute show. Half an hour a day, three terms, and four compulsory performances."], {
  steps: [
    ["מבנה חצי השעה היומית: עשר דקות טכניקה (מהלך אחד, לאט), עשר דקות חזרה על רוטינה שלמה בקול, עשר דקות חומר חדש. כל יום, גם כשאין חשק.", "The daily half hour: ten minutes of technique (one move, slowly), ten minutes rehearsing a full routine aloud, ten minutes of new material. Every day, wanted or not."],
    ["סמסטר א', שבועות 1 עד 12: הפקולטה ליסודות, קלפים, מטבעות, קלוז-אפ בחפצים וקסם מתמטי. היעד: שלושה קסמים שאתה מבצע בלי לחשוב על הידיים.", "Term one, weeks 1 to 12: the Foundations faculty, Cards, Coins, Close-up with objects and Mathematical magic. The aim: three tricks you perform without thinking about your hands."],
    ["הופעת חובה, שבוע 4: קסם אחד לאדם אחד. שבוע 12: סט של שלושה קסמים לחמישה אנשים, בצילום.", "Compulsory performance, week 4: one trick for one person. Week 12: a three-trick set for five people, filmed."],
    ["סמסטר ב', שבועות 13 עד 24: מנטליזם, אמנות ההופעה, מדע האשליה, וקלפים וקלוז-אפ ברמה מקצועית. בחר התמחות: ידיים או מחשבה.", "Term two, weeks 13 to 24: Mentalism, Showmanship, the Science of illusion, and professional-level Cards and Close-up. Choose a specialism: hands or mind."],
    ["הופעת חובה, שבוע 24: עשר דקות רצופות בפני עשרה אנשים שאינם משפחה. צלם, צפה, ורשום שלושה דברים לתיקון.", "Compulsory performance, week 24: ten continuous minutes before ten people who are not family. Film it, watch it, and note three things to fix."],
    ["סמסטר ג', שבועות 25 עד 36: מנטליזם מקצועי, זיכרון ופלאי מוח, והפקולטה הזאת. בנה את המופע שלך לפי אחד משני המופעים המוכנים, והחלף בו קטעים בהדרגה.", "Term three, weeks 25 to 36: Professional mentalism, Memory and mental feats, and this faculty. Build your act on one of the two ready-made acts, and replace pieces in it gradually."],
    ["הופעת סיום, שבוע 36: עשרים דקות בפני קהל של עשרים איש לפחות, במקום שאינו הבית שלך.", "Final performance, week 36: twenty minutes before an audience of at least twenty, somewhere that is not your home."]
  ],
  tips: [["עקוב ביומן התרגול שבפורטל. רצף של ימים חשוב יותר מאורך של יום בודד.", "Track it in the practice journal in the portal. A run of days matters more than the length of any one."],
         ["אל תלמד יותר משני מהלכים חדשים בשבוע. עומק עדיף על רוחב.", "Learn no more than two new sleights a week. Depth beats breadth."]],
  drill: ["קבע ביומן את ארבעת תאריכי הופעות החובה כבר היום, ומצא לכל אחד קהל.", "Put the four compulsory performance dates in your diary today, and find an audience for each."]
});
L("r2", "pro", 3, 14, "t", ["מופע קלוז-אפ שלם, 15 דקות", "A complete close-up act, fifteen minutes"],
  ["סדר, כיסים, מעברים ומשפטי מפתח. בנוי כולו משיעורי האקדמיה.", "Running order, pockets, transitions and key lines. Built entirely from academy lessons."], {
  steps: [
    ["פותח, דקה אחת: הגומייה הקופצת, שני שלבים. בלי הקדמה, תוך כדי \"שלום\". המטרה: לעצור את השיחה ולמשוך מבטים.", "Opener, one minute: the jumping rubber band, both phases. No preamble, done while saying hello. The aim: to stop the conversation and draw eyes."],
    ["קטע שני, שלוש דקות: שלושה מטבעות עוברים. הגומיות נכנסות לכיס ימין, והמטבעות יוצאים ממנו באותה תנועה.", "Second piece, three minutes: three coins across. The bands go into the right pocket and the coins come out in the same motion."],
    ["קטע שלישי, שלוש דקות: כדורי ספוג, ביד של צופה. זה הרגע שבו הקסם עובר מהידיים שלך לידיים שלהם.", "Third piece, three minutes: sponge balls, in a spectator's hand. This is the moment the magic moves from your hands to theirs."],
    ["קטע רביעי, ארבע דקות: הפתיחה של שיקגו. החפיסה מוכנה מראש בכיס שמאל, בקופסה. שני צופים מעורבים.", "Fourth piece, four minutes: the Chicago Opener. The deck is set beforehand in the left pocket, in its case. Two spectators are involved."],
    ["סוגר, ארבע דקות: הקלף השאפתן עם קלף חתום, שמסתיים בקלף לכיס. הקלף החתום נשאר אצל הצופה כמזכרת.", "Closer, four minutes: the Ambitious Card with a signed card, ending with the card to pocket. The signed card stays with the spectator as a keepsake."],
    ["מפת כיסים: ימין, גומיות ומטבעות. שמאל, חפיסה וטוש. פנימי, ספוגים. כל חפץ חוזר לכיס שממנו יצא, כדי שתוכל לאפס את עצמך בתוך דקה לקבוצה הבאה.", "Pocket map: right, bands and coins. Left, deck and marker. Inside, sponges. Each prop returns to the pocket it came from, so you can reset within a minute for the next group."],
    ["משפטי מעבר: כתוב משפט אחד בין כל שני קטעים, שמסביר למה אתה מוציא את החפץ הבא. \"מטבעות זה נחמד, אבל הם שלי. בואו נעשה משהו עם הידיים שלכם.\"", "Transition lines: write one line between each pair of pieces explaining why you bring out the next prop. \"Coins are nice, but they are mine. Let us do something with your hands.\""]
  ],
  tips: [["המופע בנוי כך שהאפקטים עוברים ממך אל הצופים, ומחפצים אנונימיים לחפץ אישי וחתום. זו עלייה רגשית, לא רק טכנית.", "The act is built so that effects move from you to the spectators, and from anonymous props to a personal signed object. That is an emotional build, not only a technical one."],
         ["אחרי עשר הופעות, החלף קטע אחד בקטע שמתאים לך יותר. אחרי שלושים, המופע שלך.", "After ten performances replace one piece with one that suits you better. After thirty, the act is yours."]],
  drill: ["הרץ את כל חמשת הקטעים ברצף, עם הכיסים והמעברים, חמש פעמים בעמידה ובבגדי ההופעה. מדוד זמן.", "Run all five pieces in sequence, with pockets and transitions, five times standing and in your performing clothes. Time it."]
});
L("r3", "pro", 3, 15, "t", ["מופע מנטליזם שלם, 20 דקות", "A complete mentalism act, twenty minutes"],
  ["חמישה קטעים שנבנים מקליל לבלתי אפשרי, עם שיטה אחרת בכל אחד.", "Five pieces that build from light to impossible, with a different method in each."], {
  steps: [
    ["פותח, שתי דקות: כפייה פסיכולוגית על כל הקהל בבת אחת. \"כולכם, מספר בין 10 ל-50, שתי ספרות אי-זוגיות ושונות.\" חשוף 37 על לוח. חלק יצעקו. \"לא כולכם. עדיין.\"", "Opener, two minutes: a psychological force on the whole audience at once. \"All of you, a number between 10 and 50, two odd digits, different.\" Reveal 37 on a board. Some will shout. \"Not all of you. Not yet.\""],
    ["קטע שני, ארבע דקות: מבחן הספר של הוי, בשלושה ספרים שנאספו מהקהל או מהמארח. זו הפגיעה המדויקת הראשונה של הערב.", "Second piece, four minutes: the Hoy book test, with three books gathered from the audience or the host. This is the first exact hit of the evening."],
    ["קטע שלישי, חמש דקות: שכפול ציור במעטפת החלון. שני מתנדבים על הבמה, אחד מצייר ואחד מחזיק את המעטפה. קצב איטי, מתח.", "Third piece, five minutes: drawing duplication with the window envelope. Two volunteers on stage, one drawing and one holding the envelope. A slow tempo, tension."],
    ["קטע רביעי, ארבע דקות: מספר בכותב הציפורן. צופה מהשורה האחרונה אומר מספר, והניבוי כבר היה ביד שלך. קטע קצר ומהיר שמאיץ את הקצב.", "Fourth piece, four minutes: a number with the nail writer. A spectator in the back row calls a number, and the prediction was already in your hand. A short quick piece that lifts the tempo."],
    ["סוגר, חמש דקות: ריבוע קסם למספר שהקהל בוחר. זה חזותי, כולם בודקים בעצמם, והוא מסתיים במחיאות כפיים טבעיות כשהסכום האחרון מתאים.", "Closer, five minutes: a magic square for a number the audience picks. It is visual, everyone checks it themselves, and it ends in natural applause when the last sum matches."],
    ["שים לב לגיוון השיטות: הסתברות, שקר נועז, הצצה, כתיבה סודית ויכולת אמיתית. מי שמנסה למצוא הסבר אחד לכל המופע ייכשל.", "Note the variety of method: probability, a bold lie, a glimpse, secret writing and a real ability. Anyone seeking one explanation for the whole show will fail."],
    ["המסגרת: אמור בפתיחה מי אתה. \"אני לא קורא מחשבות. אני משתמש בפסיכולוגיה, בהתבוננות ובכמה דברים שלא אספר לכם.\" זה כן, וזה מסקרן יותר.", "The frame: say at the start who you are. \"I do not read minds. I use psychology, observation and a few things I will not tell you.\" It is honest, and it intrigues more."]
  ],
  tips: [["הכן קטע רזרבי אחד שאינו דורש כלום, כמו קריאת שרירים או יום בשבוע, למקרה שקטע נופל או שמבקשים הדרן.", "Keep one spare piece needing nothing, such as contact mind reading or the weekday feat, in case a piece fails or an encore is asked for."],
         ["במנטליזם, כישלון קטן באמצע מחזק את האמינות. אל תסתיר אותו.", "In mentalism a small miss in the middle strengthens credibility. Do not hide it."]],
  drill: ["כתוב את המופע כתסריט מלא, מילה במילה, כולל מה שאתה אומר למתנדבים. קרא אותו בקול פעם ביום במשך שבועיים.", "Write the act as a full script, word for word, including what you say to volunteers. Read it aloud once a day for two weeks."]
});
L("r4", "pro", 2, 10, "t", ["עבודת שולחנות", "Working tables"],
  ["המסלול הנפוץ ביותר להופעה ראשונה בתשלום: מסעדות, חתונות ואירועי חברה. הכללים של קסם בהליכה.", "The commonest path to a first paid performance: restaurants, weddings and corporate events. The rules of strolling magic."], {
  steps: [
    ["הגישה: \"ערב טוב, אני הקוסם של הערב. אפשר להראות לכם משהו של שתי דקות?\" קבל \"לא\" בחיוך ועבור הלאה. אף פעם אל תכפה את עצמך.", "The approach: \"good evening, I am tonight's magician. May I show you something for two minutes?\" Take a \"no\" with a smile and move on. Never impose."],
    ["תזמון: גש אחרי שהזמינו ולפני שהאוכל הגיע, או בין מנות. לעולם לא כשיש אוכל חם על השולחן.", "Timing: approach after they have ordered and before food arrives, or between courses. Never when hot food is on the table."],
    ["החומר: שלושה סטים של שלושה קסמים, כדי שלא יחזרו על עצמם לשולחנות סמוכים. כל קסם חייב לעבוד בעמידה, בלי שולחן, ועם צופים מכל הצדדים.", "The material: three sets of three tricks, so adjacent tables do not see repeats. Every trick must work standing, with no table, and with spectators on all sides."],
    ["איפוס: כל קסם חייב לחזור למצב התחלה בתוך שניות, בדרך לשולחן הבא. קסם שדורש הכנה ארוכה אינו מתאים.", "Reset: every trick must return to its starting state within seconds, on the way to the next table. A trick needing long preparation does not belong."],
    ["אורך: חמש דקות לשולחן, לא יותר. סיים בקסם שמשאיר אצלם משהו: קלף חתום, או שטר מקופל.", "Length: five minutes a table, no more. End with a trick that leaves something with them: a signed card or a folded note."],
    ["היגיינה ונימוס: ידיים נקיות, ציפורניים קצרות, אל תיגע באוכל או בכוסות שלהם, ובקש רשות לפני שאתה נוגע ביד של מישהו.", "Hygiene and manners: clean hands, short nails, do not touch their food or glasses, and ask before touching anyone's hand."],
    ["מול המעסיק: הגע מוקדם, דבר עם מנהל המשמרת, ושאל באילו שולחנות להתחיל. בסוף הערב שאל אם היה משהו שהפריע.", "With the client: arrive early, talk to the shift manager, and ask which tables to start with. At the end of the night ask whether anything was a problem."]
  ],
  tips: [["שולחן שצוחק ומוחא כפיים הוא הפרסומת שלך לשולחן שלידו. התחל מהשולחן הנלהב ביותר.", "A table that laughs and applauds is your advertisement to the next. Begin with the most eager table."]],
  drill: ["בנה את שלושת הסטים שלך מתוך השיעורים שסיימת, ובדוק שכל אחד מתאפס בפחות משלושים שניות.", "Build your three sets from lessons you have finished and check that each resets in under thirty seconds."]
});
L("r5", "pro", 2, 11, "t", ["מהסלון להופעה בתשלום", "From the living room to paid work"],
  ["איך צוברים ניסיון, איך יודעים שאתה מוכן, ומה צריך להיות סגור לפני שלוקחים כסף.", "How to build experience, how to know you are ready, and what must be settled before taking money."], {
  steps: [
    ["כלל חמישים ההופעות: מופע אינו מוכן עד שביצעת אותו חמישים פעם בפני קהל אמיתי. עשר הראשונות לחברים, עשרים הבאות לזרים בחינם, ורק אז בתשלום.", "The fifty-performance rule: an act is not ready until done fifty times for a real audience. The first ten for friends, the next twenty for strangers unpaid, and only then for a fee."],
    ["במות חינם: בתי אבות, מחלקות ילדים בתיאום מראש, אירועי התנדבות, ערבי במה פתוחה, ומפגשי משפחה. אמור מראש שזה מופע בהרצה.", "Free stages: care homes, children's wards by prior arrangement, volunteer events, open-mic nights and family gatherings. Say in advance that the show is in development."],
    ["צלם כל הופעה וצפה בה פעמיים: פעם בלי קול, כדי לראות ידיים וגוף, ופעם בלי תמונה, כדי לשמוע טקסט וקצב.", "Film every performance and watch it twice: once without sound, for hands and body, and once without picture, for script and pace."],
    ["מצא מועדון קוסמים. בכל מדינה יש אגודה מקומית, ויש סניפים של International Brotherhood of Magicians ושל Society of American Magicians. משוב מקוסם מנוסה שווה חודשי ניסוי.", "Find a magic club. Every country has a local society, and there are branches of the International Brotherhood of Magicians and the Society of American Magicians. Feedback from an experienced magician is worth months of trial."],
    ["לפני הופעה בתשלום, סכם בכתב: תאריך, שעה, משך, מקום, סכום, מועד תשלום, ומה קורה בביטול. הודעה כתובה מספיקה.", "Before a paid show, agree in writing: date, time, length, venue, fee, when payment is due, and what happens on cancellation. A written message suffices."],
    ["שאל מראש: כמה אנשים, באיזה גיל, האם יש במה והגברה, והאם הקהל יושב או מסתובב. התאם את החומר לתשובות.", "Ask in advance: how many people, what ages, whether there is a stage and sound, and whether the audience sits or mingles. Fit the material to the answers."],
    ["חומר שיווקי בסיסי: סרטון של דקה שמראה תגובות קהל ולא רק קסמים, שלוש תמונות טובות, ודרך אחת ברורה ליצור איתך קשר.", "Basic promotional material: a one-minute video showing audience reactions and not only tricks, three good photographs, and one clear way to reach you."]
  ],
  tips: [["בדוק את דיני המס והביטוח במדינה שלך לפני שאתה לוקח תשלום. האקדמיה אינה מייעצת בעניינים אלה.", "Check the tax and insurance rules in your country before taking payment. The academy gives no advice on these."]],
  drill: ["מצא השבוע במה חינמית אחת וקבע תאריך.", "Find one free stage this week and fix a date."]
});
L("r6", "pro", 2, 10, "t", ["טכניקת במה", "Stagecraft"],
  ["קול, אור, עמידה ומוזיקה. הדברים שהקהל אינו שם לב אליהם כשהם טובים, ואינו סולח עליהם כשהם רעים.", "Voice, light, stance and music. The things an audience does not notice when good, and does not forgive when bad."], {
  steps: [
    ["קול: דבר אל השורה האחרונה. האט בחצי ממה שנראה לך טבעי. סיים משפטים, אל תבלע את המילה האחרונה.", "Voice: speak to the back row. Slow to half of what feels natural. Finish sentences, do not swallow the last word."],
    ["מיקרופון: מיקרופון ראש או דש משאיר את הידיים חופשיות. בדוק אותו לפני שהקהל נכנס, והחזק סוללה רזרבית.", "Microphone: a headset or lapel microphone leaves the hands free. Test it before the audience enters, and carry a spare battery."],
    ["אור: הקהל חייב לראות את הפנים ואת הידיים. הימנע מאור חזק מאחוריך. שיטות שתלויות בחוט דק או בצבע דורשות בדיקת תאורה במקום.", "Light: the audience must see your face and hands. Avoid strong light behind you. Methods relying on fine thread or colour need a lighting check in the venue."],
    ["קווי ראייה: שב בכיסא הקיצוני ביותר בכל צד לפני המופע. כל מה שנראה משם, הקהל יראה.", "Sightlines: sit in the most extreme seat on each side before the show. Whatever is visible from there, the audience will see."],
    ["עמידה ותנועה: עמוד יציב, רגליים ברוחב הכתפיים. זוז רק כשיש סיבה. לשיא, עצור לגמרי.", "Stance and movement: stand steady, feet shoulder-width apart. Move only with a reason. For the climax, stop completely."],
    ["מוזיקה: כניסה ויציאה עם מוזיקה הופכות אוסף קסמים למופע. השתמש רק במוזיקה שיש לך רישיון לה.", "Music: an entrance and exit with music turn a set of tricks into a show. Use only music you are licensed to use."],
    ["ערכת חירום: חפיסה נוספת, טוש נוסף, סרט דביק, סיכות ביטחון, מים. רשימת סדר המופע מודבקת בתוך התיק.", "Emergency kit: a spare deck, a spare marker, tape, safety pins, water. The running order taped inside the case."]
  ],
  tips: [["הגע שעה לפני. חצי מהבעיות של מופע נפתרות בעשר הדקות הראשונות באולם ריק.", "Arrive an hour early. Half the problems of a show are solved in the first ten minutes in an empty room."]],
  drill: ["הקלט את עצמך אומר את הטקסט של קטע אחד בחדר גדול, ממרחק של עשרה מטרים מהטלפון. האם כל מילה ברורה?", "Record yourself speaking one piece's script in a large room, ten metres from the phone. Is every word clear?"]
});


L("g13", "mental2", 3, 15, "s", ["ניחוש מספר אישי שחושבים עליו", "Divining a thought-of personal number"],
  ["אחד האפקטים הפופולריים במנטליזם: הצופה חושב על קוד בן ארבע ספרות שמשמעותי לו, ואתה מגלה אותו. בהסכמה, כבידור בלבד.", "One of the most popular effects in mentalism: a spectator thinks of a meaningful four-digit code and you reveal it. With consent, as entertainment only."], {
  fx: ["מתנדב חושב על מספר אישי בן ארבע ספרות. אתה מהסס, כותב על בלוק, ומגלה את הספרות אחת אחת. נכון.", "A volunteer thinks of a personal four-digit number. You hesitate, write on a pad, and reveal the digits one by one. Correct."],
  need: ["בלוק ועט. והכי חשוב: מתנדב שמסכים ומבין שזה בידור.", "A pad and pen. Most important: a volunteer who consents and understands it is entertainment."],
  steps: [
    ["הכלל לפני הכול: האפקט מבוצע רק עם מתנדב שמסכים, על מספר שהוא חושב עליו. לעולם אל תשתמש בטכניקות האלה כדי להיכנס לטלפון, לכרטיס או לחשבון של מישהו בלי רשותו. זו אינה מיומנות אבטחה, וקוסם שמנצל אותה לרעה חוצה מבידור לפשע.", "The rule before anything: this is performed only with a consenting volunteer, on a number they think of. Never use these techniques to get into anyone's phone, card or account without permission. It is not a security skill, and a magician who misuses it crosses from entertainment into crime."],
    ["נסח את הבקשה כך שתצמצם את האפשרויות: \"חשוב על ארבע ספרות שמשמעותיות לך, לא אקראיות. שנה, יום הולדת, משהו שלא תשכח.\" רוב האנשים יחשבו על שנה או על תאריך, וזה מצמצם 10,000 אפשרויות לכמה מאות.", "Phrase the request to narrow the field: \"think of four digits that mean something to you, not random. A year, a birthday, something you will not forget.\" Most people think of a year or a date, which cuts 10,000 options to a few hundred."],
    ["בסיס הסתברותי: מיעוט גדול של אנשים משתמשים במספר קטן של קודים נפוצים: רצפים, ספרות חוזרות, ושנים. אם אתה פותח בקריאה קרה של טווח השנה, אתה כבר קרוב. מבוגר יותר נוטה ל-19 בהתחלה, צעיר ל-20.", "A probability base: a large minority of people use a small set of common codes: sequences, repeated digits, and years. Opening with a cold read of the year range already puts you close. Older people tend to start 19, younger ones 20."],
    ["גילוי מדורג (pumping): גלה את הספרה שאתה בטוח בה קודם, ותן לתגובה להוביל. \"הספרה הראשונה... אני מרגיש 1, אולי 2.\" התבונן בפנים. הרמת גבה, הנהון קטן או עצירת נשימה מאשרים. המשך: \"ואחריה משהו נמוך, 9?\"", "Progressive reveal (pumping): disclose the digit you are surest of first, and let the reaction lead. \"The first digit... I feel a 1, maybe a 2.\" Watch the face. A raised brow, a small nod or a held breath confirms. Continue: \"and after it something high, a 9?\""],
    ["מציאות כפולה והמיים: בקש מהמתנדב להרים את היד ו\"להקליד\" את הקוד באוויר, כדי שתוכל \"לחוש את התנועה\". הוא עושה זאת מרצונו, לעיניך. מיקום ארבע ההקשות על רשת דמיונית של שלוש על שלוש מסגיר את הספרות לפי אזור: שמאל-עליון הוא 1, מרכז הוא 5, וכן הלאה.", "Dual reality and the mime: ask the volunteer to raise a hand and \"type\" the code in the air, so you can \"feel the movement\". They do it willingly, in full view. The position of the four taps on an imagined three-by-three grid gives the digits by region: upper-left is 1, centre is 5, and so on."],
    ["כתוב את הניחוש על הבלוק לפני שהוא אומר, חשוף ספרה-ספרה, והשאר את הספרה הפחות בטוחה לסוף.", "Write your guess on the pad before they speak, reveal it digit by digit, and leave the least certain digit for last."]
  ],
  why: ["הצופה משוכנע שחשב על מספר חופשי מתוך עשרת אלפים, אבל הניסוח, ההסתברות, התגובות שלו עצמו, והמיים המרצון צמצמו את העבודה שלך לכמה ספרות. אתה לא פרצת כלום: הוא נתן לך הכול.", "The spectator is sure they thought of a free number from ten thousand, but the wording, the probabilities, their own reactions, and the willing mime narrowed your work to a few digits. You broke into nothing: they gave you everything."],
  script: ["\"אני לא רוצה שתגיד אותו. רק תחזיק אותו בראש, חזק. ואל תיתן לי רמזים, גם לא בפנים. במיוחד לא בפנים.\"", "\"I do not want you to say it. Just hold it in your mind, strongly. And give me no clues, not even in your face. Especially not your face.\""],
  outs: ["אם פספסת ספרה, השתמש בזה: \"שלוש מתוך ארבע קלטתי ברור. אחת התחמקה. איזו?\" פגיעה חלקית במספר אישי נראית מרשימה יותר מדיוק מושלם, שמריח כמו טריק.", "If you miss a digit, use it: \"three of the four came through clearly. One slipped. Which?\" A partial hit on a personal number looks more impressive than a perfect one, which smells like a trick."],
  tips: [["לעולם אל תציג זאת כיכולת אמיתית לנחש קודים, ואל תבקש קוד שבאמת בשימוש. בקש שנה או מספר ישן. זה גם בטוח יותר וגם מסיר חשד.", "Never present this as a real ability to guess codes, and never ask for a code actually in use. Ask for a year or an old number. It is both safer and less suspicious."],
         ["ההסתברות היא רשת ביטחון, לא הקסם. הקסם הוא הגילוי המדורג: איטי, מהוסס, אנושי.", "The probability is a safety net, not the magic. The magic is the progressive reveal: slow, hesitant, human."]],
  err: [["לומר את כל ארבע הספרות בבת אחת. זה מהמר על הכול. גלה אחת-אחת ותן לתגובות לתקן אותך תוך כדי.", "Saying all four digits at once. That gambles everything. Reveal one at a time and let the reactions correct you as you go."]],
  drill: ["תרגל על עשרה אנשים עם השאלה \"חשוב על שנה שמשמעותית לך\". רשום כמה פעמים פגעת בטווח (19 או 20) ובעשור. תתפלא כמה גבוה האחוז.", "Practise on ten people with \"think of a year that means something to you\". Log how often you hit the range (19 or 20) and the decade. You will be surprised how high the rate is."],
  yt: "divine a thought of pin mentalism tutorial"
});
L("d12", "cards2", 3, 16, "s", ["קלף כלשהו במספר כלשהו (ACAAN)", "Any Card At Any Number (ACAAN)"],
  ["הגביע הקדוש של קסמי הקלפים: צופה אומר קלף, צופה אחר אומר מספר, והקלף נמצא בדיוק במקום הזה בחפיסה.", "The holy grail of card magic: one spectator names a card, another names a number, and the card is found at exactly that position in the deck."], {
  fx: ["\"שם קלף.\" מלכה לב. \"מספר בין 1 ל-52.\" שלושים ואחת. אתה מחלק שלושים קלפים, והשלושים-ואחד הוא מלכה לב.", "\"Name a card.\" Queen of hearts. \"A number from 1 to 52.\" Thirty-one. You deal thirty cards, and the thirty-first is the queen of hearts."],
  need: ["חפיסה בעל פה (מהשיעור על החפיסה בעל פה), ושליטה בחיתוך מזויף.", "A memorised deck (from the memorised-deck lesson), and command of a false cut."],
  steps: [
    ["זו הסיבה שלומדים חפיסה בעל פה. ברגע שהקלף נאמר, אתה יודע את מיקומו הנוכחי בחפיסה, P. נניח שמלכה לב במקום ה-44.", "This is why one learns a memorised deck. The moment the card is named, you know its current position in the deck, P. Say the queen of hearts is at position 44."],
    ["עכשיו נאמר המספר, N. נניח 31. עליך להעביר את הקלף מהמקום ה-44 למקום ה-31: כלומר להעביר 13 קלפים (44 פחות 31) מהתחתית לראש, או 13 מהראש לתחתית, תלוי בכיוון.", "Now the number, N, is named. Say 31. You must move the card from position 44 to position 31: that is, shift 13 cards (44 minus 31) between top and bottom, in the right direction."],
    ["החישוב: אם N קטן מ-P, העבר P פחות N קלפים מהראש אל התחתית. כאן 13 קלפים. אם N גדול מ-P, העבר N פחות P קלפים מהתחתית אל הראש.", "The arithmetic: if N is less than P, move P minus N cards from the top to the bottom. Here, 13 cards. If N is greater than P, move N minus P cards from the bottom to the top."],
    ["ההעברה נעשית כחיתוך: אחוז את החפיסה מאחורי הגב או מתחת לשולחן \"כדי שלא אראה\", ספור בלחיצות אגודל 13 קלפים והעבר אותם. או בצע זאת בגלוי כסדרה של חיתוכים שמסתכמים ב-13.", "The move is done as a cut: hold the deck behind your back or below the table \"so I cannot see\", thumb-count 13 cards and move them. Or do it openly as a series of cuts that total 13."],
    ["דרך פשוטה יותר למתחילים: בקש תחילה את המספר, ורק אז את הקלף. כך אתה יכול לבחור קלף שכבר נמצא בסביבת המקום הנכון, ולצמצם את ההעברה. אבל ACAAN אמיתי נותן חופש מלא בשניהם.", "An easier path for beginners: ask for the number first, then the card. You can then steer toward a card already near the right place and shrink the move. But a true ACAAN gives full freedom in both."],
    ["חלק את הקלפים לאט, אחד אחד, בקול. תן למתח להיבנות. הקלף ה-N נחשף על ידי הצופה עצמו.", "Deal the cards slowly, one at a time, aloud. Let the tension build. The Nth card is turned over by the spectator themselves."]
  ],
  why: ["לקהל נראה שגם הקלף וגם המספר חופשיים לחלוטין, ואין שום דרך לדעת מראש. מה שהם לא יודעים הוא שאתה מכיר את מיקומו של כל קלף, וש-13 חיתוכים אינם משנים כלום בעיניהם.", "To the audience both the card and the number seem entirely free, with no way to know either in advance. What they do not know is that you know the position of every card, and that thirteen cards cut means nothing to their eyes."],
  script: ["\"אין כאן כפייה. אתה בוחר את הקלף, אתה בוחר את המספר. אני אפילו לא נוגע בחפיסה אחרי זה, חוץ מחיתוך אחד.\"", "\"There is no force here. You choose the card, you choose the number. I will not even touch the deck after that, except for one cut.\""],
  outs: ["אם ההעברה יצאה בקלף אחד שגוי, הפוך את זה לסיום: \"קרוב... בואו נראה את השכן.\" אבל עם תרגול, הספירה מדויקת.", "If the move lands one card off, turn it into the finish: \"close... let us see the neighbour.\" But with practice the count is exact."],
  tips: [["תרגל את ספירת ה-13 הסמויה עד שהיא לוקחת שלוש שניות ונראית כמו חיתוך רגיל.", "Drill the hidden count of 13 until it takes three seconds and looks like an ordinary cut."],
         ["זה האפקט שבו החפיסה בעל פה משתלמת. בלעדיה, ACAAN דורש אביזרים או כפיות. איתה, הוא נקי לחלוטין.", "This is the effect that makes the memorised deck pay off. Without it, ACAAN needs gimmicks or forces. With it, it is utterly clean."]],
  err: [["לחשב את הכיוון לא נכון תחת לחץ. כתוב לעצמך: N קטן מ-P, מהראש לתחתית. תרגל את שני הכיוונים.", "Miscomputing the direction under pressure. Tell yourself: N less than P, top to bottom. Drill both directions."]],
  drill: ["עם חפיסה בעל פה, בקש מחבר עשרה זוגות של קלף ומספר, ומצא כל קלף במקומו. מדוד זמן.", "With a memorised deck, have a friend call ten card-and-number pairs, and find each card at its place. Time it."],
  yt: "any card at any number ACAAN tutorial"
});

/* ───────── Exams for the advanced schools ───────── */
const Q = (q, a, c) => ({ q, a, c });
Object.assign(MA.exams, {
cards2: [
  Q(["מה הצופה מחליט בפועל בכפייה הקלאסית?", "What does the spectator really decide in the classic force?"], [["איזה קלף", "Which card"], ["מתי לסגור את היד", "When to close the hand"], ["איזו חפיסה", "Which deck"], ["כלום", "Nothing"]], 1),
  Q(["בקלף לכיס, מתי הצופה טורף?", "In the card to pocket, when does the spectator shuffle?"], [["לפני הבחירה", "Before the choice"], ["אחרי שהקלף כבר בכף היד שלך", "After the card is already in your palm"], ["אף פעם", "Never"], ["בסוף", "At the end"]], 1),
  Q(["כמה גושים נוצרים בטריפה המרושלת?", "How many blocks does the slop shuffle create?"], [["שניים, גב אל גב", "Two, back to back"], ["ארבעה", "Four"], ["אחד", "One"], ["אקראי", "Random"]], 0),
  Q(["ב\"עשה כמוני\", מהו קלף המפתח?", "In Do As I Do, what is the key card?"], [["הקלף שבחרת", "The card you chose"], ["הקלף התחתון של החפיסה שטרפת", "The bottom card of the deck you shuffled"], ["ג'וקר", "A joker"], ["הקלף העליון", "The top card"]], 1),
  Q(["בחפיסה הבלתי נראית, מה בן הזוג של 3 לב?", "In the invisible deck, what is the partner of the 3 of hearts?"], [["10 עלה", "10 of spades"], ["3 עלה", "3 of spades"], ["10 יהלום", "10 of diamonds"], ["מלך לב", "King of hearts"]], 0)
],
close2: [
  Q(["בהאן פינג צ'יין, מאיזו יד מגיע המטבע שנראה על השולחן?", "In Han Ping Chien, which hand supplies the coin seen on the table?"], [["היד שהכתה", "The hand that slapped"], ["היד השנייה", "The other hand"], ["הכיס", "The pocket"], ["השרוול", "The sleeve"]], 1),
  Q(["למה השיטה משתנה בכל שלב של שלושה מטבעות עוברים?", "Why does the method change in each phase of three coins across?"], [["בשביל הגיוון", "For variety"], ["כדי שמי שמנסה לתפוס את השיטה הקודמת לא ימצא אותה", "So anyone hunting the previous method does not find it"], ["זה קל יותר", "It is easier"], ["אין סיבה", "No reason"]], 1),
  Q(["בספלבאונד, איפה המטבע הראשון בסוף השינוי?", "In Spellbound, where is the first coin after the change?"], [["ביד שחלפה", "In the hand that passed"], ["מוסתר ביד שמחזיקה", "Hidden in the holding hand"], ["בכיס", "In a pocket"], ["על הרצפה", "On the floor"]], 1),
  Q(["כמה חפצים יש בצ'ינק-א-צ'ינק?", "How many objects are in Chink-a-Chink?"], [["ארבעה", "Four"], ["חמישה", "Five"], ["שישה", "Six"], ["שמונה", "Eight"]], 1),
  Q(["מהו הכלל הראשון של אגודל הקסמים?", "What is the first rule of the thumb tip?"], [["להחזיק אותו דומם", "Hold it still"], ["תמיד בתנועה ולעולם לא בצדודית", "Always moving and never in profile"], ["להסתכל עליו", "Look at it"], ["להראות אותו", "Show it"]], 1)
],
mental2: [
  Q(["בקריעת המרכז, איזו חתיכה נשמרת?", "In the centre tear, which piece is kept?"], [["הגדולה ביותר", "The largest"], ["הפינה המקופלת שבה נפגשים הקיפולים", "The folded corner where the folds meet"], ["האחרונה", "The last"], ["אף אחת", "None"]], 1),
  Q(["במופע השאלות והתשובות, איזה פתק נשאר לסוף?", "In the question-and-answer act, which slip is kept for last?"], [["הארוך ביותר", "The longest"], ["הפתק הריק", "The blank slip"], ["הראשון", "The first"], ["לא משנה", "It does not matter"]], 1),
  Q(["מתי נכתב הניבוי בכותב הציפורן?", "When is the prediction written with the nail writer?"], [["לפני המופע", "Before the show"], ["אחרי שהמספר נאמר", "After the number is called"], ["אף פעם", "Never"], ["על ידי עוזר", "By an assistant"]], 1),
  Q(["מהו השקר היחיד במבחן הספר של הוי?", "What is the single lie in the Hoy book test?"], [["שם הספר", "The book's title"], ["מספר העמוד שנאמר בקול", "The page number called aloud"], ["המילה", "The word"], ["אין שקר", "There is none"]], 1),
  Q(["ב-PATEO עם חמישה חפצים, מי מצביע ראשון?", "In PATEO with five objects, who points first?"], [["הצופה", "The spectator"], ["הקוסם", "The magician"], ["לא משנה", "Either"], ["שניהם יחד", "Both together"]], 1)
],
mem: [
  Q(["מה המוח זוכר הכי טוב?", "What does the brain remember best?"], [["רשימות", "Lists"], ["תמונות מוזרות במקומות מוכרים", "Strange images in familiar places"], ["מספרים", "Numbers"], ["חזרות יבשות", "Dry repetition"]], 1),
  Q(["איזו ספרה מייצג הצליל m בשיטת המייג'ור?", "Which digit does the sound m stand for in the Major system?"], [["2", "2"], ["3", "3"], ["5", "5"], ["8", "8"]], 1),
  Q(["בריבוע הקסם המיידי, כמה משבצות תלויות במספר שנאמר?", "In the instant magic square, how many cells depend on the number called?"], [["16", "16"], ["8", "8"], ["4", "4"], ["1", "1"]], 2),
  Q(["מה קוד החודש של דצמבר?", "What is December's month code?"], [["0", "0"], ["3", "3"], ["5", "5"], ["6", "6"]], 2),
  Q(["חזקה שלישית מסתיימת ב-7. מה ספרת האחדות של השורש?", "A cube ends in 7. What is the root's units digit?"], [["7", "7"], ["3", "3"], ["9", "9"], ["1", "1"]], 1)
],
pro: [
  Q(["כמה זמן ביום מקצה תוכנית הלימודים?", "How much time a day does the study plan assign?"], [["חמש דקות", "Five minutes"], ["חצי שעה", "Half an hour"], ["שלוש שעות", "Three hours"], ["יום שלם בשבוע", "One full day a week"]], 1),
  Q(["למה מופע הקלוז-אפ מסתיים בקלף חתום?", "Why does the close-up act end with a signed card?"], [["כי זה זול", "It is cheap"], ["כי הוא אישי ונשאר אצל הצופה", "It is personal and stays with the spectator"], ["כי זה קל", "It is easy"], ["במקרה", "By chance"]], 1),
  Q(["מתי ניגשים לשולחן במסעדה?", "When do you approach a restaurant table?"], [["כשהאוכל החם מגיע", "When hot food arrives"], ["אחרי ההזמנה ולפני האוכל, או בין מנות", "After ordering and before food, or between courses"], ["בזמן התשלום", "During payment"], ["מתי שרוצים", "Whenever"]], 1),
  Q(["מהו כלל חמישים ההופעות?", "What is the fifty-performance rule?"], [["חמישים קסמים במופע", "Fifty tricks in a show"], ["מופע אינו מוכן לפני חמישים ביצועים מול קהל", "An act is not ready before fifty performances for an audience"], ["חמישים צופים לפחות", "At least fifty spectators"], ["חמישים דקות", "Fifty minutes"]], 1),
  Q(["איך בודקים קווי ראייה?", "How do you check sightlines?"], [["שואלים את הקהל", "Ask the audience"], ["יושבים בכיסאות הקיצוניים לפני המופע", "Sit in the extreme seats before the show"], ["אין צורך", "No need"], ["בצילום אחרי", "On video afterwards"]], 1)
]});
})();
