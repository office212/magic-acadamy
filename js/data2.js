/* Academy data, part 2: lessons (close-up, mathematical, stage, showmanship, science). */
(() => {
const L = (id, fac, lvl, min, kind, t, sum, o) => MA.lessons.push(Object.assign({ id, fac, lvl, min, kind, t, sum }, o));

/* ───────── Close-up ───────── */
L("k1", "close", 1, 7, "s", ["הגומייה הקופצת", "The jumping rubber band"],
  ["הקסם הראשון המושלם: בלי הכנה, בלי מיומנות מיוחדת, ועם חפץ שיש בכל מגירה.", "The perfect first trick: no preparation, no special skill, and a prop found in any drawer."], {
  fx: ["גומייה שכרוכה סביב האצבע המורה והאמה קופצת בהרף עין לקמיצה ולזרת.", "A rubber band around the index and middle fingers jumps in a blink to the ring and little fingers."],
  need: ["גומייה אחת, ועוד אחת לשלב השני.", "One rubber band, and a second for phase two."],
  steps: [
    ["כרוך גומייה סביב בסיס האצבע המורה והאמה של יד שמאל. הראה את היד משני הצדדים.", "Loop a band around the base of the left index and middle fingers. Show the hand on both sides."],
    ["הפנה את כף היד אליך. ביד ימין מתח את הגומייה לכיוונך, כמו כדי להראות שהיא אמיתית.", "Turn the palm toward yourself. With the right hand stretch the band toward you, as if to show it is real."],
    ["סגור את יד שמאל לאגרוף כך שקצות כל ארבע האצבעות נכנסים לתוך הלולאה המתוחה. שחרר את יד ימין.", "Close the left hand into a fist so that the tips of all four fingers enter the stretched loop. Release the right hand."],
    ["מצד הקהל, שרואה את גב היד, הגומייה עדיין נראית סביב שתי אצבעות בלבד.", "From the audience side, which sees the back of the hand, the band still seems to circle only two fingers."],
    ["פתח את האצבעות בבת אחת. הגומייה קופצת מעצמה לקמיצה ולזרת.", "Straighten the fingers at once. The band jumps by itself to the ring and little fingers."],
    ["שלב שני: כרוך גומייה שנייה סביב קצות ארבע האצבעות, מפותלת בין אצבע לאצבע, \"כדי לנעול\". חזור על הפעולה. הגומייה קופצת בכל זאת.", "Phase two: wind a second band around the four fingertips, twisted between each finger, \"to lock it\". Repeat. The band jumps anyway."]
  ],
  tips: [["סגירת האגרוף והכנסת האצבעות חייבות להיות תנועה אחת רציפה, לא שני שלבים.", "Closing the fist and inserting the fingers must be one smooth motion, not two steps."]],
  err: [["להראות את צד כף היד. הקסם נראה רק מגב היד.", "Showing the palm side. The trick only looks right from the back of the hand."]],
  drill: ["בצע עשר קפיצות הלוך ועשר חזור. כן, אותה פעולה מחזירה את הגומייה.", "Do ten jumps over and ten back. Yes, the same action returns the band."],
  yt: "jumping rubber band trick tutorial"
});
L("k2", "close", 2, 13, "s", ["חבל חתוך ומשוחזר", "The cut and restored rope"],
  ["אחד הקסמים העתיקים ביותר, מתואר כבר אצל רג'ינלד סקוט ב-1584. החבל נחתך במרכזו וחוזר שלם.", "One of the oldest tricks, described by Reginald Scot in 1584. The rope is cut at its centre and made whole."], {
  fx: ["אתה חותך חבל לשניים, קושר את החלקים, ומחליק את הקשר מהחבל. החבל שלם.", "You cut a rope in two, tie the pieces, and slide the knot off the rope. The rope is whole."],
  need: ["חבל כותנה רך באורך כמטר וחצי ומספריים.", "A soft cotton rope about a metre and a half long, and scissors."],
  steps: [
    ["החזק את שני קצות החבל ביד שמאל, כשהם בולטים מעל האגרוף, והלולאה הארוכה תלויה למטה.", "Hold both ends of the rope in the left hand, sticking up above the fist, with the long loop hanging down."],
    ["יד ימין מרימה את מרכז הלולאה אל יד שמאל, \"כדי לחתוך באמצע\".", "The right hand lifts the centre of the loop up to the left hand, \"to cut the middle\"."],
    ["המהלך הסודי: כשיד ימין מגיעה אל מאחורי אצבעות שמאל, היא אינה מגישה את המרכז. האצבעות הימניות תופסות את החבל כעשרה סנטימטרים מתחת לאחד הקצוות ומושכות אותו למעלה כלולאה קטנה.", "The secret move: as the right hand arrives behind the left fingers it does not deliver the centre. The right fingers hook the rope about ten centimetres below one end and pull that up as a small loop."],
    ["המרכז האמיתי נשאר מוסתר באגרוף שמאל. הלולאה שבולטת למעלה היא בעצם קטע קצר ליד הקצה.", "The real centre stays hidden in the left fist. The loop showing above is really a short section near the end."],
    ["חתוך את הלולאה הבולטת. נראה שיש שני חבלים באורך שווה. בפועל יש חבל ארוך אחד וחתיכה קצרה שכרוכה סביבו.", "Cut the protruding loop. It looks like two equal ropes. In fact there is one long rope and a short piece looped around it."],
    ["קשור את החתיכה הקצרה בקשר סביב החבל הארוך, \"כדי לחבר\". בקש מצופה להחזיק את שני הקצוות, כסה את הקשר ביד והחלק אותו לאורך החבל והחוצה. החבל שלם.", "Tie the short piece in a knot around the long rope, \"to join them\". Have a spectator hold both ends, cover the knot and slide it along and off. The rope is whole."]
  ],
  tips: [["העלם את הקשר שהחלקת: כרוך את החבל סביב היד שמחזיקה אותו, והכנס את היד לכיס \"להביא אבקת קסם\".", "Dispose of the slid-off knot: coil the rope around the hand holding it, and reach into a pocket \"for magic dust\"."]],
  err: [["החלפת הלולאה גבוה מדי, מעל האגרוף. היא חייבת לקרות מאחורי האצבעות.", "Switching the loop too high, above the fist. It must happen behind the fingers."]],
  drill: ["תרגל רק את החלפת הלולאה שלושים פעם, בלי לחתוך. חבל הוא משאב מתכלה.", "Practise the loop switch alone thirty times, without cutting. Rope is a consumable."],
  yt: "cut and restored rope trick tutorial"
});
L("k3", "close", 3, 16, "s", ["כוסות וכדורים", "The cups and balls"],
  ["הקסם שסנקה תיאר במאה הראשונה, ושקוסמים רואים בו את מבחן המיומנות הקלאסי.", "The trick Seneca described in the first century, and which magicians regard as the classic test of skill."], {
  fx: ["שלושה כדורים עוברים דרך תחתיות כוסות, נעלמים ומופיעים, ובסוף מתגלה מתחת לכוס משהו גדול ובלתי צפוי.", "Three balls pass through the bottoms of cups, vanish and reappear, and finally something large and unexpected is found under a cup."],
  need: ["שלוש כוסות אטומות שנערמות זו בזו ברווח קטן, וארבעה כדורים קטנים זהים. הקהל יודע רק על שלושה.", "Three opaque cups that nest with a small gap, and four small identical balls. The audience knows of only three."],
  steps: [
    ["ההכנה: הכוסות ערומות עם הפה למעלה, והכדור הרביעי מוסתר בכוס האמצעית. שלושת הכדורים הגלויים על השולחן.", "The set-up: cups nested mouth up, with the fourth ball hidden in the middle cup. The three visible balls are on the table."],
    ["הפוך את הכוסות אחת אחת עם הפה למטה בשורה, בתנועה רציפה ומהירה. התנופה משאירה את הכדור הנסתר בפנים, והוא נוחת מתחת לכוס האמצעית.", "Turn the cups mouth down one by one in a row, with a smooth brisk swing. Momentum keeps the hidden ball inside, and it lands under the middle cup."],
    ["הנח כדור גלוי על גבי הכוס האמצעית. ערום עליה את שתי הכוסות האחרות. הקש.", "Place a visible ball on top of the middle cup. Stack the other two cups onto it. Tap."],
    ["הרם את הערימה כולה: כדור על השולחן. הוא \"חדר\" דרך הכוס. זה הכדור הנסתר. הכדור שהנחת נשאר כלוא בין הכוסות.", "Lift the whole stack: a ball on the table. It has \"penetrated\" the cup. It is the hidden ball. The ball you placed remains trapped between the cups."],
    ["הפוך את הערימה ופרק אותה שוב לשורה באותה תנועה. הכוס שנושאת את הכדור הכלוא מונחת על הכדור שכבר על השולחן. חזור: הנח כדור שני, ערום, הקש. עכשיו שניים מתחת.", "Turn the stack over and deal it out again with the same swing. The cup carrying the trapped ball is set over the ball already on the table. Repeat: place the second ball, stack, tap. Now two are underneath."],
    ["חזור פעם שלישית לשלושה כדורים. לשיא, בזמן שהקהל מגיב, טען בסתר פרי או כדור גדול מהכיס אל הכוס שהרמת, והנח אותה. חשוף בסוף.", "Repeat a third time for three balls. For the climax, while the audience reacts, secretly load a fruit or large ball from your pocket into the cup you lifted, and set it down. Reveal at the end."]
  ],
  tips: [["תרגל קודם את היפוך הכוס עם כדור בפנים עד שאינך חושב עליו.", "First practise turning a cup with a ball inside until you no longer think about it."],
         ["הטעינה הסופית נעשית ברגע ההרפיה, מיד אחרי שהכדור השלישי מתגלה.", "The final load is made on the off-beat, right after the third ball is revealed."]],
  err: [["היפוך איטי או מהוסס. הכדור הנסתר נופל ומתגלגל.", "A slow or hesitant turn. The hidden ball drops out and rolls."]],
  drill: ["הרץ את שלושת שלבי החדירה חמש פעמים ברצף בלי כדור שבורח.", "Run the three penetration phases five times in a row without a ball escaping."],
  yt: "cups and balls beginner routine tutorial"
});
L("k4", "close", 2, 11, "s", ["כדורי ספוג", "Sponge balls"],
  ["הקסם שקורה בתוך היד של הצופה. כדורי הספוג נכנסו לשימוש אצל קוסמים בשנות העשרים של המאה העשרים.", "The trick that happens inside the spectator's own hand. Sponge balls came into use among magicians in the 1920s."], {
  fx: ["אתה שם כדור אחד בידך וכדור אחד ביד הצופה. הכדור שלך נעלם, והצופה פותח את ידו ומוצא שניים.", "You put one ball in your hand and one in the spectator's. Yours vanishes, and the spectator opens their hand to find two."],
  need: ["שלושה כדורי ספוג קסמים. הקהל יודע על שניים.", "Three magicians' sponge balls. The audience knows of two."],
  steps: [
    ["כדור שלישי מוסתר בהסתרת אצבעות ביד ימין. שני כדורים גלויים על השולחן.", "A third ball is hidden in right finger palm. Two visible balls are on the table."],
    ["הרם כדור אחד ביד ימין. הוא נצמד לכדור המוסתר, ושניהם נלחצים יחד. ספוג נדחס, ולכן שני כדורים נראים ומרגישים כמו אחד.", "Pick up one ball with the right hand. It joins the hidden ball and both are squeezed together. Sponge compresses, so two balls look and feel like one."],
    ["הנח את ה\"כדור\" בכף ידו של הצופה ובקש ממנו לסגור את האגרוף חזק מיד. הוא מחזיק שניים ואינו יודע.", "Place the \"ball\" in the spectator's palm and ask them to close the fist tightly at once. They hold two and do not know it."],
    ["הרם את הכדור השני מהשולחן. העבר אותו לכאורה ליד שמאל בהעברה מזויפת, כמו בהפלה הצרפתית. הוא נשאר ביד ימין.", "Pick up the second ball. Apparently pass it to the left hand with a false transfer, as in the French drop. It stays in the right hand."],
    ["שפשף את אגרוף שמאל מעל ידו של הצופה ופתח אותו: ריק.", "Rub the left fist above the spectator's hand and open it: empty."],
    ["בקש ממנו לפתוח את ידו. שני הכדורים מתנפחים וקופצים החוצה.", "Ask them to open their hand. The two balls expand and spring out."]
  ],
  tips: [["אמור \"סגור חזק, שלא אוכל לגנוב\". זה נותן סיבה לאגרוף ומחזק את האפקט.", "Say \"hold tight so I cannot steal it\". It gives the fist a reason and strengthens the effect."]],
  err: [["לתת לצופה להסתכל על הכדור בידו לפני שהוא סוגר. הנח אותו וכוון את אצבעותיו לסגירה בידך השנייה.", "Letting the spectator look at the ball before closing. Place it and guide their fingers shut with your other hand."]],
  drill: ["תרגל לדחוס שני כדורים לאחד ביד אחת עד שאין הבדל נראה מכדור בודד.", "Practise compressing two balls into one in a single hand until it looks no different from a single ball."],
  yt: "sponge balls routine tutorial beginner"
});
L("k5", "close", 1, 9, "s", ["מלחייה דרך השולחן", "Salt shaker through the table"],
  ["קסם ארוחת ערב מושלם, ושיעור חי בהסחת דעת: הקהל מסתכל על המטבע, והקסם קורה למלחייה.", "The perfect dinner-table trick and a living lesson in misdirection: the audience watches the coin and the magic happens to the shaker."], {
  fx: ["אתה מודיע שתעביר מטבע דרך השולחן. במקומו עוברת המלחייה.", "You announce you will send a coin through the table. The salt shaker goes instead."],
  need: ["מלחייה, מטבע, מפית נייר, ואתה יושב ליד השולחן.", "A salt shaker, a coin, a paper napkin, and you seated at the table."],
  steps: [
    ["הנח מטבע על השולחן והעמד עליו את המלחייה. \"אני אעביר את המטבע דרך השולחן.\"", "Put a coin on the table and stand the shaker on it. \"I will pass the coin through the table.\""],
    ["עטוף את המלחייה במפית הנייר ולחץ אותה סביבה היטב, כך שהנייר מקבל את צורת המלחייה.", "Wrap the shaker in the paper napkin and press it firmly around, so the paper takes the shaker's shape."],
    ["הקש עם המלחייה העטופה על המטבע. הרם אותה והבא אותה לכיוונך, אל מעל קצה השולחן, כדי \"לבדוק\" את המטבע. המטבע עדיין שם. כולם מסתכלים עליו.", "Tap the wrapped shaker on the coin. Lift it and bring it back toward you, above the table edge, to \"check\" the coin. The coin is still there. Everyone looks at it."],
    ["ברגע הזה הרפה מעט את האחיזה. המלחייה מחליקה מתוך המפית ונופלת לחיקך. המפית שומרת על צורתה.", "At that moment relax your grip slightly. The shaker slides out of the napkin and falls into your lap. The napkin keeps its shape."],
    ["החזר את המפית הריקה אל מעל המטבע בעדינות, כאילו המלחייה עדיין בפנים. \"ננסה שוב.\"", "Return the empty napkin gently over the coin, as if the shaker were still inside. \"Let us try again.\""],
    ["הכה בכף היד על המפית. היא נמעכת עד השולחן. יד שנייה מוציאה את המלחייה מתחת לשולחן.", "Slap your palm down on the napkin. It flattens to the table. The other hand brings the shaker out from beneath."]
  ],
  tips: [["בפעם הראשונה הרם ובדוק באמת, בלי להפיל. בפעם השנייה או השלישית הפל. כך הקהל כבר רגיל לתנועה.", "The first time lift and check for real, without dropping. Drop on the second or third. By then the audience is used to the motion."]],
  err: [["מפית בד. היא לא מחזיקה צורה. חייבת להיות מפית נייר.", "A cloth napkin. It does not hold a shape. It must be paper."]],
  drill: ["תרגל את ההפלה לחיק בלי להזיז את פרק כף היד. רק האצבעות מרפות.", "Practise the drop to the lap without moving your wrist. Only the fingers relax."],
  yt: "salt shaker through table trick tutorial"
});
L("k6", "close", 1, 6, "s", ["אטבי הנייר המתחברים", "The linking paper clips"],
  ["קסם טופולוגי: שטר ושני אטבים. מושכים, והאטבים מתחברים באוויר.", "A topological trick: a banknote and two clips. Pull, and the clips link in mid-air."], {
  fx: ["שני אטבים נפרדים מחוברים לשטר. אתה מושך את קצות השטר, והאטבים עפים באוויר כשהם משולבים זה בזה.", "Two separate clips are attached to a banknote. You pull the ends of the note and the clips fly off linked together."],
  need: ["שטר או רצועת נייר, ושני אטבי נייר רגילים.", "A banknote or strip of paper, and two ordinary paper clips."],
  steps: [
    ["החזק את השטר לרוחב. קפל את השליש הימני לאחור, אל מאחורי השטר, בלי לקמט.", "Hold the note lengthwise. Fold the right third back, behind the note, without creasing."],
    ["חבר אטב ראשון מלמעלה כך שהוא מהדק את השליש המקופל אל השליש האמצעי, קרוב לקצה.", "Attach the first clip from above so it holds the folded third to the middle third, near the end."],
    ["קפל את השליש השמאלי קדימה, אל לפני השטר. מלמעלה השטר נראה עכשיו כמו האות S או Z.", "Fold the left third forward, in front of the note. From above the note now looks like the letter S or Z."],
    ["חבר אטב שני מלמעלה כך שהוא מהדק את השליש השמאלי אל השליש האמצעי בלבד, ולא את כל שלוש השכבות.", "Attach the second clip from above so it holds the left third to the middle third only, not all three layers."],
    ["אחוז בשני קצות השטר ומשוך אותם לצדדים בתנועה חדה אחת.", "Grip the two ends of the note and pull them apart in one sharp motion."],
    ["האטבים מחליקים זה לקראת זה, משתלבים ועפים. אין כאן סוד נוסף. זו גיאומטריה.", "The clips slide toward each other, link and fly off. There is no further secret. It is geometry."]
  ],
  tips: [["הוסף גומייה סביב החלק האמצעי של השטר לפני האטבים. בסוף האטבים המחוברים יהיו תלויים על הגומייה שעל השטר.", "Add a rubber band around the middle section before the clips. At the end the linked clips hang from the band on the note."]],
  err: [["אטב שמהדק את כל שלוש השכבות. אז לא קורה כלום, או שהשטר נקרע.", "A clip gripping all three layers. Then nothing happens, or the note tears."]],
  drill: ["בצע פעם אחת לאט מאוד והתבונן איך האטבים נפגשים. אחר כך הסבר לעצמך בקול למה זה עובד.", "Do it once very slowly and watch how the clips meet. Then explain aloud to yourself why it works."],
  yt: "linking paper clips dollar bill trick"
});

/* ───────── Mathematical ───────── */
L("x1", "math", 1, 8, "s", ["קסם עשרים ואחד הקלפים", "The twenty-one card trick"],
  ["הקסם העובד-מעצמו המפורסם בעולם. המעבדה באתר מבצעת אותו עליך.", "The world's best-known self-working trick. The lab on this site performs it on you."], {
  fx: ["הצופה חושב על קלף אחד מתוך עשרים ואחד. שלוש פעמים הוא רק אומר באיזו עמודה הקלף. אתה מוצא אותו.", "The spectator thinks of one card among twenty-one. Three times they only say which column it is in. You find it."],
  need: ["עשרים ואחד קלפים כלשהם.", "Any twenty-one cards."],
  steps: [
    ["חלק את הקלפים עם הפנים למעלה לשלוש עמודות, קלף אחד לכל עמודה בתורו, עד שבכל עמודה שבעה.", "Deal the cards face up into three columns, one card to each column in turn, until each holds seven."],
    ["הצופה חושב על קלף ואומר רק באיזו עמודה הוא.", "The spectator thinks of a card and says only which column it is in."],
    ["אסוף את שלוש העמודות כך שהעמודה שנבחרה נמצאת באמצע, בין שתי האחרות.", "Gather the three columns so that the named column goes in the middle, between the other two."],
    ["חלק שוב באותה דרך, שאל שוב, ואסוף שוב כשהעמודה הנבחרת באמצע. חזור פעם שלישית.", "Deal again the same way, ask again, and gather again with the named column in the middle. Repeat a third time."],
    ["אחרי שלושה סבבים הקלף נמצא תמיד במקום האחד-עשר מלמעלה, בדיוק באמצע החבילה.", "After three rounds the card is always eleventh from the top, exactly in the middle of the packet."],
    ["מדוע: בכל סבב הקלף נדחק קרוב יותר למרכז. אחרי הראשון הוא במקומות 8 עד 14, אחרי השני 10 עד 12, ואחרי השלישי במקום 11 בלבד.", "Why: each round squeezes the card closer to the centre. After the first it lies at positions 8 to 14, after the second 10 to 12, and after the third at 11 only."]
  ],
  tips: [["אל תספור עד אחת-עשרה בגלוי. אפשר לאיית משפט בן אחת-עשרה אותיות, או לחלק קלפים \"עד שאני מרגיש משהו\".", "Do not count to eleven openly. Spell an eleven-letter phrase, or deal cards \"until I feel something\"."]],
  err: [["לאסוף את העמודות בסדר לא נכון, או לחלק שורה שורה במקום קלף לכל עמודה.", "Gathering the columns in the wrong order, or dealing row by row instead of a card to each column."]],
  drill: ["נסה במעבדה, ואז בדוק מה קורה עם עשרים ושבעה קלפים בשלוש עמודות של תשעה.", "Try it in the lab, then work out what happens with twenty-seven cards in three columns of nine."],
  lab: "l21", yt: "21 card trick explained"
});
L("x2", "math", 2, 10, "s", ["עקרון גילבְּרֶת", "The Gilbreath principle"],
  ["טריפה אמיתית אחת אינה הורסת סדר לחלוטין. נורמן גילברת גילה זאת ב-1958.", "A single genuine shuffle does not fully destroy order. Norman Gilbreath discovered this in 1958."], {
  fx: ["הצופה טורף את החפיסה בעצמו. אתה מחלק זוגות מתחת לשולחן, ובכל זוג יש קלף אדום וקלף שחור.", "The spectator shuffles the deck themselves. You deal pairs under the table, and every pair holds one red and one black card."],
  need: ["חפיסה שסודרה מראש בצבעים מתחלפים: אדום, שחור, אדום, שחור.", "A deck arranged beforehand in alternating colours: red, black, red, black."],
  steps: [
    ["סדר את כל החפיסה בצבעים מתחלפים. חיתוכים שלמים אינם מפריעים.", "Arrange the whole deck in alternating colours. Complete cuts do no harm."],
    ["בקש מהצופה לחלק קלפים אחד אחד לערימה על השולחן, ולעצור מתי שירצה, בערך באמצע. החלוקה הופכת את סדר הערימה שחולקה.", "Ask the spectator to deal cards one by one into a pile on the table and stop whenever they like, around the middle. Dealing reverses the order of the dealt pile."],
    ["עכשיו הוא טורף את שתי הערימות זו בזו בטריפת ריפל אחת, כמו בקזינו. גם טריפה מרושלת תעבוד.", "Now they riffle-shuffle the two piles into each other once, casino style. Even a sloppy shuffle works."],
    ["קח את החפיסה והורד זוגות מלמעלה: קלפים 1 ו-2, קלפים 3 ו-4, וכן הלאה.", "Take the deck and remove pairs from the top: cards 1 and 2, cards 3 and 4, and so on."],
    ["בכל זוג יש בדיוק קלף אדום אחד וקלף שחור אחד.", "Every pair contains exactly one red and one black card."],
    ["העיקרון הכללי: אם חפיסה מסודרת במחזור באורך N, היפוך חלק ממנה וטריפת ריפל אחת משאירים בכל קבוצה של N קלפים רצופים נציג אחד מכל סוג.", "The general principle: if a deck is in a repeating cycle of length N, reversing part and riffling once leaves each consecutive group of N cards with one of each kind."]
  ],
  tips: [["אם הצופה חותך במקום לחלק, ודא ששני הקלפים התחתונים של שתי הערימות הם בצבעים שונים לפני הטריפה.", "If the spectator cuts instead of dealing, make sure the bottom cards of the two piles differ in colour before the shuffle."]],
  err: [["שתי טריפות. העיקרון מחזיק מעמד בטריפה אחת בלבד.", "Two shuffles. The principle survives exactly one."]],
  drill: ["נסה במעבדה עשר פעמים עם נקודות חיתוך שונות. אחר כך סדר חפיסה בסדר הסדרות עלה, לב, תלתן, יהלום, ובדוק קבוצות של ארבעה.", "Try the lab ten times with different cut points. Then arrange a deck in suit order spade, heart, club, diamond and check groups of four."],
  lab: "lgil", yt: "gilbreath principle card trick explained"
});
L("x3", "math", 2, 9, "s", ["ספירת קרוסקל", "The Kruskal count"],
  ["שני אנשים שמתחילים ממקומות שונים בחפיסה מגיעים כמעט תמיד לאותו קלף אחרון. גילה הפיזיקאי מרטין קרוסקל.", "Two people starting at different places in a deck nearly always reach the same final card. Found by physicist Martin Kruskal."], {
  fx: ["הצופה בוחר בסתר מספר בין 1 ל-10 ועוקב אחרי \"שביל\" בחפיסה. אתה מנבא את הקלף האחרון שלו.", "The spectator secretly picks a number from 1 to 10 and follows a \"path\" through the deck. You predict their final card."],
  need: ["חפיסה טרופה היטב.", "A well-shuffled deck."],
  steps: [
    ["הצופה חושב על מספר סודי בין 1 ל-10.", "The spectator thinks of a secret number between 1 and 10."],
    ["אתה מחלק את הקלפים לאט, אחד אחד, עם הפנים למעלה. הוא סופר בשקט עד המספר שלו. הקלף שנפל שם הוא \"קלף המפתח\" הראשון שלו.", "You deal the cards slowly, one by one, face up. They count silently to their number. The card that falls there is their first \"key card\"."],
    ["ערך הקלף הזה הוא המספר החדש שלו: אס שווה 1, קלפי מספר לפי ערכם, ונסיך, מלכה ומלך שווים 5.", "That card's value is their new number: ace counts 1, number cards their value, and jack, queen and king count 5."],
    ["הוא ממשיך לספור מהקלף הבא, מגיע לקלף מפתח חדש, וכך הלאה עד שאין מספיק קלפים להמשיך. הקלף האחרון שהגיע אליו הוא הקלף שלו.", "They keep counting from the next card, reach a new key card, and so on until too few cards remain. The last key card they reach is their card."],
    ["אתה עושה בדיוק אותו דבר בראש, ומתחיל מהקלף הראשון שחולק. בסיכוי של כ-85 אחוזים תסיים על אותו קלף.", "You do exactly the same in your head, starting from the first card dealt. With about an 85 percent chance you finish on the same card."],
    ["מדוע: ברגע ששני השבילים נוגעים באותו קלף, הם מתאחדים לתמיד. עם שביל ארוך יש להם הזדמנויות רבות להיפגש.", "Why: the moment two paths touch the same card, they merge for good. Along a long path they have many chances to meet."]
  ],
  tips: [["לקבוע שקלפי התמונה שווים 5 ולא 10 מאריך את השביל ומעלה את סיכויי ההצלחה.", "Counting court cards as 5 rather than 10 lengthens the path and raises the success rate."]],
  err: [["להציג את זה כוודאי. יש כ-15 אחוזים של כישלון, אז הכן משפט מוצא.", "Presenting it as certain. There is about a 15 percent failure rate, so have an out ready."]],
  drill: ["הרץ את הסימולציה במעבדה ובדוק כמה פעמים מתוך אלף שני השבילים נפגשים.", "Run the lab simulation and see how often in a thousand runs the two paths meet."],
  lab: "lkru", yt: "kruskal count card trick explained"
});
L("x4", "math", 3, 9, "t", ["טריפת פארו", "The faro shuffle"],
  ["טריפה מושלמת, קלף מול קלף. שמונה כאלה מחזירות חפיסה של 52 קלפים לסדרה המקורי.", "A perfect shuffle, card for card. Eight of them return a 52-card deck to its original order."], {
  steps: [
    ["בפארו החפיסה נחתכת בדיוק ל-26 ו-26, והקלפים משתלבים בדיוק אחד אחד. זו מיומנות יד קשה שדורשת חודשי תרגול.", "In a faro the deck is cut exactly 26 and 26 and the cards interlace exactly one for one. It is a hard sleight needing months of practice."],
    ["פארו חיצוני (Out-faro): הקלף העליון נשאר למעלה והתחתון נשאר למטה. פארו פנימי (In-faro): הקלף העליון יורד למקום השני.", "Out-faro: the top card stays on top and the bottom on the bottom. In-faro: the top card moves to second position."],
    ["שמונה פארו חיצוניים רצופים מחזירים חפיסה של 52 לסדרה המדויק. הסיבה: 2 בחזקת 8 נותן שארית 1 בחלוקה ל-51.", "Eight successive out-faros restore a 52-card deck exactly. The reason: 2 to the power 8 leaves remainder 1 when divided by 51."],
    ["חמישים ושניים פארו פנימיים דרושים כדי להחזיר את אותה חפיסה, כי 2 הוא שורש פרימיטיבי מודולו 53.", "Fifty-two in-faros are needed to restore the same deck, because 2 is a primitive root modulo 53."],
    ["אלכס אלמסלי גילה שאפשר להביא את הקלף העליון לכל מקום N: כותבים את N פחות 1 בבסיס בינארי, ומבצעים פארו פנימי לכל 1 ופארו חיצוני לכל 0.", "Alex Elmsley found that the top card can be sent to any position N: write N minus 1 in binary, and do an in-faro for each 1 and an out-faro for each 0."],
    ["פרסי דיאקוניס, קוסם שהפך לפרופסור למתמטיקה בסטנפורד, הוכיח גם שדרושות כשבע טריפות ריפל רגילות כדי לערבב חפיסה היטב.", "Persi Diaconis, a magician turned Stanford mathematics professor, also proved that about seven ordinary riffle shuffles are needed to mix a deck well."]
  ],
  tips: [["במעבדה תוכל לבצע פארו מושלם בלחיצה ולראות את החפיסה חוזרת לסדרה.", "In the lab you can do a perfect faro at a click and watch the deck come back to order."]],
  drill: ["במעבדה: כמה פארו חיצוניים מחזירים חפיסה של 16 קלפים? ושל 32? נסה לנחש לפני שאתה בודק.", "In the lab: how many out-faros restore a 16-card deck? A 32-card deck? Guess before you check."],
  lab: "lfaro", yt: "faro shuffle 8 perfect shuffles explained"
});
L("x5", "math", 1, 7, "s", ["קלפי המספרים הבינאריים", "The binary number cards"],
  ["שישה כרטיסים מלאים במספרים. הצופה אומר באילו מהם המספר שלו מופיע, ואתה יודע אותו מיד.", "Six cards full of numbers. The spectator says which ones show their number, and you know it at once."], {
  fx: ["הצופה חושב על מספר בין 1 ל-63. הוא מצביע על הכרטיסים שבהם הוא מופיע. אתה אומר את המספר.", "The spectator thinks of a number from 1 to 63. They point to the cards that show it. You name the number."],
  need: ["שישה כרטיסים מוכנים. המעבדה באתר מייצרת אותם.", "Six prepared cards. The site's lab generates them."],
  steps: [
    ["כל מספר אפשר לכתוב כסכום של חזקות של 2: 1, 2, 4, 8, 16, 32. למשל 37 שווה 32 ועוד 4 ועוד 1.", "Every number can be written as a sum of powers of 2: 1, 2, 4, 8, 16, 32. For example 37 is 32 plus 4 plus 1."],
    ["הכרטיס הראשון מכיל את כל המספרים שבפירוק שלהם יש 1, כלומר האי-זוגיים. השני את כל אלה שיש בהם 2. השלישי 4, וכן הלאה.", "The first card lists every number whose breakdown contains 1, that is the odd ones. The second those containing 2. The third 4, and so on."],
    ["המספר הראשון, בפינה העליונה של כל כרטיס, הוא החזקה עצמה: 1, 2, 4, 8, 16, 32.", "The first number, in the top corner of each card, is the power itself: 1, 2, 4, 8, 16, 32."],
    ["כשהצופה מצביע על הכרטיסים שבהם המספר שלו מופיע, חבר את המספרים הראשונים של אותם כרטיסים.", "When the spectator points to the cards showing their number, add the first numbers of those cards."],
    ["הסכום הוא המספר שלו. אם הצביע על הכרטיסים שמתחילים ב-1, 4 ו-32, המספר הוא 37.", "The sum is their number. If they point to the cards starting 1, 4 and 32, the number is 37."]
  ],
  tips: [["אל תסתכל על הכרטיסים בכלל. בקש שיגיש לך אותם הפוכים, והצץ רק בפינה.", "Do not look at the cards at all. Have them handed to you face down and glimpse only the corner."]],
  err: [["לחבר בקול או להזיז שפתיים.", "Adding aloud or moving your lips."]],
  drill: ["שחק במעבדה עד שאתה מחבר את שש החזקות בלי לחשוב.", "Play the lab until you add the six powers without thinking."],
  lab: "lbin", yt: "binary magic cards trick explained"
});
L("x6", "math", 3, 12, "s", ["חפיסת סי סטבינס", "The Si Stebbins stack"],
  ["חפיסה שנראית מעורבבת, אבל כל קלף מגלה לך מי הבא אחריו. פורסמה בסביבות 1898.", "A deck that looks mixed, yet each card tells you which comes next. Published around 1898."], {
  fx: ["הצופה חותך את החפיסה ולוקח קלף. אתה מציץ בקלף אחד אחר ויודע מה הוא לקח.", "The spectator cuts the deck and takes a card. You glimpse one other card and know what they took."],
  need: ["חפיסה שסודרה מראש בסדר סי סטבינס.", "A deck pre-arranged in Si Stebbins order."],
  steps: [
    ["כלל הערך: כל קלף גבוה ב-3 מקודמו. אחרי המלך (13) חוזרים להתחלה: 11 ועוד 3 הם 14, כלומר אס. הרצף: אס, 4, 7, 10, מלך, 3, 6, 9, מלכה, 2, 5, 8, נסיך.", "The value rule: each card is 3 higher than the one before. After the king (13) you wrap around: 11 plus 3 is 14, meaning ace. The run: ace, 4, 7, 10, king, 3, 6, 9, queen, 2, 5, 8, jack."],
    ["כלל הסדרה: הסדרות מתחלפות במחזור קבוע. המחזור המקובל באנגלית הוא CHaSeD: תלתן, לב, עלה, יהלום.", "The suit rule: suits rotate in a fixed cycle. The usual English mnemonic is CHaSeD: clubs, hearts, spades, diamonds."],
    ["דוגמה: אחרי אס תלתן בא 4 לב, אחריו 7 עלה, אחריו 10 יהלום, אחריו מלך תלתן.", "Example: after the ace of clubs comes the 4 of hearts, then the 7 of spades, then the 10 of diamonds, then the king of clubs."],
    ["הצבעים מתחלפים אדום ושחור, ולכן החפיסה נראית מעורבבת במבט חטוף.", "The colours alternate red and black, so the deck looks mixed at a glance."],
    ["חיתוכים שלמים אינם שוברים את המחזור. תן לצופה לחתוך ולקחת את הקלף העליון.", "Complete cuts do not break the cycle. Let the spectator cut and take the top card."],
    ["הצץ בקלף התחתון של החפיסה. הקלף שנלקח הוא הבא אחריו: הוסף 3 לערך ועבור לסדרה הבאה במחזור.", "Glimpse the bottom card of the deck. The taken card is the next after it: add 3 to the value and move to the next suit in the cycle."]
  ],
  tips: [["פתח בקסם שאינו דורש סדר, ואז החלף בסתר לחפיסה המסודרת. הקהל כבר \"יודע\" שהחפיסה רגילה.", "Open with a trick needing no order, then secretly switch to the stacked deck. The audience already \"knows\" the deck is ordinary."]],
  err: [["לפרוס את החפיסה עם הפנים למעלה לאורך זמן. מי שמתבונן יראה את הדפוס.", "Spreading the deck face up for long. A careful observer will see the pattern."]],
  drill: ["במאמן הסטאק במעבדה: עשרים קלפים רצופים בלי טעות, בפחות משלוש שניות לקלף.", "In the lab's stack trainer: twenty cards in a row without a mistake, under three seconds a card."],
  lab: "lstack", yt: "si stebbins stack tutorial"
});

/* ───────── Stage ───────── */
L("s1", "stage", 1, 9, "t", ["רוח הרפאים של פפר", "Pepper's ghost"],
  ["לוח זכוכית אחד בזווית, ודמות שקופה מופיעה על הבמה. 1862, לונדון.", "One angled sheet of glass, and a transparent figure appears on stage. London, 1862."], {
  steps: [
    ["המהנדס הנרי דירקס הגה את הרעיון, והמרצה ג'ון הנרי פפר שכלל והציג אותו ב-1862 במכון הפוליטכני המלכותי בלונדון, בהצגה לפי צ'רלס דיקנס.", "Engineer Henry Dircks devised the idea, and lecturer John Henry Pepper refined and showed it in 1862 at London's Royal Polytechnic, in a staging of a Charles Dickens story."],
    ["לוח זכוכית גדול ונקי מוצב בין הקהל לבמה, נטוי בזווית של 45 מעלות. הקהל אינו רואה את הזכוכית עצמה.", "A large clean sheet of glass stands between audience and stage, tilted at 45 degrees. The audience cannot see the glass itself."],
    ["שחקן מוסתר נמצא בחדר חשוך מתחת לבמה או לצדה, מחוץ לשדה הראייה של הקהל.", "A hidden actor is in a dark room below or beside the stage, out of the audience's line of sight."],
    ["כשמאירים את השחקן באור חזק, דמותו משתקפת בזכוכית. הקהל רואה גם את הבמה שמאחורי הזכוכית וגם את ההשתקפות, ולכן הדמות נראית שקופה.", "When the actor is lit strongly, their image reflects in the glass. The audience sees both the stage behind the glass and the reflection, so the figure looks transparent."],
    ["עמעום האור על השחקן מעלים את הרוח בהדרגה. הגברתו מחזירה אותה.", "Dimming the actor's light fades the ghost gradually. Raising it brings the ghost back."],
    ["העיקרון חי גם היום: טלפרומפטרים, תצוגות עילית במכוניות, ו\"הולוגרמות\" של זמרים בהופעות הם כולם רוח הרפאים של פפר.", "The principle lives on: teleprompters, head-up displays in cars and the \"holograms\" of singers at concerts are all Pepper's ghost."]
  ],
  tips: [["נסה בבית: החזק עטיפת פלסטיק שקופה בזווית מעל מסך טלפון בחדר חשוך.", "Try it at home: hold a sheet of clear plastic at an angle above a phone screen in a dark room."]],
  drill: ["בשרטוט שבעמוד, עקוב אחרי קרן האור מהשחקן אל עין הצופה.", "On the diagram on this page, trace the light ray from the actor to the spectator's eye."],
  diagram: "pepper"
});
L("s2", "stage", 1, 8, "t", ["אמנות שחורה", "Black art"],
  ["שחור על רקע שחור אינו נראה. עיקרון פשוט שמאפשר ריחופים, הופעות והעלמות על במה שלמה.", "Black against black cannot be seen. A simple principle that allows levitations, productions and vanishes across a whole stage."], {
  steps: [
    ["הקוסם הגרמני מקס אוצינגר פיתח את השיטה בסביבות 1885 והופיע איתה בשם בן עלי ביי.", "German magician Max Auzinger developed the method around 1885 and performed it as Ben Ali Bey."],
    ["הבמה כולה מרופדת בקטיפה שחורה, שבולעת אור כמעט לחלוטין: רצפה, קירות ותקרה.", "The whole stage is lined with black velvet, which absorbs light almost completely: floor, walls and ceiling."],
    ["שורת אורות חזקים בקדמת הבמה פונה אל הקהל. האישונים מצטמצמים, והעין אינה יכולה להבחין בפרטים בתוך החושך שמאחורי האורות.", "A row of strong lights at the front of the stage faces the audience. Pupils contract, and the eye cannot make out detail in the darkness behind the lights."],
    ["עוזרים בבגדי קטיפה שחורים, כולל ברדס וכפפות, נעים על הבמה ואינם נראים.", "Assistants in black velvet, including hoods and gloves, move about the stage unseen."],
    ["חפץ לבן שעוזר מרים נראה מרחף. חפץ שמכוסה בבד שחור נעלם, וכשמסירים את הבד הוא מופיע.", "A white object lifted by an assistant appears to float. An object covered with black cloth vanishes, and uncovering it makes it appear."],
    ["אותו עיקרון משמש בקנה מידה קטן על שולחן, בתיאטרון בובות, ובתיאטרון השחור של פראג.", "The same principle is used at small scale on a table, in puppet theatre, and in the Black Theatre of Prague."]
  ],
  tips: [["קטיפה אמיתית עם סיבים זקופים עובדת טוב בהרבה מבד שחור רגיל, שמחזיר ברק.", "Real velvet with an upright pile works far better than ordinary black cloth, which reflects a sheen."]],
  drill: ["בחדר חשוך, הנח קלף לבן על חולצה שחורה והזז אותו מול אור שפונה אליך. מה אתה רואה במראה?", "In a dark room, hold a white card on a black shirt and move it before a light facing you. What do you see in the mirror?"]
});
L("s3", "stage", 2, 9, "t", ["עקרון המראה: הספינקס", "The mirror principle: the Sphinx"],
  ["ראש חי בתוך קופסה על שולחן בעל שלוש רגליים, שכולם רואים מתחתיו. לונדון, 1865.", "A living head in a box on a three-legged table that everyone can see beneath. London, 1865."], {
  steps: [
    ["תומס טובין המציא את האשליה, והקולונל סטודאר הציג אותה ב-1865 באולם המצרי בלונדון.", "Thomas Tobin invented the illusion, and Colonel Stodare presented it in 1865 at the Egyptian Hall in London."],
    ["השולחן עומד בתוך גומחה שקירותיה ורצפתה מכוסים באותו בד או דוגמה.", "The table stands in an alcove whose walls and floor are covered in the same cloth or pattern."],
    ["שתי מראות מותקנות בין רגלי השולחן: מהרגל הקדמית אל כל אחת משתי הרגליים האחוריות, בזווית של 45 מעלות לקירות הצד.", "Two mirrors are fitted between the table legs: from the front leg to each of the two rear legs, at 45 degrees to the side walls."],
    ["כל מראה משקפת קיר צדדי. מאחר שקירות הצד זהים לקיר האחורי, הקהל חושב שהוא רואה את הקיר האחורי דרך הרווח שמתחת לשולחן.", "Each mirror reflects a side wall. Since the side walls match the back wall, the audience believes it sees the back wall through the gap under the table."],
    ["השחקן יושב מאחורי המראות, וראשו עולה דרך פתח בלוח השולחן אל תוך הקופסה.", "The actor sits behind the mirrors, with their head rising through a hole in the table top into the box."],
    ["אותו עיקרון מסתיר גוף בארונות, בבסיסים ובכיסאות של אשליות רבות. משם הביטוי \"עשן ומראות\".", "The same principle hides a body in the cabinets, bases and chairs of many illusions. Hence the phrase \"smoke and mirrors\"."]
  ],
  tips: [["קצות המראות הם נקודת התורפה. לכן הם מוסתרים תמיד מאחורי רגל, מוט או קו בדוגמה.", "The mirror edges are the weak point. So they are always hidden behind a leg, a rod or a line in the pattern."]],
  drill: ["בשרטוט שבעמוד, מצא מה הצופה רואה כשהוא מביט אל מתחת לשולחן, ולמה.", "On the diagram on this page, work out what a spectator sees when looking under the table, and why."],
  diagram: "sphinx"
});
L("s4", "stage", 2, 9, "t", ["ריחוף", "Levitation"],
  ["מהריחוף של מסקלין ועד החישוק של קלאר: איך מוכיחים לקהל שאין שום דבר שמחזיק את האדם באוויר.", "From Maskelyne's levitation to Kellar's hoop: how to prove to an audience that nothing holds the person in the air."], {
  steps: [
    ["רובר-הודן הציג ב-1847 את \"ההשעיה האתרית\": בנו נראה נשען על מוט אחד בלבד, לכאורה בהשפעת אתר. המוט הסתיר מתקן תמיכה מתכתי שחובר לרתמה מתחת לבגדיו.", "Robert-Houdin presented the \"Ethereal Suspension\" in 1847: his son seemed to rest on a single rod, supposedly under ether. The rod concealed a metal support joined to a harness under his clothes."],
    ["ג'ון נוויל מסקלין הציג בלונדון בתחילת המאה העשרים ריחוף מלא באמצע במה מוארת. הארי קלאר הציג בארצות הברית גרסה משלו, \"ריחוף הנסיכה קרנק\".", "John Nevil Maskelyne presented in London in the early 1900s a full levitation at the centre of a lit stage. Harry Kellar presented his own version in the United States, the \"Levitation of Princess Karnac\"."],
    ["העיקרון הכללי של ריחופי במה: האדם שוכב על משטח קשיח ודק, והמשטח נתמך על ידי מנגנון שמוסתר מעיני הקהל, בדרך כלל מאחור.", "The general principle of stage levitations: the person lies on a thin rigid board, and the board is supported by a mechanism hidden from the audience, usually from behind."],
    ["מעבר החישוק הוא ההוכחה: הקוסם מעביר חישוק שלם לאורך הגוף המרחף. צורת התמיכה מתוכננת כך שהחישוק יכול לעקוף אותה בתנועה שנראית כמעבר אחד רציף.", "The hoop pass is the proof: the magician passes a solid hoop along the floating body. The support is shaped so the hoop can travel around it in a move that looks like one continuous pass."],
    ["ריחופים בחוט דק מאוד משמשים לחפצים קטנים. התאורה, הרקע והמרחק קובעים אם החוט נראה.", "Very fine thread is used to float small objects. Lighting, background and distance decide whether the thread is seen."],
    ["ריחוף בלדוצ'י, שפורסם ב-1974, אינו דורש ציוד: זו אשליית זווית שבה הקוסם מתרומם על קצה כף רגל אחת כשהקהל עומד מאחוריו באלכסון.", "The Balducci levitation, published in 1974, needs no equipment: it is an angle illusion in which the magician rises on the toes of one foot while the audience stands diagonally behind."]
  ],
  tips: [["ריחוף משכנע תלוי במשחק: המאמץ, הריכוז והאיטיות של הקוסם מוכרים את המשקל.", "A convincing levitation depends on acting: the magician's effort, focus and slowness sell the weight."]],
  drill: ["צפה בכרזת הריחוף של קלאר במוזיאון הכרזות. מה הכרזה מבטיחה, ומה סביר שהקהל ראה באמת?", "Look at Kellar's levitation poster in the poster museum. What does it promise, and what did the audience probably see?"]
});
L("s5", "stage", 2, 9, "t", ["לנסר אדם לשניים", "Sawing a person in half"],
  ["האשליה המפורסמת בהיסטוריה נולדה ב-1921, ומאז הומצאו לה שיטות רבות.", "The most famous illusion in history was born in 1921, and many methods have been invented for it since."], {
  steps: [
    ["פ. ט. סלביט הציג את האשליה לקהל לראשונה ב-17 בינואר 1921 בתיאטרון פינסברי פארק אמפייר בלונדון. העוזרת הייתה סגורה כולה בתוך ארגז עץ.", "P. T. Selbit first presented the illusion publicly on 17 January 1921 at the Finsbury Park Empire in London. The assistant was entirely enclosed in a wooden box."],
    ["באותה שנה הציג הוראס גולדין בארצות הברית גרסה שבה הראש, הידיים והרגליים בולטים מהארגז לאורך כל הניסור.", "That same year Horace Goldin presented in the United States a version in which the head, hands and feet protrude from the box throughout the sawing."],
    ["משפחת שיטות אחת: העוזרת מתכווצת כולה בחצי אחד של הארגז, והרגליים שבולטות בחצי השני אינן שלה. הן של עוזרת שנייה או רגליים מלאכותיות.", "One family of methods: the assistant curls entirely into one half of the box, and the feet showing from the other half are not hers. They belong to a second assistant or are artificial."],
    ["משפחה שנייה: השולחן שמתחת לארגז נראה דק אך עמוק מספיק כדי שהגוף יתכופף לתוכו, מתחת לקו המסור.", "A second family: the table under the box looks thin yet is deep enough for the body to bend down into it, below the line of the saw."],
    ["רוברט הרבין יצר ב-1965 את \"אשת הזיגזג\": העוזרת עומדת בארון, והחלק האמצעי נדחק הצידה. המידות המטעות של הארון מסתירות כמה מקום יש בו באמת.", "Robert Harbin created the \"Zig-Zag Girl\" in 1965: the assistant stands in a cabinet and the middle section is pushed aside. The cabinet's deceptive proportions hide how much room it really has."],
    ["בכל הגרסאות העוזרת היא המבצעת האמיתית. היא עושה את רוב העבודה הפיזית בזמן שהקוסם מושך את תשומת הלב.", "In every version the assistant is the real performer. She does most of the physical work while the magician draws the attention."]
  ],
  tips: [["זו אשליה שדורשת ציוד מקצועי, צוות מיומן ונוהלי בטיחות. אל תנסה לבנות אותה לבד.", "This is an illusion that needs professional equipment, a trained team and safety procedures. Do not attempt to build it yourself."]],
  drill: ["השווה בין שתי משפחות השיטות: איזו מהן מאפשרת להפריד את שני חצאי הארגז, ולמה?", "Compare the two families of method: which allows the two halves of the box to be separated, and why?"]
});
L("s6", "stage", 2, 10, "t", ["אמנות ההימלטות", "Escapology"],
  ["הודיני לא היה רק קוסם. הוא היה אתלט, מומחה למנעולים, ואיש שיווק שלא היה כמותו.", "Houdini was not only a magician. He was an athlete, a lock expert and a marketer without equal."], {
  steps: [
    ["הארי הודיני נולד בשם אריק וייס בבודפשט ב-1874. הוא התפרסם בתחילת המאה העשרים כשהזמין שוטרים בכל עיר לכבול אותו באזיקים שלהם.", "Harry Houdini was born Erik Weisz in Budapest in 1874. He rose to fame in the early 1900s by inviting police in every city to lock him in their own handcuffs."],
    ["הבסיס היה ידע: הוא חקר מאות דגמי מנעולים ואזיקים, והכיר את חולשותיהם טוב יותר מיצרניהם.", "The basis was knowledge: he studied hundreds of models of locks and cuffs, and knew their weaknesses better than their makers."],
    ["הבסיס השני היה הגוף: שליטה בנשימה, גמישות וכוח. בהימלטות מכותונת משוגעים הוא יצר לעצמו מרווח בזמן הקשירה באמצעות ניפוח החזה ומתיחת הזרועות.", "The second basis was the body: breath control, flexibility and strength. In straitjacket escapes he made slack during the strapping by expanding his chest and tensing his arms."],
    ["המטמורפוזה: הודיני נכבל בתוך שק בארגז נעול, אשתו בס עמדה על הארגז והרימה מסך, ובתוך שלוש שניות התחלפו השניים. הם הציגו זאת מ-1894.", "Metamorphosis: Houdini was tied in a sack in a locked trunk, his wife Bess stood on the trunk and raised a curtain, and within three seconds the two had changed places. They performed it from 1894."],
    ["כד החלב (1908) ותא עינויי המים הסיני (1912) הוסיפו סכנת טביעה. הדרמה הייתה אמיתית, אך כל מתקן תוכנן עם דרך יציאה בטוחה.", "The Milk Can (1908) and the Chinese Water Torture Cell (1912) added the danger of drowning. The drama was real, yet every device was designed with a safe way out."],
    ["הלקח המקצועי: הימלטות היא תיאטרון של מתח. הקהל משלם על הדקות שבהן הוא חושש, ולא על שיטת הפתיחה.", "The professional lesson: escapology is theatre of suspense. The audience pays for the minutes of fear, not the method of release."]
  ],
  tips: [["אזהרה: הימלטויות ממים, מכבלים על הצוואר או ממקומות סגורים הרגו מבצעים מנוסים. האקדמיה מלמדת את ההיסטוריה והעקרונות, ולא שיטות לביצוע.", "Warning: escapes from water, from neck restraints or from sealed spaces have killed experienced performers. The academy teaches the history and principles, not methods to perform."]],
  drill: ["התבונן בכרזות הודיני במוזיאון. איזו מילה חוזרת, ומה היא מבטיחה לקהל?", "Study the Houdini posters in the museum. Which word recurs, and what does it promise the audience?"]
});

/* ───────── Showmanship ───────── */
L("p1", "show", 1, 9, "t", ["הדמות שלך", "Your character"],
  ["הקהל זוכר אדם, לא קסמים. מי אתה כשאתה מופיע?", "Audiences remember a person, not tricks. Who are you when you perform?"], {
  steps: [
    ["דמות במה היא גרסה מוגברת של תכונה אמיתית שלך. מי שביישן בחיים לא ישכנע כאיש במה קולני, אבל יכול להיות מסתורי ושקט.", "A stage character is an amplified version of a real trait of yours. Someone shy in life will not convince as a loud showman, but can be quiet and mysterious."],
    ["שאל: למה הקסם קורה? האם אתה גורם לו, מופתע ממנו, או נאבק בו? טומי קופר בנה קריירה שלמה על קסמים ש\"נכשלים\".", "Ask: why does the magic happen? Do you cause it, are you surprised by it, or do you struggle with it? Tommy Cooper built a whole career on tricks that \"fail\"."],
    ["קרדיני הופיע בלי מילה כג'נטלמן שתוי קלות שקלפים וסיגריות מופיעים בידיו נגד רצונו. הדמות הפכה מניפולציה טכנית לסיפור.", "Cardini performed wordlessly as a slightly tipsy gentleman in whose hands cards and cigarettes appeared against his will. The character turned technical manipulation into a story."],
    ["בחר שלוש מילים שמתארות את הדמות, למשל \"סקרן, חם, שובב\". כל קסם, משפט ובגד צריכים להתאים לשלושתן.", "Choose three words that describe the character, such as \"curious, warm, mischievous\". Every trick, line and garment should fit all three."],
    ["אל תחקה קוסם מפורסם. חיקוי תמיד נראה כמו גרסה חלשה של המקור.", "Do not imitate a famous magician. An imitation always looks like a weaker version of the original."]
  ],
  tips: [["שאל שלושה חברים קרובים: \"איך היית מתאר אותי בשלוש מילים?\" התחל משם.", "Ask three close friends: \"how would you describe me in three words?\" Start there."]],
  drill: ["כתוב את שלוש המילים שלך ובדוק מול הקסם האהוב עליך: האם הוא מתאים להן?", "Write your three words and test your favourite trick against them: does it fit?"]
});
L("p2", "show", 2, 10, "t", ["טקסט: מה אומרים בזמן הקסם", "Script: what to say during a trick"],
  ["\"אני לוקח קלף ושם אותו כאן\" אינו טקסט. זה תיאור של מה שכולם רואים.", "\"I take a card and put it here\" is not a script. It is a description of what everyone can see."], {
  steps: [
    ["אל תתאר את מה שהעיניים רואות. אמור את מה שהעיניים אינן רואות: למה זה מעניין, מה עומד לקרות, מה מונח על הכף.", "Do not narrate what the eyes see. Say what the eyes cannot: why this is interesting, what is about to happen, what is at stake."],
    ["כתוב את הטקסט מילה במילה. אחר כך אמור אותו בקול ומחק כל מילה שאינה נחוצה. רוב הטקסטים מתקצרים בחצי.", "Write the script word for word. Then say it aloud and cut every word that is not needed. Most scripts shrink by half."],
    ["לכל קסם תן הנחת יסוד: שאלה, סיפור אישי קצר, או אתגר. \"סבא שלי לימד אותי לרמות בקלפים\" פותח עולם.", "Give each trick a premise: a question, a short personal story, or a challenge. \"My grandfather taught me to cheat at cards\" opens a world."],
    ["השתיקה היא חלק מהטקסט. לפני השיא עצור. אחרי השיא שתוק עד שהתגובה דועכת.", "Silence is part of the script. Before the climax, stop. After it, say nothing until the reaction fades."],
    ["הטקסט משרת גם את השיטה: שאלה לצופה ברגע הנכון היא הסחת דעת, ומשפט כמו \"אתה זוכר שטרפת\" מעצב את הזיכרון שלו.", "The script also serves the method: a question at the right moment is misdirection, and a line like \"you remember you shuffled\" shapes their memory."],
    ["הומור עובד כשהוא על עצמך או על המצב. לא על המתנדב.", "Humour works when aimed at yourself or the situation. Not at the volunteer."]
  ],
  tips: [["הקלט את עצמך באודיו בלבד. אם הקטע מעניין גם בלי תמונה, הטקסט טוב.", "Record yourself in audio only. If the piece is interesting without pictures, the script is good."]],
  drill: ["קח קסם שאתה מבצע, כתוב לו טקסט של שישה משפטים בלבד, ושנן אותו.", "Take a trick you perform, write a script of only six sentences, and memorise it."]
});
L("p3", "show", 2, 10, "t", ["ניהול קהל ומתנדבים", "Managing audiences and volunteers"],
  ["איך בוחרים מתנדב, איך שומרים עליו, ואיך מתמודדים עם מי שמנסה להכשיל.", "How to pick a volunteer, how to look after them, and how to handle someone trying to trip you up."], {
  steps: [
    ["בחר מתנדב שמחייך ומגיב, לא את מי שיושב בזרועות שלובות ולא את מי שצועק \"אני!\". הראשון עוין, השני רוצה במה.", "Choose a volunteer who smiles and reacts, not the one with folded arms nor the one shouting \"me!\". The first is hostile, the second wants a stage."],
    ["שאל לשמו והשתמש בו. תן הוראות קצרות וחד-משמעיות, פעולה אחת בכל פעם.", "Ask their name and use it. Give short unambiguous instructions, one action at a time."],
    ["מתנדב נבוך הוא אחריותך. בקש עבורו מחיאות כפיים בעלייה ובירידה, ודאג שייצא מהבמה כגיבור.", "An embarrassed volunteer is your responsibility. Ask for applause as they come up and go down, and make sure they leave the stage a hero."],
    ["לצופה שמנסה לתפוס אותך: אל תילחם. תן לו תפקיד, כמו להחזיק את החפיסה או לשמור על המטבע. מי שעסוק חוקר פחות.", "For the spectator trying to catch you: do not fight. Give them a job, such as holding the deck or guarding the coin. The busy investigate less."],
    ["זוויות: בדוק היכן הקהל יושב לפני שאתה מתחיל. קסמים עם הסתרה בכף היד רגישים לצופים בצדדים ומאחור.", "Angles: check where the audience sits before you start. Tricks with palming are vulnerable to spectators at the sides and behind."],
    ["ילדים רואים מלמטה ואינם מנומסים. בחר להם קסמים חזותיים בלי הסתרות בכף היד.", "Children see from below and are not polite. Choose visual tricks without palming for them."]
  ],
  tips: [["בקלוז-אפ, שמור את החפצים בגובה החזה, קרוב לפנים שלך. כך הקהל רואה גם את הקסם וגם אותך.", "In close-up keep the props at chest height, near your face. Then the audience sees both the magic and you."]],
  drill: ["במופע הבא שאתה רואה, התבונן רק במתנדבים. מה המבצע עשה כדי שירגישו בנוח?", "At the next show you see, watch only the volunteers. What did the performer do to put them at ease?"]
});
L("p4", "show", 2, 9, "t", ["כשמשהו משתבש", "When something goes wrong"],
  ["זה יקרה. ההבדל בין חובב למקצוען הוא מה שקורה בשלוש השניות שאחרי.", "It will happen. The difference between amateur and professional is what happens in the three seconds after."], {
  steps: [
    ["הכלל הראשון: הקהל אינו יודע מה היה אמור לקרות. אם לא הכרזת מראש על התוצאה, אפשר לשנות את הסוף.", "The first rule: the audience does not know what was meant to happen. If you did not announce the outcome, you can change the ending."],
    ["לכן אל תכריז מראש: \"עכשיו הקלף שלך יעלה לראש החפיסה\". אמור: \"שים לב מה קורה\".", "So never announce ahead: \"now your card will rise to the top\". Say: \"watch what happens\"."],
    ["מוצאים (Outs): הכן מראש סוף חלופי לכל קסם. איבדת את הקלף? עבור לקסם אחר שמגלה אותו בדרך שונה, או הצץ בו ושלוף אותו בדרך אחרת.", "Outs: prepare an alternative ending for every trick. Lost the card? Move into another trick that finds it differently, or glimpse it and reveal it another way."],
    ["חפץ נפל? הרם אותו ברוגע. אל תתנצל שלוש פעמים. משפט קל אחד והמשך.", "Dropped a prop? Pick it up calmly. Do not apologise three times. One light line and continue."],
    ["אם נחשפת באמת, חייך, הודה בקלילות, ועבור לקסם החזק הבא. קהל סולח על תקלה, לא על מבוכה ארוכה.", "If you are truly caught, smile, concede lightly, and move to your next strong trick. Audiences forgive a slip, not prolonged embarrassment."],
    ["אחרי המופע רשום ביומן מה קרה ולמה. כל תקלה היא מידע על החולשה של הרוטינה.", "After the show, log what happened and why. Each failure is information about the routine's weak point."]
  ],
  tips: [["החזק תמיד קסם אחד בטוח לחלוטין, עובד-מעצמו, שאפשר לסיים בו בכל מצב.", "Always keep one fully safe self-working trick with which you can finish in any situation."]],
  drill: ["לכל קסם ברפרטואר שלך כתוב: מה הדבר הכי סביר שישתבש, ומה אעשה אז?", "For each trick in your repertoire write: what is most likely to go wrong, and what will I do then?"]
});
L("p5", "show", 1, 8, "t", ["פחד במה", "Stage fright"],
  ["ידיים רועדות הן בעיה מעשית לקוסם. כך עובדים איתן.", "Shaking hands are a practical problem for a magician. Here is how to work with them."], {
  steps: [
    ["ההתרגשות אינה נעלמת, גם אצל מקצוענים. המטרה היא לתפקד איתה.", "The nerves never vanish, even for professionals. The goal is to function with them."],
    ["תרגול יתר: קסם שביצעת חמש מאות פעם יעבוד גם כשהמוח קופא. הידיים יודעות לבד.", "Over-practice: a trick you have done five hundred times will work even when the mind freezes. The hands know on their own."],
    ["פתח תמיד בקסם הקל והבטוח ביותר שלך. ההצלחה הראשונה מרגיעה את הגוף.", "Always open with your easiest, safest trick. The first success calms the body."],
    ["לפני העלייה: נשימה איטית, ארבע שניות פנימה ושש החוצה, כמה פעמים. נשיפה ארוכה מאטה את הדופק.", "Before going on: slow breathing, four seconds in and six out, several times. A long exhale slows the pulse."],
    ["התחל בקהל קטן וידידותי: משפחה, שני חברים. הגדל בהדרגה. כל הופעה מורידה את הסף.", "Begin with a small friendly audience: family, two friends. Grow gradually. Each performance lowers the threshold."],
    ["בחר קסמים שאינם תלויים באחיזה עדינה כשאתה חדש. קסם עם מתנדב שמחזיק את החפצים מסתיר רעד.", "Choose tricks that do not depend on a delicate grip while you are new. A trick where a volunteer holds the props hides a tremor."]
  ],
  tips: [["הקהל רוצה שתצליח. הוא בא ליהנות, לא לבחון אותך.", "The audience wants you to succeed. They came to enjoy themselves, not to examine you."]],
  drill: ["הופע השבוע עם קסם אחד בפני אדם אחד שלא ראה אותו. רשום ביומן איך הרגשת לפני ואחרי.", "This week perform one trick for one person who has not seen it. Log how you felt before and after."]
});
L("p6", "show", 3, 11, "t", ["מופע של עשר דקות", "A ten-minute act"],
  ["שלושה קסמים, מבנה אחד. כך בונים סט ראשון שאפשר לבצע בכל מקום.", "Three tricks, one structure. How to build a first set you can perform anywhere."], {
  steps: [
    ["פותח: קצר, חזותי ובטוח. שלושים עד שישים שניות. מטרתו לומר \"כדאי לכם להסתכל\". הגומייה הקופצת מתאימה.", "Opener: short, visual and safe. Thirty to sixty seconds. Its job is to say \"this is worth watching\". The jumping rubber band fits."],
    ["אמצע: הקסם הארוך והאישי, עם מתנדב ועם שיחה. כאן הקהל מכיר אותך. הקלף השאפתן או כדורי הספוג.", "Middle: the long, personal piece, with a volunteer and conversation. Here the audience gets to know you. The Ambitious Card or sponge balls."],
    ["סוגר: הקסם החזק ביותר, עם שיא ברור שמזמין מחיאות כפיים. אחריו לא מוסיפים דבר.", "Closer: your strongest trick, with a clear climax that invites applause. Nothing is added after it."],
    ["גוון: משפחת אפקט אחרת בכל קטע, ואם אפשר גם חפץ אחר. שלושה קסמי קלפים ברצף מתמזגים בזיכרון לאחד.", "Vary: a different effect family in each piece, and a different prop if possible. Three card tricks in a row merge in memory into one."],
    ["מעברים: תכנן לאן הולך כל חפץ בסוף כל קטע ומאיפה מגיע הבא. כיסים מסודרים הם חלק מהמופע.", "Transitions: plan where each prop goes at the end of each piece and where the next comes from. Organised pockets are part of the act."],
    ["מדוד זמן בחזרה מלאה. מופע של עשר דקות על הנייר נמשך בפועל שלוש-עשרה עם קהל.", "Time a full rehearsal. A ten-minute act on paper runs thirteen with an audience."]
  ],
  tips: [["סיים כשהם רוצים עוד. קסם אחד פחות עדיף על קסם אחד יותר מדי.", "Finish while they want more. One trick too few beats one too many."]],
  drill: ["בנה סט של שלושה קסמים מהשיעורים שסיימת, כתוב את המעברים, והרץ אותו פעמיים בזמן מדוד.", "Build a set of three tricks from lessons you have finished, write the transitions, and run it twice against a clock."]
});

/* ───────── Science ───────── */
L("y1", "psy", 1, 8, "t", ["עיוורון קשב", "Inattentional blindness"],
  ["אפשר להסתכל ישר על משהו ולא לראות אותו. הניסוי המפורסם של הגורילה.", "You can look straight at something and not see it. The famous gorilla experiment."], {
  steps: [
    ["ב-1999 ביקשו דניאל סימונס וכריסטופר שברי מנבדקים לספור מסירות כדורסל בסרטון. באמצע הסרטון חצה את המסך אדם בתחפושת גורילה ועצר להכות על חזהו.", "In 1999 Daniel Simons and Christopher Chabris asked subjects to count basketball passes in a video. Midway, a person in a gorilla suit crossed the screen and paused to beat their chest."],
    ["בערך מחצית מהנבדקים לא ראו את הגורילה כלל.", "About half of the subjects did not see the gorilla at all."],
    ["המסקנה: ראייה דורשת קשב. מה שאיננו מצפים לו ואיננו מחפשים עלול שלא להגיע לתודעה, גם כשהוא במרכז שדה הראייה.", "The conclusion: seeing needs attention. What we neither expect nor look for may never reach awareness, even at the centre of vision."],
    ["זה הבסיס המדעי של הסחת הדעת. הקוסם אינו מסתיר את המהלך מהעיניים. הוא מעסיק את הקשב במשימה אחרת.", "This is the scientific basis of misdirection. The magician does not hide the move from the eyes. They occupy attention with another task."],
    ["מחקרי מעקב עיניים של גוסטב קון הראו שצופים שהביטו ישירות במקום שבו נעשה המהלך הסודי פספסו אותו בדיוק כמו אלה שהביטו במקום אחר.", "Eye-tracking studies by Gustav Kuhn showed that viewers looking directly at the place of the secret move missed it just as often as those looking elsewhere."],
    ["לכן שאלה, בדיחה או משימת ספירה יעילות יותר מ\"הסתכל לשם\": הן תופסות את הקשב ולא רק את המבט.", "So a question, a joke or a counting task works better than \"look over there\": they capture attention and not merely the gaze."]
  ],
  drill: ["נסה את מבחן הקשב במעבדה. אחר כך חשוב: איזה רגע בקסם שלך מעסיק את הקשב של הצופה?", "Try the attention test in the lab. Then consider: which moment in your trick occupies the spectator's attention?"],
  lab: "lattn"
});
L("y2", "psy", 1, 7, "t", ["עיוורון שינוי", "Change blindness"],
  ["שינוי גדול בתמונה עובר בלי שנבחין בו, אם הוא קורה ברגע של הפרעה קצרה.", "A large change in a scene goes unnoticed if it happens during a brief interruption."], {
  steps: [
    ["רונלד רנסינק ועמיתיו הראו ב-1997 שכאשר שתי גרסאות של תמונה מתחלפות עם הבהוב אפור קצר ביניהן, אנשים מתקשים מאוד למצוא את ההבדל, גם כשהוא גדול.", "Ronald Rensink and colleagues showed in 1997 that when two versions of a picture alternate with a brief grey flicker between them, people struggle to find the difference, even a large one."],
    ["בניסוי של סימונס ולוין מ-1998, אדם שביקש הוראות דרך הוחלף באדם אחר בזמן שדלת נישאה ביניהם. כמחצית מהעוברים ושבים לא הבחינו.", "In Simons and Levin's 1998 experiment, a person asking directions was swapped for someone else while a door was carried between them. About half the passers-by did not notice."],
    ["המוח אינו שומר תמונה מלאה של הסצנה. הוא שומר תקציר, ומניח שמה שלא השתנה בצורה בולטת נשאר כפי שהיה.", "The brain does not store a full picture of the scene. It keeps a summary and assumes that what did not change conspicuously stayed as it was."],
    ["קוסמים מנצלים זאת בהחלפות: חפיסה מוחלפת באחרת בזמן שהקוסם מסתובב, צבע גב של קלף משתנה אחרי שהקהל הפסיק לבדוק.", "Magicians use this in switches: a deck is exchanged for another as the magician turns, a card's back colour changes once the audience has stopped checking."],
    ["ה\"הבהוב\" של הקוסם הוא כל הפרעה טבעית: מעבר יד, מבט למעלה, צחוק, תזוזה של הגוף.", "The magician's \"flicker\" is any natural interruption: a passing hand, an upward glance, laughter, a shift of the body."]
  ],
  drill: ["במעבדה, מצא את הקלף שהשתנה בין שתי התצוגות. מדוד כמה זמן לקח לך.", "In the lab, find the card that changed between the two displays. Time how long it took you."],
  lab: "lchg"
});
L("y3", "psy", 2, 7, "t", ["אשליית הכדור הנעלם", "The vanishing ball illusion"],
  ["הקוסם זורק כדור לאוויר, והצופים רואים אותו עולה ונעלם. הכדור מעולם לא עזב את היד.", "The magician throws a ball into the air and viewers see it rise and vanish. The ball never left the hand."], {
  steps: [
    ["גוסטב קון ומייקל לנד פרסמו ב-2006 מחקר על הלהטוט הזה: הקוסם זורק כדור פעמיים באמת, ובפעם השלישית רק מעמיד פנים וממשיך לעקוב במבטו אחרי כדור דמיוני.", "Gustav Kuhn and Michael Land published a 2006 study of this trick: the magician really throws a ball twice, and the third time only pretends, while his gaze follows an imaginary ball."],
    ["כשני שלישים מהצופים דיווחו שראו את הכדור עוזב את היד ונעלם באוויר.", "About two thirds of viewers reported seeing the ball leave the hand and vanish in mid-air."],
    ["כשהקוסם הביט ביד שלו במקום למעלה, האשליה נחלשה מאוד. המבט החברתי של המבצע הוא שיוצר אותה.", "When the magician looked at his hand instead of upward, the illusion weakened greatly. The performer's social gaze is what creates it."],
    ["מעקב העיניים גילה שרוב הצופים כלל לא הביטו בנקודה שבה \"נעלם\" הכדור. הם הביטו בפני הקוסם, והמוח השלים את התנועה מתוך ציפייה.", "Eye tracking revealed that most viewers never looked at the spot where the ball \"vanished\". They looked at the magician's face, and the brain completed the motion from expectation."],
    ["הלקח: מה שהקהל רואה נקבע במידה רבה על ידי מה שהוא מצפה לראות. שתי החזרות האמיתיות בונות את הציפייה.", "The lesson: what an audience sees is set largely by what it expects to see. The two real repetitions build the expectation."]
  ],
  tips: [["זה בדיוק ההיגיון של ההפלה הצרפתית ושל החלפת בובו: קודם פעולה אמיתית, ואז מזויפת באותו קצב.", "This is exactly the logic of the French drop and the Bobo switch: first a real action, then a false one in the same rhythm."]],
  drill: ["נסה בעצמך עם כדור קטן מול חבר: שתי זריקות אמיתיות ואחת מדומה. שאל מה הוא ראה.", "Try it yourself with a small ball for a friend: two real throws and one feigned. Ask what they saw."]
});
L("y4", "psy", 2, 8, "t", ["עיוורון בחירה ואשליית הבחירה החופשית", "Choice blindness and the illusion of free choice"],
  ["אנשים מגינים בלהט על בחירה שלא הם עשו. מה זה אומר על כפיות?", "People passionately defend a choice they never made. What does that say about forces?"], {
  steps: [
    ["ב-2005 הראו פטר יוהנסון, לארס האל ועמיתיהם לנבדקים זוגות תצלומי פנים וביקשו לבחור את המושכים יותר.", "In 2005 Petter Johansson, Lars Hall and colleagues showed subjects pairs of face photographs and asked them to pick the more attractive."],
    ["בחלק מהמקרים החליף הנסיין בלהטוט את התצלום, והגיש לנבדק את הפנים שלא בחר. רוב ההחלפות לא התגלו.", "In some trials the experimenter switched the photo by sleight of hand, handing the subject the face they had not chosen. Most switches went undetected."],
    ["הנבדקים אף הסבירו בפירוט למה \"בחרו\" בתצלום שקיבלו, ונימקו בתכונות שהיו רק בו.", "Subjects went on to explain in detail why they had \"chosen\" the photo they received, citing features only it possessed."],
    ["המשמעות לקוסם: צופה שקיבל קלף שנכפה עליו יזכור בחירה חופשית, ויספר זאת לאחרים בביטחון.", "The meaning for a magician: a spectator handed a forced card will remember a free choice, and tell others so with confidence."],
    ["מחקרי כפייה, בהם של אליס פאייס, מצאו שרוב מי שנכפה עליהם קלף בכפייה קלאסית דירגו את בחירתם כחופשית לגמרי.", "Studies of forcing, including work by Alice Pailhès, found that most people on whom a card was classically forced rated their choice as entirely free."],
    ["תחושת החופש נובעת מהאופן שבו ההצעה מוגשת, ולא ממספר האפשרויות האמיתי.", "The feeling of freedom comes from how the offer is presented, not from the real number of options."]
  ],
  drill: ["אחרי שביצעת כפייה, שאל את הצופה למחרת איך בחר את הקלף. השווה את הסיפור שלו למה שקרה.", "After performing a force, ask the spectator the next day how they chose the card. Compare their story with what happened."]
});
L("y5", "psy", 2, 8, "t", ["זיכרון: הקסם שקורה אחרי הקסם", "Memory: the trick that happens after the trick"],
  ["הצופה אינו זוכר מה שראה. הוא זוכר את מה שסיפר לעצמו. אפשר לעזור לו לספר.", "The spectator does not remember what they saw. They remember what they told themselves. You can help them tell it."], {
  steps: [
    ["אליזבת לופטוס הראתה בשנות השבעים שניסוח של שאלה משנה זיכרון: מי שנשאל באיזו מהירות המכוניות \"התרסקו\" זכר מהירות גבוהה יותר ממי שנשאל באיזו מהירות הן \"נגעו\".", "Elizabeth Loftus showed in the 1970s that the wording of a question alters memory: those asked how fast the cars \"smashed\" recalled higher speeds than those asked how fast they \"contacted\"."],
    ["קוסמים משתמשים בזה בסיכום שלפני השיא: \"אתה בחרת קלף בחופשיות, טרפת את החפיסה בעצמך, ואני לא נגעתי בה\". חלק מזה אינו מדויק, אך כך זה ייזכר.", "Magicians use this in the recap before the climax: \"you freely chose a card, shuffled the deck yourself, and I never touched it\". Some of that is inexact, yet that is how it will be remembered."],
    ["הזיכרון מחזק שיאים ומוחק פרטים טכניים. פעולות קטנות ושגרתיות, כמו יישור החפיסה, כמעט אינן נרשמות.", "Memory strengthens peaks and erases technical detail. Small routine actions, such as squaring the deck, are barely recorded."],
    ["זו הסיבה שהסחת זמן עובדת: ככל שעובר יותר זמן בין המהלך לאפקט, הצופה מתקשה יותר לחבר ביניהם.", "This is why time misdirection works: the longer the gap between move and effect, the harder it is for the spectator to link them."],
    ["תיאורים של קסמים משתפרים עם הזמן. צופים מספרים על תנאים בלתי אפשריים שלא התקיימו. זה היעד: קסם שגדל בזיכרון.", "Descriptions of tricks improve with time. Spectators report impossible conditions that never existed. That is the aim: a trick that grows in memory."]
  ],
  tips: [["כתוב לכל קסם משפט סיכום אחד שאתה אומר לפני השיא, והקפד שיהיה קרוב מספיק לאמת כדי שלא יתווכחו איתו.", "Write for each trick one recap line to say before the climax, and keep it close enough to the truth that no one disputes it."]],
  drill: ["הופע בפני חבר, ושבוע אחר כך בקש ממנו לתאר את הקסם. רשום כל פרט שהשתנה.", "Perform for a friend, and a week later ask them to describe the trick. Note every detail that changed."]
});
})();
