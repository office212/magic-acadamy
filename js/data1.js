/* Academy data, part 1: faculties and lessons (foundations, cards, coins, mentalism).
   Every text is a pair: [Hebrew, English]. */
window.MA = window.MA || {};
MA.lessons = [];
const L = (id, fac, lvl, min, kind, t, sum, o) => MA.lessons.push(Object.assign({ id, fac, lvl, min, kind, t, sum }, o));

MA.faculties = [
  { id: "found", suit: "★", color: "#C9A04A", t: ["יסודות ותיאוריה", "Foundations & Theory"],
    d: ["מהו קסם, איך בונים אפקט, ומה ההבדל בין מי שיודע סוד לבין מי שיודע להופיע.", "What magic is, how an effect is built, and the difference between knowing a secret and performing it."],
    img: "https://assets.mixkit.co/active_storage/video_items/100387/1723577604/100387-video-thumb-720-4.jpg" },
  { id: "cards", suit: "♠", color: "#EFE3C4", t: ["קסמי קלפים", "Card Magic"],
    d: ["אחיזות, טריפות, שליטה, כפיות והרמה כפולה. הענף העשיר ביותר באמנות.", "Grips, shuffles, controls, forces and the double lift. The richest branch of the art."],
    img: "https://assets.mixkit.co/active_storage/video_items/100369/1723575674/100369-video-thumb-720-0.jpg" },
  { id: "coins", suit: "●", color: "#C9A04A", t: ["קסמי מטבעות", "Coin Magic"],
    d: ["הסתרות בכף היד, העלמות והופעות. קסם שאפשר לעשות בכל מקום, עם מה שיש בכיס.", "Palms, vanishes and productions. Magic you can do anywhere, with what is in your pocket."],
    img: "https://assets.mixkit.co/active_storage/video_items/100374/1723576143/100374-video-thumb-720-0.jpg" },
  { id: "mental", suit: "◉", color: "#D4381F", t: ["מנטליזם", "Mentalism"],
    d: ["קריאת מחשבות לכאורה: בחירת הקוסם, עקרון הצעד-אחד-קדימה, כפיות פסיכולוגיות.", "Apparent mind reading: equivoque, the one-ahead principle, psychological forces."],
    img: "https://assets.mixkit.co/videos/45079/45079-thumb-360-1.jpg" },
  { id: "close", suit: "♦", color: "#D4381F", t: ["קסמי קלוז-אפ בחפצים", "Close-up with Everyday Objects"],
    d: ["גומיות, חבלים, כוסות וכדורים, ספוגים ומלחייה אחת שנעלמת דרך השולחן.", "Rubber bands, rope, cups and balls, sponges, and one salt shaker that goes through the table."],
    img: "https://assets.mixkit.co/active_storage/video_items/100377/1723576821/100377-video-thumb-720-0.jpg" },
  { id: "math", suit: "∞", color: "#EFE3C4", t: ["קסם מתמטי ועובד-מעצמו", "Mathematical & Self-Working Magic"],
    d: ["קסמים שהמתמטיקה מבצעת בשבילך: גילבְּרֶת, קרוסקל, פארו וחפיסות מסודרות.", "Tricks the mathematics performs for you: Gilbreath, Kruskal, the faro and stacked decks."],
    img: "https://assets.mixkit.co/active_storage/video_items/100386/1723577549/100386-video-thumb-720-0.jpg" },
  { id: "stage", suit: "♣", color: "#C9A04A", t: ["אשליות במה", "Stage Illusion"],
    d: ["רוח הרפאים של פפר, אמנות שחורה, מראות, ריחוף וניסור. העקרונות וההיסטוריה.", "Pepper's ghost, black art, mirrors, levitation and sawing. The principles and the history."],
    img: "https://assets.mixkit.co/videos/45296/45296-thumb-360-0.jpg" },
  { id: "show", suit: "♥", color: "#D4381F", t: ["אמנות ההופעה", "Showmanship"],
    d: ["דמות, טקסט, ניהול קהל, התמודדות עם תקלות ובניית מופע של עשר דקות.", "Character, script, audience management, recovering from failure and building a ten-minute act."],
    img: "https://assets.mixkit.co/active_storage/video_items/100366/1723574636/100366-video-thumb-720-0.jpg" },
  { id: "psy", suit: "◐", color: "#EFE3C4", t: ["מדע האשליה", "The Science of Illusion"],
    d: ["מה המחקר הפסיכולוגי מגלה על קשב, זיכרון ובחירה, ולמה המוח משתף פעולה עם הקוסם.", "What psychology research shows about attention, memory and choice, and why the brain cooperates with the magician."],
    img: "https://assets.mixkit.co/videos/45080/45080-thumb-360-4.jpg" }
];

