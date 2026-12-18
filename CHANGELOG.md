# Changelog

## Round 2 — fixes and polish (branch `polish-round`, 2026-12-18)

No new lessons. No server, no accounts, no keys: the site is still static. The 111 lessons, 15 labs,
the effect → curtain → method structure, both languages and the stored progress format (`magic-academy.v1`) are kept.

### 1. Bugs

- **Exam.** After checking, the answers lock and the check button is disabled and removed. A separate
  "Retake the exam" button starts a fresh form. The best score is kept, and the 100 exam points are given once.
  Root cause: the `hidden` attribute was overridden by `.btn{display:inline-flex}`, so the button stayed live and a second
  press read the disabled answers as wrong. A global `[hidden]{display:none!important}` rule now fixes the whole class
  of bug (it also repairs the glossary filter).
- **Library filter.** Same root cause (`.list .it{display:grid}`). The filter now updates the list and a live count
  ("Showing 2 of 22"), shows only shelves that have books, each with its count, and has a "Clear filter" action.
- **Search.** Closes on Escape (from anywhere), on any navigation, on the backdrop and on a new Close button. Focus goes into
  the field on open, is trapped inside while open, and returns to the button that opened it. Ctrl/Cmd+K still opens it.
- **Unknown addresses.** A wrong lesson, faculty, exam, lab or route shows a "Page not found" page with search and a
  link to the faculties, and a proper page title, in place of a silent jump home.

### 2. Phone layout (checked at 390×844 and 1440×900)

- Home: title and explanation come first, the carousel after them.
- Cards are compact rows: three lesson cards or three faculty cards fit on one screen (was about one and a half).
- Library filters are one horizontally scrolling row.
- Bottom padding accounts for the tab bar and the safe area; the footer ends above the bar.
- Header fits in English: smaller brand, 44px round buttons, nothing clipped.
- A lesson sheet taller than the screen is shown at once (its tilt-in effect could leave it invisible).

### 3. Contrast and accessibility

- Buttons that are links on a paper sheet had dark-red text on the red button (`.paper a` beat `.btn`). Fixed.
- Button red darkened from `#D4381F` to `#B92C16` (cream text 4.46:1 → 5.69:1).
- Ghost buttons on paper were cream on cream. They are now ink on paper.
- Disabled buttons stay visible: dashed outline or grey fill, readable label.
- Captions on paper `#5B4E38` (6.35:1); captions on green `#B7CBC0` (9.6:1).
- Focus ring is ink with a light halo on paper, brass on green. Buttons, chips, footer and header targets are 44px or more.
- Exam questions are `fieldset`/`legend`; the result is announced (`aria-live`).

### 4. Video

- New file `js/media.js`. Each video has an ID, the title and the channel exactly as YouTube's oEmbed endpoint
  returned them on 2026-12-18. Of 81 stored IDs: 66 kept (30 lessons), 5 removed because they are gone or block embedding,
  10 removed because the title does not name the lesson's technique. The videos were checked by title and channel; they were not watched.
- A lesson shows a poster and a play button. The player (`youtube-nocookie.com`) is created only on press.
  Title, channel and an "Open on YouTube" link sit under it.
- The 81 lessons without a verified demonstration say so, and offer a YouTube search marked as unchecked.
- The stock "Watch and observe" clip is gone from lesson pages.
- Theatre: 30 posters, no players until pressed, one active player at a time. Home shows three of them.

### 5. Library

- Every one of the 22 books has one legitimate link and a label:
  3 free public-domain scans on Archive.org, 1 free digital loan on Open Library, 18 Open Library records
  (editions, libraries, shops) marked "Not free". No pirate links.
- Lessons end with "Further reading": up to three books from the matching shelf.

### 6. Points

- "I finished this lesson" unlocks after the curtain is raised and every step has been reached
  (or "show all steps" was used). Lessons already marked done stay done.
- Practice: under one minute logs nothing. One point per full minute, 30 a day at most.
- Entries logged before this round keep their 5 points each (60 entries at most, as before). No one loses points.

### 7. Hebrew and details

- ♠ ♣ are black, ♥ ♦ red, on lesson cards, faculty cards and the carousel.
- Hall of Fame initials come from first and last name (H״H for Houdini, H״K for Kellar).
- Carousel cards turned away from the viewer show only their back (no mirrored text).
- "4,000 שנות הונאה בהסכמה". Numbers and scores are isolated for bidi ("5/5", the attention lab answer).
- Interface Hebrew is rephrased gender-neutral (buttons, labels, badges, entrance test, diploma wording).
  **Not done:** the lesson bodies still address the reader in masculine imperative (see the report).

### 8. Progress

- Backup file is versioned: `{ app, version: 2, exportedAt, data }`. Old backups (raw state) still import.
- Import validates the file first, shows what is on the device and what is in the file, asks before replacing,
  and keeps the replaced state under `magic-academy.v1.before-import`.
- The diploma can be shared as an image (Web Share, with download as fallback).

### Files

`js/app.js`, `js/media.js` (new), `css/polish.css` (new), `js/fx.js`, `js/labs.js`, `js/data5.js`, `css/depth.css`,
`index.html`, `sw.js` (cache v6), `README.md`.
