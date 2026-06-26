/* ============================================================
   build-deck.js — generates the EL presentation as a real .pptx.
   Light theme, content-informed palette (amber = Body/Suvidha,
   teal = the 'I'/Sukh). Every visual is a native shape or chart —
   no template, no stock image. Run with pptxgenjs available:
       node slides/build-deck.js
   ============================================================ */
const pptxgen = require("pptxgenjs");
const path = require("path");

const OUT = path.resolve(__dirname, "..", "docs", "The-Two-of-You.pptx");
const LOGO_DARK  = path.resolve(__dirname, "..", "assets", "rv-logo-trans.png");  // near-black mark, for light slides
const LOGO_LIGHT = path.resolve(__dirname, "..", "assets", "rv-logo-white.png");  // warm-white mark, for the dark slide

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";          // 13.333 x 7.5
pres.author = "Rayyan Shaikh · N Harshita · Pooja Nagesh";
pres.title  = "The Two of You";
const W = 13.333, H = 7.5;

/* ---------- palette ---------- */
const BG     = "FFFFFF";
const PANEL  = "F4F3F0";   // very light warm-neutral panel
const INK    = "1C1C24";
const MUTED  = "6E6E79";
const FAINT  = "A6A6AF";
const BODY   = "B36C16";   // amber, darkened for contrast on white
const BODYF  = "E8A04A";   // amber fill
const BODYT  = "FBF1E2";   // amber tint (cards)
const SELF   = "0E7E70";   // teal, darkened for contrast on white
const SELFF  = "4FC3B2";   // teal fill
const SELFT  = "E7F6F2";   // teal tint (cards)
const SEAM   = "C9BBA8";
const GREY   = "B9B6BE";

/* ---------- type ---------- */
const SERIF = "Georgia";              // present on all Windows/Office; contemplative
const SANS  = "Calibri";

const sh = () => ({ type: "outer", color: "1C1C24", blur: 9, offset: 3, angle: 90, opacity: 0.10 });

/* ---------- shared bits ---------- */
function collegeLogo(slide, onDark){
  slide.addImage({ path: onDark ? LOGO_LIGHT : LOGO_DARK, x:11.46, y:0.42, w:1.209, h:0.52, altText:"RV College of Engineering" });
}
function footer(slide, n){
  slide.addText("The Two of You", { x:0.7, y:7.04, w:5, h:0.3, fontFace:SANS, fontSize:9, color:FAINT, charSpacing:2 });
  slide.addText(String(n).padStart(2,"0")+" / 08", { x:11.6, y:7.04, w:1.05, h:0.3, fontFace:SANS, fontSize:9, color:FAINT, align:"right" });
}
function kicker(slide, txt, color){
  slide.addText(txt.toUpperCase(), { x:0.7, y:0.55, w:9, h:0.32, fontFace:SANS, fontSize:11.5, color:color||MUTED, charSpacing:3, bold:true });
}
// a small two-bar meter pair drawn at (x,y); bodyH/selfH are 0..1 fill fractions of height hh
function meterPair(slide, x, y, hh, bodyH, selfH){
  const w = 0.16, gap = 0.26;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x, y:y, w:w, h:hh, rectRadius:0.07, fill:{color:"ECEBE8"}, line:{type:"none"}});
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x, y:y+hh*(1-bodyH), w:w, h:hh*bodyH, rectRadius:0.07, fill:{color:BODYF}, line:{type:"none"}});
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+gap, y:y, w:w, h:hh, rectRadius:0.07, fill:{color:"ECEBE8"}, line:{type:"none"}});
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+gap, y:y+hh*(1-selfH), w:w, h:hh*selfH, rectRadius:0.07, fill:{color:SELFF}, line:{type:"none"}});
}

/* ============================================================
   SLIDE 1 — Title
   ============================================================ */
