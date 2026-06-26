# The Two of You
### An Experiential Learning project for Universal Human Values

**Team**
- Rayyan Shaikh — 1RV24CY044
- N Harshita — 1RV24CY033
- Pooja Nagesh — 1RV24CY038

**Theme:** Unit I — *Understanding Harmony in the Human Being: Harmony in Myself.* The human being as a co-existence of the sentient ‘I’ and the material ‘Body’; the needs of the Self and the Body; Sanyam and health.

---

## 1. What we made, in one line

A website where you live one human life in six choices, and each choice feeds either the Body or the ‘I’ — so that by the end you have *felt*, rather than been told, why physical facility and happiness are not the same thing.

## 2. Why we did it this way

The hardest idea in this part of the course is also the simplest to say and the easiest to nod along to: *I am not my body; the things my body needs are not the things I need.* Everyone agrees with that sentence in a classroom. Almost no one lives as if it were true. We did not want to make another website that *states* the idea with nice fonts. We wanted the visitor to walk out having quietly done the thing the course warns about — spend a whole life on the Body and notice, too late, what it cost the ‘I’.

So we built a choice, not a lecture. The visitor is never told they chose wrong. The Body options are written to feel good in the moment — the amber number jumps, the room fills. The discomfort is designed to *accumulate*, not to ambush. That is the whole bet of the project: a felt conclusion outlasts a stated one.

## 3. How it maps to the syllabus

We did not bolt the theory on afterward. Each part of the syllabus is a mechanic you can see on screen:

| Course idea (Unit I) | How it appears in the piece |
| --- | --- |
| Co-existence of the ‘I’ and the ‘Body’ | Two columns of light, one on each edge. The screen is literally split. |
| Needs of the Self vs. needs of the Body | Two meters: **Sukh** (happiness) on the right, **Suvidha** (physical facility) on the left. |
| Suvidha is temporary, in limited quantity | The Body's meter **decays about 14% every chapter** — it never stays full. |
| Sukh is continuous, in unlimited quantity | The ‘I’ meter **never decays**; whatever you build, stays. |
| The Body as a perishable instrument | A thin life-bar that **only falls**, year on year, regardless of any choice. |
| Sanyam and health | One chapter (“The Body Speaks”) makes self-regulation an explicit option, with health as its reward. |
| Understanding happiness & prosperity correctly | The final screen separates *right facility for the Body* from *right understanding for the ‘I’*. |
| Natural acceptance | The closing line: the answer was never taught, only recognised — “natural acceptance was telling you all along.” |

## 4. The six chapters

Ages 17, 24, 31, 40, 52, 64 — chosen to span a working life. Each presents a real dilemma rather than a strawman:

1. **The First Earning** — your first money: things, or gratitude to the people who got you here.
2. **The Offer** — a job that pays triple far away, or less money near the people you love.
3. **The Body Speaks** — push through exhaustion, or practise Sanyam.
4. **Enough** — upgrade endlessly, or decide you already have enough.
5. **The Crack** — repair a broken trust with time, or paper over it with money.
6. **The Reckoning** — gather a fortune to leave behind, or be present for what's left.

At age 78 — “the last room” — both ledgers are shown. The facility you gathered has decayed to a fraction of its peak and stays in the room; the body is ending regardless; only the ‘I’ walks out. The closing line adapts to how you lived: full, starved, or in between.

## 5. Design decisions worth defending

- **A choice, not a quiz.** There is no score and no “correct” button highlighted. We trusted the mechanics to carry the meaning, which is the difference between a lesson and an experience.
- **Reward the Body honestly.** If the Body option felt bad immediately, the point would collapse into moralising. It has to feel good, the way it does in real life, for the slow cost to mean anything.
- **Restraint over spectacle.** Two colours (amber for the Body, teal for the ‘I’), a single seam of light, drifting dust that turns to ash as the body ages. We removed more than we added.
- **Everything is generated, nothing is imported.** No stock images, no template, no audio files. The visuals are CSS and a canvas; the ambient drone and the note on each choice are synthesized live with the Web Audio API. This was both an aesthetic choice (nothing generic) and a practical one (nothing to go missing before a demo).
- **A life-record of dots.** Beneath your age, one dot per chapter quietly fills amber or teal — a small, original touch so you can see the shape of the life you are choosing as you choose it.

## 6. How it is built

A static website, deliberately dependency-free so it runs by double-clicking `index.html`, offline, with no server or install.

- `index.html` — structure only.
- `css/styles.css` — all styling and motion; the palette lives in CSS custom properties at the top.
- `js/stages.js` — the six chapters as plain data, so the script is easy to read and extend.
- `js/atmosphere.js` — the drifting dust; the Body's motes lose their warmth as health falls.
- `js/audio.js` — the synthesized drone and per-choice notes.
- `js/app.js` — a small state machine: cover → premise → life → reveal → takeaway.

Accessibility: keyboard advance with Enter, and `prefers-reduced-motion` is respected for visitors who turn animation down.

## 7. What we learned making it

- **Stating a value and transmitting one are different crafts.** The first draft *explained* Suvidha and Sukh on every screen. It was correct and dead. The version that works mostly stays quiet and lets the meters talk.
- **The course content is sturdier than it looks.** “Suvidha decays, Sukh does not” sounds like a slogan until you make it a rule in code and watch a life play out under it — the rule alone produces the ending, without us writing a moral.
- **Restraint is the hard part.** Every effect we were tempted to add (more colours, faster animation, a number for everything) made the point weaker. Subtraction was the real design work.

## 8. Limitations and where it could go

- It models one cultural shape of a working life; the dilemmas are recognisable but not universal.
- It is single-visitor and self-paced; it is not a group or classroom instrument yet.
- A natural extension is Unit III — the same “you are choosing, and it accumulates” mechanic applied to the four orders of nature and human imbalance.

## 9. How to run / demo

Double-click `index.html`, or serve the folder (`python -m http.server`). Turn **Sound** on before recording. A two- to three-minute walkthrough — cover, a Body-leaning run to around age 52, then let the final room land — is enough to carry the message on video.

---

*Concept, writing, and interaction design are original to this project.*
