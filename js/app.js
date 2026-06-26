/* ============================================================
   app.js — the experience itself.
   A small state machine moves through five screens:
     cover → premise → life (six chapters) → reveal → takeaway
   It owns the two meters, the body's life-bar, the life-record dots,
   and the atmospheric warmth on each half of the screen.
   ============================================================ */
(function(){
  "use strict";

  var STAGES = window.UHV.STAGES;
  var audio  = window.UHV.audio;
  var atmo   = window.UHV.atmo;

  var FRESH = { facility:0, self:55, health:100, trust:50, peak:0, idx:0, history:[] };
  var S = Object.assign({}, FRESH, { history:[] });

  var stageEl = document.getElementById('stage');
  var hud     = document.getElementById('hud');
  var skipBtn = document.getElementById('skipBtn');

  /* ---------- helpers ---------- */
  function clamp(v){ return Math.max(0, Math.min(100, v)); }
  function el(html){ stageEl.innerHTML = html; return stageEl.firstElementChild; }

  function setAtmosphere(){
    var warm = (S.facility/100)*0.30 * (0.35 + 0.65*(S.health/100));
    var selfA = (S.self/100)*0.30;
    document.documentElement.style.setProperty('--warm-amt', warm.toFixed(3));
    document.documentElement.style.setProperty('--self-amt', selfA.toFixed(3));
    atmo.setHealth(S.health);
  }

  function countUp(node, to){
    var from = parseInt(node.textContent,10) || 0, t0=null, dur=900;
    function step(ts){ if(!t0)t0=ts; var p=Math.min(1,(ts-t0)/dur);
      node.textContent = Math.round(from + (to-from)*(0.5-0.5*Math.cos(p*Math.PI)));
      if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }

  function renderDots(){
    var box = document.getElementById('dots');
    var html = '';
    for(var i=0;i<STAGES.length;i++){
      var cls = 'lifedot';
      if(i < S.history.length) cls += ' ' + S.history[i];
      if(i === S.history.length && S.idx < STAGES.length) cls += ' now';
      html += '<span class="'+cls+'"></span>';
    }
    box.innerHTML = html;
  }

  function updateHUD(animate){
    document.getElementById('fillL').style.height = clamp(S.facility)+'%';
    document.getElementById('fillR').style.height = clamp(S.self)+'%';
    if(animate){
      countUp(document.getElementById('valL'), Math.round(S.facility));
      countUp(document.getElementById('valR'), Math.round(S.self));
    } else {
      document.getElementById('valL').textContent = Math.round(S.facility);
      document.getElementById('valR').textContent = Math.round(S.self);
    }
    var lb = document.getElementById('lifebar');
    lb.style.width = clamp(S.health)+'%';
    lb.style.background = S.health>55 ? 'linear-gradient(to right,#cdbfae,#8a8478)'
                       : S.health>28 ? 'linear-gradient(to right,#b08f6a,#6b6660)'
                                     : 'linear-gradient(to right,#7a6f66,#3c3a40)';
    renderDots();
    setAtmosphere();
  }

  /* ---------- screen: cover ---------- */
  function showCover(){
    hud.classList.remove('show');
    skipBtn.style.display = 'none';
    var s = el(
      '<div class="screen enter">'+
        '<div class="kicker fade-slow">Universal Human Values · an experiential piece</div>'+
        '<h1>You are <span class="amber">two</span>.</h1>'+
        '<div class="lede">A sentient <em>‘I’</em> &mdash; the one that says <em>“I am.”</em><br/>'+
        'And a material <span style="color:var(--body-warm)">Body</span> &mdash; the instrument it lives inside.</div>'+
        '<div class="small">One of you needs <b style="color:var(--body-warm)">physical facility</b> &mdash; food, comfort, things. '+
        'The other needs <b style="color:var(--self-glow)">happiness</b> &mdash; trust, respect, gratitude. '+
        'For one lifetime, you get to choose which one you feed.</div>'+
        '<button class="btn" id="go">Live a life <span class="arrow">&rarr;</span></button>'+
        '<div class="hint">A choice every few years &middot; about nine minutes &middot; one life</div>'+
      '</div>');
    s.querySelector('#go').onclick = showPremise;
  }

  /* ---------- screen: premise ---------- */
  function showPremise(){
    var s = el(
      '<div class="screen enter">'+
        '<div class="kicker">Before you begin</div>'+
        '<div class="stageTitle">Two needs. They are not the same.</div>'+
        '<div class="defs">'+
          '<div class="def body"><div class="word">The Body wants</div><h3>Suvidha</h3>'+
            '<p>Physical facility. Utterly real &mdash; but <em>temporary</em>, needed in <em>limited</em> quantity, and it <em>decays</em> the moment you have it. The body itself? It ages, every single year, no matter what you buy.</p>'+
            '<span class="tag">measurable &middot; runs out</span></div>'+
          '<div class="def self"><div class="word">The ‘I’ wants</div><h3>Sukh</h3>'+
            '<p>Happiness. Trust, respect, gratitude, right understanding. <em>Continuous</em>, wanted in <em>unlimited</em> measure, and once earned it doesn’t leave the room when the body does.</p>'+
            '<span class="tag">felt &middot; compounds</span></div>'+
        '</div>'+
        '<div class="small">Watch the two columns of light at the edges of the screen. The left is the Body. The right is you. The dots below your age remember every choice.</div>'+
        '<button class="btn" id="begin">Age 17 <span class="arrow">&rarr;</span></button>'+
      '</div>');
    s.querySelector('#begin').onclick = startLife;
  }

  /* ---------- screen: the life ---------- */
  function startLife(){
    S.idx = 0;
    hud.classList.add('show');
    updateHUD(false);
    renderStage();
  }

  function renderStage(){
    var st = STAGES[S.idx];
    document.getElementById('ageNum').textContent = st.age;
    renderDots();
    var s = el(
      '<div class="screen enter">'+
        '<div class="kicker">Age '+st.age+' &middot; chapter '+(S.idx+1)+' of '+STAGES.length+'</div>'+
        '<div class="stageTitle">'+st.title+'</div>'+
        '<div class="prompt">'+st.prompt+'</div>'+
        '<div class="choices">'+ card('body', st.L) + card('self', st.R) +'</div>'+
      '</div>');
    s.querySelectorAll('.choice').forEach(function(c){
      c.onclick = function(){ choose(c.getAttribute('data-side')); };
    });
  }

  function card(kind, c){
    return '<div class="choice '+kind+'" data-side="'+kind+'">'+
      '<div class="ctag">'+c.tag+'</div>'+
      '<div class="ctext">'+c.text+'</div>'+
      '<div class="feed">'+c.feed+'</div></div>';
  }

  function choose(side){
    var st = STAGES[S.idx];
    var opt = side === 'body' ? st.L : st.R;
    S.history.push(side);
    audio.note(side);
    pulse(side);

    // facility is temporary: what you already gathered decays a little each chapter
    S.facility = clamp(S.facility * 0.86);
    // the body ages no matter what you choose, faster later in life
    S.health   = clamp(S.health - (5 + S.idx*1.5));
    // apply the choice
    S.facility = clamp(S.facility + opt.d.facility);
    S.self     = clamp(S.self     + opt.d.self);
    S.health   = clamp(S.health   + opt.d.health);
    S.trust    = clamp(S.trust    + opt.d.trust);
    S.peak     = Math.max(S.peak, S.facility);

    updateHUD(true);

    var last = S.idx === STAGES.length-1;
    var s = el(
      '<div class="screen enter">'+
        '<div class="consequence">“'+opt.line+'”</div>'+
        '<button class="btn" id="next">'+(last?'See where it led':'The years pass')+' <span class="arrow">&rarr;</span></button>'+
      '</div>');
    s.querySelector('#next').onclick = function(){
      S.idx++;
      if(S.idx < STAGES.length) renderStage(); else showReveal();
    };
  }

  /* ---------- screen: reveal ---------- */
  function showReveal(){
    S.facility = clamp(S.facility * 0.82);          // one last decay
    S.health   = clamp(Math.min(S.health, 16));     // the body is ending, regardless
    updateHUD(true);

    var verdict;
    if(S.self >= 74){
      verdict = "The body is ending, the way every body does — leaving its comforts in this room. But the ‘I’ you spent a life feeding does not end here. It is still alive, out there, in everyone you trusted, thanked, restrained yourself for, and stayed close to.";
    } else if(S.self <= 36){
      verdict = "You got almost everything the Body wanted. The Body is dying anyway — it always was. And the one thing that was never going to die, the ‘I’ that was actually you, you let it starve in a room full of things.";
    } else {
      verdict = "You fed both. The Body got its comforts, and is leaving every one of them behind. The ‘I’ got just enough to not leave empty. A whole life spent learning the difference between what you truly needed and what you were sold.";
    }

    el(
      '<div class="screen enter">'+
        '<div class="kicker">Age 78 &middot; the last room</div>'+
        '<div class="stageTitle">When it ends, only one of you stays.</div>'+
        '<div class="ledger">'+
          '<div class="col body"><div class="clabel">The Body kept</div><div class="csub">physical facility &middot; suvidha</div>'+
            '<div class="cnum" id="rf">0</div>'+
            '<div class="cnote">You gathered up to <b style="color:var(--body-warm)">'+Math.round(S.peak)+'</b> over a lifetime. It kept decaying. None of it leaves this room — and neither does the body.</div></div>'+
          '<div class="col self"><div class="clabel">The ‘I’ became</div><div class="csub">happiness &middot; sukh</div>'+
            '<div class="cnum" id="rs">0</div>'+
            '<div class="cnote">This did not decay. It is the only thing that walks out of the room when the body cannot.</div></div>'+
        '</div>'+
        '<div class="verdict">“'+verdict+'”</div>'+
        '<button class="btn" id="toEnd">What were the two of you, really? <span class="arrow">&rarr;</span></button>'+
      '</div>');
    countUp(document.getElementById('rf'), Math.round(S.facility));
    countUp(document.getElementById('rs'), Math.round(S.self));
    document.getElementById('toEnd').onclick = showTakeaway;
  }

  /* ---------- screen: takeaway ---------- */
  function showTakeaway(){
    hud.classList.remove('show');
    el(
      '<div class="screen enter">'+
        '<div class="kicker">Natural acceptance was telling you all along</div>'+
        '<div class="stageTitle">You were never only the Body.</div>'+
        '<div class="defs">'+
          '<div class="def body"><div class="word">For the Body</div><h3>Right facility</h3>'+
            '<p>Identify physical need, ensure it, and feel <em>enough</em>. Suvidha is real and necessary — but it was meant to be a means, in the right quantity, not the whole pursuit of a life.</p></div>'+
          '<div class="def self"><div class="word">For the ‘I’</div><h3>Right understanding</h3>'+
            '<p>Happiness comes from harmony — in yourself, in relationship, in nature. From trust and respect, not things. It is continuous, and there is no limit to how much you can have.</p></div>'+
        '</div>'+
        '<div class="lede">The whole anxiety of a life is spending on one<br/>what only the other could ever buy.</div>'+
        '<div class="small">Most of us are taught to grow the left column. We were two all along. The right one was you.</div>'+
        '<button class="btn" id="again">Live it again <span class="arrow">&#8635;</span></button>'+
        '<div class="hint">made for Universal Human Values &middot; ‘Understanding Harmony in the Human Being’</div>'+
      '</div>');
    document.getElementById('again').onclick = function(){
      S = Object.assign({}, FRESH, { history:[] });
      updateHUD(false);
      showCover();
    };
  }

  /* ---------- the chosen half brightens for a beat ---------- */
  function pulse(side){
    var half = document.getElementById(side === 'body' ? 'halfL' : 'halfR');
    if(half.animate){
      half.animate(
        [{filter:'brightness(1)'},{filter:'brightness(1.9)'},{filter:'brightness(1)'}],
        {duration:900, easing:'ease-out'});
    }
  }

  /* ---------- input ---------- */
  document.getElementById('audioBtn').onclick = function(){ audio.toggle(this); };
  addEventListener('keydown', function(e){
    if(e.key === 'Enter'){ var b = stageEl.querySelector('.btn, #go'); if(b) b.click(); }
  });

  showCover();
})();