(function(){
  const s = pres.addSlide();
  s.background = { color: BG };
  collegeLogo(s);

  s.addText("UNIVERSAL HUMAN VALUES  ·  EXPERIENTIAL LEARNING", {
    x:0.9, y:1.0, w:9, h:0.4, fontFace:SANS, fontSize:12.5, color:MUTED, charSpacing:3, bold:true });

  s.addText("The Two of You", {
    x:0.82, y:1.7, w:9.2, h:1.7, fontFace:SERIF, fontSize:74, color:INK });

  s.addText([
    { text:"A lifetime between the ", options:{ color:MUTED } },
    { text:"Body", options:{ color:BODY, italic:true } },
    { text:" and the ", options:{ color:MUTED } },
    { text:"‘I’", options:{ color:SELF, italic:true } },
    { text:".", options:{ color:MUTED } },
  ], { x:0.9, y:3.45, w:9, h:0.6, fontFace:SERIF, fontSize:25, italic:true });

  s.addText("An interactive website where you live one human life, six choices long — and feel, rather than are told, why physical facility and happiness are not the same thing.", {
    x:0.9, y:4.15, w:7.4, h:1.0, fontFace:SANS, fontSize:14.5, color:MUTED, lineSpacingMultiple:1.25 });

  // team
  const team = [
    ["Rayyan Shaikh","1RV24CY044"],
    ["N Harshita","1RV24CY033"],
    ["Pooja Nagesh","1RV24CY038"],
  ];
  team.forEach((t,i)=>{
    const x = 0.9 + i*2.75;
    s.addText(t[0], { x:x, y:5.95, w:2.6, h:0.32, fontFace:SANS, fontSize:14, bold:true, color:INK });
    s.addText(t[1], { x:x, y:6.3,  w:2.6, h:0.3,  fontFace:SANS, fontSize:11.5, color:MUTED, charSpacing:1 });
  });

  // hero: the two columns of light
  const hx = 10.5, hy = 1.85, hh = 3.7;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:hx, y:hy, w:0.5, h:hh, rectRadius:0.22, fill:{color:"F0EEEA"}, line:{type:"none"}});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:hx, y:hy+hh*0.55, w:0.5, h:hh*0.45, rectRadius:0.22, fill:{color:BODYF}, line:{type:"none"}, shadow:sh()});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:hx+1.05, y:hy, w:0.5, h:hh, rectRadius:0.22, fill:{color:"F0EEEA"}, line:{type:"none"}});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:hx+1.05, y:hy+hh*0.12, w:0.5, h:hh*0.88, rectRadius:0.22, fill:{color:SELFF}, line:{type:"none"}, shadow:sh()});
  s.addText("BODY", { x:hx-0.35, y:hy+hh+0.12, w:1.2, h:0.3, fontFace:SANS, fontSize:10.5, color:BODY, align:"center", charSpacing:2, bold:true });
  s.addText("THE ‘I’", { x:hx+0.7, y:hy+hh+0.12, w:1.2, h:0.3, fontFace:SANS, fontSize:10.5, color:SELF, align:"center", charSpacing:2, bold:true });
  s.addText("Suvidha", { x:hx-0.35, y:hy-0.5, w:1.2, h:0.3, fontFace:SERIF, fontSize:13, italic:true, color:MUTED, align:"center" });
  s.addText("Sukh", { x:hx+0.7, y:hy-0.5, w:1.2, h:0.3, fontFace:SERIF, fontSize:13, italic:true, color:MUTED, align:"center" });

  s.addNotes("Open here. 'You are two — a sentient I, and a material Body. The website lets you live one life and choose, again and again, which of the two you feed.' Name the two columns: amber is the Body's facility, teal is the I's happiness.");
})();

