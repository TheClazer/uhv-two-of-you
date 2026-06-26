# The Two of You

*An interactive Universal Human Values piece on the co-existence of the sentient ‘I’ and the material Body.*

You play one human life, six choices long. At every turn you can feed the **Body** — its physical facility (*Suvidha*) — or the **‘I’** — its happiness (*Sukh*). Two columns of light at the edges of the screen rise and fall with what you choose. The Body's facility keeps decaying; the Body itself keeps ageing, no matter what you buy. At the end, only one of the two of you walks out of the room.

The piece is built for the Unit-I theme *Understanding Harmony in the Human Being — Harmony in Myself*: the human being as a co-existence of the self and the body, the difference between their needs, and *Sanyam* and health as the harmony between them.

---

## Run it

It is a static site with **no build step and no dependencies**. Either:

- **Double-click `index.html`** — it runs straight from the file system, offline. (Web fonts load from Google Fonts when online and fall back to Georgia/Inter when not.)
- Or serve the folder, e.g. `python -m http.server` and open `http://localhost:8000`.

Click **Sound** (bottom-left) before presenting — a low ambient drone and a soft note on each choice are synthesized in the browser, so there are no audio files to misplace.

## Controls

| Action | How |
| --- | --- |
| Advance | Click the button, or press **Enter** |
| Choose | Click a card — left feeds the Body, right feeds the ‘I’ |
| Sound on/off | Button, bottom-left |
| Replay | *Live it again*, on the final screen |

## Project structure

```
.
├── index.html          # markup + script/style links only
├── css/
│   └── styles.css      # all styling and animation; theme tokens at the top
├── js/
│   ├── stages.js       # the six life chapters as data (easy to edit/extend)
│   ├── atmosphere.js   # canvas dust; the Body side turns ashen as it ages
│   ├── audio.js        # synthesized drone + per-choice notes (Web Audio)
│   └── app.js          # state machine: cover → premise → life → reveal → takeaway
├── assets/
│   └── favicon.svg     # the two-halves mark
├── docs/
│   └── REPORT.md       # the EL written report
└── README.md
```

## How the model works

Four quantities move through the life:

- **facility** *(Suvidha)* — rises with Body choices, but **decays ~14% every chapter**; facility is real but temporary.
- **self** *(Sukh)* — rises with ‘I’ choices, **never decays**; once earned, it stays.
- **health** — the Body's remaining life. **Only ever falls**, faster with age and faster still when *Sanyam* is neglected.
- **trust** — relationship capital, folded into which of three endings you reach.

Because the Body choices feel rewarding in the moment (the amber number jumps), the weight is meant to *accumulate* rather than arrive as a single shock — the realisation lands only in the last room, when the facility has quietly decayed and the body is ending regardless.

## Credits

Made as an Experiential Learning project for **Universal Human Values**.

- Rayyan Shaikh — 1RV24CY044
- N Harshita — 1RV24CY033
- Pooja Nagesh — 1RV24CY038

Concept, copy, and interaction design are original to this project. No template, image asset, or audio file is used — all visuals and sound are generated in-browser.
