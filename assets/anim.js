/* SVG animation engine + original knot/stitch animations. Frame sequences use local public-domain diagrams. */
(function(){
const A = window.APP = window.APP || {};
const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs, parent){
  const e = document.createElementNS(NS, tag);
  if (attrs) {
    Object.keys(attrs).forEach(function(k){
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'href') e.setAttributeNS('http://www.w3.org/1999/xlink', 'href', attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
  }
  if (parent) parent.appendChild(e);
  return e;
}
function html(tag, attrs, parent){
  const e = document.createElement(tag);
  if (attrs) {
    Object.keys(attrs).forEach(function(k){
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k === 'class') e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
  }
  if (parent) parent.appendChild(e);
  return e;
}
function reduceMotion(){
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e){ return false; }
}
function lerp(a,b,t){ return a + (b-a)*t; }
function ease(t){ return t<.5 ? 2*t*t : -1+(4-2*t)*t; }

function controls(host, api){
  const bar = html('div', {class:'player'}, host);
  const prev = html('button', {class:'ab ghost', type:'button'}, bar);
  prev.setAttribute('data-i','prev'); prev.textContent = A.t('prev','Previous');
  const play = html('button', {class:'ab primary', type:'button', id:''}, bar);
  play.setAttribute('data-play','1');
  const next = html('button', {class:'ab ghost', type:'button'}, bar);
  next.setAttribute('data-i','next'); next.textContent = A.t('next','Next');
  const restart = html('button', {class:'ab ghost', type:'button'}, bar);
  restart.setAttribute('data-i','restart'); restart.textContent = A.t('restart','Restart');
  const spd = html('div', {class:'speed'}, bar);
  [0.5,1,1.5].forEach(function(s){
    const b = html('button', {class:'ab ghost'+(api.speed===s?' on':''), type:'button', text:s+'×'}, spd);
    b.addEventListener('click', function(){ api.setSpeed(s); spd.querySelectorAll('.ab').forEach(function(x){ x.classList.toggle('on', x===b); }); });
  });
  const dots = html('div', {class:'dots'}, bar);
  function relabel(){
    play.textContent = api.playing ? A.t('pause','Pause') : A.t('play','Play');
    prev.textContent = A.t('prev','Previous');
    next.textContent = A.t('next','Next');
    restart.textContent = A.t('restart','Restart');
  }
  prev.addEventListener('click', function(){ api.prev(); });
  next.addEventListener('click', function(){ api.next(); });
  play.addEventListener('click', function(){ api.toggle(); relabel(); });
  restart.addEventListener('click', function(){ api.restart(); relabel(); });
  api._relabel = relabel;
  api._playBtn = play;
  api._dots = dots;
  relabel();
  return {bar:bar, relabel:relabel, dots:dots};
}

function paintDots(dots, n, i){
  dots.innerHTML = '';
  for (let k=0;k<n;k++){
    const d = html('button', {class:'dot'+(k===i?' on':(k<i?' done':'')), type:'button'}, dots);
    d.setAttribute('aria-label', A.t('stepN','Step')+' '+(k+1));
    d.addEventListener('click', function(){ dots._go && dots._go(k); });
  }
}

function captionBox(host){
  const cap = html('div', {class:'caption'}, host);
  const t = html('b', {}, cap);
  const p = html('div', {}, cap);
  return {set:function(title, text, i, n){
    t.textContent = A.t('stepN','Step')+' '+(i+1)+' '+A.t('of','of')+' '+n+' — '+title;
    p.textContent = text || '';
  }};
}

/* ---------- Frame-sequence player (local SVG files) ---------- */
A.mountFrameAnim = function(host, frames, opts){
  opts = opts || {};
  host.innerHTML = '';
  const wrap = html('div', {}, host);
  const stage = html('div', {class:'fig-light stage-wrap'}, wrap);
  const img = html('img', {alt: frames[0] && frames[0].title || 'Animation frame'}, stage);
  img.setAttribute('width','800');
  img.setAttribute('height','600');
  const cap = captionBox(wrap);
  let i = 0, playing = false, speed = 1, timer = null, t0 = 0, acc = 0;
  const dur = (opts.duration || 1800);
  const api = {
    get playing(){ return playing; },
    speed:1,
    setSpeed:function(s){ speed=s; api.speed=s; },
    show:function(idx, frac){
      i = Math.max(0, Math.min(frames.length-1, idx));
      const f = frames[i];
      img.src = 'assets/diagrams/' + f.file;
      img.alt = f.title || '';
      cap.set(f.title || '', f.cap || f.caption || '', i, frames.length);
      paintDots(ui.dots, frames.length, i);
    },
    next:function(){ acc=0; api.show(Math.min(i+1, frames.length-1)); if(i===frames.length-1) api.pause(); },
    prev:function(){ acc=0; api.show(Math.max(i-1,0)); },
    restart:function(){ acc=0; api.pause(); api.show(0); },
    pause:function(){ playing=false; if(timer){ cancelAnimationFrame(timer); timer=null; } if(api._relabel) api._relabel(); },
    toggle:function(){ if(playing) api.pause(); else api.play(); },
    play:function(){
      if (reduceMotion()){ api.next(); return; }
      playing=true; if(api._relabel) api._relabel();
      t0 = performance.now();
      function tick(now){
        if(!playing) return;
        acc += (now-t0)*speed; t0=now;
        if(acc >= dur){
          acc = 0;
          if(i >= frames.length-1){ api.pause(); return; }
          api.show(i+1);
        }
        timer = requestAnimationFrame(tick);
      }
      timer = requestAnimationFrame(tick);
    }
  };
  const ui = controls(wrap, api);
  ui.dots._go = function(k){ acc=0; api.show(k); };
  api.show(0);
  return api;
};

/* ---------- Procedural SVG player ---------- */
function applyHandMirror(root){
  const left = (window.APP && APP._hand==='left') || (A._hand==='left');
  if(left){
    root.setAttribute('transform','translate(440,0) scale(-1,1)');
    root.querySelectorAll('text').forEach(function(tx){
      const x=parseFloat(tx.getAttribute('x')||0);
      const y=parseFloat(tx.getAttribute('y')||0);
      tx.setAttribute('transform','translate('+x+','+y+') scale(-1,1) translate('+(-x)+','+(-y)+')');
    });
    const L=root.querySelector('#Llab'), R=root.querySelector('#Rlab');
    if(L) L.textContent='R';
    if(R) R.textContent='L';
  } else {
    root.removeAttribute('transform');
    root.querySelectorAll('text').forEach(function(tx){ tx.removeAttribute('transform'); });
  }
}

function mountProc(host, steps, build, draw){
  host.innerHTML = '';
  const wrap = html('div', {}, host);
  const stage = html('div', {class:'stage-wrap'}, wrap);
  const svg = el('svg', {viewBox:'0 0 440 280', role:'img', 'aria-label':'Animation'}, stage);
  el('rect', {x:0,y:0,width:440,height:280,fill:'#f4efe4'}, svg);
  const root = el('g', {id:'scene'}, svg);
  build(root, el);
  applyHandMirror(root);
  const cap = captionBox(wrap);
  let i=0, playing=false, speed=1, timer=null, t0=0, acc=0;
  function duration(step){ return step.dur || 1700; }
  const api = {
    get playing(){ return playing; },
    speed:1,
    setSpeed:function(s){ speed=s; api.speed=s; },
    show:function(idx, t){
      i = Math.max(0, Math.min(steps.length-1, idx));
      const s = steps[i];
      const tt = (t==null? 1 : t);
      draw(root, i, reduceMotion()?1:tt, el);
      cap.set(s.title, s.text, i, steps.length);
      paintDots(ui.dots, steps.length, i);
    },
    next:function(){ acc=0; if(i>=steps.length-1){ api.show(i,1); api.pause(); } else api.show(i+1, reduceMotion()?1:0); },
    prev:function(){ acc=0; api.show(Math.max(i-1,0),1); },
    restart:function(){ acc=0; api.pause(); api.show(0, reduceMotion()?1:0); },
    pause:function(){ playing=false; if(timer){ cancelAnimationFrame(timer); timer=null; } if(api._relabel) api._relabel(); },
    toggle:function(){ if(playing) api.pause(); else api.play(); },
    play:function(){
      playing=true; if(api._relabel) api._relabel();
      if (reduceMotion()){ if(i<steps.length-1) api.show(i+1,1); else api.pause(); return; }
      t0 = performance.now();
      function tick(now){
        if(!playing) return;
        acc += (now-t0)*speed; t0=now;
        const d = duration(steps[i]);
        let t = Math.min(1, acc/d);
        api.show(i, ease(t));
        if(t>=1){
          acc=0;
          if(i>=steps.length-1){ api.pause(); return; }
          i += 1;
          api.show(i, 0);
        }
        timer = requestAnimationFrame(tick);
      }
      timer = requestAnimationFrame(tick);
    }
  };
  const ui = controls(wrap, api);
  ui.dots._go = function(k){ acc=0; api.show(k,1); };
  api.show(0, 1);
  return api;
}

/* Shared tissue (plan view) */
function woundPad(g, E){
  E('rect', {x:40,y:118,width:360,height:70,rx:8,fill:'#e8d3b0',stroke:'#c9a882','stroke-width':1}, g);
  E('path', {d:'M50 153 H390', stroke:'#7a3a3a', 'stroke-width':2, 'stroke-linecap':'round', fill:'none', 'stroke-dasharray':'4 3', id:'woundLine'}, g);
  E('text', {x:220,y:26, 'text-anchor':'middle', fill:'#5a4a3a', 'font-size':12, 'font-family':'DM Sans,sans-serif', text:'Skin surface  ·  red = short end  ·  blue = long end'}, g);
}

function needleHolder(g, E, x, y, rot, open){
  const grp = E('g', {id:'holder', transform:'translate('+x+','+y+') rotate('+rot+')'}, g);
  E('rect', {x:-7,y:-8,width:14,height:70,rx:3,fill:'#8a97a3',stroke:'#334', 'stroke-width':1}, grp);
  const gap = open?6:1.5;
  E('rect', {x:-8-gap,y:-22,width:8,height:20,rx:2,fill:'#b9c3cc',stroke:'#334'}, grp);
  E('rect', {x:gap,y:-22,width:8,height:20,rx:2,fill:'#b9c3cc',stroke:'#334'}, grp);
  E('circle', {cx:0,cy:18,r:3.2,fill:'#334'}, grp);
  return grp;
}

function setHolder(g, x,y,rot,open){
  const h = g.querySelector('#holder');
  if(!h) return;
  h.setAttribute('transform', 'translate('+x+','+y+') rotate('+rot+')');
  const jaws = h.querySelectorAll('rect');
  // first rect is shaft; 2 and 3 are jaws
}

/* Cross-section layers */
function crossSection(g, E, gap){
  gap = gap==null?14:gap;
  const mid=220;
  // fat
  E('rect', {x:20,y:170,width:400,height:90,fill:'#f0dcad'}, g);
  // dermis
  E('rect', {x:20,y:110,width:400,height:62,fill:'#d18a86'}, g);
  // epidermis
  E('rect', {x:20,y:96,width:400,height:16,fill:'#e8b9a0'}, g);
  // labels
  E('text', {x:28,y:108,fill:'#5a3', 'font-size':9, 'font-family':'DM Sans,sans-serif', text:'Epidermis'}, g);
  E('text', {x:28,y:148,fill:'#5a3030', 'font-size':9, 'font-family':'DM Sans,sans-serif', text:'Dermis'}, g);
  E('text', {x:28,y:210,fill:'#6a5a20', 'font-size':9, 'font-family':'DM Sans,sans-serif', text:'Subcutis'}, g);
  // wound gap as two flaps
  const w = E('g', {id:'flaps'}, g);
  E('path', {id:'leftFlap', d:flapPath(-1, gap, 0), fill:'#f4efe4', stroke:'#c9a882'}, w);
  E('path', {id:'rightFlap', d:flapPath(1, gap, 0), fill:'#f4efe4', stroke:'#c9a882'}, w);
  return w;
}
function flapPath(side, gap, evert){
  // side -1 left, +1 right; gap pixels from midline; evert lifts edges
  const m=220, top=96, bot=260;
  const x0 = side<0 ? 20 : 420;
  const x1 = m + side*gap;
  const ev = evert||0;
  if(side<0){
    return 'M'+x0+' '+top+' H'+x1+' L'+(x1- ev)+' '+(top+16)+' L'+(x1+4)+' 172 L'+(x1+2)+' '+bot+' H'+x0+' Z';
  }
  return 'M'+x0+' '+top+' H'+x1+' L'+(x1+ ev)+' '+(top+16)+' L'+(x1-4)+' 172 L'+(x1-2)+' '+bot+' H'+x0+' Z';
}
function setGap(g, gap, evert){
  const L=g.querySelector('#leftFlap'), R=g.querySelector('#rightFlap');
  if(L) L.setAttribute('d', flapPath(-1,gap,evert||0));
  if(R) R.setAttribute('d', flapPath(1,gap,evert||0));
}

function curvedNeedle(E, parent, id){
  const g = E('g', {id:id||'needle'}, parent);
  // curved cutting needle pointing along +x of local frame, tip at 0,0 after rotate
  E('path', {d:'M0 0 C 8 -16 28 -22 46 -8 L 43 -5 C 28 -16 12 -12 2 2 Z', fill:'#6a7380', stroke:'#222', 'stroke-width':0.7}, g);
  E('circle', {cx:40,cy:-7,r:1.4,fill:'#8CDCC8'}, g);
  return g;
}
function placeOnPath(needle, pathEl, t, offsetAngle){
  const len = pathEl.getTotalLength();
  const p = pathEl.getPointAtLength(Math.max(0, Math.min(1,t))*len);
  const p2 = pathEl.getPointAtLength(Math.max(0, Math.min(1,t+0.02))*len);
  const ang = Math.atan2(p2.y-p.y, p2.x-p.x)*180/Math.PI + (offsetAngle||0);
  needle.setAttribute('transform', 'translate('+p.x+','+p.y+') rotate('+ang+')');
  needle.setAttribute('visibility', (t<=0 || t>1.02)?'hidden':'visible');
}

function dashDraw(path, t){
  let len;
  try { len = path.getTotalLength(); } catch(e){ return; }
  path.style.strokeDasharray = String(len);
  path.style.strokeDashoffset = String(len*(1-Math.max(0,Math.min(1,t))));
}

A._animHelpers = {el:el, html:html, mountProc:mountProc, woundPad:woundPad, needleHolder:needleHolder, crossSection:crossSection, setGap:setGap, curvedNeedle:curvedNeedle, placeOnPath:placeOnPath, dashDraw:dashDraw, lerp:lerp, flapPath:flapPath};

/* Original instrument / hand-tie animations (red short end, blue long end). */
function instrumentSteps(isSurgeon){
  const wrapWord = isSurgeon ? 'Wrap the long (blue) strand TWICE around the holder.' : 'Wrap the long (blue) strand ONCE around the holder.';
  return [
    {title:'Set up', dur:1400, text:'Short (red) end on the left, long (blue) end on the right. The suture has already been passed through the wound.'},
    {title:'Place the holder', dur:1400, text:'Bring the needle holder across the wound, over the short end, ready to receive a wrap.'},
    {title:isSurgeon?'Double wrap':'Wrap once', dur:1800, text:wrapWord},
    {title:'Grasp the short end', dur:1500, text:'Open the jaws, grasp the tip of the red short end, and prepare to pull it through the loop.'},
    {title:'Pull through and lay the throw', dur:1800, text:'Pull the short end through and lay the throw down to the tissue — not up in the air.'},
    {title:'Reverse the wrap', dur:1800, text:'The next wrap goes in the OPPOSITE direction so the knot will be square, not a granny.'},
    {title:'Second throw', dur:1600, text:'Grasp the short end again, pull through, and cinch a square knot onto the first throw.'},
    {title:'Finished knot', dur:1400, text:'The knot sits to one side of the wound. Add further opposite throws for security, then cut tails.'}
  ];
}

function buildInstrument(g, E){
  A._animHelpers.woundPad(g, E);
  E('path', {id:'blue', d:'', fill:'none', stroke:'#2a5db0', 'stroke-width':4, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  E('path', {id:'red', d:'', fill:'none', stroke:'#c42a2a', 'stroke-width':4, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  E('circle', {id:'redTip', r:4.5, fill:'#c42a2a'}, g);
  E('circle', {id:'blueTip', r:4.5, fill:'#2a5db0'}, g);
  E('path', {id:'loop', d:'', fill:'none', stroke:'#2a5db0', 'stroke-width':4, 'stroke-linecap':'round'}, g);
  E('g', {id:'knotMark'}, g);
  A._animHelpers.needleHolder(g, E, 340, 90, -20, 0);
}

function holdAt(g, x,y,rot,open){
  const h=g.querySelector('#holder');
  if(!h) return;
  h.setAttribute('transform','translate('+x+','+y+') rotate('+rot+')');
  const rects=h.querySelectorAll('rect');
  if(rects.length>=3){
    const gap = open?6:1.5;
    rects[1].setAttribute('x', String(-8-gap));
    rects[2].setAttribute('x', String(gap));
  }
}

function drawInstrument(g, step, t, E){
  const L = A._animHelpers.lerp;
  // positions
  let hx=340, hy=90, hr=-20, open=0;
  let rx=110, ry=150, bx=330, by=150;
  let loopT=0, loopDir=1;
  let knot=0, laid=0;
  if(step===0){ /* setup */ }
  if(step===1){ hx=L(340,220,t); hy=L(90,118,t); hr=L(-20,0,t); }
  if(step>=2){ hx=220; hy=118; hr=0; }
  if(step===2){ loopT=t; loopDir=1; }
  if(step>=3 && step<5){ loopT=1; }
  if(step===3){ open=t>0.2&&t<0.85?1:0; rx=L(110,210,Math.max(0,(t-0.15)/0.7)); ry=L(150,125,Math.max(0,(t-0.15)/0.7)); if(t>0.5){hx=L(220,200,t);} }
  if(step===4){ open=0; rx=L(200,130,t); ry=L(125,148,t); bx=L(330,300,t); by=L(150,148,t); laid=t; loopT=1-t; hx=L(200,220,t); }
  if(step===5){ hx=220; hy=118; loopT=t; loopDir=-1; rx=130; ry=148; bx=300; by=148; laid=1; }
  if(step>=6){ laid=1; }
  if(step===6){ open=t>0.2&&t<0.8?1:0; rx=L(130,210,t); loopT=1-t; knot=t; hx=L(220,205,t);}
  if(step>=7){ knot=1; hx=250; hy=90; hr=-15; rx=150; ry=142; bx=290; by=142; loopT=0; }

  holdAt(g,hx,hy,hr,open);
  const red=g.querySelector('#red'), blue=g.querySelector('#blue'), loop=g.querySelector('#loop');
  const rTip=g.querySelector('#redTip'), bTip=g.querySelector('#blueTip');
  red.setAttribute('d', 'M80 200 C 90 160, 100 152, '+rx+' '+ry);
  blue.setAttribute('d', 'M360 200 C 350 160, 340 152, '+bx+' '+by);
  rTip.setAttribute('cx', rx); rTip.setAttribute('cy', ry);
  bTip.setAttribute('cx', bx); bTip.setAttribute('cy', by);

  const R=22;
  const sweep = loopDir>=0 ? 1 : 0;
  // loop around holder
  const la = 220, lb = 118;
  loop.setAttribute('d', 'M '+(la+R)+' '+lb+' A '+R+' '+R+' 0 1 '+sweep+' '+(la-R)+' '+lb+' A '+R+' '+R+' 0 1 '+sweep+' '+(la+R)+' '+lb);
  A._animHelpers.dashDraw(loop, loopT);
  loop.setAttribute('stroke', loopDir>=0?'#2a5db0':'#1d3f80');

  const km=g.querySelector('#knotMark');
  km.innerHTML='';
  if(knot>0.05 || laid>0.7){
    const k=E('g', {transform:'translate(220,150) scale('+Math.max(0.2, knot||laid)+')'}, km);
    E('path', {d:'M-10 0 C -6 -8, 6 -8, 10 0 C 6 8, -6 8, -10 0', fill:'none', stroke:'#2a5db0', 'stroke-width':3}, k);
    E('path', {d:'M-8 2 C -2 -6, 8 -4, 8 2 C 2 8, -4 6, -8 2', fill:'none', stroke:'#c42a2a', 'stroke-width':3}, k);
  }
}

function palm(E, parent, id, flip){
  const g=E('g', {id:id}, parent);
  E('ellipse', {cx:0,cy:10,rx:20,ry:15,fill:'#e8b9a0',stroke:'#b98970'}, g);
  E('ellipse', {cx:(flip?-16:16),cy:-2,rx:6,ry:10,fill:'#e8b9a0',stroke:'#b98970'}, g);
  [-8,-2,4,10].forEach(function(dx){
    E('rect', {x:(flip?dx-4:dx-3),y:-18,width:6,height:14,rx:3,fill:'#e8b9a0',stroke:'#b98970'}, g);
  });
  return g;
}
function placePalm(g, id, x, y, rot){
  const h=g.querySelector('#'+id);
  if(h) h.setAttribute('transform','translate('+x+','+y+') rotate('+(rot||0)+')');
}
function buildHands(g, E){
  A._animHelpers.woundPad(g, E);
  E('text', {x:90,y:70, 'text-anchor':'middle', fill:'#8a5', 'font-size':13, 'font-weight':700, 'font-family':'Lexend,sans-serif', id:'Llab', text:'L'}, g);
  E('text', {x:350,y:70, 'text-anchor':'middle', fill:'#8a5', 'font-size':13, 'font-weight':700, 'font-family':'Lexend,sans-serif', id:'Rlab', text:'R'}, g);
  E('path', {id:'blue', d:'', fill:'none', stroke:'#2a5db0', 'stroke-width':5, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  E('path', {id:'red', d:'', fill:'none', stroke:'#c42a2a', 'stroke-width':5, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  E('g', {id:'knotMark'}, g);
  palm(E, g, 'Lhand', true);
  palm(E, g, 'Rhand', false);
  placePalm(g,'Lhand',110,150,0);
  placePalm(g,'Rhand',330,150,0);
}
function twoHandSteps(){
  return [
    {title:'Hold the ends', dur:1300, text:'Blue strand in the right hand, red in the left. Keep gentle tension on both.'},
    {title:'Cross: first half-knot', dur:1700, text:'Right over left. Wrap to form a half-knot.'},
    {title:'Lay the first throw', dur:1500, text:'Pull the hands apart, down toward the tissue, with equal tension.'},
    {title:'Opposite cross', dur:1700, text:'Now left over right — the reverse of the first throw — so the knot will be square.'},
    {title:'Square knot down', dur:1500, text:'Cinch the second throw onto the first. The knot should sit flat. Add further opposite throws for security.'}
  ];
}
function drawTwoHand(g, step, t, E){
  const L=A._animHelpers.lerp;
  let lx=110, ly=150, rx=330, ry=150, cross=0, knot=0, opposite=0;
  if(step===0){ lx=L(90,110,t); rx=L(350,330,t); }
  if(step===1){ cross=t; lx=L(110,200,t); rx=L(330,240,t); ly=L(150,130,t); ry=L(150,170,t); }
  if(step===2){ cross=1; lx=L(200,130,t); rx=L(240,310,t); ly=150; ry=150; knot=t*0.4; }
  if(step===3){ opposite=t; lx=L(130,240,t); rx=L(310,200,t); ly=L(150,170,t); ry=L(150,130,t); knot=0.4; }
  if(step>=4){ opposite=1; knot=L(0.4,1,step===4?t:1); lx=L(240,150,step===4?t:1); rx=L(200,290,step===4?t:1); ly=148; ry=148; }
  placePalm(g,'Lhand',lx,ly-8,-10);
  placePalm(g,'Rhand',rx,ry-8,10);
  const red=g.querySelector('#red'), blue=g.querySelector('#blue');
  if(step<=2){
    red.setAttribute('d','M70 210 C 80 170 '+lx+' '+ly+' '+(220 - 20*cross)+' 150');
    blue.setAttribute('d','M370 210 C 360 170 '+rx+' '+ry+' '+(220 + 20*cross)+' 150');
  } else {
    red.setAttribute('d','M70 210 C 80 170 '+lx+' '+ly+' 210 150');
    blue.setAttribute('d','M370 210 C 360 170 '+rx+' '+ry+' 230 150');
  }
  const km=g.querySelector('#knotMark');
  km.innerHTML='';
  if(knot>0.05){
    const k=E('g', {transform:'translate(220,150) scale('+knot+')'}, km);
    E('path', {d:'M-12 0 C -6 -9, 6 -9, 12 0 C 6 9, -6 9, -12 0', fill:'none', stroke:'#2a5db0', 'stroke-width':3.5}, k);
    E('path', {d:'M-10 3 C -2 -8, 10 -3, 10 3', fill:'none', stroke:'#c42a2a', 'stroke-width':3.5}, k);
  }
}

function oneHandSteps(){
  return [
    {title:'Park the held strand', dur:1300, text:'The left hand keeps steady tension on the red strand. The right (working) hand will throw the loops.'},
    {title:'Hook the first throw', dur:1700, text:'The working hand hooks the blue end around the held strand and rolls it through to make a half-knot.'},
    {title:'Lay it down', dur:1400, text:'Cinch the first throw to the tissue without losing the held-strand tension.'},
    {title:'Reverse the hook', dur:1700, text:'The second throw uses the opposite hook (push vs pull) so the knot is square, not a chain of half-hitches.'},
    {title:'Square knot', dur:1500, text:'Tighten with opposite pull and add further reversed throws.'}
  ];
}

function buildCS(g, E){
  A._animHelpers.crossSection(g, E, 16);
  E('path', {id:'track', d:'', fill:'none', stroke:'none'}, g);
  E('path', {id:'suture', d:'', fill:'none', stroke:'#2a5db0', 'stroke-width':3, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  A._animHelpers.curvedNeedle(E, g, 'needle');
  A._animHelpers.needleHolder(g, E, 340, 40, 40, 0);
  const h=g.querySelector('#holder'); if(h){ h.setAttribute('id','driver'); h.setAttribute('visibility','hidden'); }
  E('g', {id:'knotMark'}, g);
  E('text', {x:220,y:24, 'text-anchor':'middle', fill:'#5a4a3a', 'font-size':12, 'font-family':'DM Sans,sans-serif', text:'Cross-section  ·  needle follows its curve (supination)  ·  grasp at 1/3 from swage'}, g);
}

function setTrack(g, d, t, needleAng){
  const track=g.querySelector('#track');
  const sut=g.querySelector('#suture');
  const n=g.querySelector('#needle');
  track.setAttribute('d', d);
  sut.setAttribute('d', d);
  A._animHelpers.dashDraw(sut, t);
  let ghost=g.querySelector('#ghostArc');
  if(!ghost && d){
    ghost=A._animHelpers.el('path', {id:'ghostArc', d:d, fill:'none', stroke:'#8CDCC8', 'stroke-width':1.4, 'stroke-dasharray':'3 4', opacity:'0.7'}, g);
  } else if(ghost){ ghost.setAttribute('d', d); }
  try { A._animHelpers.placeOnPath(n, track, t, needleAng||180); } catch(e){ if(n) n.setAttribute('visibility','hidden'); }
  if(!n) return;
  if(t<=0.01 || t>0.98) n.setAttribute('visibility', t>0.98?'hidden':'hidden');
  else n.setAttribute('visibility','visible');
  const drv=g.querySelector('#driver');
  if(drv){
    if(t>0.02 && t<0.97){
      try {
        const len=track.getTotalLength();
        const tt=Math.max(0, t-0.04);
        const p=track.getPointAtLength(tt*len);
        const p2=track.getPointAtLength(Math.min(1,tt+0.03)*len);
        const ang=Math.atan2(p2.y-p.y, p2.x-p.x)*180/Math.PI + 90;
        drv.setAttribute('transform','translate('+p.x+','+p.y+') rotate('+ang+')');
        drv.setAttribute('visibility','visible');
        const jaws=drv.querySelectorAll('rect');
        if(jaws.length>=3){ jaws[1].setAttribute('x','-9.5'); jaws[2].setAttribute('x','1.5'); }
      } catch(e){ drv.setAttribute('visibility','hidden'); }
    } else drv.setAttribute('visibility','hidden');
  }
}

function simpleSteps(){
  return [
    {title:'Align the edges', dur:1200, text:'Support the skin with toothed forceps. Plan equal bites on both sides.'},
    {title:'Enter at 90 degrees', dur:2000, text:'The needle enters at about 90 degrees, a few millimetres from the edge, and follows its arc through dermis.'},
    {title:'Exit the far side', dur:1800, text:'Exit at a matching distance and depth. A slightly wider deep bite helps the edges evert.'},
    {title:'Pull the suture through', dur:1400, text:'Draw the strand through, leaving a short end for the instrument tie.'},
    {title:'Tie and approximate', dur:1600, text:'A square knot to one side. The gap closes; the edges evert slightly and should not blanch.'}
  ];
}
function drawSimple(g, step, t, E){
  const gap0=16;
  let gap=gap0, evert=0, knot=0;
  const path='M 175 92 C 168 130, 178 165, 220 175 C 262 165, 272 130, 265 92';
  if(step===0){ setTrack(g, path, 0); g.querySelector('#needle').setAttribute('visibility','hidden'); }
  if(step===1){ setTrack(g, path, t*0.5); }
  if(step===2){ setTrack(g, path, 0.5+t*0.5); }
  if(step===3){ setTrack(g, path, 1); g.querySelector('#needle').setAttribute('visibility', t<0.8?'visible':'hidden'); }
  if(step>=4){
    setTrack(g, path, 1);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    gap = gap0*(1-t);
    evert = 8*t;
    knot=t;
  }
  if(step>4){ gap=0; evert=8; knot=1; }
  A._animHelpers.setGap(g, Math.max(1.2,gap), evert);
  const km=g.querySelector('#knotMark');
  km.innerHTML='';
  if(knot>0.05){
    const k=E('g', {transform:'translate(168,'+(86-evert*0.3)+') scale('+knot+')'}, km);
    E('circle', {cx:0,cy:0,r:6,fill:'#2a5db0'}, k);
    E('path', {d:'M-7 -3 L 7 3 M-7 3 L 7 -3', stroke:'#c42a2a', 'stroke-width':2}, k);
  }
}

function verticalSteps(){
  return [
    {title:'Far-far (deep)', dur:2000, text:'Enter farther from the edge and take a deeper bite; exit farther on the other side.'},
    {title:'Needle turns around', dur:1000, text:'Reverse the needle in the holder, ready for the near-near pass.'},
    {title:'Near-near (shallow)', dur:2000, text:'Small, more superficial bites close to each edge — this is what everts the wound.'},
    {title:'Tie with eversion', dur:1600, text:'Tie so the edges evert. Do not strangle the near ridge of dermis.'}
  ];
}
function drawVertical(g, step, t, E){
  const far='M 145 92 C 140 150, 160 200, 220 205 C 280 200, 300 150, 295 92';
  const near='M 255 92 C 250 115, 230 125, 220 122 C 210 125, 190 115, 185 92';
  const both=far+' '+near;
  let gap=16, evert=0, knot=0;
  if(step===0){ setTrack(g, far, t); }
  if(step===1){ setTrack(g, far, 1); g.querySelector('#needle').setAttribute('transform','translate(255,92) rotate(200)'); }
  if(step===2){ setTrack(g, both, 0.55+0.45*t); }
  if(step>=3){
    setTrack(g, both, 1);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    gap=16*(1-t); evert=14*t; knot=t;
  }
  A._animHelpers.setGap(g, Math.max(1,gap), evert);
  const km=g.querySelector('#knotMark');
  km.innerHTML='';
  if(knot>0.05){
    E('g', {transform:'translate(145,80)'}, km);
    const k=km.firstChild || km;
  }
  if(knot>0.05){
    km.innerHTML='';
    const k=E('g', {transform:'translate(145,'+(80-evert*0.2)+') scale('+knot+')'}, km);
    E('circle', {cx:0,cy:0,r:6,fill:'#2a5db0'}, k);
  }
}

function horizontalSteps(){
  return [
    {title:'First pass across the wound', dur:1800, text:'Enter, cross, and exit at equal distance from the edge — plan view.'},
    {title:'Step along and cross back', dur:1800, text:'Re-enter a short step along the same side, cross back, and exit beside the original entry, forming a box.'},
    {title:'Tie the mattress box', dur:1500, text:'Tie so tension is shared along the edge. The skin should evert and should hardly blanch.'}
  ];
}
function buildSurface(g, E){
  E('rect', {x:0,y:0,width:440,height:280,fill:'#f4efe4'}, g);
  E('rect', {x:50,y:70,width:340,height:160,rx:10,fill:'#e8d3b0',stroke:'#c9a882'}, g);
  E('path', {id:'woundLine', d:'M70 150 H370', stroke:'#7a3a3a', 'stroke-width':3, 'stroke-linecap':'round', 'stroke-dasharray':'5 4', fill:'none'}, g);
  E('path', {id:'suture', d:'', fill:'none', stroke:'#2a5db0', 'stroke-width':3.5, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  A._animHelpers.curvedNeedle(E, g, 'needle');
  A._animHelpers.needleHolder(g, E, 340, 40, 40, 0);
  (function(){ const h=g.querySelector('#holder'); if(h){ h.setAttribute('id','driver'); h.setAttribute('visibility','hidden'); } })();
  E('path', {id:'track', d:'', fill:'none', stroke:'none'}, g);
  E('g', {id:'knotMark'}, g);
  E('text', {x:220,y:28, 'text-anchor':'middle', fill:'#5a4a3a', 'font-size':12, 'font-family':'DM Sans,sans-serif', text:'Surface view  ·  wound runs left–right'}, g);
}
function drawHorizontal(g, step, t, E){
  const p1='M 150 120 L 150 180';
  const p2='M 150 120 L 150 180 M 230 180 L 230 120';
  const p3='M 150 120 L 150 180 L 230 180 L 230 120';
  if(step===0){ setTrack(g, p1, t, -90); }
  if(step===1){ setTrack(g, p2, 0.5+0.5*t, -90); }
  if(step>=2){
    setTrack(g, p3, 1, -90);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    const km=g.querySelector('#knotMark');
    km.innerHTML='';
    const k=E('g', {transform:'translate(150,120) scale('+t+')'}, km);
    E('circle', {cx:0,cy:0,r:7,fill:'#2a5db0'}, k);
    E('path', {d:'M-10 0 L10 0', stroke:'#c42a2a', 'stroke-width':3}, k);
  }
}

function runningSteps(){
  return [
    {title:'Anchor knot', dur:1400, text:'Start with a simple interrupted knot at one end. Do not cut the long strand.'},
    {title:'Even running bites', dur:2400, text:'Advance with evenly spaced, equal-depth bites. Keep gentle, steady tension — do not purse-string the wound.'},
    {title:'End by tying to a loop', dur:1600, text:'At the far end, leave a loop as a short end and tie the working strand to that loop with a square knot.'}
  ];
}
function drawRunning(g, step, t, E){
  const bites = 'M 80 130 L 80 170 M 130 170 L 130 130 M 180 130 L 180 170 M 230 170 L 230 130 M 280 130 L 280 170 M 330 170 L 330 130';
  if(step===0){
    setTrack(g, 'M 80 130 L 80 170', t, -90);
    const km=g.querySelector('#knotMark'); km.innerHTML='';
    if(t>0.6){ E('circle', {cx:80,cy:130,r:6,fill:'#2a5db0'}, km); }
  }
  if(step===1){ setTrack(g, bites, t, -90); }
  if(step>=2){
    setTrack(g, bites, 1, -90);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    const km=g.querySelector('#knotMark'); km.innerHTML='';
    E('circle', {cx:80,cy:130,r:6,fill:'#2a5db0'}, km);
    E('circle', {cx:330,cy:130,r:6,fill:'#2a5db0', opacity:String(t)}, km);
  }
}

function subcutSteps(){
  return [
    {title:'Tension already taken', dur:1200, text:'Deep dermal sutures (not shown as the main action) should already approximate the wound so the subcuticular layer is not under heavy load.'},
    {title:'Horizontal dermal bite, one side', dur:1800, text:'The needle stays in the dermis, just below the epidermis, and travels horizontally along one edge.'},
    {title:'Alternate sides', dur:2400, text:'Exit in the wound, enter the opposite dermal edge, and zigzag along the wound like a zip.'},
    {title:'Edges meet', dur:1600, text:'Gentle traction brings the epidermal edges together. Finish by burying or securing the ends as you were taught.'}
  ];
}
function drawSubcut(g, step, t, E){
  // surface-ish but slightly “opened” wound with dermal plane
  const path='M 90 138 H 150 M 150 162 H 210 M 210 138 H 270 M 270 162 H 330 M 330 138 H 360';
  let gap=10, evert=0;
  if(step===0){ setTrack(g, path, 0); g.querySelector('#needle').setAttribute('visibility','hidden'); }
  if(step===1){ setTrack(g, 'M 90 138 H 150', t, 0); }
  if(step===2){ setTrack(g, path, t, 0); }
  if(step>=3){
    setTrack(g, path, 1, 0);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    gap = 10*(1-t); evert=6*t;
  }
  // if this is surface builder, no flaps; if CS, setGap
  if(g.querySelector('#leftFlap')) A._animHelpers.setGap(g, Math.max(0.8,gap), evert);
}

function dermalSteps(){
  return [
    {title:'Deep to superficial on the first side', dur:1800, text:'Enter in the depth of the dermis and exit more superficially in the dermis — still not through epidermis.'},
    {title:'Superficial to deep on the opposite side', dur:1800, text:'Mirror the bite so the knot will invert into the depth when tied.'},
    {title:'Bury the knot', dur:1600, text:'Tie a secure square or surgeon knot with short tails. The knot disappears into the depth as the dermal edges meet.'}
  ];
}
function drawDermal(g, step, t, E){
  const path='M 200 170 C 190 150, 190 125, 200 115 C 210 125, 230 125, 240 115 C 250 125, 250 150, 240 170';
  let gap=16, evert=0, knot=0;
  if(step===0){ setTrack(g, path, t*0.5); }
  if(step===1){ setTrack(g, path, 0.5+t*0.5); }
  if(step>=2){
    setTrack(g, path, 1);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    gap=16*(1-t); evert=4*t; knot=t;
  }
  A._animHelpers.setGap(g, Math.max(1,gap), evert);
  const km=g.querySelector('#knotMark'); km.innerHTML='';
  if(knot>0.05){
    const k=E('g', {transform:'translate(220,155) scale('+knot+')'}, km);
    E('circle', {cx:0,cy:0,r:6,fill:'#2a5db0'}, k);
    E('text', {x:14,y:4, fill:'#5a4a3a', 'font-size':10, 'font-family':'DM Sans,sans-serif', text:'buried knot'}, k);
  }
}

function cornerSteps(){
  return [
    {title:'Identify the flap tip', dur:1200, text:'A V or T corner. A through-and-through stitch in the tip can necrose it.'},
    {title:'Enter on the non-flap side', dur:1600, text:'Start in the skin of the main edge, opposite the tip.'},
    {title:'Half-buried bite in the tip dermis', dur:1800, text:'Pass a horizontal intradermal bite through the tip — the suture should not emerge through the epidermis of the tip.'},
    {title:'Exit and tie on the main side', dur:1600, text:'Exit the other main edge and tie a mattress-style knot on the non-flap side, seating the tip gently without blanching.'}
  ];
}
function buildCorner(g, E){
  E('rect', {x:0,y:0,width:440,height:280,fill:'#f4efe4'}, g);
  // V flap
  E('path', {d:'M 60 70 H 380 V 230 H 60 Z', fill:'#e8d3b0', stroke:'#c9a882'}, g);
  E('path', {d:'M 160 80 L 220 150 L 280 80', fill:'none', stroke:'#7a3a3a', 'stroke-width':3, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  E('path', {d:'M 220 150 L 220 210', stroke:'#7a3a3a', 'stroke-width':3, 'stroke-linecap':'round'}, g);
  E('text', {x:220,y:64, 'text-anchor':'middle', fill:'#5a4a3a', 'font-size':12, 'font-family':'DM Sans,sans-serif', text:'Corner / flap tip  ·  half-buried horizontal mattress'}, g);
  E('text', {x:220,y:44, 'text-anchor':'middle', fill:'#7a3a3a', 'font-size':11, 'font-family':'DM Sans,sans-serif', id:'tipLab', text:'flap tip'}, g);
  E('path', {id:'suture', d:'', fill:'none', stroke:'#2a5db0', 'stroke-width':3.5, 'stroke-linecap':'round', 'stroke-linejoin':'round'}, g);
  E('path', {id:'track', d:'', fill:'none', stroke:'none'}, g);
  A._animHelpers.curvedNeedle(E, g, 'needle');
  A._animHelpers.needleHolder(g, E, 340, 40, 40, 0);
  (function(){ const h=g.querySelector('#holder'); if(h){ h.setAttribute('id','driver'); h.setAttribute('visibility','hidden'); } })();
  E('g', {id:'knotMark'}, g);
}
function drawCorner(g, step, t, E){
  const path='M 170 110 L 200 145 L 240 145 L 270 110';
  if(step===0){ setTrack(g, path, 0); g.querySelector('#needle').setAttribute('visibility','hidden'); }
  if(step===1){ setTrack(g, 'M 170 110 L 200 145', t, 0); }
  if(step===2){ setTrack(g, 'M 170 110 L 200 145 L 240 145', 0.5+0.5*t, 0); }
  if(step>=3){
    setTrack(g, path, 1, 0);
    g.querySelector('#needle').setAttribute('visibility','hidden');
    const km=g.querySelector('#knotMark'); km.innerHTML='';
    const k=E('g', {transform:'translate(170,110) scale('+t+')'}, km);
    E('circle', {cx:0,cy:0,r:7,fill:'#2a5db0'}, k);
  }
}


function drawOneHand(g, step, t, E){
  const L=A._animHelpers.lerp;
  // Held (left) hand stays nearly still; working (right) hand throws the loops.
  let lx=150, ly=148, rx=330, ry=150, hook=0, knot=0, opp=0;
  if(step===0){ rx=L(340,310,t); ry=L(150,148,t); }
  if(step===1){
    hook=t;
    const a=(-40+220*t)*Math.PI/180;
    rx=220+70*Math.cos(a);
    ry=148+42*Math.sin(a);
  }
  if(step===2){ hook=1; rx=L(220,300,t); ry=148; knot=t*0.4; }
  if(step===3){
    opp=t;
    const a=(40-220*t)*Math.PI/180;
    rx=220+70*Math.cos(a);
    ry=148+42*Math.sin(a);
    knot=0.4;
  }
  if(step>=4){ opp=1; knot=L(0.4,1,step===4?t:1); rx=L(220,300,step===4?t:1); ry=148; }
  placePalm(g,'Lhand',lx,ly, -8);
  placePalm(g,'Rhand',rx,ry, hook? (opp?-25:25) : 8);
  const red=g.querySelector('#red'), blue=g.querySelector('#blue');
  const loopR = 18+8*Math.sin((hook||opp)*Math.PI);
  red.setAttribute('d','M70 210 C 90 170 '+lx+' '+ly+' 210 150');
  if((step===1 && t>0.15) || (step===3 && t>0.15)){
    const cx=220, cy=150;
    blue.setAttribute('d','M370 210 C 350 170 '+rx+' '+ry+' '+(cx+loopR)+' '+cy+' A '+loopR+' '+loopR+' 0 1 '+(opp?0:1)+' '+(cx-loopR)+' '+cy);
  } else {
    blue.setAttribute('d','M370 210 C 350 170 '+rx+' '+ry+' 230 150');
  }
  const km=g.querySelector('#knotMark');
  km.innerHTML='';
  if(knot>0.05){
    const k=E('g', {transform:'translate(220,150) scale('+knot+')'}, km);
    E('path', {d:'M-12 0 C -6 -9, 6 -9, 12 0 C 6 9, -6 9, -12 0', fill:'none', stroke:'#2a5db0', 'stroke-width':3.5}, k);
    E('path', {d:'M-10 3 C -2 -8, 10 -3, 10 3', fill:'none', stroke:'#c42a2a', 'stroke-width':3.5}, k);
  }
}

function grannySteps(){
  return [
    {title:'Two throws, same way', dur:1600, text:'A granny knot is two half-knots thrown in the SAME direction. It looks almost like a square knot until you load it.'},
    {title:'Load the knot', dur:1800, text:'Pull along the wound. The loops walk over each other instead of locking.'},
    {title:'It slips', dur:1600, text:'The knot unravels. Cut it out and start again with opposite throws (right-over-left, then left-over-right).'},
    {title:'Square knot, for contrast', dur:1600, text:'Opposite throws sit flat and hold under the same load. Always square the knot.'},
    {title:'Loaded square knot holds', dur:1500, text:'The loops cinch onto each other. Add further opposite throws for security.'}
  ];
}
function drawGranny(g, step, t, E){
  const L=A._animHelpers.lerp;
  let lx=150, rx=290, slip=0, square=0, knot=0.8;
  if(step===0){ knot=L(0.3,0.8,t); }
  if(step===1){ slip=t; lx=L(150,110,t); rx=L(290,330,t); }
  if(step===2){ slip=1; knot=L(0.8,0.15,t); lx=L(110,80,t); rx=L(330,360,t); }
  if(step===3){ square=1; slip=0; knot=L(0.3,0.9,t); lx=160; rx=280; }
  if(step>=4){ square=1; knot=1; lx=L(160,140,step===4?t:1); rx=L(280,300,step===4?t:1); }
  placePalm(g,'Lhand',lx,148,0);
  placePalm(g,'Rhand',rx,148,0);
  const red=g.querySelector('#red'), blue=g.querySelector('#blue');
  const midY = 150 + (slip && !square ? 8*slip : 0);
  red.setAttribute('d','M70 210 C 90 170 '+lx+' 148 200 '+midY);
  blue.setAttribute('d','M370 210 C 350 170 '+rx+' 148 240 '+midY);
  const km=g.querySelector('#knotMark');
  km.innerHTML='';
  const k=E('g', {transform:'translate(220,'+midY+') scale('+Math.max(0.12,knot)+') rotate('+(slip&&!square?25*slip:0)+')'}, km);
  if(square){
    E('path', {d:'M-12 0 C -6 -9, 6 -9, 12 0 C 6 9, -6 9, -12 0', fill:'none', stroke:'#2a5db0', 'stroke-width':3.5}, k);
    E('path', {d:'M-10 3 C -2 -8, 10 -3, 10 3', fill:'none', stroke:'#c42a2a', 'stroke-width':3.5}, k);
  } else {
    E('path', {d:'M-14 -2 C -4 -10, 8 -2, 14 4', fill:'none', stroke:'#2a5db0', 'stroke-width':3.5}, k);
    E('path', {d:'M-14 4 C -4 10, 8 2, 14 -4', fill:'none', stroke:'#c42a2a', 'stroke-width':3.5}, k);
    if(slip>0.4){
      E('text', {x:0,y:-22,'text-anchor':'middle',fill:'#c42a2a','font-size':11,'font-family':'DM Sans,sans-serif',text:'SLIPS'}, k);
    }
  }
}

A.mountAnim = function(host, id){
  const H = A._animHelpers;
  if(id==='slipFrames'){
    return A.mountFrameAnim(host, A.DATA.slipFrames, {duration:1900});
  }
  if(id==='instrumentTie' || id==='surgeonsTie'){
    return H.mountProc(host, instrumentSteps(id==='surgeonsTie'), buildInstrument, function(g,s,t,E){ drawInstrument(g,s,t,E); });
  }
  if(id==='twoHand'){
    return H.mountProc(host, twoHandSteps(), buildHands, drawTwoHand);
  }
  if(id==='oneHand'){
    return H.mountProc(host, oneHandSteps(), buildHands, drawOneHand);
  }
  if(id==='simple'){
    return H.mountProc(host, simpleSteps(), buildCS, drawSimple);
  }
  if(id==='vertical'){
    return H.mountProc(host, verticalSteps(), buildCS, drawVertical);
  }
  if(id==='horizontal'){
    return H.mountProc(host, horizontalSteps(), buildSurface, drawHorizontal);
  }
  if(id==='running'){
    return H.mountProc(host, runningSteps(), buildSurface, drawRunning);
  }
  if(id==='subcuticular'){
    return H.mountProc(host, subcutSteps(), buildCS, drawSubcut);
  }
  if(id==='dermal'){
    return H.mountProc(host, dermalSteps(), buildCS, drawDermal);
  }
  if(id==='corner'){
    return H.mountProc(host, cornerSteps(), buildCorner, drawCorner);
  }
  if(id==='grannySlip'){
    return H.mountProc(host, grannySteps(), buildHands, drawGranny);
  }
  host.innerHTML = '<p class="muted">Animation not found.</p>';
};


/* ---------- Equipment labs (original educational sketches) ---------- */
A.mountEquipLabs = function(host){
  if(!host) return;
  const labs = [
    {id:'grasp', title:A.t('graspLab','Needle grasp point')},
    {id:'ratchet', title:A.t('ratchetLab','Needle-holder ratchet')},
    {id:'memory', title:A.t('memoryLab','Suture memory')},
    {id:'granny', title:A.t('grannyLab','Granny knot slip')}
  ];
  labs.forEach(function(lab){
    const card=document.createElement('div');
    card.className='card';
    const h=document.createElement('h3');
    h.textContent=lab.title;
    card.appendChild(h);
    const stage=document.createElement('div');
    stage.className='equip-stage';
    card.appendChild(stage);
    const fb=document.createElement('p');
    fb.className='equip-fb muted';
    card.appendChild(fb);
    const row=document.createElement('div');
    row.className='row';
    card.appendChild(row);
    host.appendChild(card);
    if(lab.id==='grasp') mountGrasp(stage, fb);
    else if(lab.id==='ratchet') mountRatchet(stage, fb, row);
    else if(lab.id==='memory') mountMemory(stage, fb, row);
    else if(lab.id==='granny'){
      fb.textContent='Open the dedicated granny-slip animation on the Knots tab, or play a short loop here.';
      const b=document.createElement('button');
      b.className='ab ghost';
      b.type='button';
      b.textContent=A.t('grannyLab','Granny knot slip');
      b.addEventListener('click', function(){ location.hash='knots/granny'; });
      row.appendChild(b);
      A.mountAnim(stage, 'grannySlip');
    }
  });
};

function svgStage(host, h){
  host.innerHTML='';
  const svg=el('svg', {viewBox:'0 0 440 '+(h||220), role:'img'}, host);
  el('rect', {width:440,height:(h||220),fill:'#f4efe4'}, svg);
  return svg;
}

function mountGrasp(stage, fb){
  const svg=svgStage(stage, 220);
  el('text', {x:220,y:22,'text-anchor':'middle',fill:'#5a4a3a','font-size':12,'font-family':'DM Sans,sans-serif',text:A.t('clickGrasp','Tap where you would grasp the needle in the driver.')}, svg);
  // needle body along an arc
  const needle=el('path', {d:'M 80 150 C 160 40, 280 40, 360 150', fill:'none', stroke:'#6a7380', 'stroke-width':8, 'stroke-linecap':'round'}, svg);
  el('polygon', {points:'70,150 90,140 90,160', fill:'#6a7380'}, svg);
  el('circle', {cx:368,cy:150,r:5,fill:'#8CDCC8'}, svg);
  el('text', {x:368,y:190,'text-anchor':'middle',fill:'#5a4a3a','font-size':11,text:'swage'}, svg);
  el('text', {x:80,y:190,'text-anchor':'middle',fill:'#5a4a3a','font-size':11,text:'tip'}, svg);
  const zones=[
    {id:'tip', cx:130, cy:95, r:28, msg:A.t('graspTip','Too close to the tip — the needle wobbles and can bend.'), ok:false},
    {id:'mid', cx:220, cy:70, r:30, msg:A.t('graspOk','Correct: about one-third of the way from the swage (two-thirds from the tip).'), ok:true},
    {id:'swage', cx:310, cy:95, r:28, msg:A.t('graspSwage','On the swage — this can weaken the needle–suture junction.'), ok:false}
  ];
  zones.forEach(function(z){
    const c=el('circle', {cx:z.cx,cy:z.cy,r:z.r,fill:'rgba(255,142,126,0.2)',stroke:'#c42a2a','stroke-width':2,'stroke-dasharray':'3 2'}, svg);
    c.style.cursor='pointer';
    c.addEventListener('click', function(){
      svg.querySelectorAll('circle').forEach(function(q){ if(q!==c) q.setAttribute('fill','rgba(255,142,126,0.2)'); });
      c.setAttribute('fill', z.ok ? 'rgba(140,220,200,0.55)' : 'rgba(255,142,126,0.5)');
      fb.textContent=z.msg;
      fb.style.color = z.ok ? 'var(--teal)' : '';
    });
  });
  fb.textContent=A.t('clickGrasp','Tap where you would grasp the needle in the driver.');
}

function mountRatchet(stage, fb, row){
  const svg=svgStage(stage, 220);
  el('text', {x:220,y:22,'text-anchor':'middle',fill:'#5a4a3a','font-size':12,'font-family':'DM Sans,sans-serif',text:'Lock only as far as needed — over-ratcheting crushes the needle.'}, svg);
  A._animHelpers.needleHolder(svg, el, 220, 80, 0, 1);
  const labels=['Open — needle will drop','First click — usually enough','Second click — firm; risk of flattening a fine needle'];
  function setLock(n){
    const h=svg.querySelector('#holder');
    const rects=h.querySelectorAll('rect');
    const gap = n===0?7:(n===1?2:0.6);
    if(rects.length>=3){
      rects[1].setAttribute('x', String(-8-gap));
      rects[2].setAttribute('x', String(gap));
    }
    fb.textContent=labels[n]+'  '+(n===0?A.t('ratchetOpen','Open'):A.t('ratchetLock','Locked on the ratchet'));
  }
  [0,1,2].forEach(function(n){
    const b=document.createElement('button');
    b.type='button';
    b.className='ab ghost';
    b.textContent = n===0?A.t('ratchetOpen','Open'):(n+' click');
    b.addEventListener('click', function(){ setLock(n); });
    row.appendChild(b);
  });
  setLock(0);
}

function mountMemory(stage, fb, row){
  const svg=svgStage(stage, 220);
  el('text', {x:220,y:22,'text-anchor':'middle',fill:'#5a4a3a','font-size':12,'font-family':'DM Sans,sans-serif',text:'Pull both strands straight, then release.'}, svg);
  const nylon=el('path', {id:'nylon', fill:'none', stroke:'#2a5db0', 'stroke-width':4, 'stroke-linecap':'round'}, svg);
  const silk=el('path', {id:'silk', fill:'none', stroke:'#c42a2a', 'stroke-width':4, 'stroke-linecap':'round'}, svg);
  el('text', {x:80,y:70,fill:'#2a5db0','font-size':12,text:'Nylon'}, svg);
  el('text', {x:80,y:140,fill:'#c42a2a','font-size':12,text:'Silk'}, svg);
  let state='curled';
  function paint(s){
    state=s;
    if(s==='tight'){
      nylon.setAttribute('d','M 80 90 H 360');
      silk.setAttribute('d','M 80 160 H 360');
      fb.textContent='Both look straight under tension.';
    } else {
      // nylon springs into coils (memory); silk stays flatter
      nylon.setAttribute('d','M 80 90 C 120 40, 160 140, 200 90 C 240 40, 280 140, 360 90');
      silk.setAttribute('d','M 80 160 C 140 150, 200 168, 360 160');
      fb.textContent=A.t('nylonMem','Monofilament nylon has memory: it springs back and usually needs extra throws.')+'  '+A.t('silkMem','Braided silk handles and holds a knot easily, but is more reactive.');
    }
  }
  const b1=document.createElement('button'); b1.className='ab ghost'; b1.type='button'; b1.textContent='Tension';
  const b2=document.createElement('button'); b2.className='ab primary'; b2.type='button'; b2.textContent='Release';
  b1.addEventListener('click', function(){ paint('tight'); });
  b2.addEventListener('click', function(){ paint('curled'); });
  row.appendChild(b1); row.appendChild(b2);
  paint('curled');
}


})();