/* ───────── Foundations ───────── */
L("f1", "found", 1, 8, "t", ["אפקט ושיטה", "Effect and method"],
  ["שני הצדדים של כל קסם: מה שהקהל חווה ומה שהקוסם עושה.", "The two sides of every trick: what the audience experiences and what the magician does."], {
  steps: [
    ["האפקט הוא הסיפור שהצופה יספר מחר: \"המטבע נעלם מהיד שלו\". השיטה היא מה שקרה בפועל. הקהל אמור לזכור רק את האפקט.", "The effect is the story a spectator will tell tomorrow: \"the coin vanished from his hand\". The method is what really happened. The audience should remember only the effect."],
    ["נסח כל אפקט במשפט אחד פשוט. אם אי אפשר לתאר אותו במשפט אחד, הוא מסובך מדי והקהל לא יבין מה היה אמור להפליא אותו.", "State every effect in one plain sentence. If you cannot, it is too complicated and the audience will not know what was meant to amaze them."],
    ["אותו אפקט אפשר להשיג בעשרות שיטות. קוסם טוב בוחר את השיטה לפי התנאים: מרחק, זוויות, תאורה, מי מחזיק את החפץ.", "The same effect can be reached by dozens of methods. A good magician chooses the method by conditions: distance, angles, light, who holds the object."],
    ["הנוסחה של ז'אן-אז'ן רובר-הודן משנת 1868 עדיין נכונה: קוסם הוא שחקן שמגלם תפקיד של קוסם.", "Jean-Eugène Robert-Houdin's 1868 formula still holds: a conjurer is an actor playing the part of a magician."],
    ["סוד לבדו שווה מעט. מה שהופך סוד לקסם הוא תרגול, תזמון והצגה.", "A secret alone is worth little. Practice, timing and presentation turn a secret into magic."]
  ],
  tips: [["לפני שלומדים שיטה חדשה, כתוב את האפקט שלה במשפט אחד והדבק אותו מול העיניים בזמן התרגול.", "Before learning a new method, write its effect in one sentence and keep it in front of you while practising."]],
  drill: ["בחר שלושה קסמים שראית. כתוב לכל אחד את האפקט במשפט אחד, בלי לנחש את השיטה.", "Pick three tricks you have seen. Write the effect of each in one sentence, without guessing the method."]
});
L("f2", "found", 1, 10, "t", ["משפחות האפקטים", "The families of effects"],
  ["כל קסם שראית שייך לאחת ממשפחות ספורות. הכר אותן ותדע לבנות מופע מגוון.", "Every trick you have seen belongs to one of a few families. Know them and you can build a varied show."], {
  steps: [
    ["הופעה: משהו מופיע משום מקום. יונה מממחטה, מטבע מאחורי אוזן.", "Production: something appears from nowhere. A dove from a silk, a coin from behind an ear."],
    ["העלמה: משהו נעלם. ההפך המדויק של הופעה, ולרוב אותן טכניקות.", "Vanish: something disappears. The exact reverse of a production, and usually the same techniques."],
    ["מעבר (טרנספוזיציה): חפץ עובר ממקום למקום, או ששני חפצים מחליפים מקומות.", "Transposition: an object travels from place to place, or two objects change places."],
    ["שינוי (טרנספורמציה): חפץ משנה צבע, גודל או זהות. קלף אדום הופך שחור.", "Transformation: an object changes colour, size or identity. A red card turns black."],
    ["חדירה: מוצק עובר דרך מוצק. טבעות מתחברות, מטבע עובר דרך שולחן.", "Penetration: solid passes through solid. Rings link, a coin goes through a table."],
    ["שחזור: משהו נהרס וחוזר שלם. חבל חתוך, עיתון קרוע.", "Restoration: something is destroyed and made whole. A cut rope, a torn newspaper."],
    ["ריחוף והנפשה: חפץ מתנגד לכוח המשיכה או זז מעצמו.", "Levitation and animation: an object defies gravity or moves by itself."],
    ["הימלטות, ניבוי וקריאת מחשבות משלימים את הרשימה. דריאל פיצקי מנה ב-1944 תשעה-עשר אפקטים בסיסיים בספרו The Trick Brain.", "Escape, prediction and mind reading complete the list. Dariel Fitzkee counted nineteen basic effects in The Trick Brain (1944)."]
  ],
  tips: [["במופע קצר אל תחזור על אותה משפחה פעמיים ברצף. שלוש העלמות זו אחר זו נראות כמו קסם אחד ארוך.", "In a short set do not repeat a family twice in a row. Three vanishes in succession feel like one long trick."]],
  drill: ["מיין את עשרת הקסמים הראשונים שאתה זוכר למשפחות. איזו משפחה חסרה אצלך?", "Sort the first ten tricks you remember into families. Which family is missing from your list?"]
});
L("f3", "found", 2, 12, "t", ["הסחת דעת", "Misdirection"],
  ["לא \"להסתכל לשם\" אלא לנהל את הקשב: לאן הקהל מסתכל, ומתי הוא מפסיק להסתכל.", "Not \"look over there\" but managing attention: where the audience looks, and when it stops looking."], {
  steps: [
    ["הקהל מסתכל לאן שהקוסם מסתכל. אם אתה מביט ביד שלך בזמן המהלך הסודי, כולם יביטו בה. הבט בעיני הצופה והוא יביט בחזרה.", "The audience looks where the magician looks. Stare at your hand during the secret move and so will everyone. Look into a spectator's eyes and they look back."],
    ["תנועה גדולה מכסה תנועה קטנה. יד שמושטת קדימה מסתירה אצבע שזזה ביד השנייה.", "A big motion covers a small one. A hand reaching forward hides a finger moving in the other hand."],
    ["רגע ההרפיה: מיד אחרי שיא, בדיחה או מחיאות כפיים, הקשב צונח. זה הרגע שבו עושים את העבודה לקראת הקסם הבא.", "The off-beat: right after a climax, a joke or applause, attention drops. That is when the work for the next effect is done."],
    ["הסחת זמן: הפרד בין הרגע הסודי לרגע הקסם. טוני סלידיני לימד שככל שעובר יותר זמן, כך קשה יותר לצופה לשחזר מה קרה.", "Time misdirection: separate the secret moment from the magic moment. Tony Slydini taught that the more time passes, the harder it is to reconstruct what happened."],
    ["פעולה במעבר (ארתורו דה אסקניו): מהלך סודי שנעשה כחלק מפעולה אחרת שיש לה סיבה גלויה, כמו להרים כוס, כמעט אינו נראה.", "In-transit action (Arturo de Ascanio): a secret move done on the way to another action that has a visible reason, like picking up a glass, goes almost unseen."],
    ["שאלה מפעילה את המוח. צופה שנשאל \"איך קוראים לך?\" מפסיק לעקוב אחרי הידיים למשך שנייה שלמה.", "A question engages the mind. A spectator asked \"what is your name?\" stops tracking the hands for a full second."]
  ],
  tips: [["צלם את עצמך. אם אתה רואה את המהלך בסרטון אבל לא חש מתח בגוף שלך, ההסחה עובדת.", "Film yourself. If you can see the move on video but feel no tension in your body, the misdirection is working."],
         ["אל תמהר. מהירות מושכת עין. רוגע מסיר חשד.", "Do not rush. Speed draws the eye. Calm removes suspicion."]],
  err: [["להסתכל על היד ה\"אשמה\". זו הטעות הנפוצה ביותר אצל מתחילים.", "Looking at the \"guilty\" hand. It is the most common beginner's mistake."]],
  drill: ["בצע העלמת מטבע פשוטה שלוש פעמים: פעם במבט על הידיים, פעם במבט על צופה דמיוני, ופעם תוך שאלה בקול. צלם והשווה.", "Do a simple coin vanish three times: looking at your hands, looking at an imaginary spectator, and while asking a question aloud. Film and compare."]
});
L("f4", "found", 1, 9, "t", ["טבעיות ושיטת התרגול", "Naturalness and how to practise"],
  ["העצה המפורסמת של דאי ורנון, \"היה טבעי\", ותוכנית תרגול שמביאה לשם.", "Dai Vernon's famous advice, \"be natural\", and a practice plan that gets you there."], {
  steps: [
    ["קודם כול למד את הפעולה האמיתית. לפני העלמה מזויפת, העבר מטבע מיד ליד באמת עשרים פעם וצפה איך זה נראה.", "Learn the real action first. Before a false transfer, really pass a coin from hand to hand twenty times and watch how it looks."],
    ["הפעולה המזויפת צריכה להיראות זהה לאמיתית: אותו קצב, אותו גובה, אותו מבט.", "The false action must look identical to the real one: same rhythm, same height, same gaze."],
    ["תרגל לאט. מהירות באה מעצמה. תרגול מהיר מקבע טעויות.", "Practise slowly. Speed arrives on its own. Fast practice locks in mistakes."],
    ["מראה לבדיקת זוויות, מצלמה לבדיקת קצב ואמינות. המראה מפתה אותך להסתכל על הידיים, ולכן אל תסתמך רק עליה.", "A mirror for angles, a camera for rhythm and conviction. The mirror tempts you to watch your hands, so do not rely on it alone."],
    ["עשר דקות כל יום עדיפות על שעתיים פעם בשבוע. זיכרון שרירי נבנה בחזרות קצרות ותכופות.", "Ten minutes daily beats two hours weekly. Muscle memory is built by short, frequent repetition."],
    ["תרגול הוא ללמוד מהלך. חזרה היא להריץ את הקסם כולו, בקול רם, עם הטקסט, כאילו יש קהל. צריך את שניהם.", "Practice is learning a move. Rehearsal is running the whole trick aloud, with the script, as if an audience were there. You need both."]
  ],
  tips: [["השתמש בשעון התרגול ביומן הסטודנט כדי לעקוב אחרי הרצף היומי שלך.", "Use the practice timer in the student journal to track your daily streak."]],
  drill: ["בחר מהלך אחד. תרגל אותו חמש דקות ביום במשך שבוע, ורשום ביומן מה השתפר.", "Pick one move. Practise it five minutes a day for a week and note in your journal what improved."]
});
L("f5", "found", 1, 7, "t", ["קוד הקוסמים", "The magician's code"],
  ["הכללים הבלתי כתובים של המקצוע: סודיות, קרדיט ויושר כלפי הקהל.", "The unwritten rules of the craft: secrecy, credit and honesty toward the audience."], {
  steps: [
    ["אל תחשוף סוד למי שאינו לומד את האמנות. חשיפה הורסת את החוויה ואינה נותנת לצופה דבר בתמורה.", "Do not expose a secret to someone who is not studying the art. Exposure destroys the experience and gives the spectator nothing in return."],
    ["אל תבצע קסם לפני שתרגלת אותו מספיק. הופעה גרועה חושפת את השיטה בדיוק כמו הסבר.", "Do not perform a trick before it is practised enough. A poor performance exposes the method as surely as an explanation."],
    ["אל תחזור על אותו קסם לאותו קהל באותו ערב. בפעם השנייה הם יודעים לאן להסתכל.", "Do not repeat a trick for the same audience the same evening. The second time they know where to look."],
    ["תן קרדיט. אם אתה מבצע רוטינה של יוצר אחר, דע מי יצר אותה, ואל תלמד קסמים משווקים ממקורות פיראטיים.", "Give credit. If you perform another creator's routine, know who made it, and do not learn marketed tricks from pirated sources."],
    ["הקסם הוא הונאה בהסכמה: הקהל יודע שזו אשליה. אל תטען לכוחות על-טבעיים אמיתיים, במיוחד לא במנטליזם, ולעולם לא כדי לייעץ לאנשים בחייהם.", "Magic is consensual deception: the audience knows it is illusion. Do not claim real supernatural powers, especially in mentalism, and never to advise people on their lives."],
    ["כבד את המתנדב. הוא עלה לבמה כדי לעזור לך. הוא לא המטרה של הבדיחה.", "Respect the volunteer. They came up to help you. They are not the butt of the joke."]
  ],
  tips: [["באקדמיה הזו הסודות מוסתרים מאחורי \"מסך השבועה\". זה מנהג ולא מנעול, והוא מזכיר לך למי אתה מגלה.", "In this academy the secrets sit behind an \"oath curtain\". It is a custom, not a lock, and it reminds you whom you tell."]],
  drill: ["בפעם הבאה שישאלו אותך \"איך עשית את זה?\", הכן מראש תשובה מנומסת שאינה חושפת דבר.", "Prepare a polite answer that reveals nothing for the next time someone asks \"how did you do that?\""]
});
L("f6", "found", 2, 11, "t", ["בניית רוטינה", "Constructing a routine"],
  ["איך הופכים מהלך בודד לקסם עם התחלה, בנייה ושיא.", "How a single move becomes a trick with an opening, a build and a climax."], {
  steps: [
    ["פתיחה: הצג את החפצים בבירור. הקהל חייב להבין מה המצב ההתחלתי כדי להתפעל מהשינוי.", "Opening: show the props clearly. The audience must understand the starting state to be amazed by the change."],
    ["בנייה: כל שלב חזק מקודמו. בקלף השאפתן הקלף עולה פעם אחת, אחר כך בתנאים קשים יותר, ולבסוף כשהוא מקופל.", "Build: each phase stronger than the last. In the Ambitious Card the card rises once, then under harder conditions, then while bent."],
    ["שיא: רגע אחד ברור. עצור, שתוק, ותן לו לקרות. מתחילים מדברים על השיא ומחלישים אותו.", "Climax: one clear moment. Stop, be silent and let it land. Beginners talk over the climax and weaken it."],
    ["כלל השלוש: שלושה שלבים מרגישים שלמים. שניים מרגישים קצרים, ארבעה ארוכים.", "The rule of three: three phases feel complete. Two feel short, four feel long."],
    ["תיאוריית \"מושלם מדי\" (ריק ג'ונסון, 1970): קסם ללא שום הסבר אפשרי דוחף את הקהל להסבר הנכון היחיד. לפעמים עדיף להשאיר פתח להסבר שגוי.", "The \"too perfect\" theory (Rick Johnsson, 1970): a trick with no possible explanation pushes the audience to the one true explanation. Sometimes it is better to leave room for a false one."],
    ["חואן טמריס מציע לחסום מראש את הפתרונות שהקהל חושב עליהם, אחד אחד, עד שלא נשאר לו אלא הקסם.", "Juan Tamariz proposes blocking in advance each solution the audience might think of, one by one, until nothing remains but magic."]
  ],
  tips: [["כתוב את הרוטינה כרשימת שלבים וסמן ליד כל שלב: מה הקהל רואה, מה אני עושה, מה אני אומר.", "Write the routine as a list of beats and mark beside each: what they see, what I do, what I say."]],
  drill: ["קח קסם אחד שאתה יודע והוסף לו שלב שני חזק יותר. בדוק שהשיא ברור.", "Take one trick you know and add a stronger second phase. Check that the climax is clear."]
});

