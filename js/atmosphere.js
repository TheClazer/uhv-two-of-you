/* ============================================================
   atmosphere.js — drifting dust on a canvas.
   Motes on the left half glow amber (Body); on the right, teal (the 'I').
   As the Body ages, the left motes lose their warmth and turn to ash —
   a quiet, ambient signal of mortality that needs no words.
   Exposes: UHV.atmo.setHealth(0..100)
   ============================================================ */
window.UHV = window.UHV || {};

(function(){
  var cv = document.getElementById('dust');
  var cx = cv.getContext('2d');
  var motes = [];
  var health = 100;          // drives how ashen the left (Body) side looks

  function size(){ cv.width = innerWidth; cv.height = innerHeight; }
  size();
  addEventListener('resize', size);

  for(var i=0;i<70;i++){
    motes.push({
      x:Math.random()*innerWidth, y:Math.random()*innerHeight,
      r:Math.random()*1.6+0.3, s:Math.random()*0.22+0.04,
      a:Math.random()*0.4+0.05, drift:(Math.random()-0.5)*0.18
    });
  }

  function lerp(a,b,t){ return a+(b-a)*t; }

  function tick(){
    cx.clearRect(0,0,cv.width,cv.height);
    var ash = 1 - Math.max(0, Math.min(1, health/100));  // 0 healthy → 1 ashen
    for(var i=0;i<motes.length;i++){
      var m = motes[i];
      m.y -= m.s; m.x += m.drift;
      if(m.y < -4){ m.y = cv.height+4; m.x = Math.random()*cv.width; }
      if(m.x < cv.width/2){
        // Body side: amber fading toward grey ash as health falls
        var r = Math.round(lerp(232,107,ash));
        var g = Math.round(lerp(160,102,ash));
        var b = Math.round(lerp(74,96,ash));
        cx.fillStyle = 'rgba('+r+','+g+','+b+','+(m.a*(1-0.4*ash))+')';
      } else {
        cx.fillStyle = 'rgba(95,212,196,'+m.a+')';
      }
      cx.beginPath(); cx.arc(m.x,m.y,m.r,0,7); cx.fill();
    }
    requestAnimationFrame(tick);
  }
  tick();

  window.UHV.atmo = {
    setHealth:function(h){ health = h; }
  };
})();
