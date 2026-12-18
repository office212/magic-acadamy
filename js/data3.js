/* Academy data, part 3: exams, glossary, hall of fame, timeline, library, media. */
(() => {
const W = "https://thumb.wikimedia.org/wikipedia/commons/thumb/", U = "https://upload.wikimedia.org/wikipedia/commons/";
const F = "Flickr_-_%E2%80%A6trialsanderrors_-_";
const th = (dir, name) => W + dir + "/" + name + "/960px-" + name;
const mk = (id, ts, n) => ({ v: `https://assets.mixkit.co/active_storage/video_items/${id}/${ts}/${id}-video-720.mp4`,
  p: `https://assets.mixkit.co/active_storage/video_items/${id}/${ts}/${id}-video-thumb-720-${n || 0}.jpg` });

/* Free stock clips (Mixkit Stock Video Free License) */
MA.videos = [
  { ...mk(100369, 1723575674), t: ["להטוט ידיים בקלפים", "Sleight of hand with cards"], d: ["שים לב לאחיזה הרפויה ולקצב האחיד.", "Notice the relaxed grip and the even rhythm."], fac: "cards" },
  { ...mk(100363, 1723574243), t: ["פלוריש קלפים", "A card flourish"], d: ["קלפים זורמים מיד ליד: מיומנות שמוצגת בגלוי.", "Cards cascading hand to hand: skill shown openly."], fac: "cards" },
  { ...mk(100388, 1723577663), t: ["מניפה באוויר", "A fan in mid-air"], d: ["פריסה אחידה היא סימן לשליטה בלחץ האצבעות.", "An even spread is a sign of controlled finger pressure."], fac: "cards" },
  { ...mk(100402, 1723581843), t: ["קרדיסטרי", "Cardistry"], d: ["אמנות הפלוריש כענף עצמאי, בלי קסם.", "Flourishing as an art of its own, without a trick."], fac: "cards" },
  { ...mk(100372, 1723575920), t: ["טריפה מקרוב", "Shuffling in close-up"], d: ["צפה באצבעות: מה זז, ומה נשאר במקום.", "Watch the fingers: what moves and what stays still."], fac: "cards" },
  { ...mk(100373, 1723576045), t: ["טריפה ביד", "An in-the-hands shuffle"], d: ["תאורה עמומה, ידיים במרכז. כך בונים אווירה.", "Dim light, hands at the centre. This is how mood is built."], fac: "cards" },
  { ...mk(100387, 1723577604, 4), t: ["קלפים מרחפים בין הידיים", "Cards floating between the hands"], d: ["תנועה איטית נראית בטוחה יותר ממהירה.", "Slow motion reads as more assured than fast."], fac: "show" },
  { ...mk(100367, 1723574803), t: ["הכנה לקסם", "Preparing a trick"], d: ["החפיסה מוחזקת יציב בשתי ידיים לפני הפעולה.", "The deck held steady in both hands before the action."], fac: "cards" },
  { ...mk(100366, 1723574636), t: ["חליפה ועניבה אדומה", "Suit and red tie"], d: ["הלבוש הוא חלק מהדמות.", "Costume is part of the character."], fac: "show" },
  { ...mk(100390, 1723580334), t: ["קלף אחד", "A single card"], d: ["כל הקשב מרוכז בחפץ אחד.", "All attention gathered on one object."], fac: "show" },
  { ...mk(100386, 1723577549), t: ["פריסה על השולחן", "A ribbon spread on the table"], d: ["פריסת סרט נקייה על לבד ירוק.", "A clean ribbon spread on green baize."], fac: "math" },
  { ...mk(100407, 1723582349), t: ["אס יהלום", "The ace of diamonds"], d: ["רגע החשיפה: עצור ותן לו לקרות.", "The moment of revelation: stop and let it land."], fac: "found" },
  { ...mk(100374, 1723576143), t: ["אסימון בין האצבעות", "A chip between the fingers"], d: ["אותה עבודת אצבעות כמו במטבעות.", "The same finger work as with coins."], fac: "coins" },
  { ...mk(100405, 1723582216), t: ["קסם קלפים בפעולה", "A card trick in action"], d: ["הידיים בגובה החזה, קרוב לקהל.", "Hands at chest height, close to the audience."], fac: "cards" }
];
MA.heroVideo = { v: "https://assets.mixkit.co/active_storage/video_items/100369/1723575674/100369-video-720.mp4", p: MA.videos[0].p };

/* Public-domain posters and photographs (Wikimedia Commons) */
MA.posters = [
  { src: th("9/96", F + "Kellar%2C_Levitation%2C_magician_poster%2C_ca._1894.jpg"), y: "1894", t: ["קלאר: ריחוף", "Kellar: Levitation"], d: ["כרזת ליתוגרפיה של הארי קלאר. השדונים הקטנים הפכו לסימן ההיכר של כרזות הקסם.", "A lithograph poster for Harry Kellar. The little imps became the hallmark of magic posters."] },
  { src: th("9/98", "Harry_Houdini%2C_king_of_cards_LCCN2014636910.jpg"), y: "1895", t: ["הודיני, מלך הקלפים", "Houdini, King of Cards"], d: ["לפני האזיקים, הודיני הצעיר שיווק את עצמו כמניפולטור קלפים.", "Before the handcuffs, the young Houdini billed himself as a card manipulator."] },
  { src: th("e/e2", F + "Kellar%2C_self_decapitation%2C_magician_poster%2C_1897.jpg"), y: "1897", t: ["קלאר: עריפת ראש עצמית", "Kellar: Self-Decapitation"], d: ["אשליית מראות בהשראת הספינקס.", "A mirror illusion in the line of the Sphinx."] },
  { src: th("d/d3", F + "Kellar_in_the_woods_with_demons%2C_magician_poster%2C_ca._1900.jpg"), y: "1900", t: ["קלאר ביער השדים", "Kellar in the Woods with Demons"], d: ["הקוסם כמי ששולט בכוחות אפלים: דימוי שיווקי של התקופה.", "The magician as master of dark forces: a marketing image of the era."] },
  { src: th("f/f4", F + "Thurston%2C_Kellar%27s_successor%2C_magician_poster%2C_1908.jpg"), y: "1908", t: ["ת'רסטון, יורשו של קלאר", "Thurston, Kellar's Successor"], d: ["ב-1908 העביר קלאר את המופע שלו להאוורד ת'רסטון.", "In 1908 Kellar handed his show to Howard Thurston."] },
  { src: th("0/05", "Houdini_challenge.jpg"), y: "1900s", t: ["האתגר של הודיני", "Houdini's Challenge"], d: ["הודיני הציע פרס למי שיצליח לכבול אותו.", "Houdini offered a reward to anyone who could restrain him."] },
  { src: th("a/a1", "Thurston_the_Great_Magician_-_Strobridge_Litho._Co..jpg"), y: "1910s", t: ["ת'רסטון הקוסם הגדול", "Thurston the Great Magician"], d: ["הדפס של חברת סטרוברידג' מסינסינטי, שהדפיסה את מיטב כרזות התקופה.", "Printed by Strobridge of Cincinnati, makers of the era's finest posters."] },
  { src: th("f/f0", F + "Thurston_the_great_magician%2C_the_wonder_show_of_the_universe%2C_performing_arts_poster%2C_1915.jpg"), y: "1915", t: ["מופע הפלא של היקום", "The Wonder Show of the Universe"], d: ["מופע הבמה הגדול ביותר של זמנו בארצות הברית.", "The largest touring stage show of its day in the United States."] },
  { src: th("1/19", "Thurston_magician_poster.jpg"), y: "1910s", t: ["ת'רסטון", "Thurston"], d: ["דיוקן הקוסם עם השדונים הלוחשים על אוזנו.", "The magician's portrait with imps whispering in his ear."] },
  { src: th("2/27", "Houdini_Wintergarten.jpg"), y: "1903", t: ["הודיני בווינטרגרטן", "Houdini at the Wintergarten"], d: ["כרזה ממסע ההופעות שלו בגרמניה.", "A poster from his tour of Germany."] },
  { src: th("c/c6", "HQ_photo_of_Robert-Houdin.jpg"), y: "1860s", t: ["ז'אן-אז'ן רובר-הודן", "Jean-Eugène Robert-Houdin"], d: ["השען הצרפתי שנחשב לאבי הקסם המודרני.", "The French watchmaker regarded as the father of modern magic."] },
  { src: U + "d/df/Robert_Houdin_Ethereal_Suspension.jpg", y: "1847", t: ["ההשעיה האתרית", "The Ethereal Suspension"], d: ["בנו של רובר-הודן נשען על מוט אחד.", "Robert-Houdin's son resting on a single rod."] },
  { src: U + "c/c4/Th%C3%A9%C3%A2tre_Robert-Houdin_stage.jpg", y: "1845", t: ["במת תיאטרון רובר-הודן", "The stage of the Théâtre Robert-Houdin"], d: ["סלון אלגנטי במקום דוכן יריד: המהפכה של 1845.", "An elegant salon instead of a fairground booth: the revolution of 1845."] },
  { src: U + "9/92/M%C3%A9li%C3%A8s%2C_Escamotage_d%27une_dame_chez_Robert-Houdin_%28Star_Film_70%2C_1896%29.jpg", y: "1896", t: ["מלייס: העלמת גברת", "Méliès: The Vanishing Lady"], d: ["ז'ורז' מלייס, קוסם ובעל התיאטרון, המציא את אפקט העצירה בקולנוע.", "Georges Méliès, magician and owner of the theatre, invented the stop trick in cinema."] }
];

/* Exams: five questions per faculty. c = index of the right answer. */
const Q = (q, a, c) => ({ q, a, c });
MA.exams = {
found: [
  Q(["מהו \"אפקט\"?", "What is an \"effect\"?"], [["מה שהקהל חווה", "What the audience experiences"], ["המהלך הסודי", "The secret move"], ["האביזר", "The prop"], ["הטקסט", "The script"]], 0),
  Q(["מי כתב שקוסם הוא שחקן המגלם תפקיד של קוסם?", "Who wrote that a conjurer is an actor playing a magician?"], [["הודיני", "Houdini"], ["רובר-הודן", "Robert-Houdin"], ["ורנון", "Vernon"], ["ארדנייז", "Erdnase"]], 1),
  Q(["מהי \"הסחת זמן\"?", "What is \"time misdirection\"?"], [["לבצע מהר", "Performing fast"], ["להפריד בין הרגע הסודי לרגע האפקט", "Separating the secret moment from the effect"], ["להאריך את המופע", "Lengthening the show"], ["להסתכל בשעון", "Looking at a watch"]], 1),
  Q(["לאן צריך הקוסם להביט בזמן מהלך סודי?", "Where should the magician look during a secret move?"], [["על היד שמבצעת", "At the hand doing it"], ["על הרצפה", "At the floor"], ["על הצופה או על המקום שבו הקסם אמור לקרות", "At the spectator or where the magic should happen"], ["לעצום עיניים", "Eyes closed"]], 2),
  Q(["מדוע לא חוזרים על קסם לאותו קהל באותו ערב?", "Why not repeat a trick for the same audience the same night?"], [["זה משעמם", "It is boring"], ["בפעם השנייה הם יודעים לאן להסתכל", "The second time they know where to look"], ["זה אסור בחוק", "It is illegal"], ["הקלפים נשחקים", "The cards wear out"]], 1)
],
cards: [
  Q(["באחיזת המחלק, היכן מונחת האצבע המורה?", "In dealer's grip, where does the index finger rest?"], [["בקצה הקדמי של החפיסה", "At the front end of the deck"], ["מתחת לחפיסה", "Under the deck"], ["על גב הקלף העליון", "On the top card's back"], ["בצד השמאלי", "On the left side"]], 0),
  Q(["בעקרון קלף המפתח, מה שומר על הקלפים צמודים?", "In the key card principle, what keeps the cards together?"], [["טריפת ריפל", "A riffle shuffle"], ["חיתוכים שלמים", "Complete cuts"], ["דבק", "Glue"], ["קלף מקופל", "A bent card"]], 1),
  Q(["בכפיית החיתוך הצולב, איפה קלף הכפייה בהתחלה?", "In the cross-cut force, where does the force card start?"], [["בתחתית", "On the bottom"], ["באמצע", "In the middle"], ["בראש החפיסה", "On top of the deck"], ["בכיס", "In a pocket"]], 2),
  Q(["מה מציגים בהרמה כפולה?", "What is displayed in a double lift?"], [["את הקלף העליון", "The top card"], ["את הקלף השני מלמעלה", "The second card from the top"], ["את התחתון", "The bottom card"], ["שני קלפים זה לצד זה", "Two cards side by side"]], 1),
  Q(["איזה קלף מוסתר בספירת אלמסלי?", "Which card is hidden in an Elmsley count?"], [["הראשון", "The first"], ["השני", "The second"], ["השלישי מלמעלה", "The third from the top"], ["האחרון", "The last"]], 2)
],
coins: [
  Q(["איזו הסתרה משאירה את האצבעות ישרות וחופשיות?", "Which palm leaves the fingers straight and free?"], [["הסתרת אצבעות", "Finger palm"], ["הסתרה קלאסית", "Classic palm"], ["אחיזת צביטה", "Pinch grip"], ["אף אחת", "None"]], 1),
  Q(["בהפלה הצרפתית, לאן נופל המטבע?", "In the French drop, where does the coin fall?"], [["לשרוול", "Into the sleeve"], ["לחיק", "Into the lap"], ["לאצבעות היד שהחזיקה אותו", "Into the fingers of the hand that held it"], ["לרצפה", "To the floor"]], 2),
  Q(["מה מסגיר את ההפלה הצרפתית יותר מכול?", "What most gives away the French drop?"], [["מטבע קטן", "A small coin"], ["היד ה\"ריקה\" שקופאת במקום", "The \"empty\" hand freezing in place"], ["אור חזק", "Bright light"], ["דיבור", "Talking"]], 1),
  Q(["בהעלמת שימור הראייה, מתי מושכים את המטבע חזרה?", "In the retention vanish, when is the coin drawn back?"], [["לפני שהיד נסגרת", "Before the hand closes"], ["ברגע שהאצבעות מסתירות אותו", "The instant the fingers cover it"], ["אחרי שהאגרוף התרחק", "After the fist has moved away"], ["אף פעם", "Never"]], 1),
  Q(["מהי \"הפלה לחיק\"?", "What is \"lapping\"?"], [["זריקה לאוויר", "A toss in the air"], ["הפלת חפץ לחיק בזמן ישיבה ליד שולחן", "Dropping an object into the lap while seated at a table"], ["הסתרה בשרוול", "Sleeving"], ["החלפת מטבעות", "Switching coins"]], 1)
],
mental: [
  Q(["בבחירת הקוסם, מאיזו מילה נמנעים בהוראה הראשונה?", "In equivoque, which word is avoided in the first instruction?"], [["\"גע\"", "\"Touch\""], ["\"בחר\"", "\"Choose\""], ["\"הנח\"", "\"Place\""], ["\"הושט\"", "\"Hand\""]], 1),
  Q(["בעקרון הצעד-אחד-קדימה, מה כותבים על הפתק הראשון?", "In one-ahead, what is written on the first slip?"], [["את התשובה לשאלה הראשונה", "The answer to the first question"], ["את הפריט שייכפה בסוף", "The item to be forced at the end"], ["כלום", "Nothing"], ["את שם הצופה", "The spectator's name"]], 1),
  Q(["לאיזה מספר מוביל חשבון 1089?", "What number does the 1089 sum lead to?"], [["999", "999"], ["1001", "1001"], ["1089", "1089"], ["תלוי במספר", "It depends"]], 2),
  Q(["מהו משפט ברנום?", "What is a Barnum statement?"], [["משפט כללי שכמעט כל אדם מרגיש שהוא עליו", "A general line nearly everyone feels is about them"], ["ניבוי מדויק", "An exact prediction"], ["שקר", "A lie"], ["קללה", "A curse"]], 0),
  Q(["מה עושים כשמישהו שואל ברצינות אם הכוחות אמיתיים?", "What do you do when someone seriously asks if the powers are real?"], [["אומרים שכן", "Say yes"], ["אומרים שלא", "Say no"], ["מציעים ייעוץ בתשלום", "Offer paid advice"], ["מתעלמים", "Ignore them"]], 1)
],
close: [
  Q(["בגומייה הקופצת, מה נכנס ללולאה בזמן סגירת האגרוף?", "In the jumping band, what enters the loop as the fist closes?"], [["האגודל", "The thumb"], ["קצות כל ארבע האצבעות", "The tips of all four fingers"], ["שתי אצבעות", "Two fingers"], ["היד השנייה", "The other hand"]], 1),
  Q(["בחבל החתוך, מה נחתך באמת?", "In the cut rope, what is really cut?"], [["מרכז החבל", "The centre of the rope"], ["קטע קצר ליד הקצה", "A short section near the end"], ["חבל שני", "A second rope"], ["כלום", "Nothing"]], 1),
  Q(["כמה כדורים יש בשגרת כוסות וכדורים בסיסית?", "How many balls are in a basic cups and balls routine?"], [["שלושה", "Three"], ["ארבעה, אחד מהם סודי", "Four, one of them secret"], ["שישה", "Six"], ["אחד", "One"]], 1),
  Q(["למה חייבים מפית נייר במלחייה דרך השולחן?", "Why must the napkin be paper in the salt shaker trick?"], [["היא זולה", "It is cheap"], ["היא שומרת על צורת המלחייה", "It keeps the shaker's shape"], ["היא שקופה", "It is transparent"], ["היא שקטה", "It is quiet"]], 1),
  Q(["מה מחזיק האטב השני באטבים המתחברים?", "What does the second clip hold in the linking clips?"], [["את כל שלוש השכבות", "All three layers"], ["את השליש השמאלי והאמצעי בלבד", "The left and middle thirds only"], ["רק שכבה אחת", "One layer only"], ["את האטב הראשון", "The first clip"]], 1)
],
math: [
  Q(["בקסם 21 הקלפים, היכן הקלף אחרי שלושה סבבים?", "In the 21 card trick, where is the card after three rounds?"], [["ראשון", "First"], ["שביעי", "Seventh"], ["אחד-עשר", "Eleventh"], ["אחרון", "Last"]], 2),
  Q(["כמה טריפות ריפל שורד עקרון גילברת?", "How many riffle shuffles does the Gilbreath principle survive?"], [["אחת", "One"], ["שתיים", "Two"], ["שבע", "Seven"], ["אינסוף", "Any number"]], 0),
  Q(["כמה פארו חיצוניים מחזירים 52 קלפים לסדרם?", "How many out-faros restore 52 cards?"], [["6", "6"], ["8", "8"], ["26", "26"], ["52", "52"]], 1),
  Q(["בסי סטבינס, מה בא אחרי 10 יהלום?", "In Si Stebbins, what follows the 10 of diamonds?"], [["מלך תלתן", "King of clubs"], ["נסיך לב", "Jack of hearts"], ["מלך יהלום", "King of diamonds"], ["3 עלה", "3 of spades"]], 0),
  Q(["בקלפים הבינאריים, מה מחברים?", "With the binary cards, what do you add?"], [["את כל המספרים", "All the numbers"], ["את המספר הראשון בכל כרטיס שנבחר", "The first number on each chosen card"], ["את מספר הכרטיסים", "The count of cards"], ["כלום", "Nothing"]], 1)
],
stage: [
  Q(["באיזו זווית מוצבת הזכוכית ברוח הרפאים של פפר?", "At what angle is the glass set in Pepper's ghost?"], [["90 מעלות", "90 degrees"], ["45 מעלות", "45 degrees"], ["10 מעלות", "10 degrees"], ["אין זכוכית", "There is no glass"]], 1),
  Q(["למה האורות באמנות שחורה פונים אל הקהל?", "Why do the lights in black art face the audience?"], [["כדי לחמם", "For warmth"], ["כדי שהעין לא תבחין בפרטים בחושך שמאחוריהם", "So the eye cannot resolve detail in the dark behind them"], ["לצילום", "For filming"], ["סתם", "No reason"]], 1),
  Q(["מה משקפות המראות בספינקס?", "What do the mirrors reflect in the Sphinx?"], [["את הקהל", "The audience"], ["את קירות הצד", "The side walls"], ["את התקרה", "The ceiling"], ["את הראש", "The head"]], 1),
  Q(["מי הציג לראשונה ניסור אדם, ומתי?", "Who first presented sawing a person, and when?"], [["הודיני, 1900", "Houdini, 1900"], ["סלביט, 1921", "Selbit, 1921"], ["קלאר, 1880", "Kellar, 1880"], ["קופרפילד, 1983", "Copperfield, 1983"]], 1),
  Q(["מה שמו המקורי של הודיני?", "What was Houdini's birth name?"], [["אריק וייס", "Erik Weisz"], ["ויליאם רובינסון", "William Robinson"], ["דייוויד קוטקין", "David Kotkin"], ["ז'אן רובר", "Jean Robert"]], 0)
],
show: [
  Q(["מהו טקסט גרוע?", "What is a poor script?"], [["תיאור של מה שהקהל ממילא רואה", "Narrating what the audience already sees"], ["סיפור אישי", "A personal story"], ["שתיקה לפני השיא", "Silence before the climax"], ["שאלה לצופה", "A question to a spectator"]], 0),
  Q(["איזה מתנדב עדיף?", "Which volunteer is best?"], [["מי שצועק \"אני!\"", "The one shouting \"me!\""], ["מי שזרועותיו שלובות", "The one with folded arms"], ["מי שמחייך ומגיב", "The one who smiles and reacts"], ["מי שישן", "The one asleep"]], 2),
  Q(["למה לא מכריזים מראש על התוצאה?", "Why not announce the outcome in advance?"], [["כדי שאפשר יהיה לשנות את הסוף אם משהו משתבש", "So the ending can change if something fails"], ["זה לא מנומס", "It is impolite"], ["זה ארוך", "It is long"], ["אין סיבה", "No reason"]], 0),
  Q(["במה פותחים מופע?", "What opens a set?"], [["בקסם הארוך ביותר", "The longest trick"], ["בקסם קצר, חזותי ובטוח", "A short, visual, safe trick"], ["בהסבר", "An explanation"], ["בקסם הקשה ביותר", "The hardest trick"]], 1),
  Q(["מה עושים אחרי השיא?", "What do you do after the climax?"], [["מסבירים אותו", "Explain it"], ["שותקים עד שהתגובה דועכת", "Stay silent until the reaction fades"], ["מתחילים מיד קסם חדש", "Start a new trick at once"], ["מתנצלים", "Apologise"]], 1)
],
psy: [
  Q(["כמה מהנבדקים לא ראו את הגורילה?", "How many subjects missed the gorilla?"], [["כמעט אף אחד", "Almost none"], ["כמחצית", "About half"], ["כולם", "All"], ["עשירית", "A tenth"]], 1),
  Q(["מה יוצר את אשליית הכדור הנעלם?", "What creates the vanishing ball illusion?"], [["חוט דק", "A fine thread"], ["המבט של הקוסם והציפייה של הצופה", "The magician's gaze and the viewer's expectation"], ["מראה", "A mirror"], ["עריכת וידאו", "Video editing"]], 1),
  Q(["מהו עיוורון בחירה?", "What is choice blindness?"], [["חוסר יכולת לבחור", "Being unable to choose"], ["אי-הבחנה בכך שהתוצאה אינה מה שבחרת", "Not noticing the outcome is not what you chose"], ["בחירה בעיניים עצומות", "Choosing with eyes closed"], ["עיוורון צבעים", "Colour blindness"]], 1),
  Q(["מה הראתה לופטוס על זיכרון?", "What did Loftus show about memory?"], [["שהוא מדויק כמו מצלמה", "It is exact as a camera"], ["שניסוח השאלה משנה אותו", "The wording of a question alters it"], ["שהוא לא קיים", "It does not exist"], ["שהוא משתפר בשינה", "It improves in sleep"]], 1),
  Q(["למה שאלה יעילה יותר מ\"הסתכל לשם\"?", "Why does a question beat \"look over there\"?"], [["היא מנומסת", "It is polite"], ["היא תופסת את הקשב ולא רק את המבט", "It captures attention, not just the gaze"], ["היא קצרה", "It is short"], ["היא מצחיקה", "It is funny"]], 1)
]};

/* Hall of fame */
const H = (n, y, r, b) => ({ n, y, r, b });
MA.hall = [
  H(["ז'אן-אז'ן רובר-הודן", "Jean-Eugène Robert-Houdin"], "1805–1871", ["אבי הקסם המודרני", "Father of modern magic"], ["שען צרפתי שפתח ב-1845 תיאטרון קסמים בפריז, הופיע בבגדי ערב במקום בגלימת מכשף, ושילב מנגנונים מכניים וחשמל. ב-1856 נשלח לאלג'יריה מטעם ממשלת צרפת כדי להפגין קסמים חזקים מאלה של המרבוטים.", "A French watchmaker who opened a magic theatre in Paris in 1845, performed in evening dress instead of a wizard's robe, and used mechanisms and electricity. In 1856 the French government sent him to Algeria to show magic stronger than the marabouts'."]),
  H(["יוהאן נפומוק הופצינזר", "Johann Nepomuk Hofzinser"], "1806–1875", ["אבי קסמי הקלפים", "Father of card magic"], ["פקיד וינאי שהופיע בסלון ביתו. הוא קרא לקסמי הקלפים \"השירה של אמנות הקסם\", והמציא טכניקות ועלילות שנמצאות בשימוש עד היום.", "A Viennese civil servant who performed in his own salon. He called card tricks \"the poetry of magic\" and invented techniques and plots still in use."]),
  H(["ג'ון נוויל מסקלין", "John Nevil Maskelyne"], "1839–1917", ["אדון האולם המצרי", "Master of the Egyptian Hall"], ["שען אנגלי שניהל עשרות שנים את בית הקסמים של לונדון, פיתח אשליות ריחוף, וחשף מתקשרים מזויפים.", "An English watchmaker who for decades ran London's home of magic, developed levitation illusions and exposed fraudulent mediums."]),
  H(["אלכסנדר הרמן", "Alexander Herrmann"], "1844–1896", ["הרמן הגדול", "Herrmann the Great"], ["קוסם יליד צרפת שכבש את אמריקה. זקן התיש והשפם שלו קבעו את דמות הקוסם בדמיון הציבורי.", "A French-born magician who conquered America. His goatee and moustache fixed the public image of the magician."]),
  H(["אדלייד הרמן", "Adelaide Herrmann"], "1853–1932", ["מלכת הקסם", "The Queen of Magic"], ["אחרי מות בעלה אלכסנדר המשיכה להופיע לבדה יותר משלושים שנה, כולל בתפיסת הכדור, והייתה מהקוסמות המפורסמות בעולם.", "After her husband Alexander died she performed solo for over thirty years, including the bullet catch, and was among the most famous magicians in the world."]),
  H(["הארי קלאר", "Harry Kellar"], "1849–1922", ["דיקן הקוסמים האמריקאים", "Dean of American magicians"], ["הקוסם הנודד הגדול הראשון יליד ארצות הברית, ידוע בריחוף הנסיכה קרנק. הודיני העריץ אותו.", "The first great touring magician born in the United States, known for the Levitation of Princess Karnac. Houdini revered him."]),
  H(["צ'ונג לינג סו", "Chung Ling Soo"], "1861–1918", ["המסתורין שלא נשבר", "The unbroken disguise"], ["ויליאם רובינסון האמריקאי, שגילם קוסם סיני ולא דיבר אנגלית בציבור. נהרג על הבמה בלונדון ב-23 במרץ 1918 כשאשליית תפיסת הכדור השתבשה.", "The American William Robinson, who played a Chinese conjurer and never spoke English in public. He was killed on stage in London on 23 March 1918 when the bullet catch misfired."]),
  H(["האוורד ת'רסטון", "Howard Thurston"], "1869–1936", ["מלך הקלפים", "King of Cards"], ["ירש את מופעו של קלאר ב-1908 והפך אותו למופע הנודד הגדול ביותר באמריקה.", "He inherited Kellar's show in 1908 and made it the largest touring show in America."]),
  H(["הארי הודיני", "Harry Houdini"], "1874–1926", ["מלך האזיקים", "The Handcuff King"], ["אריק וייס מבודפשט, בן של רב, שהפך לשם נרדף להימלטות. מת בליל כל הקדושים בדטרויט מדלקת הצפק.", "Erik Weisz of Budapest, a rabbi's son, whose name became a synonym for escape. He died on Halloween in Detroit of peritonitis."]),
  H(["דאי ורנון", "Dai Vernon"], "1894–1992", ["הפרופסור", "The Professor"], ["הקנדי שהטעה את הודיני בקלף השאפתן ב-1922, והשפיע על קסמי הקלוז-אפ יותר מכל אדם אחר. בילה את שנותיו האחרונות בטירת הקסם בהוליווד.", "The Canadian who fooled Houdini with the Ambitious Card in 1922 and influenced close-up magic more than anyone. He spent his last decades at the Magic Castle in Hollywood."]),
  H(["קרדיני", "Cardini"], "1895–1973", ["האדון המנומס", "The Suave Deceiver"], ["ריצ'רד פיצ'פורד הוולשי. הופיע בלי מילה, בכפפות, כשקלפים וסיגריות מופיעים בידיו שוב ושוב.", "The Welshman Richard Pitchford. He performed wordlessly, in gloves, as cards and cigarettes appeared in his hands again and again."]),
  H(["טוני סלידיני", "Tony Slydini"], "1900–1991", ["אמן הסחת הדעת", "Master of misdirection"], ["יליד איטליה שלימד בניו יורק. פיתח את תורת התזמון וההרפיה בקלוז-אפ, ואת ההפלה לחיק כאמנות.", "Italian-born, he taught in New York. He developed the theory of timing and relaxation in close-up, and made lapping an art."]),
  H(["ארתורו דה אסקניו", "Arturo de Ascanio"], "1929–1997", ["אבי האסכולה הספרדית", "Father of the Spanish school"], ["עורך דין ממדריד שניסח תיאוריה מדויקת של קסם: האווירה הקסומה, פעולות במעבר, וההבחנה בין מה שקורה למה שנראה.", "A Madrid lawyer who set out a rigorous theory of magic: the magical atmosphere, in-transit actions, and the gap between what happens and what is seen."]),
  H(["חואן טמריס", "Juan Tamariz"], "1942–", ["המאסטרו", "The Maestro"], ["קוסם ספרדי ותיאורטיקן, מחבר The Magic Way, ויוצר סטאק ה-Mnemonica. ידוע בכינור הדמיוני שהוא מנגן אחרי כל שיא.", "A Spanish magician and theorist, author of The Magic Way and creator of the Mnemonica stack. Known for the imaginary violin he plays after each climax."]),
  H(["דאג הנינג", "Doug Henning"], "1947–2000", ["מחזיר הקסם לברודוויי", "Brought magic back to Broadway"], ["הקנדי שהחליף את הפראק בחולצות צבעוניות, והחזיר את הקסם לקהל הרחב עם The Magic Show ב-1974.", "The Canadian who swapped tails for bright shirts and returned magic to the mainstream with The Magic Show in 1974."]),
  H(["ריקי ג'יי", "Ricky Jay"], "1946–2018", ["המלומד", "The scholar"], ["אמן קלפים, שחקן והיסטוריון של אמנויות ההונאה. מופעו Ricky Jay and His 52 Assistants נחשב לקלאסיקה.", "A card artist, actor and historian of the deceptive arts. His show Ricky Jay and His 52 Assistants is regarded as a classic."]),
  H(["פן וטלר", "Penn & Teller"], "1975–", ["הקוסמים שמגלים", "The magicians who tell"], ["צמד אמריקאי שמשלב קומדיה, ספקנות וחשיפה מכוונת של שיטות כדי ליצור אפקט חזק יותר.", "An American duo who mix comedy, scepticism and deliberate exposure of methods to make a stronger effect."]),
  H(["דייוויד קופרפילד", "David Copperfield"], "1956–", ["אשליות בקנה מידה ענק", "Illusion on a grand scale"], ["העלים את פסל החירות בשידור טלוויזיה ב-1983, ועבר דרך החומה הסינית ב-1986.", "He vanished the Statue of Liberty on television in 1983 and walked through the Great Wall of China in 1986."]),
  H(["דייוויד בליין", "David Blaine"], "1973–", ["קסם רחוב", "Street magic"], ["התוכנית Street Magic מ-1997 הפנתה את המצלמה אל תגובות הצופים ושינתה את הקסם בטלוויזיה.", "His 1997 special Street Magic turned the camera on spectators' reactions and changed magic on television."]),
  H(["דרן בראון", "Derren Brown"], "1971–", ["מנטליזם מודרני", "Modern mentalism"], ["מנטליסט בריטי שמציג את עבודתו כשילוב של קסם, סוגסטיה, פסיכולוגיה, הסחת דעת ואומנות הצגה.", "A British mentalist who frames his work as a mix of magic, suggestion, psychology, misdirection and showmanship."])
];

/* Timeline */
const T = (y, e) => ({ y, e });
MA.timeline = [
  T("≈1700 BCE", ["פפירוס וסטקאר מספר על הקוסם דֶּדי, שחיבר ראש אווז ערוף לגופו בחצר פרעה ח'ופו. זה הסיפור הכתוב העתיק ביותר על קוסם.", "The Westcar Papyrus tells of the magician Djedi, who rejoined a goose's severed head at the court of Pharaoh Khufu. It is the oldest written tale of a conjurer."]),
  T("≈65 CE", ["סנקה כותב ברומא על להטוטני הכוסות והכדורים, שההונאה שלהם מענגת אותו.", "Seneca in Rome writes of the cups-and-balls performers, whose deception delights him."]),
  T("1584", ["רג'ינלד סקוט מפרסם את The Discoverie of Witchcraft, שמסביר להטוטים כדי להוכיח שאין בהם כישוף.", "Reginald Scot publishes The Discoverie of Witchcraft, explaining tricks to prove there is no witchcraft in them."]),
  T("1634", ["Hocus Pocus Junior, ספר ההדרכה הראשון שמוקדש כולו לקסמים.", "Hocus Pocus Junior, the first instruction book devoted wholly to conjuring."]),
  T("1720s", ["אייזק פוקס מתעשר מהופעות קסם בירידי לונדון.", "Isaac Fawkes grows rich performing magic at London's fairs."]),
  T("1845", ["רובר-הודן פותח את Soirées Fantastiques בפריז. הקסם עובר מהיריד לתיאטרון.", "Robert-Houdin opens his Soirées Fantastiques in Paris. Magic moves from fairground to theatre."]),
  T("1862", ["רוח הרפאים של פפר מוצגת בלונדון.", "Pepper's ghost is shown in London."]),
  T("1865", ["הספינקס מוצג באולם המצרי.", "The Sphinx is presented at the Egyptian Hall."]),
  T("1873", ["מסקלין וקוק מתחילים את שהותם באולם המצרי, שתימשך יותר משלושים שנה.", "Maskelyne and Cooke begin their residency at the Egyptian Hall, to last over thirty years."]),
  T("1876", ["פרופסור הופמן מפרסם את Modern Magic.", "Professor Hoffmann publishes Modern Magic."]),
  T("1896", ["ז'ורז' מלייס מצלם את \"העלמת גברת\" ומביא את הקסם אל הקולנוע.", "Georges Méliès films The Vanishing Lady and brings magic to cinema."]),
  T("1902", ["The Expert at the Card Table מאת ס. ו. ארדנייז. אגודת הקוסמים האמריקאית נוסדת בניו יורק.", "The Expert at the Card Table by S. W. Erdnase. The Society of American Magicians is founded in New York."]),
  T("1905", ["The Magic Circle נוסד בלונדון.", "The Magic Circle is founded in London."]),
  T("1912", ["הודיני מציג את תא עינויי המים הסיני.", "Houdini introduces the Chinese Water Torture Cell."]),
  T("1918", ["צ'ונג לינג סו נהרג על הבמה בתפיסת הכדור.", "Chung Ling Soo is killed on stage during the bullet catch."]),
  T("1921", ["סלביט מנסר אישה לשניים בלונדון.", "Selbit saws a woman in half in London."]),
  T("1922", ["דאי ורנון מטעה את הודיני. International Brotherhood of Magicians נוסד.", "Dai Vernon fools Houdini. The International Brotherhood of Magicians is founded."]),
  T("1926", ["הודיני מת ב-31 באוקטובר.", "Houdini dies on 31 October."]),
  T("1948", ["FISM, הפדרציה הבינלאומית של אגודות הקסם, נוסדת.", "FISM, the international federation of magic societies, is founded."]),
  T("1949", ["The Royal Road to Card Magic מאת הוגארד ובראו.", "The Royal Road to Card Magic by Hugard and Braue."]),
  T("1952", ["Modern Coin Magic מאת ג'יי בי בובו.", "Modern Coin Magic by J. B. Bobo."]),
  T("1963", ["טירת הקסם נפתחת בהוליווד.", "The Magic Castle opens in Hollywood."]),
  T("1974", ["The Magic Show עם דאג הנינג עולה בברודוויי.", "The Magic Show with Doug Henning opens on Broadway."]),
  T("1983", ["דייוויד קופרפילד מעלים את פסל החירות.", "David Copperfield vanishes the Statue of Liberty."]),
  T("1997", ["דייוויד בליין משדר את Street Magic.", "David Blaine broadcasts Street Magic."]),
  T("2006", ["קון ולנד מפרסמים את מחקר הכדור הנעלם. מדע הקסם הופך לתחום מחקר.", "Kuhn and Land publish the vanishing ball study. The science of magic becomes a research field."]),
  T("2011", ["התוכנית Penn & Teller: Fool Us עולה לשידור.", "Penn & Teller: Fool Us goes on air."])
];

/* Library */
const B = (t, a, y, fac, lvl, d) => ({ t, a, y, fac, lvl, d });
MA.library = [
  B("The Discoverie of Witchcraft", "Reginald Scot", 1584, "found", 3, ["המקור הכתוב הראשון באנגלית לשיטות קסם. נחלת הכלל.", "The first written English source of conjuring methods. Public domain."]),
  B("Modern Magic", "Professor Hoffmann", 1876, "found", 2, ["האנציקלופדיה הוויקטוריאנית שלימדה דור שלם. נחלת הכלל.", "The Victorian encyclopedia that taught a generation. Public domain."]),
  B("The Expert at the Card Table", "S. W. Erdnase", 1902, "cards", 3, ["התנ\"ך של להטוטי הקלפים. זהות המחבר עדיין אינה ידועה. נחלת הכלל.", "The bible of card sleights. The author's identity is still unknown. Public domain."]),
  B("Our Magic", "Nevil Maskelyne & David Devant", 1911, "found", 3, ["הספר הראשון שעסק בקסם כאמנות ולא כאוסף טריקים.", "The first book to treat magic as an art rather than a set of tricks."]),
  B("The Tarbell Course in Magic", "Harlan Tarbell", 1927, "found", 1, ["קורס בהתכתבות שהפך לשמונה כרכים. מכסה כמעט הכול.", "A correspondence course that became eight volumes. Covers nearly everything."]),
  B("The Royal Road to Card Magic", "Jean Hugard & Frederick Braue", 1949, "cards", 1, ["נקודת ההתחלה המומלצת לקלפים: מהלך אחד בכל פרק, עם קסמים שמשתמשים בו.", "The recommended starting point for cards: one sleight per chapter, with tricks that use it."]),
  B("Expert Card Technique", "Jean Hugard & Frederick Braue", 1940, "cards", 3, ["ההמשך המתקדם.", "The advanced sequel."]),
  B("Card College (vols. 1–5)", "Roberto Giobbi", 1995, "cards", 1, ["הקורס המודרני והשיטתי ביותר בקלפים.", "The most systematic modern course in cards."]),
  B("Modern Coin Magic", "J. B. Bobo", 1952, "coins", 1, ["ספר היסוד במטבעות: כל ההסתרות, ההעלמות והרוטינות הקלאסיות.", "The foundation book for coins: all the classic palms, vanishes and routines."]),
  B("Practical Mental Effects", "Theodore Annemann", 1944, "mental", 2, ["אוסף אפקטים מנטליים מתוך כתב העת The Jinx.", "A collection of mental effects from The Jinx magazine."]),
  B("13 Steps to Mentalism", "Tony Corinda", 1968, "mental", 1, ["שלוש-עשרה חוברות על כל ענפי המנטליזם.", "Thirteen booklets on every branch of mentalism."]),
  B("The Trick Brain", "Dariel Fitzkee", 1944, "found", 2, ["מיון של כל האפקטים והשיטות, ושיטה להמצאת קסמים.", "A classification of all effects and methods, and a system for inventing tricks."]),
  B("Magic and Showmanship", "Henning Nelms", 1969, "show", 1, ["איך להפוך טריק להופעה. ספר חובה על הצגה.", "How to turn a trick into a performance. Essential on presentation."]),
  B("Mark Wilson's Complete Course in Magic", "Mark Wilson", 1975, "close", 1, ["ספר המתחילים המקיף ביותר, עם איורים לכל שלב.", "The most thorough beginner's book, illustrated step by step."]),
  B("The Magic Way", "Juan Tamariz", 1988, "found", 3, ["תורת הפתרונות הכוזבים: איך לחסום כל הסבר שהקהל חושב עליו.", "The theory of false solutions: how to block every explanation the audience considers."]),
  B("Strong Magic", "Darwin Ortiz", 1994, "show", 2, ["הצגה יצירתית לקוסם הקלוז-אפ.", "Creative showmanship for the close-up magician."]),
  B("Maximum Entertainment", "Ken Weber", 2003, "show", 2, ["מדריך במאי להופעה: טקסט, קול ותנועה.", "A director's guide to performing: script, voice and movement."]),
  B("Hiding the Elephant", "Jim Steinmeyer", 2003, "stage", 1, ["ההיסטוריה של אשליות הבמה, כתובה כמו רומן.", "The history of stage illusion, written like a novel."]),
  B("Sleights of Mind", "Macknik, Martinez-Conde & Blakeslee", 2010, "psy", 1, ["מדעני מוח לומדים מקוסמים על קשב ותפיסה.", "Neuroscientists learn from magicians about attention and perception."]),
  B("Experiencing the Impossible", "Gustav Kuhn", 2019, "psy", 2, ["סיכום המחקר המדעי על קסם.", "A survey of the scientific research on magic."]),
  B("Magical Mathematics", "Persi Diaconis & Ron Graham", 2011, "math", 2, ["המתמטיקה שמאחורי קסמי הקלפים הגדולים.", "The mathematics behind the great card tricks."]),
  B("Mathematics, Magic and Mystery", "Martin Gardner", 1956, "math", 1, ["המבוא הקלאסי לקסם מתמטי.", "The classic introduction to mathematical magic."])
];

/* Glossary */
const G = (he, en, d) => ({ he, en, d });
MA.glossary = [
  G("אאוט (מוצא)", "Out", ["סוף חלופי שמוכן מראש למקרה שהקסם משתבש.", "An alternative ending prepared in case a trick fails."]),
  G("אינג'וג", "Injog", ["קלף שבולט מעט לכיוון המבצע ומסמן מקום בחפיסה.", "A card protruding slightly toward the performer to mark a place."]),
  G("אמנות שחורה", "Black art", ["הסתרה של חפצים ואנשים בשחור על רקע שחור.", "Hiding objects and people in black against black."]),
  G("אפקט", "Effect", ["מה שהקהל חווה, להבדיל מהשיטה.", "What the audience experiences, as distinct from the method."]),
  G("אקוויבוק (בחירת הקוסם)", "Equivoque", ["ניסוח דו-משמעי שמוביל כל בחירה לתוצאה שנקבעה מראש.", "Ambiguous wording that steers any choice to a preset result."]),
  G("ברייק", "Break", ["רווח קטן שמוחזק בחפיסה בעזרת אצבע.", "A small gap held in the deck by a finger."]),
  G("גימיק", "Gimmick", ["אביזר סודי שהקהל אינו יודע על קיומו.", "A secret device the audience does not know exists."]),
  G("גליד", "Glide", ["משיכת הקלף התחתון לאחור כדי לקחת את זה שמעליו.", "Drawing back the bottom card so the one above is dealt."]),
  G("דאבל ליפט (הרמה כפולה)", "Double lift", ["הרמת שני קלפים כאחד.", "Lifting two cards as one."]),
  G("הופעה", "Production", ["גרימה לחפץ להופיע.", "Causing an object to appear."]),
  G("הסחת דעת", "Misdirection", ["ניהול הקשב של הקהל.", "The management of the audience's attention."]),
  G("הסתרה בכף היד (פאלם)", "Palm", ["החזקת חפץ בסתר ביד שנראית ריקה.", "Secretly holding an object in a hand that looks empty."]),
  G("העלמה", "Vanish", ["גרימה לחפץ להיעלם.", "Causing an object to disappear."]),
  G("הפלה לחיק", "Lapping", ["הפלת חפץ בסתר לחיק בזמן ישיבה ליד שולחן.", "Secretly dropping an object into the lap while seated."]),
  G("זוויות", "Angles", ["קווי הראייה שמהם השיטה עלולה להיחשף.", "The sight lines from which a method could be exposed."]),
  G("חפיסה מסודרת (סטאק)", "Stack", ["חפיסה שסדר קלפיה ידוע למבצע.", "A deck whose order is known to the performer."]),
  G("טעינה", "Load", ["הכנסה סודית של חפץ למקום שממנו יופיע.", "Secretly placing an object where it will be produced from."]),
  G("כפייה", "Force", ["גרימה לצופה לבחור פריט שנקבע מראש, בעוד הוא מרגיש חופשי.", "Making a spectator pick a preset item while feeling free."]),
  G("להטוט ידיים", "Sleight of hand", ["מיומנות ידנית סודית.", "Secret manual skill."]),
  G("מנטליזם", "Mentalism", ["ענף שמדמה יכולות מחשבתיות.", "The branch that simulates powers of the mind."]),
  G("משתף פעולה", "Confederate / Stooge", ["אדם בקהל שעובד בסתר עם המבצע.", "An audience member secretly working with the performer."]),
  G("פאס", "Pass", ["חיתוך סודי של החפיסה.", "A secret cut of the deck."]),
  G("פארו", "Faro shuffle", ["טריפה מושלמת, קלף מול קלף.", "A perfect shuffle, card for card."]),
  G("פטר (טקסט)", "Patter", ["מה שהמבצע אומר בזמן הקסם.", "What the performer says during a trick."]),
  G("פלוריש", "Flourish", ["הפגנת מיומנות גלויה, כמו מניפה או גלגול מטבע.", "An open display of skill, such as a fan or a coin roll."]),
  G("פקט", "Packet", ["קבוצה קטנה של קלפים.", "A small group of cards."]),
  G("פריסה", "Spread", ["פתיחת הקלפים בין הידיים או על השולחן.", "Opening the cards between the hands or on a table."]),
  G("צעד אחד קדימה", "One-ahead", ["עיקרון שבו כל ניבוי נכתב אחרי שהתשובה הקודמת כבר נודעה.", "A principle in which each prediction is written after the previous answer is known."]),
  G("קלוז-אפ", "Close-up", ["קסם שמבוצע במרחק נגיעה מהצופים.", "Magic performed within touching distance."]),
  G("קלף מפתח", "Key card", ["קלף ידוע שמסמן את מקומו של קלף לא ידוע.", "A known card marking the place of an unknown one."]),
  G("קריאה קרה", "Cold reading", ["יצירת רושם של ידיעה על אדם בלי מידע מוקדם.", "Giving the impression of knowing about a person without prior information."]),
  G("רגע ההרפיה", "Off-beat", ["הרגע שבו הקשב של הקהל צונח.", "The moment the audience's attention drops."]),
  G("רוטינה", "Routine", ["רצף מתוכנן של שלבים או אפקטים.", "A planned sequence of phases or effects."]),
  G("שחזור", "Restoration", ["החזרת חפץ הרוס לשלמותו.", "Making a destroyed object whole."]),
  G("שיטה", "Method", ["האמצעי הסודי שיוצר את האפקט.", "The secret means that produces the effect."]),
  G("שליטה", "Control", ["העברת קלף למקום ידוע בסתר.", "Secretly moving a card to a known position."]),
  G("תנאי מבחן", "Test conditions", ["תנאים שנראים כמונעים כל רמאות.", "Conditions that appear to rule out trickery."]),
  G("טרנספוזיציה", "Transposition", ["שני חפצים שמחליפים מקומות.", "Two objects changing places."]),
  G("עובד מעצמו", "Self-working", ["קסם שאינו דורש להטוט ידיים.", "A trick needing no sleight of hand."]),
  G("תיאוריית מושלם מדי", "Too-perfect theory", ["הרעיון שקסם בלי שום הסבר אפשרי מוביל את הקהל לשיטה האמיתית.", "The idea that a trick with no possible explanation leads the audience to the true method."])
];

/* Daily challenges */
MA.daily = [
  ["בצע את ההפלה הצרפתית עשרים פעם מול מצלמה.", "Do the French drop twenty times on camera."],
  ["למד את כפיית החיתוך הצולב והטעה אדם אחד.", "Learn the cross-cut force and fool one person."],
  ["החזק מטבע בהסתרה קלאסית במשך שעה שלמה.", "Hold a coin in classic palm for a whole hour."],
  ["כתוב טקסט של שישה משפטים לקסם שאתה יודע.", "Write a six-sentence script for a trick you know."],
  ["בצע את הגומייה הקופצת בפני שלושה אנשים שונים.", "Perform the jumping rubber band for three different people."],
  ["חמישים הרמות כפולות, לאט.", "Fifty double lifts, slowly."],
  ["למד בעל פה את שלושה-עשר הערכים של סי סטבינס.", "Memorise the thirteen Si Stebbins values."],
  ["צפה בסרטון מהתיאטרון, וכתוב שלושה דברים שהידיים עושות.", "Watch a clip in the theatre and write three things the hands do."],
  ["בצע את קסם 21 הקלפים בלי לספור בקול.", "Perform the 21 card trick without counting aloud."],
  ["תרגל שתיקה של שלוש שניות אחרי שיא.", "Practise a three-second silence after a climax."]
];
})();