/* ───────── Cards ───────── */
L("c1", "cards", 1, 10, "s", ["אחיזות ושפת החפיסה", "Grips and the language of the deck"],
  ["אחיזת המחלק, אחיזת בידל ושמות חלקי החפיסה. בלי זה אי אפשר לקרוא שום ספר קלפים.", "Dealer's grip, Biddle grip and the names of the parts of the deck. Without these no card book can be read."], {
  need: ["חפיסה רגילה של 52 קלפים, רצוי בגודל פוקר ועם גימור אוויר.", "A standard 52-card deck, ideally poker size with an air-cushion finish."],
  steps: [
    ["אחיזת המחלק (Mechanic's Grip): החפיסה שוכבת בכף יד שמאל. האגודל לאורך הצד השמאלי, האצבע המורה בקצה הקדמי, ושלוש האצבעות האחרות בצד הימני.", "Dealer's (mechanic's) grip: the deck lies in the left palm. Thumb along the left side, index finger at the front end, the other three fingers on the right side."],
    ["אחיזת בידל (Biddle / End Grip): יד ימין אוחזת את החפיסה מלמעלה. האגודל בקצה הקרוב אליך, האמה והקמיצה בקצה הרחוק.", "Biddle (end) grip: the right hand holds the deck from above. Thumb at the near end, middle and ring fingers at the far end."],
    ["מונחים: פנים (Face) הוא הצד עם הערך. גב (Back) הוא הצד המעוטר. ראש החפיסה (Top) הוא הקלף העליון כשהגב למעלה, ותחתית (Bottom) הוא התחתון.", "Terms: the face shows the value. The back carries the design. The top is the uppermost card when backs are up, the bottom is the lowest."],
    ["ברייק (Break): רווח זעיר שמחזיקים בקצה האחורי של החפיסה בעזרת כרית הזרת. הקהל מלפנים אינו רואה אותו.", "Break: a tiny gap held at the back of the deck with the pad of the little finger. The audience in front cannot see it."],
    ["אינג'וג (Injog): קלף שבולט מעט לכיוונך ומסמן מקום. אאוטג'וג בולט לכיוון הקהל.", "Injog: a card protruding slightly toward you to mark a place. An outjog protrudes toward the audience."],
    ["פריסה (Spread): דחיפת הקלפים באגודל שמאל מיד ליד ליצירת מניפה שטוחה שממנה צופה בוחר קלף.", "Spread: pushing cards with the left thumb from hand to hand to form a flat fan from which a spectator chooses."]
  ],
  tips: [["החזק את החפיסה ברכות. אחיזה לוחצת נראית מתוחה ומעייפת את היד.", "Hold the deck lightly. A tight grip looks tense and tires the hand."]],
  err: [["להסתיר את החפיסה עמוק בכף היד. האצבעות צריכות לעטוף אותה בלי לבלוע אותה.", "Burying the deck deep in the palm. The fingers should wrap it without swallowing it."]],
  drill: ["עבור מאחיזת מחלק לאחיזת בידל ובחזרה חמישים פעם בלי להסתכל.", "Move from dealer's grip to Biddle grip and back fifty times without looking."],
  yt: "mechanics grip biddle grip card tutorial"
});
L("c2", "cards", 1, 12, "s", ["טריפת יד-על-יד ושליטה בקלף", "The overhand shuffle and controlling a card"],
  ["הטריפה הפשוטה ביותר היא גם כלי השליטה השימושי ביותר: הקלף הנבחר מגיע לראש החפיסה בזמן שאתה \"מערבב\".", "The simplest shuffle is also the most useful control: the chosen card comes to the top while you \"mix\"."], {
  fx: ["צופה מחזיר את הקלף שלו לאמצע החפיסה ואתה טורף. הקלף אבוד לכאורה, אך הוא בראש החפיסה.", "A spectator returns their card to the middle and you shuffle. The card seems lost, yet it is on top."],
  need: ["חפיסה.", "A deck."],
  steps: [
    ["טריפה רגילה: יד ימין אוחזת את החפיסה בקצותיה מלמעלה, ויד שמאל מושכת באגודל חבילות קטנות מראש החפיסה, זו על זו.", "Normal shuffle: the right hand holds the deck by its ends from above, and the left thumb pulls small packets off the top, one onto another."],
    ["התחל לטרוף ועצור כשכחצי חפיסה ביד שמאל. בקש מהצופה להניח את הקלף שלו על החצי השמאלי.", "Start shuffling and stop with about half the deck in the left hand. Ask the spectator to place their card on the left half."],
    ["הקלף הבא שאתה מושך הוא קלף בודד, ואתה מושך אותו מעט לכיוונך (אינג'וג). הוא נוחת בדיוק מעל הקלף הנבחר ובולט מאחור כסנטימטר.", "The next card you pull is a single card, drawn slightly toward you (injog). It lands directly above the selection and sticks out the back about a centimetre."],
    ["טרוף את שאר הקלפים מעליו כרגיל, בלי סדר מיוחד.", "Shuffle off the rest on top normally, in no special order."],
    ["יד ימין חוזרת לקחת את החפיסה. האגודל הימני דוחף את הקלף הבולט כלפי מעלה ופנימה ויוצר ברייק מתחתיו.", "The right hand returns to take the deck. The right thumb pushes up and in on the jogged card, forming a break beneath it."],
    ["טרוף שוב עד הברייק, ואז זרוק את כל החבילה שנשארה ביד ימין למעלה. הקלף הנבחר נמצא עכשיו בראש החפיסה.", "Shuffle again down to the break, then throw the remaining right-hand packet on top. The selection is now the top card."]
  ],
  tips: [["שמור על קצב אחיד. עצירה לפני האינג'וג מסגירה שמשהו קורה.", "Keep an even rhythm. A pause before the injog signals that something is happening."],
         ["דבר עם הצופה בזמן הטריפה. אתה לא צריך להסתכל על הידיים.", "Talk to the spectator while shuffling. You do not need to watch your hands."]],
  err: [["אינג'וג גדול מדי. חצי סנטימטר עד סנטימטר מספיקים.", "Too large an injog. Half a centimetre to one centimetre is enough."]],
  drill: ["הפוך קלף אחד עם הפנים למעלה כדי לעקוב, ובצע את השליטה עשרים פעם. הקלף ההפוך צריך לסיים למעלה בכל פעם.", "Turn one card face up to track it and run the control twenty times. The reversed card must finish on top every time."],
  yt: "overhand shuffle injog control tutorial"
});
L("c3", "cards", 1, 10, "s", ["עקרון קלף המפתח", "The key card principle"],
  ["הסוד העתיק והיעיל ביותר בקסמי קלפים: קלף שאתה מכיר ושוכב ליד הקלף שאינך מכיר.", "The oldest and most efficient secret in card magic: a card you know lying next to the card you do not."], {
  fx: ["צופה בוחר קלף, מחזיר אותו וחותך את החפיסה כמה פעמים. אתה מוצא את הקלף.", "A spectator picks a card, returns it and cuts the deck several times. You find the card."],
  need: ["חפיסה.", "A deck."],
  steps: [
    ["הצץ בסתר בקלף התחתון של החפיסה, למשל כשאתה מיישר אותה על השולחן. זה קלף המפתח. נניח שהוא שבע עלה.", "Secretly glimpse the bottom card of the deck, for instance while squaring it on the table. This is your key card. Say it is the seven of spades."],
    ["פרוס את הקלפים ותן לצופה לבחור קלף, לזכור אותו ולהניח אותו על ראש החפיסה.", "Spread the cards, let the spectator take one, remember it and place it on top of the deck."],
    ["בקש ממנו לחתוך את החפיסה ולהשלים את החיתוך. החצי התחתון עולה על העליון, וקלף המפתח נוחת ישירות על הקלף הנבחר.", "Ask them to cut the deck and complete the cut. The bottom half goes on the top half, and the key card lands directly on the selection."],
    ["חיתוכים שלמים נוספים אינם מפרידים בין שני הקלפים, כי חיתוך שומר על הסדר המעגלי. אפשר לתת לצופה לחתוך כמה פעמים.", "Further complete cuts do not separate the two cards, because a cut preserves the cyclic order. The spectator may cut several times."],
    ["הפוך את החפיסה ופרוס אותה עם הפנים אליך. מצא את שבע עלה. הקלף הנבחר הוא זה ששכב ישירות מתחתיו כשהחפיסה הייתה עם הגב למעלה.", "Turn the deck and spread it faces toward you. Find the seven of spades. The selection is the card that lay directly beneath it when the deck was face down."],
    ["אל תשלוף אותו מיד. חשוף אותו בדרך דרמטית: איות השם, קריאת \"דופק\", או העברה לכיס.", "Do not simply pull it out. Reveal it dramatically: spelling the name, reading a \"pulse\", or sending it to your pocket."]
  ],
  tips: [["אם קלף המפתח והנבחר יוצאים בשני קצוות הפריסה, הם עדיין צמודים. החפיסה היא מעגל.", "If the key and selection end up at the two ends of the spread, they are still adjacent. The deck is a circle."]],
  err: [["לתת לצופה לטרוף. טריפה אמיתית מפרידה בין הקלפים. רק חיתוכים שלמים בטוחים.", "Letting the spectator shuffle. A real shuffle separates the cards. Only complete cuts are safe."]],
  drill: ["בצע את הקסם חמש פעמים לבד, בכל פעם עם שלושה חיתוכים, ובדוק שהקלף הנבחר תמיד צמוד למפתח.", "Run the trick five times alone, each with three cuts, and confirm the selection is always next to the key."],
  demo: "key", yt: "key card principle card trick tutorial"
});
L("c4", "cards", 2, 14, "s", ["כפיות: לגרום לצופה לבחור את הקלף שלך", "Forces: making them choose your card"],
  ["שלוש כפיות אמינות למתחילים: החיתוך הצולב, הכפייה ההינדית וכפיית הריפל.", "Three reliable beginner forces: the cross-cut, the Hindu force and the riffle force."], {
  fx: ["הצופה משוכנע שבחר בחופשיות. אתה ידעת מראש איזה קלף ייבחר.", "The spectator is convinced the choice was free. You knew in advance which card it would be."],
  need: ["חפיסה, כשקלף הכפייה ידוע לך.", "A deck, with the force card known to you."],
  steps: [
    ["חיתוך צולב: קלף הכפייה בראש החפיסה. הצופה חותך כחצי חפיסה ומניח לצד החצי התחתון. אתה מניח את החצי התחתון במאונך על החצי שהוא חתך, \"כדי לסמן את מקום החיתוך\".", "Cross-cut force: force card on top. The spectator cuts about half and sets it beside the lower half. You place the lower half crosswise on the half they cut, \"to mark the cut\"."],
    ["עכשיו דבר עשר שניות על משהו אחר. זו הסחת זמן. אחר כך הרם את החצי העליון והצבע על הקלף העליון של החצי התחתון: \"הקלף שחתכת אליו\". זה הקלף שהיה בראש החפיסה.", "Now talk for ten seconds about something else. This is time misdirection. Then lift the upper half and point to the top card of the lower: \"the card you cut to\". It is the original top card."],
    ["כפייה הינדית: קלף הכפייה בתחתית. יד ימין אוחזת את החפיסה מלמעלה בצדדים הארוכים, ויד שמאל מושכת חבילות קטנות מראש החפיסה אל כף היד, שוב ושוב.", "Hindu force: force card on the bottom. The right hand holds the deck from above by the long sides, and the left hand strips small packets from the top into the palm, again and again."],
    ["הצופה אומר \"עצור\". הרם את החבילה שביד ימין והראה לו את הקלף שבתחתיתה. זה תמיד הקלף התחתון המקורי.", "The spectator says \"stop\". Raise the right-hand packet and show them its bottom card. It is always the original bottom card."],
    ["כפיית ריפל: קלף הכפייה בראש החפיסה, וברייק בזרת מתחת לחצי העליון. האגודל השמאלי מעביר (ריפל) את הפינה מלמעלה למטה עד שהצופה אומר \"עצור\".", "Riffle force: force card on top, with a little-finger break under the top half. The left thumb riffles down the corner until the spectator says \"stop\"."],
    ["יד ימין מרימה את כל הקלפים שמעל הברייק, לא מעל המקום שבו האגודל עצר, ומגישה את הקלף שמתחת. הברייק הוכן כך שקלף הכפייה ממתין שם.", "The right hand lifts all the cards above the break, not above where the thumb stopped, and offers the card below. The break was set so the force card waits there."]
  ],
  tips: [["כפייה נראית הוגנת כשאתה נראה אדיש. אל תדגיש \"בחירה חופשית לגמרי\".", "A force looks fair when you look indifferent. Do not stress \"a completely free choice\"."],
         ["החיתוך הצולב נשען כולו על הסחת הזמן. בלי ההפסקה הוא שקוף.", "The cross-cut depends entirely on time misdirection. Without the pause it is transparent."]],
  err: [["לחשוף את הקלף מיד אחרי הכפייה. תן לצופה לזכור אותו ועבור לנושא אחר לפני הגילוי.", "Revealing the card right after the force. Let the spectator remember it and move on before the revelation."]],
  drill: ["בצע כל כפייה עשר פעמים מול מצלמה, ובדוק האם אתה רואה את הרגע שבו ה\"בחירה\" נלקחת מהצופה.", "Perform each force ten times on camera and check whether you can spot the moment the \"choice\" is taken from the spectator."],
  demo: "cross", yt: "cross cut force hindu force riffle force tutorial"
});
L("c5", "cards", 2, 15, "s", ["ההרמה הכפולה", "The double lift"],
  ["שני קלפים שמוצגים כאחד. המהלך החשוב ביותר בקסמי קלפים מודרניים, והקשה ביותר לביצוע טבעי.", "Two cards shown as one. The most important sleight in modern card magic, and the hardest to do naturally."], {
  fx: ["אתה מראה את הקלף העליון, מחזיר אותו וחושף אותו שוב. הוא השתנה לקלף אחר.", "You show the top card, replace it and reveal it again. It has changed into another card."],
  need: ["חפיסה במצב טוב. קלפים דביקים או מעוקמים מקשים מאוד.", "A deck in good condition. Sticky or warped cards make this very hard."],
  steps: [
    ["הכנה: בזמן שאתה מיישר את החפיסה, האגודל הימני בקצה האחורי מרים מעט שני קלפים, והזרת השמאלית תופסת ברייק מתחתיהם.", "Get-ready: while squaring the deck, the right thumb at the back lifts two cards slightly and the left little finger takes a break beneath them."],
    ["דרך אחרת להכנה: דחוף באגודל שמאל את שני הקלפים העליונים מעט ימינה, משוך אותם בחזרה ושמור ברייק בזרת.", "Another get-ready: push the top two cards slightly right with the left thumb, pull them back and keep a little-finger break."],
    ["יד ימין אוחזת את שני הקלפים כאחד בפינה הימנית הקרובה, אגודל מלמעלה ואצבע מורה מלמטה.", "The right hand grips the two cards as one at the near right corner, thumb above and index finger below."],
    ["הפוך אותם כמו דף בספר והנח אותם עם הפנים למעלה על החפיסה, כשהם בולטים מעט ימינה או אחורה כדי שתוכל לאחוז בהם שוב.", "Turn them like the page of a book and lay them face up on the deck, slightly overhanging right or back so you can regrip them."],
    ["הקהל רואה קלף אחד: זה הקלף השני מלמעלה. הפוך את הצמד בחזרה באותה תנועה.", "The audience sees one card: it is really the second from the top. Turn the pair back with the same motion."],
    ["קח את הקלף העליון, שהוא קלף בודד ואחר, והנח אותו על השולחן. הקהל מאמין שזה הקלף שראה.", "Deal off the top card, which is a single and different card, onto the table. The audience believes it is the card they saw."]
  ],
  tips: [["הפיכה של קלף בודד והפיכה כפולה חייבות להיראות זהות. תרגל את שתיהן לסירוגין.", "A single turnover and a double turnover must look identical. Practise both alternately."],
         ["אחיזה קלה. לחץ גורם לשני הקלפים להחליק זה מזה.", "A light grip. Pressure makes the two cards slide apart."]],
  err: [["הכנה גלויה: הסתכלות על החפיסה וגישוש אחרי שני קלפים. ההכנה חייבת לקרות לפני שהקהל חושב שמשהו התחיל.", "A visible get-ready: staring at the deck and fumbling for two cards. It must happen before the audience thinks anything has begun."],
        ["הפיכה מהירה מדי. קלף אמיתי הופכים בנחת.", "Turning too fast. A real card is turned at leisure."]],
  drill: ["מאה הפיכות ביום במשך חודש, חצי בודדות וחצי כפולות. כן, מאה.", "A hundred turnovers a day for a month, half singles and half doubles. Yes, a hundred."],
  demo: "double", yt: "double lift tutorial beginner"
});
L("c6", "cards", 2, 12, "s", ["חיתוך מזויף וחיתוך תחתי כפול", "A false cut and the double undercut"],
  ["שני כלים שמשלימים את ארגז הכלים: לחתוך בלי לשנות דבר, ולהעביר קלף מהאמצע לראש.", "Two tools that complete the kit: cutting without changing anything, and bringing a card from the centre to the top."], {
  need: ["חפיסה ומשטח שולחן.", "A deck and a table surface."],
  steps: [
    ["חיתוך מזויף על השולחן: החפיסה ביד שמאל. יד ימין מושכת את החצי התחתון החוצה ומניחה אותו על השולחן.", "Table false cut: deck in the left hand. The right hand draws out the bottom half and sets it on the table."],
    ["יד ימין חוזרת, לוקחת את החצי שנשאר (העליון המקורי) ומניחה אותו על החצי שעל השולחן. התחתון חזר למטה והעליון למעלה. הסדר לא השתנה.", "The right hand returns, takes the remaining half (the original top) and puts it onto the tabled half. Bottom is back on the bottom, top on top. The order is unchanged."],
    ["בקצב של חיתוך רגיל זה נראה אמיתי לחלוטין, כי הקהל רואה שתי חבילות שמתאחדות.", "At the rhythm of a normal cut this looks entirely genuine, because the audience sees two packets being joined."],
    ["חיתוך תחתי כפול: הקלף הנבחר מוחזר לאמצע, ואתה שומר ברייק בזרת מעליו.", "Double undercut: the selection is returned to the middle and you hold a little-finger break above it."],
    ["יד ימין אוחזת את החפיסה מלמעלה ולוקחת את הברייק באגודל. יד שמאל מושכת כחצי מהקלפים שמתחת לברייק ומניחה אותם למעלה.", "The right hand holds the deck from above, taking over the break with the thumb. The left hand pulls away about half the cards below the break and puts them on top."],
    ["יד שמאל מושכת את שאר הקלפים שמתחת לברייק ומניחה גם אותם למעלה. הקלף הנבחר נמצא עכשיו בראש החפיסה.", "The left hand pulls the rest of the cards below the break and puts them on top too. The selection is now the top card."]
  ],
  tips: [["בחיתוך התחתי הכפול, אם הברייק מתחת לקלף הנבחר, הוא יגיע לתחתית במקום לראש.", "In the double undercut, a break below the selection sends it to the bottom instead of the top."]],
  err: [["להביט בחפיסה בזמן החיתוך המזויף. אף אחד לא מסתכל על הידיים שלו כשהוא חותך.", "Watching the deck during the false cut. Nobody watches their hands when they cut."]],
  drill: ["סדר את כל העלים מאס עד מלך בראש החפיסה, בצע חמישה חיתוכים מזויפים ובדוק שהסדר נשמר.", "Stack the spades ace to king on top, do five false cuts and confirm the order survived."],
  yt: "double undercut false cut tutorial"
});
L("c7", "cards", 3, 14, "s", ["ספירת אלמסלי", "The Elmsley count"],
  ["ארבעה קלפים נספרים כארבעה, אבל אחד מהם לא נראה אף פעם. המצאתו של אלכס אלמסלי משנות החמישים.", "Four cards are counted as four, yet one of them is never seen. Alex Elmsley's invention from the 1950s."], {
  fx: ["אתה סופר ארבעה קלפים עם הגב למעלה. הקהל אינו יודע שהקלף השלישי מלמעלה הוא עם הפנים למעלה, או בצבע גב אחר.", "You count four cards face down. The audience does not know the third card from the top is face up, or has a different back."],
  need: ["ארבעה קלפים.", "Four cards."],
  steps: [
    ["החזק את החבילה ביד ימין באחיזת צביטה: אגודל מלמעלה ואצבעות מלמטה, בצד הימני של הקלפים.", "Hold the packet in the right hand in a pinch grip: thumb above and fingers below, at the right side of the cards."],
    ["\"אחת\": האגודל השמאלי מושך את הקלף העליון אל יד שמאל.", "\"One\": the left thumb draws the top card into the left hand."],
    ["\"שתיים\": יד שמאל חוזרת. הקלף שבה מחליק אל מתחת לחבילה שביד ימין, ובאותו רגע האגודל הימני דוחף את שני הקלפים העליונים כיחידה אחת אל יד שמאל.", "\"Two\": the left hand returns. Its card slides beneath the right-hand packet, and at the same instant the right thumb pushes the top two cards as one unit into the left hand."],
    ["ביד ימין נשארו שני קלפים: האחרון המקורי, ומתחתיו הקלף הראשון שנגנב בחזרה.", "The right hand now holds two cards: the original last card, with the stolen-back first card beneath it."],
    ["\"שלוש\": קח את הקלף העליון מיד ימין. \"ארבע\": קח את האחרון. הקהל ראה את הקלף הראשון פעמיים, ואת השלישי מעולם לא.", "\"Three\": take the top card from the right hand. \"Four\": take the last. The audience has seen the first card twice, and the third never."],
    ["בסוף הספירה הקלף המוסתר נמצא בתחתית החבילה.", "At the end of the count the hidden card is on the bottom of the packet."]
  ],
  tips: [["ספור בקצב קבוע של אחת-שתיים-שלוש-ארבע. ההחלפה בספירה השנייה חייבת לקחת בדיוק אותו זמן כמו האחרות.", "Count in a steady one-two-three-four beat. The exchange on two must take exactly as long as the others."]],
  err: [["תנועת יד גדולה בספירה השנייה. הידיים רק נוגעות ונפרדות.", "A big hand motion on two. The hands merely touch and part."]],
  drill: ["הפוך את הקלף השלישי עם הפנים למעלה וספור. אם ראית פנים של קלף, משהו השתבש.", "Turn the third card face up and count. If you saw a face, something went wrong."],
  demo: "elmsley", yt: "elmsley count tutorial"
});
L("c8", "cards", 3, 16, "s", ["הקלף השאפתן", "The Ambitious Card"],
  ["הקלף החתום חוזר שוב ושוב לראש החפיסה. הרוטינה שבה דאי ורנון הטעה את הודיני בשיקגו ב-1922.", "The signed card returns to the top again and again. The routine with which Dai Vernon fooled Houdini in Chicago in 1922."], {
  fx: ["צופה חותם על קלף. אתה מכניס אותו לאמצע החפיסה, נוקש באצבע, והוא בראש. שוב ושוב.", "A spectator signs a card. You push it into the middle, snap your fingers, and it is on top. Again and again."],
  need: ["חפיסה, טוש, ושליטה בהרמה הכפולה ובשליטה בקלף.", "A deck, a marker, and command of the double lift and a card control."],
  steps: [
    ["שלב ראשון: הקלף החתום מוחזר לאמצע. שלוט בו לראש החפיסה בחיתוך תחתי כפול או בטריפה. נקישה, הפוך את העליון. הוא שם.", "Phase one: the signed card is returned to the middle. Control it to the top with a double undercut or shuffle. Snap, turn the top card. It is there."],
    ["שלב שני: הקלף החתום בראש, עם הפנים למעלה. בצע הרמה כפולה כדי להפוך אותו עם הגב למעלה, כלומר הפוך שני קלפים כאחד.", "Phase two: the signed card is face up on top. Use a double lift to turn it face down, that is, turn two cards as one."],
    ["קח את הקלף העליון (קלף זר) והכנס אותו בבירור לאמצע החפיסה. הקהל בטוח שזה הקלף החתום.", "Take the top card (an indifferent card) and insert it clearly into the middle. The audience is sure it is the signed card."],
    ["נקישה. הפוך את הקלף העליון: הקלף החתום חזר. הוא לא עזב את ראש החפיסה.", "Snap. Turn the top card: the signed card is back. It never left the top."],
    ["שלב שלישי: חזור על השלב השני, אבל הפעם השאר את הקלף בולט מהחפיסה ודחוף אותו פנימה לאט, כדי שהתנאים ייראו קשים יותר.", "Phase three: repeat phase two, but this time leave the card protruding and push it in slowly, so the conditions look harder."],
    ["סיים בשיא שונה: הקלף בכיס שלך, בארנק או מקופל. רוטינה שרק חוזרת על עצמה מאבדת כוח.", "End with a different climax: the card in your pocket, in a wallet, or bent. A routine that only repeats loses power."]
  ],
  tips: [["החתימה היא העיקר. היא מוכיחה שאין כפילים והופכת את הקלף למזכרת.", "The signature is the point. It proves there are no duplicates and makes the card a souvenir."],
         ["שלושה או ארבעה שלבים. לא שבעה.", "Three or four phases. Not seven."]],
  err: [["אותו מקצב בכל שלב. שנה מהירות, שנה מי מחזיק את החפיסה, שנה את הטקסט.", "The same rhythm in each phase. Vary the speed, who holds the deck, the script."]],
  drill: ["כתוב את הרוטינה שלך בשלושה שלבים עם משפט אחד שאתה אומר בכל שלב, וחזור עליה בקול עשר פעמים.", "Write your routine in three phases with one line you say in each, and rehearse it aloud ten times."],
  yt: "ambitious card routine tutorial"
});

