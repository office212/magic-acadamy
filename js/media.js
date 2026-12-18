/* Academy media: demonstration videos and book links.
   Every video below was checked on 2026-12-18 through YouTube's oEmbed endpoint: it exists, it allows embedding,
   and its title names the technique of the lesson. Title and channel are stored as returned.
   IDs that were missing, blocked embedding, or whose title did not name the technique were removed.
   Lessons not listed here have no verified demonstration, and the site says so. */
(() => {
const V = (id, title, by) => ({ id, title, by });
MA.vid = {
  c2: [V("GDNUQAhnE6I", "The BEST Basic Overhand Shuffle Controls (CARD MAGIC TUTORIAL)", "Geoff Babbits"), V("77SucSqStFU", "The BEST Overhand Shuffle Controls | False Shuffles", "CardMechanic"), V("Dv9z0_V9YDI", "Overhand shuffle, injog, card control tutorials.", "BuildwithBrady")],
  c3: [V("WLKIofoxdSI", "The Key Card Principle (Magic Tutorial)", "Complete Deception"), V("gJ3PSjHGhjI", "Magic Trick Tutorial - Find any card using the key card method", "Best Magic")],
  c4: [V("HL6IYnOHVTA", "Cross Cut Force Tutorial!", "Card Perfect Magician"), V("qldal1q_ZQA", "Cross Cut Force Sleight of Hand Magic Lesson", "Christopher James"), V("HCcRHW7SiqE", "Card Forcing Tutorial: Three Different Ways to Force a Card", "TwoKidsMagic")],
  c5: [V("Gjd4EDm3EWU", "Easy Beginner Double Lift Technique", "52Kards"), V("Q99zAKJRyks", "How to do a double lift - Easy double lift tutorial", "ravnmagic"), V("wWzaBqm5GBk", "Simple and Easy Double Lifts (Magic Tutorial)", "Complete Deception")],
  c6: [V("0r6MIQhOoJM", "Double Undercut Card Control Tutorial!", "Card Perfect Magician"), V("Wi6JS38Ra0c", "Double Undercut Tutorial (Beginner Card Control) | Card Magic Tricks", "PICK a REALITY"), V("WmqFEatLpn0", "EASY CARD CONTROL - THE DOUBLE UNDERCUT | card magic basics tutorial", "OTHMARIUS MAGIC")],
  c7: [V("QHQCrJAFWLQ", "In Depth Elmsley Count Tutorial", "EAGLEWOLF MAGIC"), V("M4gRP59DjhU", "Elmsley Count Tutorial", "CardMechanic"), V("hT2V1ISvAZA", "Elmsley Count (Magic Tutorial)", "Complete Deception")],
  c8: [V("46RMsyHWe30", "Ambitious Card Routine Tutorial", "Mind Blown Magic Illusion"), V("B1_bvmUR3yA", "Ambitious card Routine // TUTORIAL", "Fluffy Flamingos"), V("8S3bcBMlxEM", "Awe Factor - Ambitious Card Routine Tutorial with Performance - Magic Card Tricks", "Awe Factor")],
  m1: [V("3zBS6TL9BIM", "CLASSIC PALM - Coin Magic - TUTORIAL by Giacomo Bertini", "Giacomo Bertini Magic"), V("FXgT_pOve3o", "How To Palm A Coin For Beginners | CLASSIC PALM TUTORIAL", "Presto Paul TV"), V("hGtEhVNMyYM", "Coin Magic Tutorial - How To Palm Coins Secretly", "Alex Pandrea")],
  m2: [V("qdgZEeUxHZM", "How to Vanish a Coin! - French Drop Coin Vanish Tutorial", "Complete Deception"), V("G7QaSQzHYY0", "Coin VANISH that ANYONE Can Do (EASY) – French Drop Magic TUTORIAL", "Bao Magic")],
  m3: [V("nzjbVBskNvQ", "Super Smooth Retention Vanish Tutorial. Learn Clever Sleight of Hand. Make a coin disappear.", "Hey Pete!"), V("S7EvOVdpTIs", "How To Vanish A Coin - Retention Vanish Tutorial", "TheRussianGenius")],
  m4: [V("i4NgPUuZrlU", "Learn The Bobo Switch: A Modern Coin Magic Tutorial", "Jesse Champlin")],
  m5: [V("1aPsfnp9A-A", "LEARN HOW TO ROLL A COIN ACROSS YOUR KNUCKLES: Do the COIN ROLL. In-depth tutorial! Multiple angles", "Hey Pete!"), V("TmbZrMxomsg", "Learn The Coin Roll | TUTORIAL | How To Roll A Coin Across Your Knuckles", "Josh Norbido"), V("AQ6lSDEkiV4", "How To Perform The Coin Roll Like a Pro (Easy Tutorial)", "Josep Vidal")],
  m6: [V("paEjJpM9jW4", "Coin thru The Table Trick (Tutorial)", "SamsonMagic"), V("SP2T8Hltr2I", "Coin Through Table (3 easy methods)", "Mind Blown Magic Illusion"), V("If-pzNKVg8Q", "How to Do the Coin through Table Trick Coin tutorial", "Official Magic")],
  k1: [V("1YLlJjTR3rY", "EASY Rubber Band Magic Trick Tutorial - Jumps Between Fingers!", "Jason Parker"), V("AY1ZY1unIuc", "Learn The Jumping Rubber Band - Magic Trick", "OMG Magic By Gwilym Bugeja")],
  k2: [V("_FpTAWpdmSU", "Cut and Restored Rope Trick Explained", "Mind Blown Magic Illusion"), V("vtKlue9W7XA", "Pro Magician Teaches Cut and Restored Rope Magic", "The Magic Minute"), V("oGI2eax8reQ", "Cut and Restored Rope - Magic Trick", "TAGSmagic")],
  k3: [V("rTFYXT01TUk", "Cups and Balls Magic for Children, Newbies, Beginners, Full Tutorial", "Interval Magic"), V("kZFwbk99sZA", "Beginner Cups and Balls Sequences: Penetrate, Vanish, Transition \\ Magic Tutorial", "Doug Conn"), V("364N3nQJDNk", "How To Do Cups And Balls Trick (For Beginners) | Cups And Balls Tutorial", "Presto Paul TV")],
  k4: [V("xOUOGWsQVKk", "Magic Sponge Ball Routine Explained", "Mind Blown Magic Illusion"), V("rZDwf-A8CKE", "Learn Sponge Ball Magic! Get great reactions with this fun routine", "Doug Conn"), V("yMXPNIj9JTQ", "Sponge Ball || Basics || Tutorial", "Memories")],
  k5: [V("A1Qxg3FsmgU", "how to do the salt shaker thruogh table magic trick", "Kendall Rosenkrantz"), V("6ifA95Fzwqk", "Magic Trick Revealed - Restaurant Magic Salt Shaker", "Christopher James"), V("cTfH0337hds", "Magic Trick ~ Vanishing Salt Shaker", "Aasim Mohammed")],
  d1: [V("sjILsOGLVUY", "Card Magic Tutorial : Classic Force Tips (Never Mess It Up!)", "Alex Pandrea"), V("WEhcw08_kss", "The Classic Force tutorial", "Tricksandbeats"), V("0kxSPJzKYkg", "How To Make A Spectator Pick A Known Card Using The Classic Force - Magic Force Card Trick Tutorial", "Best Magic")],
  d2: [V("535g3Iqh0XA", "ONE HANDED Top Palm - Tutorial (Re-made)", "TheRussianGenius"), V("Ngsk-HPoiVY", "How to PALM A CARD LIKE A PRO!! - Classic Palm Tutorial", "Alex Boyer")],
  d7: [V("8npgI5I_JYA", "Dai Vernon's Triumph Shuffle Card Trick (Tutorial)", "Doug Conn"), V("5-17JPjIcek", "Magic Tutorial - Slop Shuffle (EASY)", "Gavin Wong Magic"), V("9VWAxm3xuQE", "Slop Shuffle | Card Trick Reaction and Tutorial", "Lake Effect Magic")],
  d8: [V("_OfeDK6rETA", "Easy Do As I Do Card Trick | Really Cool Card Trick For Beginners | Card Trick Tutorial", "Presto Paul TV")],
  d10: [V("e_RJIHk4K8c", "Triumph/Out Of This World - Tutorial - These 2 Card Tricks Will Go Right In Your Magic Routine!", "A Million Card Tricks")],
  g1: [V("HCpx62t0qkc", "#57 Mentalism Center Tear + Tutorial ! איך לעשות קסמים במנטליזם קריעה, שריפה וקריאה + הסבר", "Card Control"), V("38vgbvhsA9o", "Center Tear Teach In, Part 1", "Lee Earle")],
  g3: [V("slVbLE_VPeE", "How to make a swami gimmick short finger nails / under nail writer", "The Ginger Ninja")],
  h4: [V("NVx9xfOl10o", "Magic Square Tutorial", "Mismag822 - The Card Trick Teacher"), V("xrGoBSsEhbY", "Instant Magic Square Performance", "CrashMagic")],
  n1: [V("1soO3SBJz80", "The Beginner's Guide To Mentalism", "Unbiased Magic Reviews")],
  q0: [V("1soO3SBJz80", "The Beginner's Guide To Mentalism", "Unbiased Magic Reviews")],
  q1: [V("HCpx62t0qkc", "#57 Mentalism Center Tear + Tutorial ! איך לעשות קסמים במנטליזם קריעה, שריפה וקריאה + הסבר", "Card Control"), V("38vgbvhsA9o", "Center Tear Teach In, Part 1", "Lee Earle")],
  n2: [V("ZrbAGTnSQHE", "Equivo-QUE? Magician's Choice + Branching | Advice for Magicians", "OBrienMagic"), V("5M_pu1flS04", "How to do magicians choice.", "Martin The Legend")]
};

/* Book links, in the order of MA.library. Checked 2026-12-18 against the archive.org and Open Library search APIs
   (record exists, title and author match).
   kind: free = public-domain scan, readable without an account; borrow = free digital loan with an Open Library account;
   record = catalogue page listing editions, libraries and shops (the book itself is not free). */
const A = id => "https://archive.org/details/" + id, O = id => "https://openlibrary.org/works/" + id;
const LINKS = [
  ["free", A("b21720307")], ["free", A("modernmagicpract00hoff")], ["borrow", O("OL3160296W")], ["free", A("ourmagicartinmag00mask")],
  ["record", O("OL1524933W")], ["record", O("OL57375W")], ["record", O("OL16943296W")], ["record", O("OL8749075W")], ["record", O("OL5234078W")],
  ["record", O("OL28100702W")], ["record", O("OL5151812W")], ["record", O("OL194968W")], ["record", O("OL108579W")], ["record", O("OL4993153W")],
  ["record", O("OL17799383W"), ["הרשומה היא של המקור הספרדי, La Vía Mágica.", "The record is for the Spanish original, La Vía Mágica."]],
  ["record", O("OL46731162W")], ["record", O("OL35018439W")], ["record", O("OL4227776W")], ["record", O("OL16010590W")], ["record", O("OL20156528W")],
  ["record", O("OL16342165W")], ["record", O("OL459991W")]
];
MA.library.forEach((b, i) => { const l = LINKS[i]; if (l) { b.kind = l[0]; b.url = l[1]; b.note = l[2]; } });
/* Which library shelf a lesson's faculty reads from. */
MA.shelf = { cards2: "cards", close2: "close", coins: "coins", mental2: "mental", mem: "math", pro: "show" };
})();
