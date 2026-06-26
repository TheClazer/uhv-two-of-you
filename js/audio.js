/* ============================================================
   audio.js — everything you hear is synthesized in the browser.
   No audio files ship with the project, so nothing can go missing
   before a demo. A slow low drone sets the mood; each choice plays
   one soft note — a low amber tone for the Body, a higher teal tone
   for the 'I'.
   Exposes: UHV.audio.toggle(buttonEl) and UHV.audio.note('body'|'self')
   ============================================================ */
window.UHV = window.UHV || {};

(function(){
  var actx = null, master = null, droneGain = null, on = false;

  function build(){
    actx = new (window.AudioContext || window.webkitAudioContext)();
    master = actx.createGain();
    master.gain.value = 0.9;
    master.connect(actx.destination);

    // ----- the drone -----
    droneGain = actx.createGain();
    droneGain.gain.value = 0;
    droneGain.connect(master);

    var filt = actx.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.value = 620;
    filt.connect(droneGain);

    [55, 55.4, 82.4].forEach(function(f,i){
      var o = actx.createOscillator();
      o.type = 'sine'; o.frequency.value = f;
      var g = actx.createGain();
      g.gain.value = (i===2) ? 0.18 : 0.4;
      var lfo = actx.createOscillator();        // slow breathing on amplitude
      lfo.frequency.value = 0.06 + i*0.017;
      var lg = actx.createGain(); lg.gain.value = 0.18;
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(filt);
      o.start(); lfo.start();
    });
  }

  function ensure(){
    if(!actx) build();
    if(actx.state === 'suspended') actx.resume();
  }

  window.UHV.audio = {
    toggle:function(btn){
      ensure();
      on = !on;
      droneGain.gain.cancelScheduledValues(actx.currentTime);
      droneGain.gain.linearRampToValueAtTime(on ? 0.16 : 0, actx.currentTime + 1.2);
      if(btn){
        btn.classList.toggle('on', on);
        btn.lastChild.textContent = on ? ' Sound on' : ' Sound';
      }
    },
    isOn:function(){ return on; },
    // a single plucked note when a choice is made
    note:function(side){
      if(!on || !actx) return;
      var t = actx.currentTime;
      var o = actx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = side === 'body' ? 174.6 : 261.6;  // F3 amber · C4 teal
      var g = actx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.10, t + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + 1.7);
    }
  };
})();