/* ───────── Coins ───────── */
L("m1", "coins", 1, 12, "s", ["שלוש הסתרות בכף היד", "Three ways to palm a coin"],
  ["הסתרה קלאסית, הסתרת אצבעות והסתרת אגודל. היסוד של כל קסמי המטבעות.", "The classic palm, the finger palm and the thumb palm. The foundation of all coin magic."], {
  need: ["מטבע גדול. חצי דולר אמריקאי הוא התקן, ומטבע של עשרה שקלים או שני אירו מתאימים להתחלה.", "A large coin. The US half dollar is the standard, and a 10-shekel or 2-euro coin will do to begin."],
  steps: [
    ["הסתרת אצבעות (Finger Palm): המטבע נח על בסיס האמה והקמיצה, והאצבעות מתעקלות מעט באופן טבעי. זו ההסתרה הקלה והטבעית ביותר.", "Finger palm: the coin rests at the base of the middle and ring fingers, and the fingers curl slightly in a natural way. It is the easiest and most natural palm."],
    ["הסתרה קלאסית (Classic Palm): המטבע נלחץ במרכז כף היד בין בסיס האגודל לכרית שמתחת לזרת. שריר קל מחזיק אותו, והאצבעות חופשיות וישרות.", "Classic palm: the coin is gripped in the centre of the palm between the base of the thumb and the pad below the little finger. A light muscle hold keeps it, leaving the fingers free and straight."],
    ["כדי להגיע להסתרה קלאסית, הנח את המטבע על קצות האמה והקמיצה, קפל אותן אל הכף ולחץ את המטבע למקומו.", "To reach the classic palm, lay the coin on the tips of the middle and ring fingers, curl them into the palm and press the coin into place."],
    ["הסתרת אגודל (Thumb Palm): המטבע נתפס בקצהו בקפל שבין האגודל לאצבע המורה. האצבעות יכולות להיות פתוחות ופרוסות.", "Thumb palm: the coin is clipped by its edge in the fork between thumb and index finger. The fingers can be open and spread."],
    ["המבחן לכל הסתרה: היד צריכה להיראות ריקה ורפויה כשהיא תלויה לצד הגוף, ואתה צריך להיות מסוגל להרים בה כוס או עט.", "The test of any palm: the hand must look empty and relaxed hanging at your side, and you must be able to pick up a glass or pen with it."]
  ],
  tips: [["לך עם מטבע בהסתרה קלאסית במשך היום: בזמן צפייה בטלוויזיה, בהליכה, בקריאה. היד תלמד לשכוח שהוא שם.", "Carry a coin in classic palm through the day: watching television, walking, reading. The hand learns to forget it is there."]],
  err: [["אגודל זקור הצידה או אצבעות נוקשות. זה \"היד של הקוסם\", וכל ילד מזהה אותה.", "A thumb sticking out or stiff fingers. That is the \"magician's hand\" and every child spots it."]],
  drill: ["החזק מטבע בהסתרה קלאסית והקלד משפט במקלדת בלי שייפול.", "Hold a coin in classic palm and type a sentence on a keyboard without dropping it."],
  yt: "classic palm finger palm thumb palm coin tutorial"
});
L("m2", "coins", 1, 10, "s", ["הפלת המטבע הצרפתית", "The French drop"],
  ["העלמת המטבע הראשונה שכל קוסם לומד, ועדיין מטעה לחלוטין כשהיא נעשית נכון.", "The first coin vanish every magician learns, and still fully deceptive when done properly."], {
  fx: ["אתה לוקח מטבע מיד שמאל ביד ימין, נושף על האגרוף, והמטבע נעלם.", "You take a coin from the left hand with the right, blow on the fist, and the coin is gone."],
  need: ["מטבע.", "A coin."],
  steps: [
    ["יד שמאל פונה כלפי מעלה ואוחזת את המטבע בקצותיו, בין האגודל לקצות האצבעות, כשהוא מוצג לקהל.", "The left hand is palm up, holding the coin by its edges between thumb and fingertips, displayed to the audience."],
    ["יד ימין מתקרבת כדי לקחת: האגודל הימני נכנס מתחת למטבע, והאצבעות הימניות עוברות מלפניו ומסתירות אותו לרגע.", "The right hand approaches to take it: the right thumb goes under the coin, and the right fingers pass in front, hiding it for a moment."],
    ["ברגע שהאצבעות מסתירות, האגודל השמאלי משחרר. המטבע נופל אל בסיס האצבעות של יד שמאל, למצב של הסתרת אצבעות.", "The instant the fingers cover it, the left thumb lets go. The coin falls to the base of the left fingers, into finger palm."],
    ["יד ימין נסגרת כאילו תפסה את המטבע ומתרחקת. העיניים שלך עוקבות אחרי יד ימין.", "The right hand closes as if holding the coin and moves away. Your eyes follow the right hand."],
    ["יד שמאל יורדת ברפיון לצד הגוף, או מצביעה על יד ימין. אסור לה לקפוא במקום.", "The left hand drops loosely to your side, or points at the right hand. It must not freeze in place."],
    ["המתן שתי שניות, נשוף או שפשף את האצבעות, ופתח את יד ימין לאט. ריקה.", "Wait two seconds, blow or rub the fingers, and open the right hand slowly. Empty."]
  ],
  tips: [["אתה עצמך צריך להאמין שהמטבע ביד ימין. חוש את \"משקלו\" שם.", "You yourself must believe the coin is in the right hand. Feel its \"weight\" there."],
         ["ההעלמה חזקה פי כמה אם אחריה המטבע מופיע במקום אחר, למשל מאחורי מרפק הצופה.", "The vanish is far stronger if the coin then reappears elsewhere, such as behind a spectator's elbow."]],
  err: [["יד שמאל נשארת קפואה בתנוחת האחיזה אחרי ה\"לקיחה\". זה מה שמסגיר.", "The left hand staying frozen in its holding pose after the \"take\". That is the giveaway."]],
  drill: ["קח את המטבע באמת עשר פעמים, אחר כך בצע את ההפלה עשר פעמים. צלם. שתי הגרסאות צריכות להיראות זהות.", "Really take the coin ten times, then do the drop ten times. Film it. The two versions should look identical."],
  yt: "french drop coin vanish tutorial"
});
L("m3", "coins", 2, 12, "s", ["העלמת שימור הראייה", "The retention of vision vanish"],
  ["ההעלמה היפה ביותר: הצופה רואה את המטבע בתוך היד הנסגרת, כי העין ממשיכה לראות אותו גם אחרי שיצא.", "The most beautiful vanish: the spectator sees the coin in the closing hand, because the eye keeps seeing it after it has left."], {
  fx: ["המטבע מונח בבירור בכף יד שמאל, והיא נסגרת עליו. כשהיא נפתחת, הוא איננו.", "The coin is clearly placed in the left palm and the hand closes over it. When it opens, the coin is gone."],
  need: ["מטבע מבריק. הברק מחזק את האפקט.", "A shiny coin. The flash strengthens the effect."],
  steps: [
    ["החזק את המטבע בקצות האגודל, המורה והאמה של יד ימין, כשרוב שטחו גלוי.", "Hold the coin at the tips of the right thumb, index and middle fingers, with most of its surface visible."],
    ["יד שמאל פתוחה, כף היד פונה מעט אליך ולמעלה. הצמד את המטבע למרכז כף יד שמאל והשהה אותו שם שבריר שנייה.", "The left hand is open, palm tilted slightly toward you and up. Press the coin against the centre of the left palm and let it rest a fraction of a second."],
    ["אצבעות יד שמאל מתחילות להיסגר סביב המטבע, מלמטה למעלה.", "The left fingers begin to close around the coin, from the bottom up."],
    ["ברגע שהאצבעות השמאליות מסתירות את המטבע מעיני הקהל, אצבעות יד ימין מושכות אותו בחזרה, והוא נשאר בין קצות האצבעות הימניות ומוסתר מאחוריהן.", "At the instant the left fingers screen the coin from view, the right fingers draw it back, and it stays at the right fingertips, hidden behind them."],
    ["יד שמאל ממשיכה להיסגר לאגרוף ומתרחקת קדימה. יד ימין נרגעת, והמטבע עובר להסתרת אצבעות.", "The left hand finishes closing into a fist and moves forward. The right hand relaxes and the coin settles into finger palm."],
    ["המבט נשאר על אגרוף שמאל. פתח אותו אצבע אחר אצבע.", "Your gaze stays on the left fist. Open it finger by finger."]
  ],
  tips: [["התזמון הוא הכול: המשיכה לאחור מתחילה רק כשהמטבע כבר מוסתר. מוקדם מדי, והקהל רואה אותו יוצא.", "Timing is everything: the pull-back begins only once the coin is covered. Too early and they see it leave."]],
  err: [["למשוך את יד ימין אחורה במהירות. היד נשארת כמעט במקום, ויד שמאל היא זו שמתרחקת.", "Snatching the right hand back. It stays almost in place, and the left hand is the one that moves away."]],
  drill: ["תרגל מול מראה בזווית של הקהל. חפש את הרגע שבו המטבע \"נשאר\" בעין גם אחרי שעזב.", "Practise before a mirror at audience angle. Look for the moment the coin \"stays\" in the eye after it has left."],
  yt: "retention of vision coin vanish tutorial"
});
L("m4", "coins", 2, 11, "s", ["החלפת בובו", "The Bobo switch"],
  ["מטבע נזרק מיד ליד, ובדרך מוחלף במטבע אחר. מתוך Modern Coin Magic של ג'יי בי בובו, 1952.", "A coin is tossed from hand to hand and switched for another on the way. From J. B. Bobo's Modern Coin Magic, 1952."], {
  fx: ["מטבע כסף הופך למטבע נחושת, או מטבע מושאל מוחלף במטבע מסומן מראש.", "A silver coin becomes a copper one, or a borrowed coin is switched for one marked in advance."],
  need: ["שני מטבעות שונים בגודל דומה.", "Two different coins of similar size."],
  steps: [
    ["מטבע ב' מוסתר בהסתרת אצבעות ביד ימין. מטבע א' מוצג בקצות האצבעות של אותה יד, אחוז באגודל.", "Coin B is hidden in right finger palm. Coin A is displayed at the fingertips of the same hand, held by the thumb."],
    ["זרוק את מטבע א' ליד שמאל ובחזרה פעם או פעמיים באמת, כדי לבסס את התנועה.", "Toss coin A into the left hand and back once or twice for real, to establish the action."],
    ["בזריקה הבאה האגודל הימני מחזיק את מטבע א' במקומו, והאצבעות משחררות את מטבע ב' מהסתרת האצבעות. מטבע ב' הוא זה שעף ליד שמאל.", "On the next toss the right thumb keeps coin A in place and the fingers release coin B from finger palm. Coin B is the one that flies to the left hand."],
    ["יד שמאל נסגרת מיד על המטבע שנחת, לפני שמישהו רואה אותו.", "The left hand closes at once over the coin that landed, before anyone sees it."],
    ["יד ימין מושכת את מטבע א' באגודל אל הסתרת האצבעות ונרגעת.", "The right hand draws coin A with the thumb into finger palm and relaxes."],
    ["עשה מחווה קסומה ופתח את יד שמאל כדי להראות את השינוי.", "Make a magical gesture and open the left hand to show the change."]
  ],
  tips: [["הצליל עוזר: מטבע שנוחת בכף היד נשמע אמיתי. אל תעמעם אותו.", "Sound helps: a coin landing in the palm sounds real. Do not muffle it."]],
  err: [["זריקה מזויפת שנראית שונה מהאמיתית, בגובה או בקצב.", "A false toss that differs from the real one in height or rhythm."]],
  drill: ["עשרים זריקות אמיתיות, אחר כך עשרים החלפות. המטרה: שלא תוכל להבדיל בצילום.", "Twenty real tosses, then twenty switches. The goal: you cannot tell them apart on video."],
  yt: "bobo switch coin tutorial"
});
L("m5", "coins", 2, 10, "s", ["הופעת מטבע וגלגול על המפרקים", "A coin production and the knuckle roll"],
  ["מטבע שמופיע מאחורי אוזן, והפלוריש שמראה לכולם שהידיים שלך מיומנות.", "A coin appearing from behind an ear, and the flourish that tells everyone your hands are trained."], {
  need: ["מטבע גדול עם שפה מחוספסת.", "A large coin with a milled edge."],
  steps: [
    ["הופעה מהאוזן: המטבע בהסתרת אצבעות. הושט את היד אל מאחורי אוזנו של הצופה, כשגב היד פונה לקהל.", "Production from the ear: the coin is in finger palm. Reach behind the spectator's ear with the back of the hand toward the audience."],
    ["מאחורי האוזן, האגודל דוחף את המטבע אל קצות האצבעות. משוך את היד חזרה כשהמטבע גלוי בקצותיה.", "Behind the ear, the thumb pushes the coin to the fingertips. Bring the hand back with the coin visible at the tips."],
    ["שלב זאת עם ההפלה הצרפתית: העלם את המטבע, והופע אותו מיד מהאוזן באותה יד שבה הוא הוסתר.", "Combine it with the French drop: vanish the coin, then at once produce it from the ear with the hand that hid it."],
    ["גלגול על המפרקים: אגרוף רפוי, גב היד למעלה. המטבע עומד על צידו בין האגודל למפרק האצבע המורה.", "Knuckle roll: a loose fist, back of the hand up. The coin stands on edge between the thumb and the index knuckle."],
    ["האגודל מפיל את המטבע שטוח על המורה. האמה עולה מעט, תופסת את שפת המטבע ויורדת, והמטבע מתהפך אל הרווח הבא.", "The thumb tips the coin flat onto the index finger. The middle finger rises slightly, catches the coin's edge and drops, flipping it into the next gap."],
    ["חזור על הפעולה בין האמה לקמיצה ובין הקמיצה לזרת. בסוף המטבע נופל בין הקמיצה לזרת, והאגודל מעביר אותו מתחת לאצבעות חזרה להתחלה.", "Repeat between middle and ring, and ring and little finger. At the end the coin drops between ring and little finger, and the thumb carries it under the fingers back to the start."]
  ],
  tips: [["הגלגול דורש שבועות. תרגל מעל מיטה, כי המטבע ייפול מאות פעמים.", "The roll takes weeks. Practise over a bed, because the coin will fall hundreds of times."]],
  err: [["להשתמש בגלגול באמצע קסם. פלוריש מראה מיומנות, וקסם מסתיר אותה. הפרד ביניהם.", "Using the roll in the middle of a trick. A flourish shows skill and magic hides it. Keep them apart."]],
  drill: ["חמש דקות גלגול ביום. ספור כמה מעברים רצופים הצלחת ורשום ביומן.", "Five minutes of rolling a day. Count your consecutive passes and log them."],
  yt: "coin roll knuckle roll tutorial"
});
L("m6", "coins", 3, 14, "s", ["מטבע דרך השולחן", "Coin through the table"],
  ["קסם ישיבה קלאסי: מטבע עובר דרך משטח מוצק. מלמד את הטכניקה החשובה של הפלה לחיק.", "A classic seated trick: a coin passes through a solid surface. It teaches the important technique of lapping."], {
  fx: ["אתה מכה במטבע על השולחן, והוא עובר דרכו אל היד שמחכה מתחת.", "You slap a coin against the table and it passes through into the hand waiting below."],
  need: ["מטבע, שולחן, ואתה יושב מולו. הקהל מולך ולא לצדך.", "A coin, a table, and you seated at it. The audience is in front, not beside you."],
  steps: [
    ["המטבע מונח על השולחן, כעשרים סנטימטר מהקצה הקרוב אליך.", "The coin lies on the table, about twenty centimetres from the near edge."],
    ["יד ימין מכסה אותו ומחליקה אותו לכיוונך, כאילו כדי להרים אותו מקצה השולחן, כפי שעושים באמת עם מטבע שטוח.", "The right hand covers it and slides it toward you, as if to pick it up off the table edge, as one really does with a flat coin."],
    ["כשהיד מגיעה לקצה, המטבע ממשיך ונופל לחיקך. האצבעות נסגרות כאילו הרימו אותו. זו ההפלה לחיק (Lapping).", "As the hand reaches the edge the coin continues and falls into your lap. The fingers close as if they picked it up. This is lapping."],
    ["יד ימין, סגורה וריקה, עולה אל מעל מרכז השולחן. כל העיניים עליה.", "The right hand, closed and empty, rises above the centre of the table. All eyes are on it."],
    ["יד שמאל יורדת מתחת לשולחן \"כדי לתפוס\", ובדרך אוספת את המטבע מהחיק.", "The left hand goes under the table \"to catch\", collecting the coin from your lap on the way."],
    ["יד ימין מכה שטוחה על השולחן. באותו רגע יד שמאל מקישה במטבע על תחתית השולחן. הרם את יד ימין: ריקה. הוצא את יד שמאל עם המטבע.", "The right hand slaps flat on the table. At that moment the left hand clicks the coin against the underside. Lift the right hand: empty. Bring out the left with the coin."]
  ],
  tips: [["שב עם ברכיים צמודות, או פרוס מפית על הברכיים. מטבע שמתגלגל על הרצפה מסיים את הקסם.", "Sit with knees together, or spread a napkin on your lap. A coin rolling across the floor ends the trick."]],
  err: [["להביט למטה אל החיק. המבט נשאר על היד הימנית או על הקהל.", "Glancing down at your lap. The gaze stays on the right hand or on the audience."]],
  drill: ["הרם מטבע מקצה השולחן באמת עשר פעמים, ואז הפל לחיק עשר פעמים. אותה תנועה בדיוק.", "Really pick a coin off the table edge ten times, then lap it ten times. Exactly the same motion."],
  yt: "coin through table lapping tutorial"
});