/* ============================================================
   SLIDE 2 — The premise / why an experience
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: BG };
  kicker(s, "Why we built an experience, not a poster", MUTED); collegeLogo(s); footer(s,2);

  s.addText("Everyone agrees with the sentence.\nAlmost no one lives it.", {
    x:0.7, y:1.4, w:6.6, h:1.7, fontFace:SERIF, fontSize:34, color:INK, lineSpacingMultiple:1.05 });

  s.addText([
    { text:"“I am not my body; what my body needs is not what I need” ", options:{ } },
    { text:"is easy to nod at in a classroom and almost impossible to keep in mind by Monday.", options:{ color:MUTED } },
  ], { x:0.7, y:3.25, w:6.5, h:1.3, fontFace:SANS, fontSize:15.5, color:INK, lineSpacingMultiple:1.3 });

  s.addText("So we made a choice, not a lecture. The visitor is never told they chose wrong. The discomfort is designed to accumulate quietly — a felt conclusion outlasts a stated one.", {
    x:0.7, y:4.65, w:6.5, h:1.5, fontFace:SANS, fontSize:15.5, color:MUTED, lineSpacingMultiple:1.3 });

  // right: a quote card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x:8.0, y:1.5, w:4.6, h:4.55, rectRadius:0.14, fill:{color:PANEL}, line:{type:"none"}, shadow:sh() });
  s.addText("“", { x:8.25, y:1.5, w:1, h:1, fontFace:SERIF, fontSize:80, color:SEAM });
  s.addText([
    { text:"A lecture ", options:{ color:MUTED } },
    { text:"states", options:{ bold:true, color:INK } },
    { text:" a value.\nAn experience ", options:{ color:MUTED } },
    { text:"transmits", options:{ bold:true, color:INK } },
    { text:" one.", options:{ color:MUTED } },
  ], { x:8.5, y:2.55, w:3.9, h:1.8, fontFace:SERIF, fontSize:27, italic:true, lineSpacingMultiple:1.15 });
  meterPair(s, 8.55, 4.7, 1.05, 0.35, 0.9);
  s.addText("the two of you, all the way through", { x:9.3, y:5.1, w:3.0, h:0.5, fontFace:SANS, fontSize:11, color:MUTED, italic:true });

  s.addNotes("The whole project rests on this: stating a value and transmitting one are different crafts. Our first draft explained everything on every screen and was dead. The version that works mostly stays quiet and lets the visitor do the thing the course warns about.");
})();

/* ============================================================
   SLIDE 3 — Two needs: Suvidha vs Sukh
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: BG };
  kicker(s, "The two needs at the heart of Unit I", MUTED); collegeLogo(s); footer(s,3);
  s.addText("Two needs. Not the same need.", {
    x:0.7, y:1.15, w:11, h:0.7, fontFace:SERIF, fontSize:33, color:INK });

  const cardY = 2.25, cardH = 4.05, cardW = 5.62;
  // Body card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.7, y:cardY, w:cardW, h:cardH, rectRadius:0.14, fill:{color:BODYT}, line:{type:"none"}, shadow:sh()});
  s.addText("THE BODY WANTS", { x:1.05, y:cardY+0.32, w:4, h:0.3, fontFace:SANS, fontSize:11, color:BODY, bold:true, charSpacing:2 });
  s.addText("Suvidha", { x:1.0, y:cardY+0.62, w:4.5, h:0.8, fontFace:SERIF, fontSize:40, color:BODY });
  s.addText("Physical facility — food, comfort, things.", { x:1.05, y:cardY+1.55, w:4.7, h:0.5, fontFace:SANS, fontSize:14.5, color:INK });
  s.addText([
    { text:"Temporary", options:{ bullet:{code:"2014"}, color:INK, breakLine:true } },
    { text:"Needed in limited quantity", options:{ bullet:{code:"2014"}, color:INK, breakLine:true } },
    { text:"Decays the moment you have it", options:{ bullet:{code:"2014"}, color:INK } },
  ], { x:1.15, y:cardY+2.2, w:3.7, h:1.4, fontFace:SANS, fontSize:14, color:INK, paraSpaceAfter:8, lineSpacingMultiple:1.05 });
  meterPair(s, 4.95, cardY+2.25, 1.4, 0.4, 0.4); // illustrative: facility, decaying

  // I card
  const cx = 7.02;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:cx, y:cardY, w:cardW, h:cardH, rectRadius:0.14, fill:{color:SELFT}, line:{type:"none"}, shadow:sh()});
  s.addText("THE ‘I’ WANTS", { x:cx+0.35, y:cardY+0.32, w:4, h:0.3, fontFace:SANS, fontSize:11, color:SELF, bold:true, charSpacing:2 });
  s.addText("Sukh", { x:cx+0.3, y:cardY+0.62, w:4.5, h:0.8, fontFace:SERIF, fontSize:40, color:SELF });
  s.addText("Happiness — trust, respect, gratitude.", { x:cx+0.35, y:cardY+1.55, w:4.7, h:0.5, fontFace:SANS, fontSize:14.5, color:INK });
  s.addText([
    { text:"Continuous", options:{ bullet:{code:"2014"}, color:INK, breakLine:true } },
    { text:"Wanted in unlimited measure", options:{ bullet:{code:"2014"}, color:INK, breakLine:true } },
    { text:"Once earned, it compounds", options:{ bullet:{code:"2014"}, color:INK } },
  ], { x:cx+0.45, y:cardY+2.2, w:3.7, h:1.4, fontFace:SANS, fontSize:14, color:INK, paraSpaceAfter:8, lineSpacingMultiple:1.05 });
  meterPair(s, cx+4.25, cardY+2.25, 1.4, 0.92, 0.92);

  s.addNotes("These two cards are the spine of the piece. Stress the asymmetry: facility is real but temporary and limited; happiness is continuous and unlimited. The whole anxiety of a life comes from trying to buy one with the other.");
})();

/* ============================================================
   SLIDE 4 — The mechanic (original data-viz)
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: BG };
  kicker(s, "We turned the idea into a rule, then let a life run", MUTED); collegeLogo(s); footer(s,4);
  s.addText("One life, two trajectories.", {
    x:0.7, y:1.1, w:8, h:0.7, fontFace:SERIF, fontSize:33, color:INK });

  const labels = ["17","24","31","40","52","64","78"];
  const suvidha = [25, 48, 40, 72, 58, 80, 30];
  const sukh    = [16, 30, 41, 58, 76, 90, 95];
  const bodyLife= [100, 90, 78, 64, 48, 30, 8];

  s.addChart(pres.charts.LINE, [
    { name:"Suvidha (Body · facility)", labels:labels, values:suvidha },
    { name:"Sukh (the ‘I’ · happiness)", labels:labels, values:sukh },
    { name:"The Body’s remaining life", labels:labels, values:bodyLife },
  ], {
    x:0.6, y:1.95, w:8.1, h:4.4,
    chartColors:[BODYF, SELFF, GREY],
    lineSize:3.2, lineSmooth:true,
    showLegend:true, legendPos:"b", legendColor:MUTED, legendFontFace:SANS, legendFontSize:11,
    showTitle:false,
    catAxisLabelColor:MUTED, catAxisLabelFontFace:SANS, catAxisLabelFontSize:11,
    valAxisLabelColor:MUTED, valAxisLabelFontFace:SANS, valAxisLabelFontSize:10,
    valAxisMinVal:0, valAxisMaxVal:100, valAxisMajorUnit:25,
    valGridLine:{ color:"ECECEC", size:0.5 }, catGridLine:{ style:"none" },
    chartArea:{ fill:{ color:BG } },
  });

  // right column: the rule + the four quantities
  const rx = 9.15;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:rx, y:1.95, w:3.45, h:4.4, rectRadius:0.14, fill:{color:PANEL}, line:{type:"none"}, shadow:sh()});
  s.addText("The rule, in four numbers", { x:rx+0.3, y:2.2, w:3, h:0.4, fontFace:SERIF, fontSize:18, color:INK, italic:true });
  s.addText([
    { text:"Suvidha", options:{ bold:true, color:BODY } },
    { text:" rises when fed, but decays ~14% every chapter.", options:{ color:MUTED, breakLine:true } },
  ], { x:rx+0.3, y:2.75, w:2.95, h:0.75, fontFace:SANS, fontSize:12.5, lineSpacingMultiple:1.15 });
  s.addText([
    { text:"Sukh", options:{ bold:true, color:SELF } },
    { text:" rises when fed, and never decays.", options:{ color:MUTED, breakLine:true } },
  ], { x:rx+0.3, y:3.55, w:2.95, h:0.7, fontFace:SANS, fontSize:12.5, lineSpacingMultiple:1.15 });
  s.addText([
    { text:"Health", options:{ bold:true, color:INK } },
    { text:" only ever falls — faster with age.", options:{ color:MUTED, breakLine:true } },
  ], { x:rx+0.3, y:4.3, w:2.95, h:0.7, fontFace:SANS, fontSize:12.5, lineSpacingMultiple:1.15 });
  s.addText([
    { text:"Trust", options:{ bold:true, color:INK } },
    { text:" decides which of three endings you reach.", options:{ color:MUTED, breakLine:true } },
  ], { x:rx+0.3, y:5.0, w:2.95, h:0.7, fontFace:SANS, fontSize:12.5, lineSpacingMultiple:1.15 });
  s.addText("The rule alone produces the ending — we never wrote a moral.", { x:rx+0.3, y:5.75, w:2.95, h:0.5, fontFace:SERIF, fontSize:13.5, italic:true, color:INK });

  s.addNotes("This is the original part: the values become four quantities with simple laws. Amber spikes and collapses because facility is temporary; teal climbs and holds because happiness compounds; grey only falls because the body is perishable. The shape of the ending is produced by the rules, not authored.");
})();

/* ============================================================
   SLIDE 5 — The life: six chapters
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: BG };
  kicker(s, "What the visitor actually does", MUTED); collegeLogo(s); footer(s,5);
  s.addText("One life. Six choices.", {
    x:0.7, y:1.1, w:8, h:0.7, fontFace:SERIF, fontSize:33, color:INK });

  const ch = [
    ["17","The First Earning","Buy the things — or thank the people who got you here."],
    ["24","The Offer","Triple the pay, far away — or less, near the ones you love."],
    ["31","The Body Speaks","Push through exhaustion — or practise Sanyam."],
    ["40","Enough","Upgrade endlessly — or decide you already have enough."],
    ["52","The Crack","Paper over a broken trust — or show up and repair it."],
    ["64","The Reckoning","Gather a fortune to leave — or be present for what’s left."],
  ];
  const colW = 5.85, rowH = 1.28, x0 = 0.7, y0 = 2.05, gx = 0.32, gy = 0.18;
  ch.forEach((c,i)=>{
    const col = i % 2, row = (i - col)/2;
    const x = x0 + col*(colW+gx), y = y0 + row*(rowH+gy);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x, y:y, w:colW, h:rowH, rectRadius:0.1, fill:{color:PANEL}, line:{type:"none"}});
    // age badge
    s.addShape(pres.shapes.OVAL,{x:x+0.25, y:y+0.32, w:0.64, h:0.64, fill:{color:BG}, line:{color:SEAM, width:1}});
    s.addText(c[0], { x:x+0.25, y:y+0.32, w:0.64, h:0.64, fontFace:SERIF, fontSize:20, color:INK, align:"center", valign:"middle" });
    s.addText(c[1], { x:x+1.1, y:y+0.22, w:colW-1.55, h:0.4, fontFace:SERIF, fontSize:18.5, color:INK, bold:false });
    s.addText(c[2], { x:x+1.1, y:y+0.64, w:colW-1.35, h:0.55, fontFace:SANS, fontSize:12, color:MUTED, lineSpacingMultiple:1.05 });
    // the two-option dot pair
    s.addShape(pres.shapes.OVAL,{x:x+colW-0.55, y:y+0.3, w:0.12, h:0.12, fill:{color:BODYF}, line:{type:"none"}});
    s.addShape(pres.shapes.OVAL,{x:x+colW-0.37, y:y+0.3, w:0.12, h:0.12, fill:{color:SELFF}, line:{type:"none"}});
  });

  // life-record dots strip
  s.addText("Beneath your age, one dot per chapter fills amber or teal — the shape of the life you are choosing, as you choose it.", {
    x:0.7, y:6.35, w:9.5, h:0.5, fontFace:SANS, fontSize:12.5, color:MUTED, italic:true });
  const dotsColors = [BODYF,SELFF,SELFF,BODYF,SELFF,SELFF];
  dotsColors.forEach((c,i)=>{
    s.addShape(pres.shapes.OVAL,{x:10.9 + i*0.34, y:6.45, w:0.16, h:0.16, fill:{color:c}, line:{type:"none"}});
  });

  s.addNotes("Six dilemmas across a working life, ages 17 to 64. None is a strawman — each option is genuinely tempting. Chapter three is where Sanyam and health enter explicitly. Demo tip: take a couple of Body choices live so the audience feels the amber number jump.");
})();

/* ============================================================
   SLIDE 6 — The reveal
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: BG };
  kicker(s, "Age 78 · the last room", BODY); collegeLogo(s); footer(s,6);
  s.addText("When it ends, only one of you stays.", {
    x:0.7, y:1.2, w:11.5, h:0.8, fontFace:SERIF, fontSize:34, color:INK });

  // Body stat
  s.addText("THE BODY KEPT", { x:0.9, y:2.5, w:5, h:0.3, fontFace:SANS, fontSize:12, color:BODY, bold:true, charSpacing:2 });
  s.addText("30", { x:0.8, y:2.75, w:3.2, h:1.7, fontFace:SERIF, fontSize:120, color:BODY });
  s.addText("Facility, decayed from a peak of 80. It stays in the room. So does the body.", {
    x:0.95, y:4.55, w:3.7, h:1.0, fontFace:SANS, fontSize:13.5, color:MUTED, lineSpacingMultiple:1.25 });

  // collapsed vs tall bars in the middle
  meterPair(s, 5.55, 2.7, 2.2, 0.30, 0.95);
  s.addText("Suvidha", { x:5.25, y:5.0, w:0.9, h:0.3, fontFace:SANS, fontSize:10, color:BODY, align:"center" });
  s.addText("Sukh", { x:5.85, y:5.0, w:0.9, h:0.3, fontFace:SANS, fontSize:10, color:SELF, align:"center" });

  // I stat
  s.addText("THE ‘I’ BECAME", { x:7.4, y:2.5, w:5, h:0.3, fontFace:SANS, fontSize:12, color:SELF, bold:true, charSpacing:2, align:"right" });
  s.addText("95", { x:8.6, y:2.75, w:3.9, h:1.7, fontFace:SERIF, fontSize:120, color:SELF, align:"right" });
  s.addText("It never decayed. It is the only thing that walks out of the room when the body cannot.", {
    x:8.7, y:4.55, w:3.85, h:1.0, fontFace:SANS, fontSize:13.5, color:MUTED, align:"right", lineSpacingMultiple:1.25 });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:1.6, y:6.05, w:10.1, h:0.78, rectRadius:0.1, fill:{color:PANEL}, line:{type:"none"}});
  s.addText("“You spent a lifetime feeding the one that dies — and starved the one that never does.”", {
    x:1.7, y:6.05, w:9.9, h:0.78, fontFace:SERIF, fontSize:18, italic:true, color:INK, align:"center", valign:"middle" });

  s.addNotes("This is the gut-punch slide. The numbers shown are a Body-leaning run: facility decayed from 80 to 30 and stays behind; the I reached 95 and leaves. The closing line adapts in the actual site — there is a hopeful version for a life that fed the I. Let this slide breathe; pause before reading the line.");
})();

/* ============================================================
   SLIDE 7 — Syllabus mapping
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: BG };
  kicker(s, "Not decoration on the theory — the theory, playable", MUTED); collegeLogo(s); footer(s,7);
  s.addText("Every idea is a mechanic you can see.", {
    x:0.7, y:1.1, w:11.5, h:0.7, fontFace:SERIF, fontSize:33, color:INK });

  const rows = [
    ["Co-existence of the ‘I’ and the Body","The screen is split; two columns of light, one each side.", SELFF],
    ["Needs of the Self vs. the Body","Two meters — Sukh on the right, Suvidha on the left.", SELFF],
    ["Suvidha is temporary, limited","The Body’s meter decays every single chapter.", BODYF],
    ["Sukh is continuous, unlimited","The ‘I’ meter never decays — it only grows.", SELFF],
    ["The Body is a perishable instrument","A life-bar that only ever falls, year on year.", GREY],
    ["Sanyam and health","An explicit chapter: restrain and rest, or burn out.", BODYF],
    ["Natural acceptance","The closing line is recognised, never taught.", SELFF],
  ];
  const y0 = 2.05, rh = 0.66;
  rows.forEach((r,i)=>{
    const y = y0 + i*rh;
    if(i%2===0) s.addShape(pres.shapes.RECTANGLE,{x:0.7, y:y, w:11.95, h:rh, fill:{color:"F7F6F4"}, line:{type:"none"}});
    s.addShape(pres.shapes.OVAL,{x:0.95, y:y+rh/2-0.07, w:0.14, h:0.14, fill:{color:r[2]}, line:{type:"none"}});
    s.addText(r[0], { x:1.35, y:y, w:5.0, h:rh, fontFace:SANS, fontSize:14, bold:true, color:INK, valign:"middle" });
    s.addText(r[1], { x:6.5, y:y, w:6.0, h:rh, fontFace:SANS, fontSize:13.5, color:MUTED, valign:"middle" });
  });
  s.addText("UNIT I", { x:6.5, y:1.78, w:3, h:0.3, fontFace:SANS, fontSize:10, color:FAINT, charSpacing:2, bold:true });
  s.addText("COURSE IDEA", { x:1.35, y:1.78, w:3, h:0.3, fontFace:SANS, fontSize:10, color:FAINT, charSpacing:2, bold:true });

  s.addNotes("Use this to answer the 'where is the academic content?' question directly. Each line of the syllabus has a corresponding rule or visual in the build — nothing is bolted on afterward.");
})();

/* ============================================================
   SLIDE 8 — Close / takeaway + credits
   ============================================================ */
