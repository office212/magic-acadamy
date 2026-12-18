/* Academy data, part 5: the full mentalism course (new lessons and modules),
   one-sentence secrets for every trick, and verified demonstration videos. */
(() => {
const L = (id, fac, lvl, min, kind, t, sum, o) => MA.lessons.push(Object.assign({ id, fac, lvl, min, kind, t, sum }, o));

/* ───────── Professional mentalism: the rest of the course ───────── */
L("q0", "mental2", 1, 10, "t", ["מפת הקורס: מנטליסט ב-16 שבועות", "Course map: a mentalist in sixteen weeks"],
  ["איך ללמוד את הפקולטה הזאת לפי הסדר, מה לתרגל בכל שבוע, ומתי להופיע בפעם הראשונה.", "How to study this faculty in order, what to practise each week, and when to perform for the first time."], {
  steps: [
    ["מנטליזם נשען על חמש יכולות, והקורס בנוי לפיהן: להשיג מידע בסתר, לכפות בחירה, לקרוא אדם, להדגים השפעה, ולהציג. כל מודול מלמד אחת מהן.", "Mentalism rests on five abilities, and the course follows them: obtaining information secretly, forcing a choice, reading a person, demonstrating influence, and presenting. Each module teaches one."],
    ["שבועות 1 עד 4, מודול 1: קריעת המרכז, החלפת פתק, שכפול ציור, וגילוי שם. תרגל קריעת מרכז אחת ביום על אדם אמיתי. בסוף החודש אתה מסוגל לגלות מילה שמישהו כתב.", "Weeks 1 to 4, module 1: the centre tear, the billet switch, drawing duplication, and the name revelation. Do one centre tear a day on a real person. By month's end you can reveal a word someone wrote."],
    ["שבועות 5 עד 8, מודול 2: מוצאים מרובים, PATEO ומטריצה, כותב הציפורן, חיבור המספרים, והניבוי החתום. בסוף החודש יש לך שלושה ניבויים שתמיד נכונים.", "Weeks 5 to 8, module 2: multiple outs, PATEO and the matrix, the nail writer, add-a-number, and the sealed prediction. By month's end you own three predictions that are always right."],
    ["שבועות 9 עד 12, מודול 3: קריאת שרירים, באיזו יד, אנגרמה מתקדמת, וקריאה כבידור. זה החודש של אנשים: תרגל על כל מי שמסכים.", "Weeks 9 to 12, module 3: contact mind reading, which hand, the progressive anagram, and readings as entertainment. This is the month of people: practise on anyone willing."],
    ["שבועות 13 עד 14, מודול 4: הדגמות סוגסטיה, מטוטלת, כיסוי עיניים וכיפוף מתכת. אלה קטעי הפתיחה והאמצע של מופע.", "Weeks 13 to 14, module 4: suggestion demonstrations, the pendulum, the blindfold and metal bending. These are the opening and middle pieces of a show."],
    ["שבועות 15 עד 16, מודול 5: מבחן הספר, פסיכומטריה, קוד לשניים, ובניית המופע. הופעת סיום: עשרים דקות בפני עשרה אנשים.", "Weeks 15 to 16, module 5: the book test, psychometry, the two-person code, and building the act. Final performance: twenty minutes before ten people."],
    ["כלל הקורס: לא עוברים למודול הבא לפני שביצעת כל קטע מהמודול הנוכחי חמש פעמים על אנשים אמיתיים. קריאה אינה לימוד. ביצוע הוא לימוד.", "The rule of the course: do not move to the next module until you have performed each piece of the current one five times on real people. Reading is not learning. Performing is."]
  ],
  tips: [["ספרי החובה לצד הקורס: 13 Steps to Mentalism של קורינדה ו-Practical Mental Effects של אנמן. הקורס הזה הוא המפה, והם השטח.", "The essential books alongside the course: Corinda's 13 Steps to Mentalism and Annemann's Practical Mental Effects. This course is the map and they are the territory."]],
  drill: ["קבע ביומן שש-עשרה משבצות שבועיות, וכתוב בכל אחת את הקטע שתבצע על אדם אמיתי.", "Put sixteen weekly slots in your diary and write in each the piece you will perform on a real person."]
});
L("q1", "mental2", 3, 16, "s", ["לגלות שם שמישהו חושב עליו: הרוטינה המלאה", "Revealing a thought-of name: the complete routine"],
  ["האפקט המבוקש ביותר במנטליזם. הצופה חושב על אדם קרוב, ואתה אומר את שמו אות אחר אות.", "The most requested effect in mentalism. The spectator thinks of someone close, and you speak the name letter by letter."], {
  idemo: "centertear",
  fx: ["\"חשוב על מישהו שחשוב לך, שאין לי שום דרך להכיר.\" אתה מתאר את האדם, מגלה את האות הראשונה, ואז אומר את השם המלא.", "\"Think of someone who matters to you, whom I could not possibly know.\" You describe the person, reveal the first letter, and then speak the full name."],
  need: ["פתק מרובע עם עיגול במרכז, עט, ושליטה בקריעת המרכז.", "A square slip with a circle at its centre, a pen, and command of the centre tear."],
  steps: [
    ["ההצדקה לכתיבה היא לב הרוטינה. אמור: \"אנשים מחליפים מחשבה באמצע בלי לשים לב. כדי שתינעל על אדם אחד, כתוב את השם שלו כאן, בשבילך. אני מסתובב.\" הכתיבה נתפסת כעזרה לריכוז ולא כחלק מהשיטה.", "The justification for writing is the heart of the routine. Say: \"people change the thought midway without noticing. To lock on one person, write the name here, for yourself. I will turn away.\" The writing is taken as an aid to focus, not as part of the method."],
    ["בצע קריעת מרכז מלאה, כמו בשיעור הראשון של המודול. החתיכות לכוס או למאפרה. חתיכת המרכז אצלך.", "Do a full centre tear, as in the module's first lesson. The pieces go into a glass or ashtray. The centre piece is with you."],
    ["קרא את השם ברגע של הסחה: בזמן שאתה מביא כיסא, או כשהצופה שורף את החתיכות. נניח שכתוב \"מיכל\".", "Read the name in a moment of misdirection: while fetching a chair, or as the spectator burns the pieces. Say it reads \"Michal\"."],
    ["אל תאמר את השם. התחל מהאדם: \"אני מקבל אישה, לא גבר. מישהי קרובה, לא מהעבודה.\" את זה אתה מסיק מהשם ומהתגובות, וכל פגיעה בונה אמון.", "Do not say the name. Begin with the person: \"I get a woman, not a man. Someone close, not from work.\" You infer this from the name and the reactions, and every hit builds trust."],
    ["עבור לצליל: \"השם לא ארוך. שתי הברות. יש בו צליל רך בהתחלה... מ'?\" חכה לאישור. האות הראשונה היא הרגע החזק ביותר ברוטינה.", "Move to sound: \"the name is not long. Two syllables. A soft sound at the start... M?\" Wait for confirmation. The first letter is the strongest moment of the routine."],
    ["כתוב את השם על בלוק גדול, בלי להראות. בקש מהצופה לומר את השם בקול בפעם הראשונה. סובב את הבלוק.", "Write the name on a large pad, unseen. Ask the spectator to say the name aloud for the first time. Turn the pad around."],
    ["שיא שני: לפני המופע, או בעזרת צעד-אחד-קדימה, השג גם פרט נוסף, כמו הקשר ביניהם. \"והיא אחותך.\" פרט שלא נכתב בשום מקום הוא מה שהקהל יזכור.", "A second climax: before the show, or by one-ahead, obtain one more detail, such as their relationship. \"And she is your sister.\" A detail never written anywhere is what the audience will remember."]
  ],
  why: ["הקהל זוכר \"הוא רק חשב על שם\". הכתיבה נשכחת כי היא הוצגה כהכנה, נהרסה מול העיניים, ובינה לבין הגילוי עברו כמה דקות של תיאור האדם. הגילוי המדורג גורם לזה להיראות כמו קליטה, ולא כמו ידיעה.", "The audience remembers \"he merely thought of a name\". The writing is forgotten because it was framed as preparation, destroyed in plain view, and separated from the reveal by minutes of describing the person. The gradual reveal makes it look like reception rather than knowledge."],
  script: ["\"אל תגיד לי כלום. לא את השם, לא מי זה. רק תראה את הפנים שלו. עכשיו תשמע מישהו קורא לו מרחוק. כן. ככה. אני שומע את זה.\"", "\"Tell me nothing. Not the name, not who it is. Just see the face. Now hear someone calling them from far away. Yes. Like that. I can hear it.\""],
  outs: ["אם לא הצלחת לקרוא את הפתק, עבור לגילוי חלקי בעזרת שאלות שנשמעות כהצהרות: \"יש בשם אות א'... לא? אז זה שם קצר.\" ואז בקש שיכתוב את האות הראשונה באוויר, וקרא את תנועת היד. מוצא אחרון: \"היום אני מקבל את האדם ולא את השם\", ותאר אותו.", "If you failed to read the slip, move to a partial reveal with questions that sound like statements: \"there is an A in the name... no? Then it is a short name.\" Then ask them to trace the first letter in the air and read the hand. Last out: \"today I am getting the person, not the name\", and describe them."],
  tips: [["בחר מתנדב שחושב על אדם חי וקרוב. אל תבקש שם של מי שנפטר, ואל תציג את עצמך כמי שמתקשר עם מתים.", "Choose a volunteer thinking of a living, close person. Do not ask for the name of someone who has died, and never present yourself as contacting the dead."],
         ["בלי אש ובלי קריעה: אפשר להשיג את השם גם במעטפת החלון או בהחלפת פתק. הרוטינה זהה מרגע שהשם אצלך.", "Without fire or tearing: the name can also be obtained with the window envelope or the billet switch. The routine is the same once you have the name."]],
  err: [["לומר את השם מיד אחרי הקריעה. זה מחבר בין הכתיבה לגילוי. תן לשלוש דקות לעבור.", "Saying the name right after the tear. That links the writing to the reveal. Let three minutes pass."]],
  drill: ["בצע את הרוטינה המלאה על חמישה אנשים השבוע. אחרי כל אחד רשום: מה אמרת לפני הגילוי, ואיזה משפט קיבל את התגובה החזקה ביותר.", "Perform the full routine on five people this week. After each, note what you said before the reveal and which line drew the strongest reaction."]
});
L("q2", "mental2", 3, 14, "s", ["אנגרמה מתקדמת: לגלות מזל בלי שום אביזר", "The progressive anagram: revealing a star sign with no props"],
  ["אתה אומר אותיות, והצופה רק מהנהן. בתוך שלוש-ארבע אותיות אתה יודע את המילה שהוא חושב עליה מתוך רשימה סגורה.", "You name letters and the spectator only nods. Within three or four letters you know the word they are thinking of from a closed list."], {
  fx: ["\"תתרכז במזל שלך. יש בו י'... ואני רואה א'...\" אחרי כמה אותיות אתה אומר: \"אתה מזל דגים.\"", "\"Concentrate on your star sign. There is an I in it... and I see an R...\" After a few letters you say: \"you are a Pisces.\""],
  need: ["עץ אותיות שמשננים מראש. שום אביזר.", "A letter tree memorised in advance. No props."],
  steps: [
    ["העיקרון: לרשימה סגורה של מילים בונים סדר אותיות כך שכל \"לא\" מצמצם את הרשימה למילה אחת או שתיים. כל עוד הצופה אומר \"כן\", אתה נראה צודק. ה\"לא\" הראשון מגלה לך את התשובה.", "The principle: for a closed list of words you build an order of letters so that every \"no\" narrows the list to one or two words. While the spectator says \"yes\" you appear to be right. The first \"no\" tells you the answer."],
    ["העץ בעברית, לשנים-עשר המזלות. אמור: \"יש י'.\" אם לא: המזל הוא טלה, שור, סרטן, בתולה, עקרב או קשת. אם כן: המשך ל-א'.", "The tree for the twelve signs in English. Say: \"there is an I.\" If no: Taurus, Cancer or Leo. Then say \"A\": no means Leo. Yes: say \"C\": no means Taurus, yes means Cancer."],
    ["אחרי \"יש י'\" ו\"כן\": אמור \"א'\". אם לא: גדי, דלי או דגים. שאל \"ג'\": לא פירושו דלי. כן: שאל \"ם' סופית\": לא פירושו גדי, כן פירושו דגים.", "After yes on I: say \"R\". No leaves Gemini or Pisces: say \"C\", no means Gemini, yes means Pisces."],
    ["אחרי \"כן\" על א': אמור \"ם' סופית\". לא פירושו אריה. כן: אמור \"ו'\". לא פירושו מאזניים, כן פירושו תאומים.", "Yes on R: say \"A\". No leaves Virgo or Scorpio: say \"C\" again, no means Virgo, yes means Scorpio."],
    ["הענף של \"אין י'\": אמור \"ר'\". לא: טלה, בתולה או קשת. שאל \"ה'\": לא פירושו קשת. כן: שאל \"ב'\": לא פירושו טלה, כן פירושו בתולה.", "Yes on A: say \"S\". No leaves Libra or Capricorn: say \"B\", no means Capricorn, yes means Libra."],
    ["אם יש ר': אמור \"ב'\". לא: שור או סרטן, ושאל \"ו'\": לא פירושו סרטן, כן פירושו שור. כן על ב': עקרב.", "Yes on S: say \"U\". No means Aries. Yes: say \"G\". No means Aquarius, yes means Sagittarius. The main line is six letters: I, R, A, S, U, G."],
    ["ההצגה: אל תשאל \"יש י'?\". הצהר: \"אני רואה י'.\" כשמגיע \"לא\", אל תיבהל: \"נכון, זה לא שם, זה מה שבלבל אותי\", ועבור לגילוי. \"לא\" אחד בתוך רצף של פגיעות נשכח מיד.", "The presentation: do not ask \"is there an I?\". State: \"I see an I.\" When the \"no\" comes, do not flinch: \"right, it is not there, that is what confused me\", and move to the reveal. One \"no\" in a run of hits is forgotten at once."]
  ],
  why: ["הצופה חווה רצף של אותיות נכונות וטעות קטנה אחת. הוא אינו יודע שהטעות היא הרגע שבו קיבלת את כל המידע. אותו עיקרון עובד לכל רשימה סגורה: חודשים, צבעים, קלפי טארוט, שמות מדינות.", "The spectator experiences a run of correct letters and one small miss. They do not know the miss is the moment you received all the information. The same principle works for any closed list: months, colours, tarot cards, country names."],
  tips: [["בנה עץ משלך לרשימות אחרות: בכל שלב בחר אות שנמצאת בכל המילים שנותרו חוץ מאחת.", "Build your own tree for other lists: at each step pick a letter found in every remaining word but one."],
         ["תרגל במאמן האנגרמה שבמעבדה עד שהעץ יוצא בלי מחשבה.", "Drill with the anagram trainer in the lab until the tree comes without thought."]],
  err: [["להישמע כמו שאלון. הקצב הוא של אדם שמקשיב למשהו רחוק, לא של חוקר.", "Sounding like a questionnaire. The rhythm is of someone listening to something far off, not of an interrogator."]],
  drill: ["שנן את העץ, ואז בקש מעשרה אנשים לחשוב על המזל שלהם. המטרה: גילוי בתוך חמש אותיות לכל היותר.", "Memorise the tree, then ask ten people to think of their sign. The goal: a reveal within five letters at most."],
  lab: "lana"
});
L("q3", "mental2", 2, 13, "s", ["הדגמות סוגסטיה", "Suggestion demonstrations"],
  ["אצבעות שנמשכות זו לזו, יד שנעשית כבדה, ידיים שננעלות. קטעי הפתיחה שגורמים לקהל שלם להרגיש משהו בגוף שלו.", "Fingers drawn together, a hand grown heavy, hands that lock. The opening pieces that make a whole audience feel something in their own bodies."], {
  fx: ["כל הקהל משלב ידיים ומושיט שתי אצבעות. \"אל תזיזו אותן.\" האצבעות של כולם נסגרות מעצמן.", "The whole audience clasps hands and extends two fingers. \"Do not move them.\" Everyone's fingers close by themselves."],
  need: ["קהל. קול רגוע. שום אביזר.", "An audience. A calm voice. No props."],
  steps: [
    ["אצבעות מגנטיות: בקש מכולם לשלב ידיים בחוזקה, ולהושיט את שתי האצבעות המורות ישרות, במרחק שלושה סנטימטרים זו מזו. \"דמיינו מגנטים בקצות האצבעות.\"", "Magnetic fingers: ask everyone to clasp hands tightly and extend both index fingers straight, three centimetres apart. \"Imagine magnets at the fingertips.\""],
    ["האצבעות ייסגרו אצל כמעט כולם. הסיבה פיזית: בתנוחה הזו שרירי האצבעות מתעייפים ונסגרים באופן טבעי. הדמיון רק מאיץ את זה.", "The fingers will close for nearly everyone. The cause is physical: in this position the finger muscles tire and close naturally. Imagination only speeds it."],
    ["יד כבדה ויד קלה: כולם מושיטים שתי ידיים קדימה בעיניים עצומות. \"על יד ימין מונח ספר עבה. אל יד שמאל קשור בלון הליום.\" אחרי חצי דקה של תיאור, בקש לפקוח עיניים.", "Heavy hand and light hand: everyone holds both arms out with eyes closed. \"A thick book rests on the right hand. A helium balloon is tied to the left.\" After half a minute of description, ask them to open their eyes."],
    ["אצל רוב האנשים יד אחת ירדה והשנייה עלתה. מי שהפער אצלו גדול במיוחד הוא מתנדב טוב לשאר המופע: הוא מגיב לדמיון ומשתף פעולה.", "For most people one hand has sunk and the other risen. Whoever shows the largest gap is a good volunteer for the rest of the show: they respond to imagination and cooperate."],
    ["נעילת ידיים: מתנדב משלב אצבעות, מיישר מרפקים ומפנה את כפות הידיים החוצה. \"לחץ חזק. חזק יותר. עכשיו הן דבוקות. נסה להפריד, ותגלה שאתה לא יכול.\"", "The hand lock: a volunteer interlaces fingers, straightens the elbows and turns the palms outward. \"Squeeze hard. Harder. Now they are stuck. Try to pull apart and you will find you cannot.\""],
    ["גם כאן יש בסיס פיזי: כשהמפרקים נעולים והאצבעות לחוצות, קשה באמת להפריד מיד. ההוראה \"נסה ותגלה שאינך יכול\" גורמת לו ללחוץ ולמשוך בו-זמנית.", "Here too there is a physical basis: with joints locked and fingers squeezed it truly is hard to separate at once. The instruction \"try and find you cannot\" makes them squeeze and pull at the same time."],
    ["שחרר תמיד בבירור: \"בספירה שלי, שלוש, שתיים, אחת, הידיים חופשיות ורגועות.\" אל תשאיר אף אחד באמצע.", "Always release clearly: \"on my count, three, two, one, the hands are free and relaxed.\" Leave no one mid-way."]
  ],
  why: ["כל הדגמה מתחילה באפקט פיזי אמיתי שהצופה אינו מכיר, ומייחסת אותו למילים שלך. אחרי שהגוף שלו \"ציית\" פעם אחת, הוא מוכן להאמין שגם מה שיבוא אחר כך אפשרי.", "Each demonstration starts from a real physical effect the spectator does not know, and attributes it to your words. Once their body has \"obeyed\" once, they are ready to believe that what follows is possible too."],
  script: ["\"זה לא היפנוזה ואף אחד לא מאבד שליטה. זה רק ניסוי קטן: כמה הדמיון שלכם חזק מהשרירים שלכם.\"", "\"This is not hypnosis and nobody loses control. It is just a small experiment: how much stronger your imagination is than your muscles.\""],
  tips: [["אלה הדגמות בידוריות. אל תציג אותן כטיפול, אל תבטיח שינוי, ואל תשתמש בהן על מי שאינו רוצה.", "These are entertainment demonstrations. Do not present them as therapy, promise no change, and never use them on anyone unwilling."],
         ["השתמש בהדגמות כדי לבחור מתנדבים: מי שמגיב חזק כאן יהיה שותף טוב לקטעים שדורשים שיתוף פעולה.", "Use the demonstrations to choose volunteers: whoever responds strongly here will be a good partner for pieces that need cooperation."]],
  err: [["לדבר מהר. סוגסטיה דורשת קצב איטי, קול נמוך והפסקות.", "Speaking fast. Suggestion needs a slow pace, a low voice and pauses."]],
  drill: ["בצע את האצבעות המגנטיות על חמישה אנשים בנפרד, ואז על קבוצה. שים לב איך הקבוצה מחזקת את התגובה.", "Do the magnetic fingers on five people separately, then on a group. Notice how the group strengthens the response."]
});
L("q4", "mental2", 2, 10, "s", ["המטוטלת", "The pendulum"],
  ["טבעת על חוט שזזה לפי המחשבה של מי שמחזיק אותה. התופעה האידאומוטורית בצורתה הנקייה ביותר.", "A ring on a thread that moves by the thought of whoever holds it. The ideomotor effect in its purest form."], {
  fx: ["צופה מחזיק מטוטלת בלי להזיז את היד. הוא רק חושב \"כן\", והמטוטלת מתחילה לנוע קדימה ואחורה. הוא חושב \"לא\", והיא עוברת לתנועה מצד לצד.", "A spectator holds a pendulum without moving the hand. They merely think \"yes\" and it starts to swing forward and back. They think \"no\" and it shifts to swinging side to side."],
  need: ["טבעת או מפתח על חוט באורך עשרים וחמישה סנטימטר.", "A ring or key on a thread twenty-five centimetres long."],
  steps: [
    ["הצופה אוחז בקצה החוט בין האגודל למורה, כשהמרפק נשען על השולחן והטבעת תלויה מעל נקודה.", "The spectator holds the end of the thread between thumb and index finger, elbow resting on the table and the ring hanging over a point."],
    ["\"אל תזיז את היד. רק דמיין את הטבעת נעה קדימה ואחורה, כמו ראש שמהנהן כן.\" תוך שניות היא מתחילה לנוע.", "\"Do not move your hand. Only imagine the ring moving forward and back, like a head nodding yes.\" Within seconds it begins to move."],
    ["המנגנון: המחשבה על תנועה יוצרת תנועות שריר זעירות שהצופה אינו חש, והחוט מגדיל אותן. המדען מישל-אז'ן שברל הוכיח זאת כבר ב-1833.", "The mechanism: the thought of motion produces tiny muscle movements the spectator cannot feel, and the thread amplifies them. The scientist Michel-Eugène Chevreul demonstrated this as early as 1833."],
    ["קבע קוד: קדימה ואחורה פירושו כן, מצד לצד פירושו לא. עכשיו המטוטלת \"עונה\" על שאלות שהצופה יודע את תשובתן.", "Set a code: forward and back means yes, side to side means no. The pendulum now \"answers\" questions the spectator knows the answer to."],
    ["גלאי שקר: הצופה בוחר קלף, מחזיר אותו לחפיסה, ומחזיק את המטוטלת. אתה מראה קלפים אחד אחד. \"חשוב לא על כל קלף.\" כשמגיע הקלף שלו, המטוטלת משנה כיוון מעצמה.", "Lie detector: the spectator picks a card, returns it, and holds the pendulum. You show cards one by one. \"Think no at every card.\" When their card arrives the pendulum changes direction by itself."],
    ["באיזו יד: מטבע מוסתר באחת משתי ידיים של צופה אחר. המחזיק במטוטלת, שראה איפה המטבע, מעביר אותה מעל שני האגרופים. היא תנוע מעל היד הנכונה.", "Which hand: a coin is hidden in one of another spectator's hands. The pendulum holder, who saw where the coin went, passes it over the two fists. It will swing above the right one."]
  ],
  why: ["הצופה משוכנע שהוא אינו מזיז את היד, וזה נכון מבחינת התחושה שלו. לכן התנועה נראית לו כאילו היא באה מבחוץ. אתה לא עושה דבר: הוא מדגים על עצמו.", "The spectator is convinced they are not moving the hand, and by their own sensation that is true. So the motion seems to come from outside. You do nothing: they demonstrate it on themselves."],
  tips: [["חוט ארוך יותר נותן תנועה גדולה ואיטית יותר. לבמה השתמש בשלושים וחמישה סנטימטר ובמשקולת כבדה.", "A longer thread gives a larger, slower swing. For the stage use thirty-five centimetres and a heavy weight."],
         ["הסבר את התופעה האידאומוטורית בסוף אם שואלים. האמת כאן מרשימה לא פחות מהמסתורין.", "Explain the ideomotor effect at the end if asked. Here the truth impresses no less than the mystery."]],
  err: [["לתת את המטוטלת לספקן עוין. הוא יקשיח את היד בכוונה. בחר את מי שהגיב טוב להדגמות הסוגסטיה.", "Handing the pendulum to a hostile sceptic. They will stiffen the hand on purpose. Choose someone who responded well to the suggestion demonstrations."]],
  drill: ["נסה על עצמך: האם אתה מצליח לא לגרום למטוטלת לזוז כשאתה חושב על תנועה? רוב האנשים אינם מצליחים.", "Try it on yourself: can you stop the pendulum from moving while thinking of motion? Most people cannot."]
});
L("q5", "mental2", 2, 11, "s", ["באיזו יד המטבע", "Which hand holds the coin"],
  ["הצופה מסתיר מטבע באחת מידיו מאחורי הגב. אתה יודע באיזו יד, שוב ושוב.", "The spectator hides a coin in one hand behind their back. You know which hand, again and again."], {
  fx: ["אתה מסתובב. הצופה מסתיר מטבע באגרוף אחד ומושיט את שניהם. אתה מצביע על היד הנכונה. חמש פעמים ברצף.", "You turn away. The spectator hides a coin in one fist and holds out both. You point to the right hand. Five times in a row."],
  need: ["מטבע.", "A coin."],
  steps: [
    ["שיטת הדם: \"כדי שתתרכז ביד הנכונה, הצמד אותה למצח והחזק שם עשרים שניות, בזמן שאני מסתובב.\" אחר כך הוא מוריד את היד ומושיט שני אגרופים.", "The blood method: \"to concentrate on the right hand, hold it against your forehead for twenty seconds while I turn away.\" Then they lower the hand and hold out both fists."],
    ["היד שהייתה למעלה חיוורת יותר, והוורידים בגב שלה בולטים פחות, כי הדם ירד ממנה. מבט אחד משווה בין שתי הידיים.", "The hand that was raised is paler and the veins on its back stand out less, because blood drained from it. One glance compares the two hands."],
    ["שיטת האף: כשהצופה מושיט שני אגרופים בלי הכנה, האף וסנטר שלו נוטים מעט לעבר היד שמחזיקה. רוב האנשים מפנים את הגוף אל מה שהם מסתירים.", "The nose method: when a spectator holds out two fists with no preparation, their nose and chin tilt slightly toward the holding hand. Most people turn their body toward what they hide."],
    ["שיטת המתח: היד שמחזיקה מטבע סגורה חזק יותר, ולעתים מוחזקת מעט גבוה יותר או קרוב יותר לגוף. היד הריקה רפויה.", "The tension method: the hand holding the coin is clenched tighter, and is often held slightly higher or nearer the body. The empty hand is slack."],
    ["שיטת השאלה: אמור \"אני אשאל, ואתה תענה לא על הכול. היא ביד ימין?\" בזמן התשובה, העיניים של רוב האנשים קופצות לרגע אל היד האמיתית.", "The question method: say \"I will ask and you answer no to everything. Is it in the right hand?\" During the answer most people's eyes flick for an instant to the true hand."],
    ["שלב שיטות: סיבוב ראשון בשיטת הדם, שהיא כמעט ודאית. בסיבובים הבאים קרא סימנים, וכשאינך בטוח חזור לשיטת הדם. כך הרצף נשמר והשיטה משתנה.", "Combine methods: the first round by the blood method, which is nearly certain. In later rounds read the tells, and when unsure return to the blood method. The run holds and the method keeps changing."]
  ],
  why: ["הקהל רואה חמישים אחוזים של מזל שחוזרים חמש פעמים, כלומר סיכוי של אחד לשלושים ושתיים. הוא אינו יודע שלפחות בחלק מהסיבובים הייתה לך ודאות.", "The audience sees fifty percent luck repeated five times, odds of one in thirty-two. It does not know that in at least some rounds you had certainty."],
  outs: ["טעית? \"מצוין. עכשיו אני יודע איך אתה משקר.\" והמשך. טעות אחת באמצע הופכת את הקטע לדו-קרב, וזה טוב לו.", "Wrong? \"Excellent. Now I know how you lie.\" And continue. One miss midway turns the piece into a duel, which suits it."],
  tips: [["שיטת הדם דורשת אור סביר וידיים חשופות. בדוק מראש.", "The blood method needs reasonable light and bare hands. Check beforehand."]],
  err: [["לבהות בידיים. מבט קצר, ואז הסתכל בעיניים שלו בזמן שאתה \"מחליט\".", "Staring at the hands. A brief look, then watch their eyes while you \"decide\"."]],
  drill: ["שחק עשרים סיבובים עם חבר בלי שיטת הדם, ורשום את אחוז ההצלחה. מעל שבעים אחוזים פירושו שאתה קורא סימנים.", "Play twenty rounds with a friend without the blood method and log your success rate. Above seventy percent means you are reading tells."]
});
L("q6", "mental2", 2, 12, "s", ["פסיכומטריה", "Psychometry"],
  ["חמישה חפצים אישיים במעטפות אטומות. אתה \"קורא\" כל חפץ ומחזיר אותו לבעליו. הרוטינה של אנמן.", "Five personal objects in opaque envelopes. You \"read\" each object and return it to its owner. Annemann's routine."], {
  fx: ["חמישה צופים שמים כל אחד חפץ קטן במעטפה וסוגרים. המעטפות מעורבבות. אתה פותח אחת, מחזיק את החפץ, מתאר את בעליו והולך ישר אליו.", "Five spectators each seal a small object in an envelope. The envelopes are mixed. You open one, hold the object, describe its owner and walk straight to them."],
  need: ["חמש מעטפות אטומות שסומנו מראש בסימן סודי.", "Five opaque envelopes secretly marked in advance."],
  steps: [
    ["סמן את המעטפות מ-1 עד 5 בסימן שרק אתה מזהה: נקודת עיפרון זעירה בפינה אחרת של הדש, או חריץ ציפורן במקום אחר בשוליים.", "Mark the envelopes 1 to 5 with a sign only you can read: a tiny pencil dot in a different corner of the flap, or a nail nick at a different place on the edge."],
    ["חלק את המעטפות לפי הסדר, משמאל לימין, וזכור מי קיבל איזה מספר. צופה ראשון משמאל קיבל את מעטפה 1.", "Hand out the envelopes in order, left to right, and remember who received which number. The first spectator on the left has envelope 1."],
    ["הסתובב בזמן שכל אחד מכניס חפץ אישי קטן וסוגר. צופה שישי אוסף ומערבב את המעטפות.", "Turn away while each puts in a small personal object and seals it. A sixth spectator collects and mixes the envelopes."],
    ["קח מעטפה, והצץ בסימן בזמן שאתה פותח אותה. אתה יודע עכשיו של מי החפץ, עוד לפני שראית אותו.", "Take an envelope and glimpse the mark as you open it. You now know whose object it is, before even seeing it."],
    ["אל תלך אליו מיד. החזק את החפץ, ותאר את בעליו בעזרת מה שאתה רואה עליו ממרחק: \"מישהו מסודר, שאוהב שהדברים במקום. יש כאן גם משהו ספורטיבי.\"", "Do not go to them at once. Hold the object and describe its owner from what you can see of them at a distance: \"someone orderly, who likes things in place. There is something sporty here too.\""],
    ["לך לאורך השורה לאט, עצור ליד שניים, ואז החזר את החפץ לאדם הנכון. חזור על כך עם שאר המעטפות, ובאחרונה תאר את הבעלים לפני שפתחת אותה.", "Walk the row slowly, pause by two people, then return the object to the right person. Repeat with the rest, and for the last one describe the owner before opening it."]
  ],
  why: ["הקהל חושב שהמידע מגיע מהחפץ. בפועל החפץ אינו משנה: המעטפה אמרה לך מי הבעלים, והתיאור נבנה מהתבוננות באדם עצמו.", "The audience thinks the information comes from the object. In fact the object is irrelevant: the envelope told you the owner, and the description is built from observing the person."],
  script: ["\"חפצים סופגים את מי שמחזיק אותם. לא באמת, כמובן. אבל בואו נעמיד פנים לרגע שכן, ונראה מה יוצא.\"", "\"Objects absorb whoever carries them. Not really, of course. But let us pretend for a moment that they do, and see what comes out.\""],
  tips: [["זה קטע של קריאה קרה מוגנת: גם אם התיאור כללי, הסוף תמיד מדויק, כי אתה מחזיר את החפץ לאדם הנכון.", "This is protected cold reading: even if the description is general the ending is always exact, because you return the object to the right person."]],
  err: [["סימנים בולטים מדי. הסימן צריך להיות כזה שגם מי שמחפש אותו לא ימצא.", "Marks too visible. The mark should be one that even someone looking for it would not find."]],
  drill: ["הכן חמש מעטפות מסומנות, ותרגל לזהות כל אחת בתוך שנייה תוך כדי פתיחה.", "Prepare five marked envelopes and drill identifying each within a second while opening it."]
});
L("q7", "mental2", 2, 11, "s", ["ליל הבנק", "Bank Night"],
  ["חמש מעטפות, שטר אחד. ארבעה צופים בוחרים ראשונים, ואתה נשאר עם מה שנשאר. השטר תמיד אצלך.", "Five envelopes, one banknote. Four spectators choose first and you keep what is left. The note is always yours."], {
  fx: ["\"באחת המעטפות יש מאה שקלים. בחרו. מה שתבחרו שלכם.\" ארבעה צופים בוחרים ופותחים: נייר ריק. אתה פותח את האחרונה ומוציא את השטר.", "\"One of these envelopes holds a hundred. Choose. What you pick is yours.\" Four spectators choose and open: blank paper. You open the last and take out the note."],
  need: ["חמש מעטפות זהות, חמישה פתקי \"תודה שהשתתפת\", ושטר מקופל לשמינית.", "Five identical envelopes, five \"thanks for playing\" slips, and a banknote folded into eighths."],
  steps: [
    ["בכל חמש המעטפות יש פתק בלבד. אין שטר באף אחת. השטר המקופל מוסתר בהסתרת אצבעות ביד ימין, או מאחורי המעטפות כשאתה מחזיק אותן.", "All five envelopes contain only a slip. There is no note in any. The folded note is hidden in right finger palm, or behind the envelopes as you hold them."],
    ["ערבב את המעטפות בגלוי, תן לצופה לערבב גם, ופרוס אותן. ארבעה צופים בוחרים בחופשיות מוחלטת, ויכולים להחליף ביניהם.", "Mix the envelopes openly, let a spectator mix them too, and fan them. Four spectators choose with complete freedom, and may swap among themselves."],
    ["תן להם הזדמנות אחרונה להחליף איתך. זה מחזק את ההגינות, ואינו משנה דבר.", "Give them a last chance to swap with you. It strengthens the fairness and changes nothing."],
    ["הם פותחים אחד אחד. כל אכזבה בונה מתח.", "They open one by one. Each disappointment builds tension."],
    ["קרע את קצה המעטפה שלך. האצבעות נכנסות פנימה עם השטר המוסתר, ומוציאות אותו יחד עם הפתק, כשהפתק מוסתר מאחוריו.", "Tear the end off your envelope. The fingers go inside with the hidden note and bring it out together with the slip, the slip concealed behind it."],
    ["פתח את השטר לאט. קמט את המעטפה עם הפתק והכנס לכיס.", "Unfold the note slowly. Crumple the envelope with the slip and pocket it."]
  ],
  why: ["הקהל מחפש את הטריק בבחירה: איך ידעת מה הם יבחרו. אין שם טריק, כי הבחירה באמת חופשית. הטריק קורה שנייה אחת, אחרי שכולם כבר הפסיקו לבדוק.", "The audience looks for the trick in the choosing: how did you know what they would pick. There is no trick there, because the choice truly is free. The trick takes one second, after everyone has stopped checking."],
  script: ["\"אני מפסיד כסף בקטע הזה בערך פעם בחודש. אז תבחרו טוב.\"", "\"I lose money on this piece about once a month. So choose well.\""],
  tips: [["אפשר לטעון את השטר גם מאגודל קסמים. הטעינה נקייה יותר, והיד נראית ריקה לפני ואחרי.", "The note can also be loaded from a thumb tip. The load is cleaner and the hand looks empty before and after."],
         ["תן פרס ניחומים קטן לארבעת הצופים. הם שיחקו על כסף והפסידו, ואתה רוצה שיאהבו אותך.", "Give the four spectators a small consolation prize. They played for money and lost, and you want them to like you."]],
  err: [["להציג זאת כהימור אמיתי על הכסף שלהם. זה משחק שאתה מממן.", "Presenting it as a real bet with their money. This is a game you finance."]],
  drill: ["תרגל את הוצאת השטר מהמעטפה חמישים פעם מול מראה, עד שהיא נראית כמו שליפה רגילה.", "Drill bringing the note out of the envelope fifty times before a mirror, until it looks like an ordinary removal."]
});
L("q8", "mental2", 2, 11, "s", ["חיבור המספרים", "The add-a-number prediction"],
  ["שלושה צופים כותבים מספרים, רביעי מחבר. הסכום כבר נמצא במעטפה חתומה.", "Three spectators write numbers and a fourth adds them. The total is already in a sealed envelope."], {
  fx: ["מעטפה חתומה מונחת על השולחן מתחילת הערב. שלושה צופים כותבים מספרים תלת-ספרתיים על פנקס. צופה רביעי מחבר: 1,482. במעטפה: 1,482.", "A sealed envelope has been on the table since the start. Three spectators write three-digit numbers on a pad. A fourth adds them: 1,482. In the envelope: 1,482."],
  need: ["פנקס קטן עם כריכה זהה משני הצדדים, עט, ומעטפה עם ניבוי.", "A small pad with identical covers on both sides, a pen, and an envelope with the prediction."],
  steps: [
    ["הכנה: בעמוד הראשון מצד אחד של הפנקס, כתוב בעצמך שלושה מספרים תלת-ספרתיים בשלושה כתבי יד שונים. חבר אותם, וכתוב את הסכום בניבוי.", "Preparation: on the first page from one side of the pad, write three three-digit numbers yourself in three different handwritings. Add them and write the total in the prediction."],
    ["בהופעה, פתח את הפנקס מהצד השני, הריק. שלושה צופים רחוקים זה מזה כותבים כל אחד מספר תלת-ספרתי, זה מתחת לזה.", "In performance, open the pad from the other, blank side. Three spectators far apart each write a three-digit number, one below another."],
    ["סגור את הפנקס ולך אל צופה רביעי, שיושב רחוק משלושת הראשונים. בדרך, הפוך את הפנקס ביד.", "Close the pad and walk to a fourth spectator seated far from the first three. On the way, turn the pad over in your hand."],
    ["פתח אותו מהצד המוכן, והגש לו עם העט: \"חבר בבקשה את שלושת המספרים.\" הוא מחבר את המספרים שלך.", "Open it at the prepared side and hand it over with the pen: \"please add the three numbers.\" They add your numbers."],
    ["בקש ממנו לומר את הסכום בקול, וקח בחזרה את הפנקס. שלושת הכותבים אינם רואים את הדף, והמחבר לא ראה את המספרים המקוריים.", "Ask them to call out the total, and take the pad back. The three writers cannot see the page, and the adder never saw the original numbers."],
    ["בקש מצופה חמישי לפתוח את המעטפה ולקרוא את הניבוי.", "Ask a fifth spectator to open the envelope and read the prediction."]
  ],
  why: ["לכל צופה יש רק חלק מהתמונה: הכותבים יודעים שכתבו מספר חופשי, והמחבר יודע שחיבר נכון. אף אחד מהם אינו יכול לדעת שהמספרים הוחלפו בדרך.", "Each spectator holds only part of the picture: the writers know they wrote a free number, and the adder knows the sum was right. None of them can know the numbers were switched on the way."],
  tips: [["הסכום הכפוי יכול להוביל לקטע הבא: לעמוד ומילה בספר, לתאריך, או למספר שנכתב מראש על גב החולצה שלך.", "The forced total can lead into the next piece: to a page and word in a book, a date, or a number written beforehand on the back of your shirt."],
         ["היפוך הפנקס נעשה תוך כדי הליכה, כשהיד יורדת לצד הגוף. אף אחד אינו מסתכל על פנקס סגור.", "The pad is turned over while walking, as the hand drops to your side. Nobody watches a closed pad."]],
  err: [["לתת לאחד הכותבים לחבר. הוא יזהה שהמספר שלו נעלם.", "Letting one of the writers do the adding. They will notice their number is gone."]],
  drill: ["תרגל את ההליכה עם היפוך הפנקס עשרים פעם, כולל המשפט שאתה אומר תוך כדי.", "Rehearse the walk with the pad turnover twenty times, including the line you say as you go."]
});
L("q9", "mental2", 3, 12, "s", ["הניבוי החתום", "The sealed prediction"],
  ["מעטפה שנמסרה למארגן שבוע לפני האירוע, ובתוכה מה שיקרה באירוע. העקרונות שמאחורי ניבויי הכותרות.", "An envelope handed to the organiser a week before the event, holding what will happen at the event. The principles behind headline predictions."], {
  fx: ["שבוע לפני המופע המארגן מקבל מעטפה חתומה ושומר עליה. במופע הוא פותח אותה: בפנים כתובות המילה, המספר והשם שהקהל בחר באותו ערב.", "A week before the show the organiser receives a sealed envelope and guards it. At the show they open it: inside are the word, number and name the audience chose that evening."],
  need: ["שתי מעטפות זהות, או מעטפות מקוננות. תלוי בשיטה.", "Two identical envelopes, or nested envelopes. It depends on the method."],
  steps: [
    ["יש שלוש משפחות של שיטות, וכל מנטליסט בוחר לפי התנאים. הראשונה: כפייה. מה שהקהל \"בוחר\" נקבע מראש, בעזרת מטריצה, חיבור מספרים או PATEO, ולכן הניבוי אמיתי ונכתב באמת שבוע קודם.", "There are three families of method, and each mentalist chooses by conditions. The first: forcing. What the audience \"chooses\" was fixed in advance, by a matrix, add-a-number or PATEO, so the prediction is genuine and truly written a week before."],
    ["השנייה: החלפה. המעטפה שהמארגן מחזיק מוחלפת במעטפה זהה אחרי שהבחירות נעשו. עוזר מאחורי הקלעים כותב את הניבוי בזמן המופע, והמעטפות מתחלפות כשאתה לוקח אותה \"כדי להראות לקהל\".", "The second: switching. The envelope the organiser holds is exchanged for an identical one after the choices are made. An assistant backstage writes the prediction during the show, and the envelopes change as you take it \"to show the audience\"."],
    ["השלישית: טעינה מאוחרת. המעטפה הגדולה באמת נחתמה שבוע קודם, אבל היא מכילה מעטפה קטנה יותר עם חריץ נסתר. הניבוי, שנכתב ברגע האחרון, מוחלק פנימה דרך החריץ כשאתה פותח את המעטפה החיצונית.", "The third: late loading. The large envelope truly was sealed a week before, yet it holds a smaller envelope with a hidden slit. The prediction, written at the last moment, is slid in through the slit as you open the outer envelope."],
    ["שיטה פשוטה למתחילים: כותב הציפורן. הניבוי כולו כתוב מראש חוץ מפרט אחד, כמו מספר, והפרט הזה מושלם כשאתה מוציא את הדף מהמעטפה.", "A simple method for beginners: the nail writer. The whole prediction is written beforehand except one detail, such as a number, and that detail is completed as you draw the sheet from the envelope."],
    ["שילוב: שני פרטים כפויים ופרט אחד חופשי שמושלם בכותב ציפורן. הקהל רואה שלושה ניבויים נכונים, ואינו יכול למצוא שיטה אחת שמסבירה את שלושתם.", "A combination: two forced details and one free detail completed by nail writer. The audience sees three correct predictions and can find no single method explaining all three."],
    ["ההצגה חשובה מהשיטה: תן למארגן לספר לקהל מתי קיבל את המעטפה ואיפה שמר אותה. העדות שלו היא ההוכחה.", "The presentation matters more than the method: let the organiser tell the audience when they received the envelope and where they kept it. Their testimony is the proof."]
  ],
  why: ["ניבוי הוא האפקט היחיד שבו ההוכחה מוחזקת בידי מישהו אחר מתחילת הערב. הקהל אינו שואל \"איך הוא ידע\" אלא \"מתי זה נכתב\", ועל השאלה הזאת עונה אדם שהוא סומך עליו.", "A prediction is the one effect where the proof is in someone else's hands from the start of the evening. The audience does not ask \"how did he know\" but \"when was it written\", and that question is answered by someone it trusts."],
  tips: [["התחל משיטת הכפייה. היא היחידה שבה אין שום דבר להסתיר במעטפה, ואפשר לתת אותה לבדיקה.", "Start with the forcing method. It is the only one with nothing to hide in the envelope, which can be handed out for inspection."]],
  err: [["ניבוי מדויק מדי של חדשות אמיתיות, שמוצג כיכולת אמיתית. אמור תמיד שזה מופע.", "Too exact a prediction of real news, presented as a real ability. Always say it is a show."]],
  drill: ["בנה ניבוי אחד בשיטת הכפייה, עם מטריצה שמובילה לשנת הלידה של המארח, ובצע אותו באירוע משפחתי.", "Build one prediction by the forcing method, with a matrix leading to the host's birth year, and perform it at a family event."]
});
L("q10", "mental2", 3, 13, "s", ["קוד לשניים", "The two-person code"],
  ["מופע הטלפתיה הקלאסי: שותף בעיניים מכוסות על הבמה מתאר חפצים שאתה מחזיק בקהל.", "The classic telepathy act: a blindfolded partner on stage describes objects you hold up in the audience."], {
  fx: ["אתה עובר בקהל ולוקח חפצים. השותפה שלך, בגבה לקהל, אומרת: \"שעון. מתכת. השעה ארבע ועשרים.\"", "You move through the audience taking objects. Your partner, back to the audience, says: \"a watch. Metal. The time is twenty past four.\""],
  need: ["שותף, ושבועות של חזרות משותפות.", "A partner, and weeks of joint rehearsal."],
  steps: [
    ["קוד מילולי: כל מילת פתיחה של שאלה מייצגת ספרה. דוגמה לקוד שבונים בעצמכם: \"מה\" 1, \"עכשיו\" 2, \"תגידי\" 3, \"בבקשה\" 4, \"מהר\" 5, \"נסי\" 6, \"טוב\" 7, \"אז\" 8, \"כן\" 9, \"ובכן\" 0.", "A verbal code: each opening word of a question stands for a digit. An example of a code you build yourselves: \"what\" 1, \"now\" 2, \"tell\" 3, \"please\" 4, \"quickly\" 5, \"try\" 6, \"good\" 7, \"so\" 8, \"yes\" 9, \"well\" 0."],
    ["רשימת חפצים: שננו יחד רשימה ממוספרת של שלושים החפצים הנפוצים בכיסים: 1 שעון, 2 טבעת, 3 מפתח, 4 טלפון, 5 משקפיים וכן הלאה. \"מה אני מחזיק?\" מתחיל ב\"מה\": שעון.", "An object list: memorise together a numbered list of the thirty commonest pocket objects: 1 watch, 2 ring, 3 key, 4 phone, 5 glasses and so on. \"What am I holding?\" begins with \"what\": a watch."],
    ["פרטים: שאלת המשך מקודדת חומר, צבע או ספרות. \"טוב, מהר, מה השעה?\" מעביר 7, 5 ו-1.", "Details: a follow-up question encodes material, colour or digits. \"Good, quickly, what time is it?\" sends 7, 5 and 1."],
    ["קוד שקט: בלי מילים בכלל. הסימנים הם משך השתיקה לפני השאלה, מספר הצעדים שאתה עושה, או הצד שבו אתה עומד ביחס לצופה. דורש שהשותף ישמע או יראה אותך.", "A silent code: no words at all. The signals are the length of silence before the question, the number of steps you take, or which side of the spectator you stand on. It needs the partner to hear or see you."],
    ["קוד זמן: שניכם סופרים בראש באותו קצב מרגע מוסכם. הרגע שבו אתה אומר \"מוכנה?\" מעביר מספר. זוגות מקצועיים מדייקים עד חצי שנייה.", "A time code: both count silently at the same pace from an agreed moment. The instant you say \"ready?\" sends a number. Professional pairs are accurate to half a second."],
    ["בנו את הקוד בהדרגה: שבוע ראשון עשרה חפצים, שבוע שני שלושים, שבוע שלישי צבעים וחומרים, שבוע רביעי מספרים. הופיעו רק כשהקוד אוטומטי.", "Build the code gradually: week one ten objects, week two thirty, week three colours and materials, week four numbers. Perform only when the code is automatic."]
  ],
  why: ["הקהל שומע שאלות רגילות. הוא אינו מעלה בדעתו שהמילים \"טוב\" ו\"עכשיו\" נושאות מידע, כי אלה מילים שכל אחד אומר בלי לחשוב.", "The audience hears ordinary questions. It never occurs to them that \"good\" and \"now\" carry information, because these are words everyone says without thinking."],
  tips: [["רובר-הודן הופיע כך עם בנו כבר ב-1846, והזוג פידינגטון שיגע את בריטניה ברדיו ב-1949. קראו על שניהם.", "Robert-Houdin performed this with his son as early as 1846, and the Piddingtons baffled Britain on the radio in 1949. Read about both."],
         ["שנו את הקוד מדי פעם, ואל תשתמשו בקוד שפורסם. קוד מוכר נשבר.", "Change the code from time to time, and do not use a published one. A known code gets broken."]],
  err: [["שאלות שנשמעות מאולצות. כל משפט בקוד חייב להישמע כמו דיבור טבעי.", "Questions that sound forced. Every coded sentence must sound like natural speech."]],
  drill: ["שבוע ראשון: עשרה חפצים ועשר מילות קוד. חמש-עשרה דקות ביום יחד, עד מאה אחוזים בעשרים ניסיונות רצופים.", "Week one: ten objects and ten code words. Fifteen minutes a day together, until a hundred percent across twenty consecutive tries."]
});
L("q11", "mental2", 3, 13, "t", ["קריאה כבידור: המבנה המלא", "Readings as entertainment: the full structure"],
  ["איך בונים קריאה של שלוש דקות שמרגישה אישית ומדויקת, ואיפה עובר הקו שאסור לחצות.", "How to build a three-minute reading that feels personal and exact, and where the line runs that must not be crossed."], {
  steps: [
    ["המסגרת קודמת לכול. אמור בהתחלה: \"זה בשביל הכיף. אני לא רואה עתידות, אני מתבונן באנשים.\" מסגרת ברורה מגינה על הצופה ועליך.", "The frame comes first. Say at the start: \"this is for fun. I do not tell fortunes, I observe people.\" A clear frame protects the spectator and you."],
    ["פתיחה בתכונת אופי כפולה (תחבולת הקשת): \"את אדם נדיב מאוד, אבל יש רגעים שאת יודעת לשים גבול ברור.\" כל אדם מזהה את שני הצדדים בעצמו.", "Open with a double trait (the rainbow ruse): \"you are a very generous person, yet there are moments when you know how to draw a firm line.\" Everyone recognises both sides in themselves."],
    ["מחמאה מוסווית: \"אנשים באים אלייך להתייעץ יותר ממה שאת מבינה.\" מחמאה שמנוסחת כתצפית כמעט אף פעם אינה נדחית.", "Fine flattery: \"people come to you for advice more than you realise.\" A compliment phrased as an observation is almost never rejected."],
    ["שלבי חיים: התאם את הנושא לגיל. בשנות העשרים: כיוון ובחירה. בשלושים: עומס ואיזון. בארבעים וחמישים: שינוי ובדיקה מחדש. \"יש החלטה שדחית כבר כמה חודשים.\"", "Life stages: fit the theme to age. In the twenties: direction and choice. Thirties: load and balance. Forties and fifties: change and reassessment. \"There is a decision you have been putting off for some months.\""],
    ["הצהרת דחיפה: אמירה ספציפית שלא סביר שתתאים מיד, כמו \"אני רואה משהו עם נעל אדומה\". אם היא נדחית, אמור \"זה יתחבר לך אחר כך\". לעתים קרובות הצופה ימצא לה משמעות בעצמו, וזה הרגע שייזכר.", "The push statement: a specific claim unlikely to fit at once, such as \"I see something about a red shoe\". If rejected, say \"it will connect later\". Often the spectator finds a meaning for it themselves, and that is the moment remembered."],
    ["לולאת המשוב: כל הצהרה נאמרת לאט, ואתה עוקב אחרי הפנים. הנהון: המשך והעמק. קפיאה: נסוג בעדינות, \"או שזה היה פעם\".", "The feedback loop: every statement is spoken slowly while you watch the face. A nod: continue and deepen. A freeze: withdraw gently, \"or perhaps that was in the past\"."],
    ["הקו האדום, בלי יוצא מן הכלל: לא בריאות, לא מוות, לא כסף, לא החלטות חיים. אל תאמר לאיש מה לעשות. סיים תמיד במשהו חם ופתוח.", "The red line, without exception: no health, no death, no money, no life decisions. Tell no one what to do. Always end on something warm and open."]
  ],
  tips: [["שלב קריאה בתוך קטע אחר, כמו פסיכומטריה או גילוי שם. קריאה לבדה היא חומר רגיש. קריאה בתוך אפקט היא תבלין.", "Set a reading inside another piece, such as psychometry or the name revelation. A reading alone is sensitive material. A reading inside an effect is seasoning."],
         ["המקור המקיף ביותר: The Full Facts Book of Cold Reading של איאן רולנד.", "The most thorough source: Ian Rowland's The Full Facts Book of Cold Reading."]],
  drill: ["כתוב קריאה של עשרה משפטים לפי המבנה, ובצע אותה על שלושה אנשים שונים. סמן אילו משפטים קיבלו הנהון אצל שלושתם.", "Write a ten-sentence reading on this structure and perform it for three different people. Mark which lines drew a nod from all three."]
});
L("q12", "mental2", 2, 10, "s", ["היוצא מן הכלל", "The odd one out"],
  ["חמישה פתקים, חמישה שמות. ארבעה בדויים ואחד אמיתי. אתה מוצא את האמיתי בלי לקרוא אף אחד מהם.", "Five slips, five names. Four invented and one real. You find the real one without reading any of them."], {
  fx: ["הצופה כותב ארבעה שמות בדויים ושם אחד של אדם אמיתי מחייו, כל שם על פתק. הפתקים מקופלים ומעורבבים. אתה מרים אחד: \"זה האמיתי.\"", "The spectator writes four invented names and one name of a real person from their life, each on a slip. The slips are folded and mixed. You pick one up: \"this is the real one.\""],
  need: ["דף נייר אחד שנקרע לחמש רצועות, ועט.", "One sheet of paper torn into five strips, and a pen."],
  steps: [
    ["קרע דף נייר לחמש רצועות לרוחבו, ביד, מול הצופה. הרצועה העליונה והתחתונה נשארות עם שפה אחת ישרה, שפת הדף המקורית. לשלוש האמצעיות יש שתי שפות קרועות.", "Tear a sheet of paper into five strips across its width, by hand, before the spectator. The top and bottom strips keep one straight edge, the sheet's original edge. The three middle strips have two torn edges."],
    ["הגש לצופה את הרצועות בסדר מתוכנן: ראשונה רצועה אמצעית, אחריה העליונה או התחתונה, וכן הלאה, כך שתדע איזו רצועה הוא מקבל באיזה שלב.", "Hand the spectator the strips in a planned order: a middle strip first, then the top or bottom, and so on, so you know which strip they get at which stage."],
    ["גרסה פשוטה יותר: קרע את הדף לשלוש רצועות בלבד. רק לאמצעית יש שתי שפות קרועות. בקש: \"על הראשון כתוב שם בדוי. על השני, את השם האמיתי. על השלישי, עוד שם בדוי.\" הגש את האמצעית שנייה.", "A simpler version: tear the sheet into only three strips. Only the middle one has two torn edges. Ask: \"on the first write an invented name. On the second, the real name. On the third, another invented name.\" Hand over the middle strip second."],
    ["הצופה מקפל כל פתק ומערבב אותם. אתה לא נגעת, ואפשר שתסתובב.", "The spectator folds each slip and mixes them. You have not touched them, and may turn away."],
    ["קח את הפתקים אחד אחד, והחזק כל אחד בין האצבעות. אתה מרגיש ורואה את השפות: הפתק עם שתי שפות קרועות הוא האמיתי.", "Take the slips one at a time, holding each between the fingers. You feel and see the edges: the slip with two torn edges is the real one."],
    ["אל תכריז מיד. החזק כל פתק, \"שקול\" אותו, הנח שניים בצד, ואז חזור אל הנכון.", "Do not announce at once. Hold each slip, \"weigh\" it, set two aside, and then return to the right one."]
  ],
  why: ["הצופה כתב, קיפל וערבב בעצמו, והשמות מעולם לא נראו. הוא מחפש את הטריק בכתב. הסימן נמצא בנייר עצמו, והוא נוצר מול העיניים שלו בפעולה שנראתה חסרת חשיבות.", "The spectator wrote, folded and mixed everything themselves, and the names were never seen. They look for the trick in the writing. The mark is in the paper itself, made before their eyes by an action that seemed unimportant."],
  script: ["\"שם אמיתי שוקל יותר. לא בגרמים. במה שהוא עושה ליד שמחזיקה אותו.\"", "\"A real name weighs more. Not in grams. In what it does to the hand that holds it.\""],
  tips: [["אחרי שמצאת את הפתק, השתמש בו כפתיחה לגילוי השם עצמו בקריעת מרכז, או לקריאה קצרה על האדם.", "Having found the slip, use it as the opening to reveal the name itself by a centre tear, or for a short reading about the person."],
         ["בגרסה הקלאסית מבקשים שם של אדם שנפטר בין שמות של חיים. הגרסה שכאן, עם שם אמיתי בין בדויים, נעימה יותר לקהל של היום.", "The classic version asks for the name of someone dead among the living. The version here, a real name among invented ones, sits better with today's audiences."]],
  err: [["לחתוך את הדף במספריים. כל השפות יוצאות זהות ואין סימן.", "Cutting the sheet with scissors. All the edges come out the same and there is no mark."]],
  drill: ["קרע עשרה דפים לשלוש רצועות, ערבב, ותרגל לזהות את האמצעית במגע בלבד, בעיניים עצומות.", "Tear ten sheets into three strips, mix them, and drill identifying the middle one by touch alone, eyes closed."]
});

/* Course modules for the professional mentalism faculty */
MA.modules = { mental2: [
  [["פתיחה", "Start here"], ["q0"]],
  [["מודול 1: להשיג את המחשבה", "Module 1: obtaining the thought"], ["g1", "g2", "g8", "g4", "q1"]],
  [["מודול 2: כפיות וניבויים", "Module 2: forces and predictions"], ["g6", "g7", "g3", "q8", "q9", "q7", "g12"]],
  [["מודול 3: לקרוא אנשים", "Module 3: reading people"], ["g9", "q5", "q2", "q11", "g13", "q12"]],
  [["מודול 4: סוגסטיה והדגמות", "Module 4: suggestion and demonstrations"], ["q3", "q4", "g10", "g11"]],
  [["מודול 5: מהשיטה למופע", "Module 5: from method to show"], ["g5", "q6", "q10"]]
] };

/* The secret of every trick in one sentence */
MA.keys = {
c2: ["הקלף שמעל הקלף הנבחר נמשך מעט לכיוונך ומסמן את המקום, ואתה טורף עד אליו.", "The card above the selection is drawn slightly toward you to mark the place, and you shuffle down to it."],
c3: ["אתה מכיר את הקלף התחתון, וחיתוך אחד מניח אותו על הקלף של הצופה.", "You know the bottom card, and one cut lays it on top of the spectator's card."],
c4: ["הקלף שרצית נמצא שם מראש. הצופה רק מרגיש שבחר.", "The card you wanted was there from the start. The spectator only feels they chose."],
c5: ["אתה מרים שני קלפים כאילו הם קלף אחד.", "You lift two cards as though they were one."],
c6: ["יד אחת מושכת את החצי התחתון ומחזירה את העליון מעליו, כך שדבר לא השתנה.", "One hand draws out the bottom half and the top half goes back on it, so nothing has changed."],
c7: ["בספירה השנייה אתה מחליף קלף אחד בשניים, וקלף אחד אינו נראה אף פעם.", "On the second count you exchange one card for two, and one card is never seen."],
c8: ["הקלף שנכנס לאמצע הוא קלף אחר. הקלף החתום לא עזב את ראש החפיסה.", "The card that goes into the middle is a different card. The signed card never left the top."],
m1: ["המטבע מוחזק בשרירי כף היד, והאצבעות נשארות חופשיות ורפויות.", "The coin is held by the muscles of the palm, and the fingers stay free and relaxed."],
m2: ["המטבע נופל לתוך היד שהחזיקה אותו, והיד השנייה רק מעמידה פנים שלקחה.", "The coin falls into the hand that held it, and the other hand only pretends to take it."],
m3: ["המטבע נמשך בחזרה ברגע שהאצבעות הנסגרות מסתירות אותו.", "The coin is drawn back at the instant the closing fingers hide it."],
m4: ["בזריקה, האגודל מחזיק את המטבע הגלוי והאצבעות משחררות מטבע מוסתר.", "On the toss, the thumb holds back the visible coin and the fingers release a hidden one."],
m6: ["המטבע מוחלק אל קצה השולחן ונופל לחיק, והיד נסגרת כאילו הרימה אותו.", "The coin is slid to the table edge and falls into the lap, and the hand closes as if it picked it up."],
n2: ["אתה לא מגדיר מראש מה פירוש הבחירה, ולכן כל בחירה מובילה לאותו חפץ.", "You never define in advance what a choice means, so every choice leads to the same object."],
n3: ["על כל פתק אתה כותב את התשובה לשאלה הקודמת, והפריט האחרון נכפה.", "On each slip you write the answer to the previous question, and the last item is forced."],
n4: ["החשבון מוביל תמיד ל-1089, ואת המילה שבעמוד הזה שיננת מראש.", "The arithmetic always gives 1089, and you memorised the word on that page beforehand."],
n5: ["רוב האנשים נותנים אותה תשובה כשמבקשים מהם לחשוב מהר.", "Most people give the same answer when asked to think fast."],
k1: ["בזמן סגירת האגרוף, כל ארבע האצבעות נכנסות לתוך הגומייה.", "As the fist closes, all four fingers slip inside the band."],
k2: ["הלולאה שנחתכת היא קטע קצר ליד הקצה, לא מרכז החבל.", "The loop that gets cut is a short section near the end, not the centre of the rope."],
k3: ["יש כדור רביעי שהקהל אינו יודע עליו.", "There is a fourth ball the audience does not know about."],
k4: ["שני כדורי ספוג נדחסים יחד ונראים כמו אחד.", "Two sponge balls squeeze together and look like one."],
k5: ["המלחייה נופלת לחיק, ומפית הנייר שומרת על הצורה שלה.", "The shaker drops into your lap, and the paper napkin keeps its shape."],
k6: ["השטר מקופל בצורת S, ומשיכה בקצוות דוחפת את האטבים זה לתוך זה.", "The note is folded in an S, and pulling the ends drives the clips into each other."],
x1: ["אחרי שלושה סבבים שבהם העמודה שלו באמצע, הקלף תמיד במקום האחד-עשר.", "After three rounds with their column in the middle, the card is always eleventh."],
x2: ["החפיסה מסודרת אדום-שחור, וטריפה אחת אינה מצליחה לשבור את הזוגות.", "The deck alternates red and black, and one shuffle cannot break the pairs."],
x3: ["כל השבילים בחפיסה מתמזגים, ולכן השביל שלך מסתיים באותו קלף כמו שלו.", "All paths through the deck merge, so your path ends on the same card as theirs."],
x5: ["המספר הראשון בכל כרטיס הוא חזקה של 2, וסכום הכרטיסים שנבחרו הוא המספר.", "The first number on each card is a power of 2, and the chosen cards sum to the number."],
x6: ["כל קלף גבוה ב-3 מקודמו והסדרות במחזור קבוע, ולכן הקלף התחתון מגלה את הבא.", "Each card is 3 higher than the last and suits cycle, so the bottom card tells you the next."],
d1: ["אתה מתזמן את הפריסה כך שהקלף שלך מגיע לאצבעותיו בדיוק כשהן נסגרות.", "You time the spread so your card reaches their fingers just as they close."],
d2: ["הקלף כבר בכף היד שלך לפני שהצופה מתחיל לטרוף.", "The card is already in your palm before the spectator begins to shuffle."],
d3: ["שני חצאי החפיסה מחליפים מקומות מתחת ליד המכסה.", "The two halves of the deck change places beneath the covering hand."],
d4: ["כרית הזרת שומרת רווח מתחת לקלף שהצופה הציץ בו.", "The pad of the little finger holds a gap below the card the spectator peeked at."],
d5: ["קלף אחד מקומר בעדינות, והחפיסה נחתכת אליו מעצמה.", "One card is gently bowed, and the deck cuts to it by itself."],
d6: ["עקב כף היד גורר החוצה את הקלף השני ומניח אותו על הראשון.", "The heel of the hand drags out the second card and lays it over the first."],
d7: ["הבלגן הוא רק שני גושים גב אל גב, והיפוך של אחד מהם מסדר הכול.", "The mess is only two blocks back to back, and turning one over straightens everything."],
d8: ["הצצת בקלף התחתון של החפיסה שלך לפני שהחלפתם חפיסות.", "You glimpsed the bottom card of your deck before the decks were exchanged."],
d9: ["הקלף האדום הוא קלף אחר, שמוצג בהרמה כפולה ואחר כך נכפה כפיל שלו.", "The red card is a different card, shown by a double lift, and its duplicate is then forced."],
d10: ["החפיסה מופרדת מראש לאדומים ושחורים, וקלפי הסימון מוחלפים באמצע.", "The deck is separated into reds and blacks beforehand, and the markers are switched midway."],
d11: ["הקלפים דבוקים בזוגות גב אל גב, ואתה מפריד רק את הזוג של הקלף שנאמר.", "The cards cling in back-to-back pairs, and you separate only the pair of the card named."],
d12: ["אתה יודע את מקומו של כל קלף, ומעביר בסתר את ההפרש בין המקום למספר.", "You know every card's position, and secretly shift the difference between position and number."],
e1: ["המטבע שנראה על השולחן נזרק מהיד השנייה.", "The coin seen on the table was thrown from the other hand."],
e2: ["בכל שלב מטבע אחד נשאר ביד ימין בהעברה מזויפת.", "In each phase one coin stays in the right hand by a false transfer."],
e3: ["מטבע הכסף נופל לתוך היד המחזיקה, והיד החולפת משאירה במקומו נחושת.", "The silver coin drops into the holding hand, and the passing hand leaves copper in its place."],
e4: ["יש חפץ חמישי, ויד אחת משחררת בזמן שהשנייה גונבת.", "There is a fifth object, and one hand releases while the other steals."],
e5: ["המטפחת נכנסת לכיסוי חלול שמתלבש על האגודל.", "The silk goes into a hollow cap that fits over the thumb."],
e6: ["יש מפית שלישית שהקהל לא יודע עליה, והיא מחליפה את החתיכות הקרועות.", "There is a third napkin the audience does not know of, and it replaces the torn pieces."],
g1: ["הפינה המקופלת של הפתק מכילה את כל הכתוב, והיא נשארת אצלך.", "The folded corner of the slip holds all the writing, and it stays with you."],
g2: ["הפתק שאתה פותח \"כדי לאשר\" הוא השאלה הבאה.", "The slip you open \"to confirm\" is the next question."],
g3: ["הניבוי נכתב באגודל אחרי שהמספר נאמר.", "The prediction is written with the thumb after the number is called."],
g4: ["המידע הושג לפני המופע, והמשפטים שלך נכונים גם לקהל וגם למתנדב.", "The information was obtained before the show, and your lines are true for both audience and volunteer."],
g5: ["אתה אומר בקול מספר עמוד שהצצת בו מראש, ולא את העמוד שבו עצרו אותך.", "You call out a page number you glimpsed beforehand, not the page you were stopped at."],
g6: ["הכנת ניבוי לכל אפשרות, ואתה מגלה רק את זה שמתאים.", "You prepared a prediction for every option, and reveal only the one that fits."],
g7: ["אתה לעולם אינך מצביע על החפץ שלך, ובטבלה כל בחירה אוספת את אותם מספרים.", "You never point to your own object, and in the grid every choice gathers the same numbers."],
g8: ["אתה רואה את הציור דרך חלון חתוך בגב המעטפה.", "You see the drawing through a window cut in the back of the envelope."],
g9: ["מי שחושב על כיוון דוחף אליו בלי לדעת, ואתה הולך לאן שאין התנגדות.", "Whoever thinks of a direction pushes toward it unawares, and you go where there is no resistance."],
g10: ["אתה רואה כלפי מטה, לאורך האף.", "You see downward, along the nose."],
g11: ["הכפית כופפה ברגע אחד שלא נראה, ואתה רק מסובב אותה לאט.", "The spoon was bent in one unseen moment, and you merely rotate it slowly."],
g12: ["בחפיסה יש רק שלושה קלפים שונים, ואתה אומר את שלושתם.", "The deck holds only three different cards, and you name all three."],
g13: ["הניסוח מצמצם את האפשרויות, והתגובות של הצופה מתקנות אותך ספרה אחר ספרה.", "The wording narrows the options, and the spectator's reactions correct you digit by digit."],
h3: ["אתה יודע בעל פה איזה קלף נמצא בכל מקום בחפיסה.", "You know by heart which card lies at every position in the deck."],
h4: ["שתים-עשרה משבצות קבועות תמיד, ורק ארבע תלויות במספר.", "Twelve cells are always fixed, and only four depend on the number."],
h5: ["מחברים יום, קוד חודש וקוד שנה, והשארית בחלוקה לשבע היא היום.", "Add the day, the month code and the year code, and the remainder by seven is the weekday."],
h6: ["הספרה האחרונה מגלה את האחדות, והאלפים מגלים את העשרות.", "The last digit gives the units, and the thousands give the tens."],
q1: ["השם נכתב \"כדי להתרכז\", הפתק נקרע, והמרכז נשאר אצלך.", "The name is written \"to focus\", the slip is torn, and the centre stays with you."],
q2: ["ה\"לא\" הראשון של הצופה מגלה לך את המילה.", "The spectator's first \"no\" tells you the word."],
q3: ["כל הדגמה נשענת על תגובה פיזית אמיתית שהיית מקבל גם בלי מילים.", "Each demonstration rests on a real physical response you would get even without words."],
q4: ["מי שחושב על תנועה מזיז את היד בלי להרגיש, והחוט מגדיל את התנועה.", "Whoever thinks of motion moves the hand without feeling it, and the thread magnifies it."],
q5: ["היד שהוחזקה למעלה חיוורת יותר.", "The hand that was held up is paler."],
q6: ["המעטפות מסומנות, ולכן אתה יודע של מי החפץ לפני שראית אותו.", "The envelopes are marked, so you know whose object it is before seeing it."],
q7: ["אין שטר באף מעטפה. הוא נכנס מהיד שלך כשאתה פותח את שלך.", "There is no note in any envelope. It goes in from your hand as you open yours."],
q8: ["הפנקס מתהפך בדרך, והצופה מחבר מספרים שכתבת מראש.", "The pad is turned over on the way, and the spectator adds numbers you wrote beforehand."],
q9: ["מה שנבחר נכפה, או שהניבוי נכנס למעטפה אחרי הבחירה.", "What was chosen was forced, or the prediction entered the envelope after the choice."],
q10: ["המילה הראשונה בכל שאלה היא ספרה.", "The first word of each question is a digit."],
q12: ["לפתק האמיתי יש שתי שפות קרועות, כי הוא הגיע מאמצע הדף.", "The real slip has two torn edges, because it came from the middle of the sheet."]
};

/* Demonstration videos on YouTube, found by search. The first of each list was checked as embeddable. */
MA.vid = {
c2: ["GDNUQAhnE6I", "77SucSqStFU", "Dv9z0_V9YDI"], c3: ["WLKIofoxdSI", "vk7ES7k-GIc", "gJ3PSjHGhjI"], c4: ["HL6IYnOHVTA", "qldal1q_ZQA", "HCcRHW7SiqE"],
c5: ["Gjd4EDm3EWU", "Q99zAKJRyks", "wWzaBqm5GBk"], c6: ["0r6MIQhOoJM", "Wi6JS38Ra0c", "WmqFEatLpn0"], c7: ["QHQCrJAFWLQ", "M4gRP59DjhU", "hT2V1ISvAZA"],
c8: ["46RMsyHWe30", "B1_bvmUR3yA", "8S3bcBMlxEM"], m1: ["3zBS6TL9BIM", "FXgT_pOve3o", "hGtEhVNMyYM"], m2: ["qdgZEeUxHZM", "nvRfSoxfwaI", "G7QaSQzHYY0"],
m3: ["nzjbVBskNvQ", "1lD4DW-NTMM", "S7EvOVdpTIs"], m4: ["i4NgPUuZrlU", "N5avBEpkkWo", "nRBVnbUfzXA"], m5: ["1aPsfnp9A-A", "TmbZrMxomsg", "AQ6lSDEkiV4"],
m6: ["paEjJpM9jW4", "SP2T8Hltr2I", "If-pzNKVg8Q"], k1: ["1YLlJjTR3rY", "AY1ZY1unIuc", "qIofpXu0Sus"], k2: ["_FpTAWpdmSU", "vtKlue9W7XA", "oGI2eax8reQ"],
k3: ["rTFYXT01TUk", "kZFwbk99sZA", "364N3nQJDNk"], k4: ["xOUOGWsQVKk", "rZDwf-A8CKE", "yMXPNIj9JTQ"], k5: ["A1Qxg3FsmgU", "6ifA95Fzwqk", "cTfH0337hds"],
d1: ["sjILsOGLVUY", "WEhcw08_kss", "0kxSPJzKYkg"], d2: ["706jHqopGto", "535g3Iqh0XA", "Ngsk-HPoiVY"], d7: ["8npgI5I_JYA", "5-17JPjIcek", "9VWAxm3xuQE"],
d8: ["_OfeDK6rETA"], d10: ["e_RJIHk4K8c"], g1: ["HCpx62t0qkc", "38vgbvhsA9o", "_q6-QtXgrZ8"], q1: ["HCpx62t0qkc", "38vgbvhsA9o"],
g3: ["slVbLE_VPeE", "FRKLwkGI8v4", "RbaQxHjpX4g"], g5: ["kh7lQ0u67UQ", "qFYhcla_dVc", "qGyEc8MInTg"], h4: ["NVx9xfOl10o", "xrGoBSsEhbY", "OTj0qHl5XaI"],
n2: ["ZrbAGTnSQHE", "5M_pu1flS04", "gHjR6-9iA3o"], n1: ["1soO3SBJz80"], q0: ["1soO3SBJz80"]
};

})();