/* ───────── Mentalism ───────── */
L("n1", "mental", 1, 9, "t", ["מהו מנטליזם", "What mentalism is"],
  ["קסם שבו החפץ הוא מחשבה. העקרונות, המסגור והאחריות שבאה איתם.", "Magic in which the prop is a thought. The principles, the framing and the responsibility that comes with them."], {
  steps: [
    ["המנטליסט מדגים לכאורה טלפתיה, ניבוי, השפעה או זיכרון על-אנושי. השיטות הן שיטות של קוסם, אבל ההצגה שונה: פחות חפצים, יותר שיחה.", "The mentalist seems to show telepathy, prediction, influence or superhuman memory. The methods are a magician's, but the presentation differs: fewer props, more conversation."],
    ["שלושה מנגנונים עומדים מאחורי רוב האפקטים: מידע שהושג בסתר, בחירה שנכפתה, ותוצאה שמנוסחת כך שתתאים לכל מקרה.", "Three mechanisms sit behind most effects: information obtained secretly, a choice that was forced, and an outcome phrased to fit any case."],
    ["המסגור קובע את החוויה. \"אני קורא שפת גוף\" ו\"יש לי כוחות\" יכולים להיות אותו קסם בדיוק.", "Framing decides the experience. \"I read body language\" and \"I have powers\" can be the very same trick."],
    ["הקו האדום: מותר לבדר, אסור לנצל. מי שמשתמש בטכניקות האלה כדי לשכנע אנשים אבלים או חולים שיש לו כוחות אמיתיים עובר מאמנות להונאה.", "The red line: entertaining is allowed, exploiting is not. Using these techniques to convince the grieving or the ill that you have real powers crosses from art into fraud."],
    ["הודיני הקדיש את שנותיו האחרונות לחשיפת מתקשרים מזויפים. ג'יימס רנדי המשיך בדרכו. זו מסורת של המקצוע.", "Houdini spent his last years exposing fraudulent mediums. James Randi carried the work on. It is a tradition of the craft."],
    ["ספרי היסוד: Practical Mental Effects של תאודור אנמן (1944) ו-13 Steps to Mentalism של טוני קורינדה (1968).", "The foundation books: Theodore Annemann's Practical Mental Effects (1944) and Tony Corinda's 13 Steps to Mentalism (1968)."]
  ],
  tips: [["כלל אצבע של מנטליסטים רבים: אם מישהו שואל ברצינות אם זה אמיתי, אומרים לו שלא.", "A rule many mentalists keep: when someone seriously asks whether it is real, tell them it is not."]],
  drill: ["צפה במופע מנטליזם ורשום לכל קטע: איזה משלושת המנגנונים יכול להסביר אותו?", "Watch a mentalism act and note for each piece: which of the three mechanisms could explain it?"]
});
L("n2", "mental", 2, 12, "s", ["בחירת הקוסם", "Equivoque: the magician's choice"],
  ["הצופה בוחר, ואתה מפרש את הבחירה כך שתוביל תמיד לחפץ שרצית.", "The spectator chooses, and you interpret the choice so it always leads to the object you wanted."], {
  idemo: "equivoque",
  fx: ["שלושה חפצים על השולחן. כתבת ניבוי מראש. הצופה בוחר בחופשיות, והניבוי מתאים.", "Three objects on the table. You wrote a prediction beforehand. The spectator chooses freely and the prediction matches."],
  need: ["שלושה חפצים, למשל מטבע, מפתח וטבעת, וניבוי כתוב: \"יישאר המפתח\".", "Three objects, say a coin, a key and a ring, and a written prediction: \"the key will remain\"."],
  steps: [
    ["אמור: \"הנח יד על שני חפצים\". אל תאמר \"בחר\". המילה \"בחר\" מתחייבת למשמעות.", "Say: \"place a hand on two objects\". Do not say \"choose\". The word \"choose\" commits you to a meaning."],
    ["אם הוא כיסה את המטבע והטבעת, המפתח נשאר חופשי. אמור: \"מצוין, נסיר את אלה\", וסלק אותם. המפתח נשאר. סיימת.", "If they cover the coin and ring, the key is left free. Say: \"good, we remove those\" and take them away. The key remains. Done."],
    ["אם אחד מהשניים שכיסה הוא המפתח, סלק את החפץ השלישי: \"את זה לא נצטרך\". נשארו שניים, והמפתח ביניהם.", "If one of the two covered is the key, remove the third object: \"we will not need this one\". Two remain, the key among them."],
    ["עכשיו אמור: \"הושט לי אחד מהם\". אם הושיט את המפתח: \"זה מה שבחרת, המפתח\". אם הושיט את השני: \"והשארת לעצמך את המפתח\".", "Now say: \"hand me one of them\". If they hand you the key: \"that is your choice, the key\". If they hand the other: \"and you kept the key for yourself\"."],
    ["בכל מסלול המפתח הוא התוצאה. בקש ממנו לפתוח את הניבוי.", "On every path the key is the outcome. Ask them to open the prediction."]
  ],
  tips: [["דבר ברצף ובלי היסוס. ההוראה הבאה חייבת להישמע כאילו תוכננה מראש בכל מקרה.", "Speak fluently and without hesitation. The next instruction must sound planned in every case."],
         ["לעולם אל תחזור על בחירת הקוסם פעמיים לאותו קהל. המסלול השני יחשוף את הראשון.", "Never repeat equivoque for the same audience. The second path exposes the first."]],
  err: [["להסביר את הכללים מראש: \"מה שתבחר יוסר\". ברגע שהגדרת כלל, איבדת את החופש לפרש.", "Explaining rules in advance: \"what you pick is eliminated\". Once a rule is stated, you lose the freedom to interpret."]],
  drill: ["תרגל עם חבר את כל ארבעת המסלולים עד שהמשפטים יוצאים בלי מחשבה.", "Rehearse all four paths with a friend until the lines come without thought."],
  yt: "equivoque magicians choice tutorial"
});
L("n3", "mental", 3, 13, "s", ["עקרון הצעד-אחד-קדימה", "The one-ahead principle"],
  ["אתה מנבא שלוש מחשבות, אחת אחרי השנייה. בפועל אתה תמיד כותב את התשובה לשאלה הקודמת.", "You predict three thoughts, one after another. In fact you are always writing the answer to the previous question."], {
  idemo: "oneahead",
  fx: ["שלושה צופים חושבים על צבע, עיר ומספר. לפני כל תשובה אתה כותב ניבוי. בסוף כל שלושת הפתקים נכונים.", "Three spectators think of a colour, a city and a number. Before each answer you write a prediction. At the end all three slips are right."],
  need: ["שלושה פתקים, עט, כוס או קערה, ודרך לכפות פריט אחד, למשל קלף.", "Three slips, a pen, a cup or bowl, and a way to force one item, such as a card."],
  steps: [
    ["הפריט השלישי חייב להיות ידוע לך מראש, כי הוא ייכפה. נניח שהוא \"שבע לב\", בכפיית חיתוך צולב.", "The third item must be known to you in advance, because it will be forced. Say it is the \"seven of hearts\", by a cross-cut force."],
    ["שאל את צופה א': \"חשוב על צבע\". כתוב על הפתק הראשון \"שבע לב\", קפל אותו והנח בכוס. אל תראה לאיש. רק אז בקש ממנו לומר את הצבע בקול: \"כחול\".", "Ask spectator A: \"think of a colour\". On the first slip write \"seven of hearts\", fold it and drop it in the cup. Show no one. Only then ask them to say the colour aloud: \"blue\"."],
    ["שאל את צופה ב': \"חשוב על עיר\". כתוב על הפתק השני \"כחול\". קפל והנח בכוס. הוא אומר: \"פריז\".", "Ask spectator B: \"think of a city\". On the second slip write \"blue\". Fold it into the cup. They say: \"Paris\"."],
    ["צופה ג' יבחר קלף. כתוב על הפתק השלישי \"פריז\" והנח בכוס. עכשיו בצע את הכפייה: שבע לב.", "Spectator C will pick a card. On the third slip write \"Paris\" and drop it in. Now perform the force: the seven of hearts."],
    ["שפוך את שלושת הפתקים על השולחן, ערבב אותם ופתח. כחול, פריז, שבע לב. כולם נכונים.", "Tip the three slips onto the table, mix them and open them. Blue, Paris, seven of hearts. All correct."],
    ["הקהל זוכר שכתבת לפני כל תשובה. אין לו דרך לדעת שהסדר היה מוסט.", "The audience remembers that you wrote before each answer. It has no way to know the order was shifted."]
  ],
  tips: [["אל תמספר את הפתקים ואל תפתח אותם לפי הסדר. הערבוב בסוף הוא מה שמסתיר את ההסטה.", "Do not number the slips or open them in order. The mixing at the end hides the shift."]],
  err: [["לכתוב מהר מדי או לאט מדי ביחס לאורך המילה שאתה אמור לנחש. \"כחול\" ו\"שבע לב\" אינם באותו אורך, אז שחק את הכתיבה.", "Writing too fast or slow for the word you are supposedly guessing. \"Blue\" and \"seven of hearts\" differ in length, so act the writing."]],
  drill: ["הרץ את הרוטינה לבד עם שלוש שאלות, ובדוק שאינך מתבלבל באיזה פתק כותבים מה.", "Run the routine alone with three questions and check you do not mix up what goes on which slip."],
  yt: "one ahead principle mentalism tutorial"
});
L("n4", "mental", 1, 9, "s", ["1089 ומבחן הספר", "1089 and the book test"],
  ["חשבון פשוט שמוביל תמיד לאותו מספר, והדרך להפוך אותו לקריאת מחשבות מתוך ספר.", "Simple arithmetic that always leads to the same number, and how to turn it into mind reading from a book."], {
  fx: ["צופה בוחר מספר, מחשב, ופותח ספר בעמוד שיצא. אתה אומר לו את המילה הראשונה בעמוד.", "A spectator chooses a number, calculates, and opens a book at the resulting page. You tell them the first word on the page."],
  need: ["ספר עם יותר מ-108 עמודים, נייר ועט. שנן מראש את המילה התשיעית בעמוד 108, או את הראשונה בעמוד 89 אם תבחר לפצל אחרת.", "A book of more than 108 pages, paper and pen. Memorise in advance the ninth word on page 108, or the first on page 89 if you split differently."],
  steps: [
    ["הצופה כותב מספר תלת-ספרתי שבו הספרה הראשונה והאחרונה נבדלות בשתיים לפחות. למשל 741.", "The spectator writes a three-digit number whose first and last digits differ by at least two. For example 741."],
    ["הוא הופך את סדר הספרות (147) ומחסר את הקטן מהגדול: 741 פחות 147 שווה 594.", "They reverse the digits (147) and subtract the smaller from the larger: 741 minus 147 is 594."],
    ["הוא הופך את התוצאה (495) ומחבר: 594 ועוד 495 שווה 1089. תמיד.", "They reverse the result (495) and add: 594 plus 495 is 1089. Always."],
    ["מדוע: ההפרש הוא תמיד כפולה של 99 בין 198 ל-891. הספרה האמצעית היא 9, והקיצוניות מסתכמות ב-9. חיבור עם ההיפוך נותן תמיד 1089.", "Why: the difference is always a multiple of 99 between 198 and 891. The middle digit is 9 and the outer digits sum to 9. Adding the reversal always gives 1089."],
    ["בקש: \"שלוש הספרות הראשונות הן העמוד, והאחרונה היא המילה\". עמוד 108, מילה 9. אתה כבר יודע אותה.", "Ask: \"the first three digits are the page, the last is the word\". Page 108, word 9. You already know it."],
    ["אל תאמר את המילה מיד. \"ראה\" אותה בהדרגה: אורך, אות ראשונה, ואז המילה.", "Do not say the word at once. \"See\" it gradually: its length, the first letter, then the word."]
  ],
  tips: [["הצופה לא אמור לדעת שהתוצאה תמיד זהה. לכן אל תבצע את זה פעמיים, ואל תיתן לשני צופים לחשב במקביל.", "The spectator must not learn the result is always the same. So never do it twice, and never let two spectators calculate at once."]],
  err: [["לשכוח את תנאי ההפרש. מספר כמו 545 נותן אפס, ומספר כמו 453 נותן 99, שמחייב לכתוב 099.", "Forgetting the difference rule. A number like 545 gives zero, and one like 453 gives 99, which must be written 099."]],
  drill: ["נסה חמישה מספרים שונים במעבדת 1089 באתר ובדוק שתמיד מתקבל 1089.", "Try five different numbers in the site's 1089 lab and confirm you always reach 1089."],
  lab: "l1089", yt: "1089 book test mentalism"
});
L("n5", "mental", 2, 10, "s", ["כפיות פסיכולוגיות", "Psychological forces"],
  ["אין כאן ודאות, רק הסתברות טובה: תשובות שרוב האנשים נותנים כשמבקשים מהם לחשוב מהר.", "No certainty here, only good odds: the answers most people give when asked to think fast."], {
  fx: ["אתה מבקש מהצופה לחשוב מהר על מספר או צורה, ומגלה שכתבת את תשובתו מראש.", "You ask the spectator to think quickly of a number or shape, and reveal you wrote their answer beforehand."],
  need: ["נייר ועט, וביטחון.", "Paper and pen, and confidence."],
  steps: [
    ["\"מספר דו-ספרתי בין 10 ל-50, שתי הספרות אי-זוגיות ושונות זו מזו.\" נשארו רק שמונה אפשרויות, ו-37 היא הנפוצה ביותר. 35 היא השנייה.", "\"A two-digit number between 10 and 50, both digits odd and different from each other.\" Only eight options remain, and 37 is the most common. 35 is second."],
    ["\"צייר צורה גיאומטרית פשוטה, ובתוכה צורה אחרת.\" התשובה הנפוצה היא משולש בתוך עיגול.", "\"Draw a simple geometric shape with another shape inside it.\" The common answer is a triangle inside a circle."],
    ["\"חשוב מהר על ירק.\" במדינות דוברות אנגלית רבים אומרים גזר. הכפיות האלה תלויות שפה ותרבות, ולכן בדוק אותן על הקהל שלך.", "\"Quickly think of a vegetable.\" In English-speaking countries many say carrot. These forces depend on language and culture, so test them on your own audience."],
    ["תרגיל \"הפיל האפור מדנמרק\": סדרת חישובים שמובילה תמיד לספרה 4, ממנה לאות D, ומשם רוב האנשים חושבים על Denmark ועל Elephant.", "The \"grey elephant from Denmark\" exercise: a chain of sums that always gives 4, from there the letter D, and most people then think of Denmark and an elephant."],
    ["מהירות היא המפתח. צופה שיש לו זמן לחשוב בוחר בכוונה משהו יוצא דופן.", "Speed is the key. A spectator with time to think deliberately picks something unusual."],
    ["תמיד הכן מוצא: אם הוא אמר 35 וכתבת 37, אמור \"כמעט. הספרה הראשונה הייתה ברורה לי, השנייה חמקה\".", "Always have an out: if they say 35 and you wrote 37, say \"close. The first digit was clear to me, the second slipped\"."]
  ],
  tips: [["השתמש בכפייה פסיכולוגית כפתיח קליל ולא כשיא. כשהיא מצליחה היא נס, וכשלא, היא עוברת כניסיון.", "Use a psychological force as a light opener, not a climax. When it hits it is a miracle, and when it misses it passes as an attempt."]],
  err: [["להציג אותה כוודאית. הצג אותה כניסוי.", "Presenting it as certain. Present it as an experiment."]],
  drill: ["נסה את כפיית ה-37 על עשרה אנשים ורשום את התוצאות. מה אחוז הפגיעה שלך?", "Try the 37 force on ten people and record the results. What is your hit rate?"],
  lab: "lpsy", yt: "psychological force 37 mentalism"
});
L("n6", "mental", 2, 11, "t", ["קריאה קרה ואפקט ברנום", "Cold reading and the Barnum effect"],
  ["למה משפטים כלליים מרגישים אישיים, ואיך לזהות את הטכניקה כשמפעילים אותה עליך.", "Why general statements feel personal, and how to recognise the technique when it is used on you."], {
  steps: [
    ["ב-1948 נתן הפסיכולוג ברטרם פורר לסטודנטים \"ניתוח אישיות אישי\". כולם קיבלו טקסט זהה, והדירוג הממוצע לדיוק היה 4.26 מתוך 5.", "In 1948 psychologist Bertram Forer gave students a \"personal personality analysis\". All received identical text, and the average accuracy rating was 4.26 out of 5."],
    ["משפטי ברנום נכונים כמעט לכל אדם: \"לפעמים אתה מוחצן וחברותי, ולפעמים מופנם וזהיר\".", "Barnum statements are true of nearly everyone: \"at times you are outgoing and sociable, at others reserved and wary\"."],
    ["קריאה קרה משלבת משפטים כאלה עם התבוננות: גיל, לבוש, טבעת, תגובות פנים. הקורא זורק הצהרה רחבה ומצמצם לפי התגובה.", "Cold reading combines such lines with observation: age, clothing, a ring, facial reactions. The reader throws a broad statement and narrows it by the response."],
    ["\"דיג\": שאלה שמנוסחת כהצהרה. \"אני רואה מישהו ששמו מתחיל ב-מ'...\" הצופה ממלא את החסר בעצמו.", "\"Fishing\": a question dressed as a statement. \"I see someone whose name begins with M...\" The sitter fills in the gap themselves."],
    ["הזיכרון עושה את השאר. אנשים זוכרים את הפגיעות ושוכחים את ההחטאות.", "Memory does the rest. People remember the hits and forget the misses."],
    ["בבידור זה כלי לגיטימי כשהמסגרת ברורה. מחוץ לבידור, אלה בדיוק הטכניקות של מי שמוכר \"תקשור\" לאנשים פגיעים. הכר אותן כדי לזהות אותן.", "In entertainment this is a legitimate tool when the frame is clear. Outside it, these are exactly the techniques of those who sell \"readings\" to vulnerable people. Know them so you can spot them."]
  ],
  tips: [["קרא את The Full Facts Book of Cold Reading של איאן רולנד להבנה מעמיקה של המנגנון.", "Read Ian Rowland's The Full Facts Book of Cold Reading for a thorough understanding of the mechanism."]],
  drill: ["כתוב חמישה משפטי ברנום משלך ובדוק כמה חברים מרגישים שהם \"בדיוק עליהם\".", "Write five Barnum statements of your own and see how many friends feel they are \"exactly about them\"."]
});