(function(){
  const s = pres.addSlide(); s.background = { color: INK };
  collegeLogo(s, true);
  s.addText("UNIVERSAL HUMAN VALUES", { x:0.9, y:0.7, w:9, h:0.3, fontFace:SANS, fontSize:11, color:"8A8A95", charSpacing:3, bold:true });

  s.addText("You were never only the Body.", {
    x:0.85, y:1.35, w:11.5, h:1.0, fontFace:SERIF, fontSize:48, color:"F3F1EC" });

  s.addText("The whole anxiety of a life is spending on one what only the other could ever buy.", {
    x:0.9, y:2.55, w:8.5, h:0.8, fontFace:SERIF, fontSize:21, italic:true, color:"C9C7CF" });

  // two takeaways
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.9, y:3.65, w:5.5, h:1.55, rectRadius:0.12, fill:{color:"262631"}, line:{type:"none"}});
  s.addText("FOR THE BODY", { x:1.2, y:3.85, w:5, h:0.3, fontFace:SANS, fontSize:11, color:BODYF, bold:true, charSpacing:2 });
  s.addText("Right facility — ensure the need, then feel enough.", { x:1.2, y:4.2, w:4.9, h:0.9, fontFace:SANS, fontSize:14.5, color:"E7E5E0", lineSpacingMultiple:1.2 });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:6.6, y:3.65, w:5.8, h:1.55, rectRadius:0.12, fill:{color:"262631"}, line:{type:"none"}});
  s.addText("FOR THE ‘I’", { x:6.9, y:3.85, w:5, h:0.3, fontFace:SANS, fontSize:11, color:SELFF, bold:true, charSpacing:2 });
  s.addText("Right understanding — harmony, trust, gratitude.", { x:6.9, y:4.2, w:5.2, h:0.9, fontFace:SANS, fontSize:14.5, color:"E7E5E0", lineSpacingMultiple:1.2 });

  s.addText("A self-contained website · no dependencies · every visual and sound generated in the browser.", {
    x:0.9, y:5.45, w:11, h:0.35, fontFace:SANS, fontSize:12.5, color:"9A98A2", italic:true });

  // credits
  const team = [["Rayyan Shaikh","1RV24CY044"],["N Harshita","1RV24CY033"],["Pooja Nagesh","1RV24CY038"]];
  team.forEach((t,i)=>{
    const x = 0.9 + i*3.05;
    s.addText(t[0], { x:x, y:6.15, w:3, h:0.32, fontFace:SANS, fontSize:14, bold:true, color:"F3F1EC" });
    s.addText(t[1], { x:x, y:6.5, w:3, h:0.3, fontFace:SANS, fontSize:11, color:"8A8A95", charSpacing:1 });
  });

  // motif, larger
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:11.7, y:5.95, w:0.2, h:0.95, rectRadius:0.1, fill:{color:BODYF}, line:{type:"none"}});
  s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:12.05, y:5.7, w:0.2, h:1.2, rectRadius:0.1, fill:{color:SELFF}, line:{type:"none"}});

  s.addNotes("Close on the line, then the practical note: it runs by double-clicking index.html, offline, nothing to install. End with the two takeaways — right facility for the Body, right understanding for the I.");
})();

pres.writeFile({ fileName: OUT }).then(()=>console.log("WROTE " + OUT));
