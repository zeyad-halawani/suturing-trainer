/* Suturing Skills Trainer — shell, routing, modules, standout features. */
(function(){
const A = window.APP = window.APP || {};

/* ---------- storage ---------- */
A.store = {
  ok:true,
  get:function(k, d){
    try{
      const v = localStorage.getItem('sutureTrainer.'+k);
      if(v==null) return d;
      return JSON.parse(v);
    }catch(e){ A.store.ok=false; return d; }
  },
  set:function(k,v){
    try{ localStorage.setItem('sutureTrainer.'+k, JSON.stringify(v)); A.store.ok=true; return true; }
    catch(e){ A.store.ok=false; return false; }
  }
};

function toast(msg){
  const el=document.getElementById('toast');
  if(!el) return;
  el.textContent=msg;
  el.classList.add('show');
  setTimeout(function(){ el.classList.remove('show'); }, 2600);
}
A.toast = toast;

function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g, function(c){
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];
  });
}

/* ---------- routing ---------- */
function currentHash(){
  const h = (location.hash||'#home').replace(/^#/, '');
  return h || 'home';
}
function parts(){
  return currentHash().split('/');
}
function go(hash){
  if(location.hash === '#'+hash){ render(); }
  else location.hash = hash;
}

A.tabsReady = false;
function renderTabs(){
  const nav=document.getElementById('tabs');
  if(!nav) return;
  const p=parts()[0];
  nav.innerHTML='';
  A.DATA.modules.forEach(function(m){
    const b=document.createElement('button');
    b.className='tab'+(p===m.hash?' on':'');
    b.setAttribute('role','tab');
    b.setAttribute('data-i', m.tab);
    b.textContent=A.t(m.tab, b.textContent||m.hash);
    b.addEventListener('click', function(){ go(m.hash); });
    nav.appendChild(b);
  });
  const on=nav.querySelector('.tab.on');
  if(on && on.scrollIntoView) try{ on.scrollIntoView({inline:'center', block:'nearest', behavior:'instant'}); }catch(e){}
}

A.onLang = function(){ render(); };

/* ---------- progress helpers ---------- */
function checklistProgress(){
  const saved=A.store.get('checklists', {});
  let items=0, done=0, lists=0, listsDone=0;
  A.DATA.checklists.forEach(function(cl){
    lists++;
    const st=saved[cl.id]||{};
    let all=true, any=false;
    cl.items.forEach(function(it){
      items++;
      if(st[it.id]){ done++; any=true; } else all=false;
    });
    if(all && cl.items.length) listsDone++;
  });
  return {items:items, done:done, lists:lists, listsDone:listsDone};
}
function quizProgress(){
  return A.store.get('quizLast', null);
}
function srsDueCount(){
  const s=A.store.get('srs', {});
  const now=Date.now();
  let n=0;
  A.DATA.quiz.forEach(function(q){
    const c=s[q.id];
    if(!c) return;
    if(c.due && c.due<=now) n++;
  });
  return n;
}

/* ---------- home ---------- */
function caseProgress(){
  const saved = A.store.get('caseScores', {}) || {};
  const ids = Object.keys(saved);
  let best = A.t('noProgress','No saved progress yet.');
  if(ids.length){
    let m=-1, title='';
    ids.forEach(function(id){ if(saved[id] && saved[id].pct>m){ m=saved[id].pct; title=saved[id].title||id; } });
    best = (m>=0? (m+'% · '+title) : best);
  }
  return {n:ids.length, best:best};
}

function renderHome(root){
  const csp=caseProgress();
  const cp=checklistProgress();
  const qp=quizProgress();
  const due=srsDueCount();
  const storeNote = A.store.ok ? '' : '<p class="callout bad"><b>'+esc(A.t('storageOff','Progress could not be saved in this browser.'))+'</b></p>';
  const quizLine = qp ? (qp.score+' / '+qp.total+' ('+qp.date+')') : A.t('noProgress','No saved progress yet.');
  root.innerHTML =
    '<div class="page hero">'+
      '<span class="badge" data-i="eduOnly">'+esc(A.t('eduOnly','Educational · not for clinical use'))+'</span>'+
      '<h1 data-i="brand">'+esc(A.t('brand','Suturing Skills Trainer'))+'</h1>'+
      '<p class="lead" data-i="homeIntro">'+esc(A.t('homeIntro','Offline skills trainer for family medicine residents and students.'))+'</p>'+
      '<p class="muted" data-i="builtFor">'+esc(A.t('builtFor','Prepared for Dr Zeyad Halawani (Saudi Board Family Medicine, NGHA Medina) and the residents who train with him.'))+'</p>'+
      '<p class="muted" data-i="langNote">'+esc(A.t('langNote','UI in Arabic or English; clinical teaching text stays in English.'))+'</p>'+
      storeNote+
      '<div class="progress-mini">'+
        '<div class="card"><span class="kicker" data-i="checklists">'+esc(A.t('checklists','Checklists'))+'</span><b>'+cp.done+' / '+cp.items+'</b><div class="muted">'+cp.listsDone+' '+esc(A.t('done','complete'))+'</div></div>'+
        '<div class="card"><span class="kicker" data-i="lastQuiz">'+esc(A.t('lastQuiz','Last quiz'))+'</span><b>'+esc(qp? (qp.score+' / '+qp.total) : '—')+'</b><div class="muted">'+esc(qp? quizLine : A.t('never','—'))+'</div></div>'+
        '<div class="card"><span class="kicker" data-i="srsDue">'+esc(A.t('srsDue','Due for review'))+'</span><b>'+due+'</b><div class="muted" data-i="srsTitle">'+esc(A.t('srsTitle','Spaced repetition'))+'</div></div>'+
        '<div class="card"><span class="kicker" data-i="tabCases">'+esc(A.t('tabCases','Cases'))+'</span><b>'+csp.n+' / '+(A.CASES?A.CASES.length:13)+'</b><div class="muted">'+esc(csp.best)+'</div></div>'+
      '</div>'+
      '<h2 data-i="modules">'+esc(A.t('modules','Modules'))+'</h2>'+
      '<div class="grid home" id="modgrid"></div>'+
      '<h2 style="margin-top:1.2rem">'+esc(A.t('more','Standout practice tools'))+'</h2>'+
      '<div class="grid cols-2" id="featgrid"></div>'+
    '</div>';
  const grid=root.querySelector('#modgrid');
  const cards=[
    {hash:'cases', title:A.t('tabCases','Clinic cases'), text:A.t('casesLead','History, exam, decision, procedure, then a scored outcome. Saudi primary-care and ER presentations.')},
    {hash:'instruments', title:A.t('tabInst','Instruments & materials'), text:'Needle holder, forceps, scissors, materials, sizes, needles, removal timing, plus equipment labs.'},
    {hash:'knots', title:A.t('tabKnots','Knots'), text:'Animated instrument tie, surgeon knot, two-hand and one-hand square knots, slip knot, and a correct-vs-wrong gallery.'},
    {hash:'stitches', title:A.t('tabStitch','Stitch types'), text:'Animated simple, mattress, running, subcuticular, deep dermal and corner stitches, plus classic diagrams.'},
    {hash:'wound', title:A.t('tabWound','Wound assessment'), text:'Interactive decision tool and a short closure-decision game.'},
    {hash:'checklists', title:A.t('tabCheck','Checklists'), text:'OSCE-style ticks, lidocaine calculator, I&D, cyst, ingrown toenail.'},
    {hash:'quiz', title:A.t('tabQuiz','Quiz'), text:'15 case-based MCQs with explanations and optional spaced repetition.'}
  ];
  cards.forEach(function(c){
    const b=document.createElement('button');
    b.className='card link';
    b.innerHTML='<b>'+esc(c.title)+'</b><span class="muted">'+esc(c.text)+'</span>';
    b.addEventListener('click', function(){ go(c.hash); });
    grid.appendChild(b);
  });
  const fg=root.querySelector('#featgrid');
  A.DATA.features.forEach(function(f){
    const b=document.createElement('button');
    b.className='card link';
    const title = A.LANG==='ar' ? f.titleAr : f.title;
    b.innerHTML='<b>'+esc(title)+'</b><span class="muted">'+esc(f.text)+'</span>';
    b.addEventListener('click', function(){ go('practice/'+f.id); });
    fg.appendChild(b);
  });
}

function renderInstruments(root){
  const m=A.DATA.materials;
  let inst='';
  A.DATA.instruments.forEach(function(i){
    inst += '<div class="card" style="margin-bottom:.7rem"><h3>'+esc(i.title)+'</h3><ul class="dl">'+i.points.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul></div>';
  });
  let groups='';
  m.groups.forEach(function(g){
    groups += '<div class="card" style="margin-bottom:.7rem"><h3>'+esc(g.title)+'</h3>';
    g.items.forEach(function(it){ groups += '<p><b>'+esc(it.name)+'.</b> '+esc(it.note)+'</p>'; });
    groups += '</div>';
  });
  let rows=m.sizes.map(function(s){ return '<tr><td>'+esc(s.site)+'</td><td>'+esc(s.size)+'</td><td>'+esc(s.note)+'</td></tr>'; }).join('');
  let needles=m.needles.map(function(n){ return '<div class="card" style="margin-bottom:.5rem"><h3>'+esc(n.name)+'</h3><p>'+esc(n.text)+'</p></div>'; }).join('');
  let rem=m.removal.map(function(r){ return '<tr><td>'+esc(r.site)+'</td><td>'+esc(r.days)+'</td></tr>'; }).join('');
  root.innerHTML='<div class="page">'+
    '<p class="kicker" data-i="tabInst">'+esc(A.t('tabInst','Instruments & materials'))+'</p>'+
    '<h1 data-i="instruments">'+esc(A.t('instruments','Instruments'))+'</h1>'+
    '<h2 data-i="equipLab">'+esc(A.t('equipLab','Equipment lab'))+'</h2>'+
    '<p class="lead">Practise the grasp point, the ratchet, suture memory, and what happens when a granny knot is loaded. These are original educational sketches, not a video of a real case.</p>'+
    '<div class="equip-grid" id="elabs"></div>'+
    inst+
    '<h2 data-i="materials">'+esc(A.t('materials','Suture materials'))+'</h2>'+
    '<p>'+esc(m.intro)+'</p>'+groups+
    '<h2 data-i="bySite">'+esc(A.t('bySite','Sizes by body site'))+'</h2>'+
    '<p>'+esc(m.sizeIntro)+'</p>'+
    '<div class="table-wrap"><table class="data"><thead><tr><th>Site</th><th>Typical size</th><th>Note</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
    '<h2 data-i="needles">'+esc(A.t('needles','Needle types'))+'</h2>'+needles+
    '<h2 data-i="removal">'+esc(A.t('removal','Suture removal timing'))+'</h2>'+
    '<p>'+esc(m.removalIntro)+'</p>'+
    '<div class="table-wrap"><table class="data"><thead><tr><th>Site</th><th>Typical interval</th></tr></thead><tbody>'+rem+'</tbody></table></div>'+
    '<p class="muted">'+esc(m.sources)+'</p></div>';
  if(A.mountEquipLabs) A.mountEquipLabs(root.querySelector('#elabs'));
}

function handednessBar(){
  const hand = A._hand || (function(){ try{ return localStorage.getItem('sutureTrainer.hand')||'right'; }catch(e){ return 'right'; } })();
  A._hand = hand;
  return '<div class="mirror-bar"><span class="muted" data-i="handed">'+esc(A.t('handed','Handedness'))+'</span>'+
    '<button type="button" class="ab ghost'+(hand==='right'?' on':'')+'" data-hand="right" data-i="rightHand">'+esc(A.t('rightHand','Right-handed'))+'</button>'+
    '<button type="button" class="ab ghost'+(hand==='left'?' on':'')+'" data-hand="left" data-i="leftHand">'+esc(A.t('leftHand','Left-handed (mirror)'))+'</button></div>';
}
function bindHandedness(root, remount){
  root.querySelectorAll('[data-hand]').forEach(function(b){
    b.addEventListener('click', function(){
      A._hand = b.getAttribute('data-hand');
      try{ localStorage.setItem('sutureTrainer.hand', A._hand); }catch(e){}
      if(remount) remount();
    });
  });
}

function renderKnots(root, sub){
  const list=A.DATA.knots;
  const cur = list.filter(function(k){return k.id===sub;})[0] || null;
  let nav='<div class="subnav">';
  nav += chip('knots', !sub && !arguments[2], A.t('tabKnots','Overview'));
  list.forEach(function(k){ nav += chip('knots/'+k.id, sub===k.id, A.LANG==='ar'?k.titleAr:k.title); });
  nav += chip('knots/gallery', sub==='gallery', A.t('compareKnots','Compare knots'));
  nav += chip('knots/eversion', sub==='eversion', A.t('eversionLab','Eversion lab'));
  nav += chip('knots/granny', sub==='granny', A.t('grannyLab','Granny knot slip'));
  nav += '</div>';

  if(sub==='gallery'){
    root.innerHTML='<div class="page">'+nav+'<h1 data-i="compareKnots">'+esc(A.t('compareKnots','Compare knots (correct vs wrong)'))+'</h1>'+
      '<p class="lead">Public-domain diagrams by Werneuchen (Wikimedia Commons). Learn to recognise a square knot, a surgeon knot, an air knot, and a granny knot.</p>'+
      '<div class="gal-grid" id="kg"></div></div>';
    const g=root.querySelector('#kg');
    A.DATA.knotGallery.forEach(function(f){
      const d=document.createElement('figure');
      d.className='card';
      d.innerHTML='<div class="fig-light"><img src="assets/diagrams/'+esc(f.file)+'" alt="'+esc(f.title)+'"></div>'+
        '<figcaption><b>'+esc(f.title)+'</b> <span class="pill">'+(f.good?'correct':'pitfall')+'</span><div class="fig-cap">'+esc(f.cap)+'</div></figcaption>';
      g.appendChild(d);
    });
    return;
  }
  if(sub==='eversion'){
    root.innerHTML='<div class="page">'+nav+'<h1 data-i="eversionLab">'+esc(A.t('eversionLab','Eversion and knot placement'))+'</h1>'+
      '<p class="lead">Public-domain frames by Werneuchen showing everted vs inverted edges, knot position, and mattress patterns.</p>'+
      '<div class="gal-grid" id="kg"></div></div>';
    const g=root.querySelector('#kg');
    A.DATA.eversionFrames.forEach(function(f){
      const d=document.createElement('figure');
      d.className='card';
      d.innerHTML='<div class="fig-light"><img src="assets/diagrams/'+esc(f.file)+'" alt="'+esc(f.title)+'"></div>'+
        '<figcaption><b>'+esc(f.title)+'</b> <span class="pill">'+(f.good?'desired / teaching point':'pitfall')+'</span><div class="fig-cap">'+esc(f.cap)+'</div></figcaption>';
      g.appendChild(d);
    });
    return;
  }
  if(sub==='granny'){
    root.innerHTML='<div class="page">'+nav+'<h1 data-i="grannyLab">'+esc(A.t('grannyLab','Granny knot slip'))+'</h1>'+
      '<p class="lead">A square knot (opposite throws) holds under load. A granny knot (throws in the same direction) walks apart. Step through both.</p>'+
      handednessBar()+
      '<div id="anim"></div></div>';
    bindHandedness(root, function(){ renderKnots(root,'granny'); });
    A.mountAnim(root.querySelector('#anim'), 'grannySlip');
    return;
  }
  if(!cur){
    root.innerHTML='<div class="page">'+nav+'<h1 data-i="tabKnots">'+esc(A.t('tabKnots','Knots'))+'</h1>'+
      '<p class="lead">Animated, step-through knot tying, plus a gallery of public-domain correct and incorrect knots.</p>'+
      '<div class="grid cols-2" id="kl"></div></div>';
    const kl=root.querySelector('#kl');
    list.forEach(function(k){
      const b=document.createElement('button');
      b.className='card link';
      b.innerHTML='<b>'+esc(A.LANG==='ar'?k.titleAr:k.title)+'</b><span class="muted">'+esc(k.blurb)+'</span>';
      b.addEventListener('click', function(){ go('knots/'+k.id); });
      kl.appendChild(b);
    });
    const g=document.createElement('button');
    g.className='card link';
    g.innerHTML='<b>'+esc(A.t('compareKnots','Compare knots'))+'</b><span class="muted">Square, surgeon, granny and air knots from a public-domain teaching set.</span>';
    g.addEventListener('click', function(){ go('knots/gallery'); });
    kl.appendChild(g);
    return;
  }
  root.innerHTML='<div class="page">'+nav+
    '<h1>'+esc(A.LANG==='ar'?cur.titleAr:cur.title)+'</h1>'+
    '<p class="lead">'+esc(cur.blurb)+'</p>'+
    '<p class="muted" data-i="playHint">'+esc(A.t('playHint','Play, pause or step through. Useful beside a practice pad.'))+'</p>'+
    handednessBar()+
    '<div id="anim"></div>'+
    '<div class="row" style="margin:.5rem 0 1rem">'+
      '<button class="ab ghost" data-act="cards" data-i="viewCards">'+esc(A.t('viewCards','Step cards'))+'</button>'+
    '</div>'+
    '<h2 data-i="pitfalls">'+esc(A.t('pitfalls','Pitfalls'))+'</h2><ul class="dl">'+cur.pitfalls.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul>'+
    '</div>';
  A.mountAnim(root.querySelector('#anim'), cur.anim);
  bindHandedness(root, function(){ renderKnots(root, cur.id); });
  root.querySelector('[data-act=cards]').addEventListener('click', function(){ go('practice/cards/'+cur.id); });
}

function chip(hash, on, label){
  return '<button class="ab '+(on?'primary':'ghost')+'" data-go="'+esc(hash)+'">'+esc(label)+'</button>';
}

function bindChips(root){
  root.querySelectorAll('[data-go]').forEach(function(b){
    b.addEventListener('click', function(){ go(b.getAttribute('data-go')); });
  });
}

function renderStitches(root, sub){
  const list=A.DATA.stitches;
  const cur=list.filter(function(k){return k.id===sub;})[0]||null;
  let nav='<div class="subnav">';
  nav += chip('stitches', !sub, A.t('tabStitch','Overview'));
  list.forEach(function(k){ nav += chip('stitches/'+k.id, sub===k.id, A.LANG==='ar'?k.titleAr:k.title); });
  nav += '</div>';
  if(!cur){
    root.innerHTML='<div class="page">'+nav+'<h1 data-i="tabStitch">'+esc(A.t('tabStitch','Stitch types'))+'</h1>'+
      '<p class="lead">Each pattern has an original play/pause/step animation, indications, steps, pitfalls, and — where a licence allows — a classic Wikimedia diagram.</p>'+
      '<div class="grid cols-2" id="sl"></div></div>';
    const sl=root.querySelector('#sl');
    list.forEach(function(k){
      const b=document.createElement('button');
      b.className='card link';
      const icon = k.icon ? '<div class="fig-light" style="max-width:8rem;margin:0 0 .4rem"><img src="assets/diagrams/'+esc(k.icon)+'" alt=""></div>' : '';
      b.innerHTML=icon+'<b>'+esc(A.LANG==='ar'?k.titleAr:k.title)+'</b><span class="muted">'+esc(k.blurb)+'</span>';
      b.addEventListener('click', function(){ go('stitches/'+k.id); });
      sl.appendChild(b);
    });
    bindChips(root);
    return;
  }
  const fig = cur.diagram ? '<figure style="margin:1rem 0"><div class="fig-light"><img src="assets/diagrams/'+esc(cur.diagram)+'" alt="'+esc(cur.title)+' reference diagram"></div><figcaption class="fig-cap">'+esc(cur.diagramCredit||'')+(cur.diagramPage?' <a href="'+esc(cur.diagramPage)+'">'+esc(cur.diagramPage)+'</a>':'')+'</figcaption></figure>' : '';
  root.innerHTML='<div class="page">'+nav+
    '<h1>'+esc(A.LANG==='ar'?cur.titleAr:cur.title)+'</h1>'+
    '<p class="lead">'+esc(cur.blurb)+'</p>'+
    '<p class="muted" data-i="playHint">'+esc(A.t('playHint','Play, pause or step through.'))+'</p>'+
    handednessBar()+
    '<div id="anim"></div>'+
    '<div class="row" style="margin:.5rem 0 1rem"><button class="ab ghost" data-act="cards" data-i="viewCards">'+esc(A.t('viewCards','Step cards'))+'</button></div>'+
    '<h2 data-i="indications">'+esc(A.t('indications','Indications'))+'</h2><ul class="dl">'+cur.indications.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul>'+
    '<h2 data-i="steps">'+esc(A.t('steps','Steps'))+'</h2><ol class="dl">'+cur.steps.map(function(s){return '<li><b>'+esc(s.title)+'.</b> '+esc(s.text)+'</li>';}).join('')+'</ol>'+
    '<h2 data-i="pitfalls">'+esc(A.t('pitfalls','Pitfalls'))+'</h2><ul class="dl">'+cur.pitfalls.map(function(p){return '<li>'+esc(p)+'</li>';}).join('')+'</ul>'+
    (fig ? '<h2 data-i="classicDiagram">'+esc(A.t('classicDiagram','Classic reference diagram'))+'</h2>'+fig : '')+
    '</div>';
  A.mountAnim(root.querySelector('#anim'), cur.anim);
  bindHandedness(root, function(){ renderStitches(root, cur.id); });
  root.querySelector('[data-act=cards]').addEventListener('click', function(){ go('practice/cards/'+cur.id); });
  bindChips(root);
}

function woundStateFrom(form){
  const st={};
  A.DATA.wound.fields.forEach(function(f){
    if(f.type==='number'){
      const el=form.querySelector('[name="'+f.id+'"]');
      st[f.id]= el ? Number(el.value) : f.value;
    } else {
      const el=form.querySelector('[name="'+f.id+'"]:checked');
      st[f.id]= el ? el.value : (f.options[0]&&f.options[0].v);
    }
  });
  return st;
}

function assessWound(st){
  const flags=[], notes=[];
  let closure='primary';
  let closureLabel=A.t('primary','Primary closure');

  if(st.tnv==='notexam'){
    flags.push('The tendon, nerve and vessel exam has not been recorded. Examine (and document) distal function before anaesthesia when the site allows, and before you decide to close.');
  }
  if(st.tnv==='deficit'){
    flags.push('A tendon, nerve or vessel deficit (or doubt) is a referral / senior-review red flag. Do not close and hope.');
    closure='refer';
  }
  if(st.depth==='deep'){
    flags.push('Suspected muscle, fascia, bone or joint involvement — explore only within your competence; otherwise refer.');
    if(closure!=='refer') closure='refer';
  }
  if(st.loc==='eyelid' || st.loc==='earlip' || st.loc==='genital'){
    flags.push('Eyelid/lacrimal injuries, ear or lip with cartilage or tissue loss, and genital/perineal wounds often need a specialist. Simple lip or ear wounds without tissue loss may be closable if you are trained — still have a low threshold to refer.');
    if(st.loc==='eyelid' || st.loc==='genital') closure='refer';
  }
  if(st.mech==='bite_human'){
    flags.push('Human bites, especially clenched-fist (“fight bite”) injuries over MCP joints, are high-risk. Do not simply close and discharge.');
    if(st.loc==='hand' || st.loc==='joint') closure='refer';
    else if(closure==='primary') closure='delayed';
  }
  if(st.mech==='bite_animal'){
    flags.push('Animal bites: irrigate thoroughly, consider delayed or no closure (especially punctures and hands), tetanus, rabies risk where relevant, and antibiotics as indicated by local guidance.');
    if(st.loc==='hand' || st.loc==='joint') { if(closure!=='refer') closure='refer'; }
    else if(closure==='primary') closure='delayed';
  }
  if(st.fb==='seen'){
    flags.push('A visible foreign body should be removed (or referred) before closure. Do not bury known debris.');
  }
  if(st.fb==='suspected'){
    flags.push('Suspected retained foreign body: consider imaging (for example glass or metal) according to mechanism and local practice before closing.');
  }
  if(st.mech==='crush'){
    notes.push('Crush, avulsion and poorly perfused flaps may do badly with tight primary suture (classic example: pretibial skin in older adults). Think conservative dressings or specialist pathways.');
    if(closure==='primary' && (st.loc==='le' || st.hours>=8)) closure='delayed';
  }

  const hours=Number(st.hours)||0;
  const dirty = st.cont!=='clean' || st.mech==='bite_human' || st.mech==='bite_animal' || st.cont==='foreign';
  const face = st.loc==='face' || st.loc==='scalp' || st.loc==='eyelid' || st.loc==='earlip';
  // Time window is controversial — state it
  if(closure==='primary'){
    if(!dirty && hours<=6) closure='primary';
    else if(!dirty && face && hours<=24){
      closure='primary';
      notes.push('Facial wounds are often considered for primary closure later than limb wounds because of rich blood supply. The “golden period” is not a single magic number; use judgement, contamination, and a supervisor.');
    } else if(!dirty && hours<=12 && (st.loc==='scalp' || st.loc==='face' || st.loc==='neck')){
      closure='primary';
    } else if(dirty || hours>12){
      closure = dirty ? 'delayed' : (hours>24 ? 'delayed' : 'primary');
      if(dirty) notes.push('Contamination or a bite shifts the plan toward thorough irrigation, delayed primary closure (often reassess at about 3–5 days if clean), or secondary intention — not a tight primary cosmetic closure in a dirty field.');
      if(hours>12 && !face) notes.push('Delayed presentation on a limb is a reason to be conservative. Texts disagree on exact hour cut-offs; infection risk, blood supply and contamination matter more than a single threshold.');
    }
  }
  if(st.depth==='epidermis' && closure==='primary'){
    notes.push('Very superficial wounds may need adhesive strips, glue (if indicated and clean), or no suture at all.');
  }
  if(st.loc==='mucosa' && closure==='primary'){
    notes.push('Many intra-oral wounds are closed with absorbable suture if they need approximation; some small ones are left. Check teeth and tetanus, and think about deeper spaces if a puncture was through-and-through.');
  }

  if(closure==='refer') closureLabel=A.t('refer','Refer / do not close in clinic');
  else if(closure==='delayed') closureLabel=A.t('delayed','Delayed primary closure');
  else if(closure==='secondary') closureLabel=A.t('secondary','Secondary intention');
  else closureLabel=A.t('primary','Primary closure');

  // Antibiotics — considerations only
  const abx=[];
  abx.push('Most clean, simple lacerations that are irrigated and closed do not need prophylactic antibiotics.');
  if(st.mech==='bite_human' || st.mech==='bite_animal') abx.push('Mammalian bites (especially cats and hand bites, and human fight bites) commonly warrant antibiotics according to local guidance, plus a careful deep-structure exam.');
  if(st.cont==='dirty' || st.cont==='foreign') abx.push('Heavily contaminated wounds: irrigation and debridement matter most; antibiotics are a consideration, not a substitute for washout.');
  if(st.loc==='mucosa') abx.push('Through-and-through oral wounds and some intra-oral injuries may need antibiotic consideration — follow local policy.');
  if(st.depth==='deep' || st.loc==='joint') abx.push('Open joint, tendon or bone injury needs urgent specialist care; antibiotics are often given as part of that pathway, not as clinic-only management.');
  abx.push('This tool does not recommend a named drug or duration. Use NGHA / MOH and local microbiology guidance.');

  // Tetanus — CDC-style educational
  const cleanMinor = !dirty && (st.mech==='incised' || st.mech==='laceration') && st.cont==='clean' && hours<=24 && st.depth!=='deep';
  let tet='';
  if(st.tet==='unknown'){
    tet = cleanMinor
      ? 'Unknown or incomplete primary series, clean minor wound: a tetanus-containing vaccine (Td or Tdap as appropriate for age and pregnancy rules) is indicated. TIG is not routinely added for clean minor wounds. Follow current CDC/ACIP or Saudi MOH schedules.'
      : 'Unknown or incomplete primary series AND a wound that is not a clean minor wound: educational CDC-style teaching is vaccine PLUS tetanus immunoglobulin (TIG), with the vaccine in a different limb. Confirm the current national schedule.';
  } else if(st.tet==='over10'){
    tet = 'Primary series complete, last dose more than 10 years ago: a booster is indicated for both clean minor and other wounds.';
  } else if(st.tet==='u10'){
    tet = cleanMinor
      ? 'Primary series complete, last dose 5–10 years ago, clean minor wound: a booster is not routinely due until 10 years (CDC-style teaching).'
      : 'Primary series complete, last dose 5–10 years ago, wound that is not clean and minor: a booster is indicated (CDC-style teaching uses a 5-year interval for “all other wounds”). TIG is not routine when the series is complete.';
  } else {
    tet = 'Primary series complete and last dose less than 5 years ago: no tetanus booster is routinely required for this educational algorithm. Still record the status.';
  }

  return {closure:closure, closureLabel:closureLabel, flags:flags, notes:notes, abx:abx, tet:tet, cleanMinor:cleanMinor};
}

function renderWound(root){
  const fields=A.DATA.wound.fields;
  const saved=A.store.get('wound', {});
  let form='<form id="wform">';
  fields.forEach(function(f){
    form += '<div class="field"><span class="lab">'+esc(f.label)+'</span>';
    if(f.type==='number'){
      const v = saved[f.id]!=null ? saved[f.id] : f.value;
      form += '<div class="stepper"><button class="ab ghost" type="button" data-step="-1">−</button>'+
        '<input class="inp" type="number" name="'+esc(f.id)+'" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'" value="'+esc(v)+'">'+
        '<button class="ab ghost" type="button" data-step="1">+</button><span class="muted">'+esc(A.t('hours','hours'))+'</span></div>';
    } else {
      form += '<div class="choices">';
      const cur = saved[f.id] || (f.options[0]&&f.options[0].v);
      f.options.forEach(function(o){
        const id=f.id+'_'+o.v;
        form += '<label class="choice'+(cur===o.v?' on':'')+'"><input type="radio" name="'+esc(f.id)+'" id="'+esc(id)+'" value="'+esc(o.v)+'" '+(cur===o.v?'checked':'')+'> <span>'+esc(o.t)+'</span></label>';
      });
      form += '</div>';
    }
    form += '</div>';
  });
  form += '</form>';
  root.innerHTML='<div class="page"><p class="kicker" data-i="tabWound">'+esc(A.t('tabWound','Wound assessment'))+'</p>'+
    '<h1 data-i="tabWound">'+esc(A.t('tabWound','Wound assessment'))+'</h1>'+
    '<p class="lead">'+esc(A.DATA.wound.intro)+'</p>'+
    '<p><button class="ab ghost" data-go="practice/game" data-i="gameTitle">'+esc(A.t('gameTitle','Wound-closure decision game'))+'</button></p>'+
    '<div class="wound-layout"><div>'+form+'</div><div class="summary" id="wsum"></div></div></div>';
  const formEl=root.querySelector('#wform');
  function refresh(){
    formEl.querySelectorAll('.choice').forEach(function(l){
      const inp=l.querySelector('input');
      l.classList.toggle('on', inp && inp.checked);
    });
    const st=woundStateFrom(formEl);
    A.store.set('wound', st);
    const r=assessWound(st);
    const flags = r.flags.length? '<div class="callout bad"><b>'+esc(A.t('redFlags','Referral red flags'))+'</b><ul class="dl">'+r.flags.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>' : '';
    const notes = r.notes.length? '<ul class="dl">'+r.notes.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>' : '';
    root.querySelector('#wsum').innerHTML =
      '<div class="card"><span class="kicker" data-i="summary">'+esc(A.t('summary','Summary'))+'</span>'+
      '<h2 data-i="closure">'+esc(A.t('closure','Closure decision'))+'</h2>'+
      '<p><span class="badge '+(r.closure==='refer'||r.closure==='delayed'?'coral':'teal')+'">'+esc(r.closureLabel)+'</span></p>'+notes+
      flags+
      '<h3 data-i="antibiotics">'+esc(A.t('antibiotics','Antibiotic considerations'))+'</h3><ul class="dl">'+r.abx.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'+
      '<h3 data-i="tetanus">'+esc(A.t('tetanus','Tetanus'))+'</h3><p>'+esc(r.tet)+'</p>'+
      '<p class="muted">Educational summary only. Local protocol and a responsible clinician decide what happens to a real wound.</p></div>';
  }
  formEl.addEventListener('change', refresh);
  formEl.querySelectorAll('[data-step]').forEach(function(b){
    b.addEventListener('click', function(){
      const inp=b.parentElement.querySelector('input');
      inp.value = Math.max(0, Number(inp.value||0)+Number(b.getAttribute('data-step')));
      refresh();
    });
  });
  bindChips(root);
  refresh();
}

function renderChecklists(root, sub){
  const list=A.DATA.checklists;
  const cur=list.filter(function(k){return k.id===sub;})[0]||null;
  let nav='<div class="subnav">';
  nav += chip('checklists', !sub && sub!=='la', A.t('tabCheck','Overview'));
  nav += chip('checklists/la', sub==='la', A.t('calcTitle','Lidocaine calculator'));
  list.forEach(function(k){ nav += chip('checklists/'+k.id, sub===k.id, A.LANG==='ar'?k.titleAr:k.title); });
  nav += '</div>';

  if(sub==='la'){
    renderCalc(root, nav);
    return;
  }
  if(!cur){
    const saved=A.store.get('checklists', {});
    root.innerHTML='<div class="page">'+nav+'<h1 data-i="tabCheck">'+esc(A.t('tabCheck','Procedure checklists'))+'</h1>'+
      '<p class="lead">OSCE-style tick lists. Your ticks stay in this browser. Scores are for practice, not for a certificate.</p>'+
      '<div class="grid cols-2" id="cl"></div></div>';
    const cl=root.querySelector('#cl');
    const la=document.createElement('button');
    la.className='card link';
    la.innerHTML='<b>'+esc(A.t('calcTitle','Local anaesthetic calculator'))+'</b><span class="muted">Lidocaine maximum-dose arithmetic with US-style and BNF-style conventions.</span>';
    la.addEventListener('click', function(){ go('checklists/la'); });
    cl.appendChild(la);
    list.forEach(function(k){
      const st=saved[k.id]||{};
      const n=k.items.length;
      let d=0; k.items.forEach(function(it){ if(st[it.id]) d++; });
      const b=document.createElement('button');
      b.className='card link';
      b.innerHTML='<b>'+esc(A.LANG==='ar'?k.titleAr:k.title)+'</b><span class="muted">'+d+' / '+n+' '+esc(A.t('done','complete'))+'</span>'+
        '<div class="meter" style="margin-top:.5rem"><i style="width:'+(n? (100*d/n):0)+'%"></i></div>';
      b.addEventListener('click', function(){ go('checklists/'+k.id); });
      cl.appendChild(b);
    });
    bindChips(root);
    return;
  }
  const saved=A.store.get('checklists', {});
  const st=saved[cur.id]||{};
  root.innerHTML='<div class="page">'+nav+'<h1>'+esc(A.LANG==='ar'?cur.titleAr:cur.title)+'</h1>'+
    (cur.note?'<p class="muted">'+esc(cur.note)+'</p>':'')+
    '<div class="scorebar"><b id="cscore"></b><div class="meter"><i id="cmet"></i></div>'+
    '<button class="ab ghost" type="button" id="creset" data-i="reset">'+esc(A.t('reset','Reset'))+'</button></div>'+
    '<div id="citems"></div></div>';
  const box=root.querySelector('#citems');
  function paint(){
    let d=0;
    cur.items.forEach(function(it){ if(st[it.id]) d++; });
    const n=cur.items.length;
    root.querySelector('#cscore').textContent = A.t('score','Score')+': '+d+' / '+n;
    root.querySelector('#cmet').style.width = (n? (100*d/n):0)+'%';
    box.innerHTML='';
    cur.items.forEach(function(it){
      const on=!!st[it.id];
      const b=document.createElement('button');
      b.type='button';
      b.className='check'+(on?' on':'');
      b.setAttribute('aria-pressed', on?'true':'false');
      b.innerHTML='<span class="box">'+(on?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':'')+'</span><span>'+esc(it.t)+'</span>';
      b.addEventListener('click', function(){
        st[it.id]=!st[it.id];
        saved[cur.id]=st;
        A.store.set('checklists', saved);
        if(!A.store.ok) toast(A.t('storageOff','Could not save progress.'));
        paint();
      });
      box.appendChild(b);
    });
  }
  root.querySelector('#creset').addEventListener('click', function(){
    Object.keys(st).forEach(function(k){ delete st[k]; });
    saved[cur.id]=st;
    A.store.set('checklists', saved);
    paint();
  });
  bindChips(root);
  paint();
}

function renderCalc(root, nav){
  const la=A.DATA.la;
  const saved=A.store.get('calc', {kg:70, conc:'1', adr:false, conv:'us', planned:''});
  root.innerHTML='<div class="page">'+(nav||'')+'<h1 data-i="calcTitle">'+esc(A.t('calcTitle','Local anaesthetic dosing calculator'))+'</h1>'+
    '<p class="lead" data-i="calcLead">'+esc(A.t('calcLead', la.intro))+'</p>'+
    '<div class="callout bad"><b data-i="educBanner">'+esc(A.t('educBanner','Educational only — not for clinical use.'))+'</b></div>'+
    '<div class="card" id="calcbox">'+
      '<div class="field"><span class="lab" data-i="weight">'+esc(A.t('weight','Weight'))+'</span>'+
        '<div class="stepper"><button class="ab ghost" type="button" data-w="-1">−</button>'+
        '<input class="inp" id="wkg" type="number" min="3" max="200" step="0.5" value="'+esc(saved.kg)+'">'+
        '<button class="ab ghost" type="button" data-w="1">+</button><span class="muted" data-i="kg">'+esc(A.t('kg','kg'))+'</span></div>'+
        '<div class="muted">lb × 0.454 = kg. <input class="inp" id="wlb" type="number" min="7" max="440" step="0.5" style="max-width:7rem;min-height:44px;display:inline-block" placeholder="lb"></div>'+
      '</div>'+
      '<div class="field"><span class="lab" data-i="concentration">'+esc(A.t('concentration','Concentration'))+'</span><div class="choices" id="concs"></div></div>'+
      '<div class="field"><span class="lab">Adrenaline</span>'+
        '<div class="row">'+
          '<button class="ab '+(saved.adr?'ghost':'primary')+'" type="button" id="noadr" data-i="withoutAdr">'+esc(A.t('withoutAdr','Without adrenaline'))+'</button>'+
          '<button class="ab '+(saved.adr?'primary':'ghost')+'" type="button" id="yesadr" data-i="withAdr">'+esc(A.t('withAdr','With adrenaline'))+'</button>'+
        '</div></div>'+
      '<div class="field"><span class="lab" data-i="convention">'+esc(A.t('convention','Dose convention'))+'</span>'+
        '<label class="choice '+(saved.conv!=='bnf'?'on':'')+'"><input type="radio" name="conv" value="us" '+(saved.conv!=='bnf'?'checked':'')+'> <span data-i="convUS">'+esc(A.t('convUS','US-style 4.5 / 7 mg/kg, caps 300 / 500 mg'))+'</span></label>'+
        '<label class="choice '+(saved.conv==='bnf'?'on':'')+'"><input type="radio" name="conv" value="bnf" '+(saved.conv==='bnf'?'checked':'')+'> <span data-i="convBNF">'+esc(A.t('convBNF','BNF-style comparator: 3 / 7 mg/kg'))+'</span></label>'+
      '</div>'+
      '<div class="field"><span class="lab" data-i="planned">'+esc(A.t('planned','Planned volume (mL)'))+'</span>'+
        '<input class="inp" id="planned" type="number" min="0" step="0.5" value="'+esc(saved.planned)+'"></div>'+
      '<div class="result-grid" id="cres"></div>'+
      '<p class="muted" data-i="calcNote">'+esc(A.t('calcNote', la.notes[1]))+'</p>'+
    '</div>'+
    la.notes.map(function(n){return '<p>'+esc(n)+'</p>';}).join('')+
    '<p class="muted">'+esc(la.refs)+'</p></div>';

  const concs=root.querySelector('#concs');
  la.concs.forEach(function(c){
    const lab=document.createElement('label');
    lab.className='choice'+(saved.conc===c.id?' on':'');
    lab.innerHTML='<input type="radio" name="conc" value="'+c.id+'" '+(saved.conc===c.id?'checked':'')+'> <span>'+esc(c.label)+'</span>';
    concs.appendChild(lab);
  });
  function kg(){ return Math.max(0, Number(root.querySelector('#wkg').value)||0); }
  function compute(){
    const adr=root.querySelector('#yesadr').classList.contains('primary');
    const conv=(root.querySelector('input[name=conv]:checked')||{}).value||'us';
    const concId=(root.querySelector('input[name=conc]:checked')||{}).value||'1';
    const cobj=la.concs.filter(function(c){return c.id===concId;})[0]||la.concs[1];
    const planned=Number(root.querySelector('#planned').value);
    const w=kg();
    const mgPerKg = adr ? 7 : (conv==='bnf' ? 3 : 4.5);
    let maxMg = w * mgPerKg;
    let capNote='';
    if(conv==='us'){
      const cap = adr?500:300;
      if(maxMg>cap){ maxMg=cap; capNote=' Adult cap of '+cap+' mg applied.'; }
    }
    const maxMl = cobj.mgPerMl? (maxMg / cobj.mgPerMl) : 0;
    const over = !isNaN(planned) && planned>0 && planned > maxMl+0.0001;
    const under = !isNaN(planned) && planned>0 && planned <= maxMl;
    A.store.set('calc', {kg:w, conc:concId, adr:adr, conv:conv, planned:root.querySelector('#planned').value});
    root.querySelectorAll('.choice').forEach(function(l){
      const inp=l.querySelector('input');
      l.classList.toggle('on', inp && inp.checked);
    });
    root.querySelector('#cres').innerHTML =
      '<div class="stat"><span data-i="maxDose">'+esc(A.t('maxDose','Maximum dose'))+'</span><b>'+(w? maxMg.toFixed(0):'—')+' mg</b><div class="muted">'+mgPerKg+' mg/kg × '+w+' kg'+capNote+'</div></div>'+
      '<div class="stat"><span data-i="maxVol">'+esc(A.t('maxVol','Maximum volume'))+'</span><b>'+(w? maxMl.toFixed(1):'—')+' mL</b><div class="muted">'+esc(cobj.label)+'</div></div>'+
      (planned>0? '<div class="stat" style="grid-column:1/-1"><span data-i="planned">'+esc(A.t('planned','Planned volume'))+'</span><b>'+planned+' mL ('+(planned*cobj.mgPerMl).toFixed(0)+' mg)</b><div class="'+(over?'callout bad':'callout ok')+'">'+(over?esc(A.t('plannedOver','Exceeds the educational maximum.')):esc(A.t('plannedOk','Within the educational maximum.')))+'</div></div>':'');
  }
  root.querySelector('#wkg').addEventListener('input', function(){
    const lb=root.querySelector('#wlb');
    lb.value = (kg()/0.453592).toFixed(1);
    compute();
  });
  root.querySelector('#wlb').addEventListener('input', function(){
    const lb=Number(root.querySelector('#wlb').value)||0;
    root.querySelector('#wkg').value = (lb*0.453592).toFixed(1);
    compute();
  });
  root.querySelector('#wlb').value = (saved.kg/0.453592).toFixed(1);
  root.querySelectorAll('[data-w]').forEach(function(b){
    b.addEventListener('click', function(){
      root.querySelector('#wkg').value = Math.max(3, (kg()+Number(b.getAttribute('data-w'))).toFixed(1));
      root.querySelector('#wlb').value = (kg()/0.453592).toFixed(1);
      compute();
    });
  });
  root.querySelector('#noadr').addEventListener('click', function(){
    root.querySelector('#noadr').className='ab primary';
    root.querySelector('#yesadr').className='ab ghost';
    compute();
  });
  root.querySelector('#yesadr').addEventListener('click', function(){
    root.querySelector('#yesadr').className='ab primary';
    root.querySelector('#noadr').className='ab ghost';
    compute();
  });
  root.addEventListener('change', compute);
  root.querySelector('#planned').addEventListener('input', compute);
  bindChips(root);
  compute();
}

/* ---------- Quiz + light SM-2 ---------- */
function srsGet(){ return A.store.get('srs', {}); }
function srsSet(s){ A.store.set('srs', s); }
function schedule(id, grade){
  // grade: again | hard | good
  const s=srsGet();
  const now=Date.now();
  const c=s[id]||{ef:2.5, reps:0, interval:0, due:now};
  if(grade==='again'){
    c.reps=0; c.interval=0; c.due=now+10*60*1000;
  } else if(grade==='hard'){
    c.interval = Math.max(1, Math.round((c.interval||1)*1.2));
    c.due=now+c.interval*24*60*60*1000;
  } else {
    if(c.reps===0) c.interval=1;
    else if(c.reps===1) c.interval=6;
    else c.interval=Math.round(c.interval*c.ef);
    c.reps += 1;
    c.ef = Math.max(1.3, (c.ef||2.5) + 0.1);
    c.due=now+c.interval*24*60*60*1000;
  }
  s[id]=c; srsSet(s);
}

function renderQuiz(root){
  const qs=A.DATA.quiz;
  const session=A._quiz || {i:0, answers:{}, done:false, started:false};
  A._quiz=session;

  if(!session.started){
    const last=A.store.get('quizLast', null);
    const due=srsDueCount();
    root.innerHTML='<div class="page"><h1 data-i="tabQuiz">'+esc(A.t('tabQuiz','Quiz'))+'</h1>'+
      '<p class="lead">'+qs.length+' case-based questions with explanations. Optional spaced repetition (Again / Hard / Good) is stored only on this device. No certificate is issued.</p>'+
      (last?'<p>'+esc(A.t('lastQuiz','Last quiz'))+': <b>'+last.score+' / '+last.total+'</b> <span class="muted">'+esc(last.date)+'</span></p>':'')+
      (due?'<p class="callout ok"><b>'+due+'</b> '+esc(A.t('srsDue','Due for review'))+'</p>':'')+
      '<button class="ab big" id="qstart" data-i="startQuiz">'+esc(A.t('startQuiz','Start quiz'))+'</button> '+
      (due?'<button class="ab ghost" id="qdue">'+esc(A.t('srsDue','Review due items'))+'</button>':'')+
      '</div>';
    root.querySelector('#qstart').addEventListener('click', function(){
      A._quiz={i:0, answers:{}, done:false, started:true, order:qs.map(function(_,i){return i;})};
      renderQuiz(root);
    });
    const db=root.querySelector('#qdue');
    if(db) db.addEventListener('click', function(){
      const s=srsGet(), now=Date.now();
      const order=[];
      qs.forEach(function(q,i){ const c=s[q.id]; if(!c || (c.due&&c.due<=now)) order.push(i); });
      if(!order.length){ toast('Nothing is due.'); return; }
      A._quiz={i:0, answers:{}, done:false, started:true, order:order};
      renderQuiz(root);
    });
    return;
  }
  if(session.done){
    const total=session.order.length;
    let score=0;
    session.order.forEach(function(qi){
      const q=qs[qi];
      if(session.answers[q.id]===q.a) score++;
    });
    const now=new Date();
    const dateStr=now.toLocaleString();
    A.store.set('quizLast', {score:score, total:total, date:dateStr, when:now.getTime()});
    let review='';
    session.order.forEach(function(qi){
      const q=qs[qi];
      const pick=session.answers[q.id];
      const ok=pick===q.a;
      review += '<div class="card" style="margin-bottom:.6rem"><p class="qnum">'+(ok?'✓':'✗')+'</p><p>'+esc(q.q)+'</p>'+
        '<p><b>'+esc(A.t('correct','Correct'))+':</b> '+esc(q.opts[q.a])+'</p>'+
        (ok?'':'<p><b>'+esc(A.t('incorrect','Your answer'))+':</b> '+esc(q.opts[pick])+'</p>')+
        '<p class="muted">'+esc(q.exp)+'</p></div>';
    });
    root.innerHTML='<div class="page"><h1 data-i="results">'+esc(A.t('results','Results'))+'</h1>'+
      '<p class="lead">'+score+' '+esc(A.t('outOf','out of'))+' '+total+'</p>'+review+
      '<button class="ab big" id="qagain" data-i="again">'+esc(A.t('again','Again'))+'</button></div>';
    root.querySelector('#qagain').addEventListener('click', function(){ A._quiz={started:false}; renderQuiz(root); });
    return;
  }
  const qi=session.order[session.i];
  const q=qs[qi];
  const picked=session.answers[q.id];
  const locked=picked!=null;
  root.innerHTML='<div class="page"><p class="qnum">'+esc(A.t('stepN','Question'))+' '+(session.i+1)+' '+esc(A.t('of','of'))+' '+session.order.length+'</p>'+
    '<h1 style="font-size:1.2rem">'+esc(q.q)+'</h1><div id="opts"></div>'+
    '<div id="exp"></div><div class="row" style="margin-top:1rem" id="qnav"></div></div>';
  const box=root.querySelector('#opts');
  q.opts.forEach(function(opt, idx){
    const b=document.createElement('button');
    b.type='button';
    b.className='opt';
    b.textContent=opt;
    if(locked){
      b.disabled=true;
      if(idx===q.a) b.classList.add('right');
      if(idx===picked && picked!==q.a) b.classList.add('wrong');
    }
    b.addEventListener('click', function(){
      if(session.answers[q.id]!=null) return;
      session.answers[q.id]=idx;
      renderQuiz(root);
    });
    box.appendChild(b);
  });
  if(locked){
    const ok=picked===q.a;
    root.querySelector('#exp').innerHTML='<div class="callout '+(ok?'ok':'bad')+'"><b>'+(ok?esc(A.t('correct','Correct')):esc(A.t('incorrect','Not quite')))+'</b><p>'+esc(q.exp)+'</p>'+
      '<div class="srs"><span class="muted" data-i="srsTitle">'+esc(A.t('srsTitle','Spaced repetition'))+':</span>'+
      '<button class="ab ghost" data-g="again">'+esc(A.t('srsAgain','Again'))+'</button>'+
      '<button class="ab ghost" data-g="hard">'+esc(A.t('srsHard','Hard'))+'</button>'+
      '<button class="ab primary" data-g="good">'+esc(A.t('srsGood','Good'))+'</button></div></div>';
    root.querySelectorAll('[data-g]').forEach(function(b){
      b.addEventListener('click', function(){ schedule(q.id, b.getAttribute('data-g')); toast(A.t('srsTitle','Scheduled for review')); nextQ(); });
    });
    const nav=root.querySelector('#qnav');
    const nxt=document.createElement('button');
    nxt.className='ab primary';
    nxt.textContent = session.i>=session.order.length-1 ? A.t('results','Results') : A.t('next','Next');
    nxt.addEventListener('click', nextQ);
    nav.appendChild(nxt);
  }
  function nextQ(){
    if(session.i>=session.order.length-1){ session.done=true; }
    else session.i++;
    renderQuiz(root);
  }
}

/* ---------- Practice hub + standout features ---------- */
function renderPractice(root, sub, sub2){
  if(sub==='coach') return renderCoach(root);
  if(sub==='timer') return renderTimer(root);
  if(sub==='game') return renderGame(root);
  if(sub==='cards') return renderCards(root, sub2);
  if(sub==='srs'){ go('quiz'); return; }
  root.innerHTML='<div class="page"><h1 data-i="tabPractice">'+esc(A.t('tabPractice','Practice'))+'</h1>'+
    '<p class="lead">Tools for the practice pad: spacing coach, timed runs with a camera self-review prompt, a closure-decision game, and audio-free EN/AR step cards.</p>'+
    '<div class="grid cols-2" id="pg"></div></div>';
  const pg=root.querySelector('#pg');
  A.DATA.features.forEach(function(f){
    const b=document.createElement('button');
    b.className='card link';
    b.innerHTML='<b>'+esc(A.LANG==='ar'?f.titleAr:f.title)+'</b><span class="muted">'+esc(f.text)+'</span>';
    b.addEventListener('click', function(){ go(f.id==='srs'?'quiz':'practice/'+f.id); });
    pg.appendChild(b);
  });
}

function renderCoach(root){
  root.innerHTML='<div class="page"><p class="kicker" data-i="tabPractice">'+esc(A.t('tabPractice','Practice'))+'</p>'+
    '<h1 data-i="coachTitle">'+esc(A.t('coachTitle','Bite and spacing coach'))+'</h1>'+
    '<p class="lead" data-i="coachLead">'+esc(A.t('coachLead','Place stitches on the practice wound and adjust tension. Educational feedback only — not a clinical measurement.'))+'</p>'+
    '<div class="row"><button class="ab primary" id="addS" data-i="addStitch">'+esc(A.t('addStitch','Add stitch'))+'</button>'+
    '<button class="ab ghost" id="undoS" data-i="undo">'+esc(A.t('undo','Undo'))+'</button>'+
    '<button class="ab ghost" id="clearS" data-i="clearStitches">'+esc(A.t('clearStitches','Clear stitches'))+'</button></div>'+
    '<p class="muted">Tap the pad to drop a stitch, or drag a stitch along the wound. Aim for even spacing and matching top/bottom bites.</p>'+
    '<div class="coach" id="coach"></div>'+
    '<div class="field"><span class="lab" data-i="tension">'+esc(A.t('tension','Tension'))+'</span>'+
      '<input id="tens" type="range" min="0" max="100" value="50" style="width:100%"></div>'+
    '<p><b id="tlab"></b></p>'+
    '<div class="card" id="cfb"><h2 data-i="feedback">'+esc(A.t('feedback','Feedback'))+'</h2><div id="cfbt"></div></div></div>';

  const NS='http://www.w3.org/2000/svg';
  const wrap=root.querySelector('#coach');
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox','0 0 400 220');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label','Practice wound');
  wrap.appendChild(svg);
  function E(tag, attrs, parent){
    const e=document.createElementNS(NS,tag);
    Object.keys(attrs||{}).forEach(function(k){ if(k==='text') e.textContent=attrs[k]; else e.setAttribute(k,attrs[k]); });
    (parent||svg).appendChild(e); return e;
  }
  E('rect',{x:0,y:0,width:400,height:220,fill:'#f4efe4'});
  E('rect',{x:20,y:40,width:360,height:140,rx:8,fill:'#e8d3b0',stroke:'#c9a882'});
  const wound=E('path',{d:'M40 110 H360', fill:'none', stroke:'#7a3a3a', 'stroke-width':3, 'stroke-linecap':'round', id:'wline'});
  const layer=E('g',{id:'sts'});
  const fb=E('g',{});
  const stitches=[]; // {x, bite} x along 40-360, bite = distance from wound (both sides equal unless user later we add asymmetric - keep symmetric for v1 with slight display)

  function tension(){ return Number(root.querySelector('#tens').value)||50; }
  function gapFromT(){ const t=tension(); return t<35? 8+(35-t)*0.25 : t>70? 0.8 : 3*(1-(t-35)/35); }

  function stats(){
    if(stitches.length===0) return {msg:['Add three or more stitches along the wound to get spacing feedback.'], ok:null};
    const xs=stitches.map(function(s){return s.x;}).sort(function(a,b){return a-b;});
    const bites=stitches.map(function(s){return s.bite;});
    const msgs=[];
    let ok=true;
    if(stitches.length>=3){
      const gaps=[];
      for(let i=1;i<xs.length;i++) gaps.push(xs[i]-xs[i-1]);
      const mean=gaps.reduce(function(a,b){return a+b;},0)/gaps.length;
      const max=Math.max.apply(null,gaps), min=Math.min.apply(null,gaps);
      const spread=mean? (max-min)/mean : 0;
      if(spread>0.35){ msgs.push('Spacing is uneven (largest gap is much wider than the smallest). Try to equalise the intervals.'); ok=false; }
      else msgs.push('Spacing looks reasonably even. A common teaching cue is that spacing is similar to the bite width, scaled to the site.');
      const bmean=bites.reduce(function(a,b){return a+b;},0)/bites.length;
      const bmax=Math.max.apply(null,bites), bmin=Math.min.apply(null,bites);
      if(bmean && (bmax-bmin)/bmean>0.35){ msgs.push('Bite sizes (distance from the wound) differ between stitches. Match them.'); ok=false; }
      else msgs.push('Bite distances from the wound are fairly consistent.');
    } else msgs.push('Add at least three stitches to judge spacing.');
    const t=tension();
    if(t<30){ msgs.push('Tension is low: the educational overlay shows the edges still gaping (too loose).'); ok=false; }
    else if(t>75){ msgs.push('Tension is high: the edge would be at risk of blanching or “railroad track” marks. Approximate, do not strangle.'); ok=false; }
    else msgs.push('Tension is in a teaching “just enough” range — edges meet without a blanched strip.');
    return {msg:msgs, ok:ok};
  }

  function draw(){
    layer.innerHTML='';
    const t=tension();
    const gap=Math.max(0.6, gapFromT());
    const blanch = t>75 ? Math.min(1,(t-75)/25) : 0;
    wound.setAttribute('stroke-width', String(2+gap));
    wound.setAttribute('stroke', blanch? '#c06060' : '#7a3a3a');
    stitches.forEach(function(s, idx){
      const g=E('g',{'data-i':String(idx)}, layer);
      const col = blanch? '#8a2020' : '#2a5db0';
      E('path',{d:'M '+s.x+' '+(110-s.bite)+' L '+s.x+' '+(110+s.bite), stroke:col, 'stroke-width':3, 'stroke-linecap':'round', fill:'none'}, g);
      E('circle',{cx:s.x, cy:110-s.bite, r:6, fill:col, stroke:'#fff', 'stroke-width':1.5}, g);
      E('circle',{cx:s.x, cy:110+s.bite, r:6, fill:col, stroke:'#fff', 'stroke-width':1.5}, g);
    });
    const lab=root.querySelector('#tlab');
    const tv=tension();
    lab.textContent = tv<30? A.t('loose','Too loose') : tv>75? A.t('tight','Too tight') : A.t('even','Balanced');
    const r=stats();
    root.querySelector('#cfbt').innerHTML = r.msg.map(function(m){return '<p>'+esc(m)+'</p>';}).join('');
  }

  function svgX(evt){
    const pt=svg.createSVGPoint();
    pt.x=evt.clientX; pt.y=evt.clientY;
    const ctm=svg.getScreenCTM();
    if(!ctm) return 200;
    const p=pt.matrixTransform(ctm.inverse());
    return Math.max(50, Math.min(350, p.x));
  }
  function svgY(evt){
    const pt=svg.createSVGPoint();
    pt.x=evt.clientX; pt.y=evt.clientY;
    const ctm=svg.getScreenCTM();
    if(!ctm) return 110;
    return pt.matrixTransform(ctm.inverse()).y;
  }

  let drag=-1;
  svg.addEventListener('pointerdown', function(evt){
    const x=svgX(evt), y=svgY(evt);
    let hit=-1, best=16;
    stitches.forEach(function(s,i){
      const d=Math.abs(s.x-x);
      if(d<best){ best=d; hit=i; }
    });
    if(hit>=0){ drag=hit; svg.setPointerCapture(evt.pointerId); }
    else {
      stitches.push({x:x, bite:Math.max(10, Math.min(40, Math.abs(y-110)||18))});
      draw();
    }
    evt.preventDefault();
  });
  svg.addEventListener('pointermove', function(evt){
    if(drag<0) return;
    stitches[drag].x=svgX(evt);
    const y=svgY(evt);
    stitches[drag].bite=Math.max(10, Math.min(42, Math.abs(y-110)));
    draw();
  });
  svg.addEventListener('pointerup', function(){ drag=-1; });

  root.querySelector('#addS').addEventListener('click', function(){
    const used=stitches.map(function(s){return s.x;});
    let x=120;
    if(used.length){
      const xs=used.slice().sort(function(a,b){return a-b;});
      x = Math.min(350, xs[xs.length-1]+40);
    }
    stitches.push({x:x, bite:18});
    draw();
  });
  root.querySelector('#undoS').addEventListener('click', function(){ stitches.pop(); draw(); });
  root.querySelector('#clearS').addEventListener('click', function(){ stitches.length=0; draw(); });
  root.querySelector('#tens').addEventListener('input', draw);
  // start with 4 even stitches as a demo the user can mess up
  [100,160,220,280].forEach(function(x){ stitches.push({x:x, bite:18}); });
  draw();
}

function renderTimer(root){
  const skills = A.DATA.knots.concat(A.DATA.stitches).map(function(k){ return {id:k.id, title:k.title, titleAr:k.titleAr}; });
  const saved=A.store.get('times', []);
  root.innerHTML='<div class="page"><h1 data-i="practiceTitle">'+esc(A.t('practiceTitle','Timed practice + camera self-review'))+'</h1>'+
    '<p class="lead" data-i="practiceLead">'+esc(A.t('practiceLead','Practise accurately first, then against the clock. Record the attempt on your phone camera and score yourself.'))+'</p>'+
    '<div class="field"><span class="lab">Skill</span><select class="inp" id="skill"></select></div>'+
    '<div class="timer" id="clock">00:00</div>'+
    '<div class="row"><button class="ab big" id="tstart" data-i="startTimer">'+esc(A.t('startTimer','Start timer'))+'</button>'+
    '<button class="ab ghost" id="tstop" data-i="stopTimer">'+esc(A.t('stopTimer','Stop'))+'</button>'+
    '<button class="ab ghost" id="treset" data-i="restart">'+esc(A.t('restart','Reset'))+'</button></div>'+
    '<div class="callout"><b data-i="cameraPrompt">'+esc(A.t('cameraPrompt','Record your attempt with the phone camera, then review it against the rubric.'))+'</b><p>Use the ordinary Camera app — it works even when this trainer is opened as a local file. Watch the recording and tick the rubric honestly. Speed is secondary to a square knot and living edges.</p></div>'+
    '<h2 data-i="selfReview">'+esc(A.t('selfReview','Self-review rubric'))+'</h2><div class="rubric" id="rub"></div>'+
    '<h2>Saved times (this device)</h2><div id="tlog"></div></div>';
  const sel=root.querySelector('#skill');
  skills.forEach(function(s){
    const o=document.createElement('option');
    o.value=s.id; o.textContent=A.LANG==='ar'&&s.titleAr?s.titleAr:s.title;
    sel.appendChild(o);
  });
  let t0=0, acc=0, running=false, raf=null;
  function fmt(ms){
    const s=Math.floor(ms/1000), m=Math.floor(s/60), r=s%60;
    return String(m).padStart(2,'0')+':'+String(r).padStart(2,'0');
  }
  function tick(){
    if(!running) return;
    root.querySelector('#clock').textContent=fmt(acc+(performance.now()-t0));
    raf=requestAnimationFrame(tick);
  }
  function paintLog(){
    const log=root.querySelector('#tlog');
    const rows=A.store.get('times', []);
    if(!rows.length){ log.innerHTML='<p class="muted">'+esc(A.t('noProgress','No saved progress yet.'))+'</p>'; return; }
    log.innerHTML='<ul class="dl">'+rows.slice().reverse().slice(0,12).map(function(r){
      return '<li>'+esc(r.skill)+' — '+esc(r.time)+' <span class="muted">'+esc(r.date)+'</span></li>';
    }).join('')+'</ul>';
  }
  function paintRubric(){
    const id=sel.value;
    const items=A.DATA.rubrics[id] || A.DATA.rubrics.instrument;
    const box=root.querySelector('#rub');
    box.innerHTML='';
    items.forEach(function(t,i){
      const b=document.createElement('button');
      b.type='button'; b.className='check';
      b.innerHTML='<span class="box"></span><span>'+esc(t)+'</span>';
      b.addEventListener('click', function(){
        const on=b.classList.toggle('on');
        b.setAttribute('aria-pressed', on?'true':'false');
        b.querySelector('.box').innerHTML=on?'<svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>':'';
      });
      box.appendChild(b);
    });
  }
  root.querySelector('#tstart').addEventListener('click', function(){
    if(running) return;
    running=true; t0=performance.now(); tick();
  });
  root.querySelector('#tstop').addEventListener('click', function(){
    if(!running) return;
    running=false; acc += performance.now()-t0; if(raf) cancelAnimationFrame(raf);
    root.querySelector('#clock').textContent=fmt(acc);
    const rows=A.store.get('times', []);
    const skill=sel.options[sel.selectedIndex].text;
    rows.push({skill:skill, time:fmt(acc), date:new Date().toLocaleString(), ms:Math.round(acc)});
    A.store.set('times', rows);
    paintLog();
  });
  root.querySelector('#treset').addEventListener('click', function(){
    running=false; acc=0; if(raf) cancelAnimationFrame(raf);
    root.querySelector('#clock').textContent='00:00';
  });
  sel.addEventListener('change', paintRubric);
  paintRubric(); paintLog();
}

function renderGame(root){
  const cases=A.DATA.cases;
  const sess=A._game || {i:0, answers:{}, started:false, done:false};
  A._game=sess;
  if(!sess.started){
    root.innerHTML='<div class="page"><h1 data-i="gameTitle">'+esc(A.t('gameTitle','Wound-closure decision game'))+'</h1>'+
      '<p class="lead" data-i="gameLead">'+esc(A.t('gameLead','Short cases. Choose a pathway, then read why.'))+'</p>'+
      '<button class="ab big" id="ggo" data-i="startGame">'+esc(A.t('startGame','Start cases'))+'</button></div>';
    root.querySelector('#ggo').addEventListener('click', function(){ A._game={i:0, answers:{}, started:true, done:false}; renderGame(root); });
    return;
  }
  if(sess.done){
    let sc=0;
    cases.forEach(function(c){ if(sess.answers[c.id]===c.a) sc++; });
    root.innerHTML='<div class="page"><h1 data-i="results">'+esc(A.t('results','Results'))+'</h1>'+
      '<p class="lead">'+sc+' '+esc(A.t('outOf','out of'))+' '+cases.length+'</p>'+
      '<button class="ab big" id="gagain" data-i="again">'+esc(A.t('again','Again'))+'</button></div>';
    root.querySelector('#gagain').addEventListener('click', function(){ A._game={started:false}; renderGame(root); });
    return;
  }
  const c=cases[sess.i];
  const picked=sess.answers[c.id];
  const locked=picked!=null;
  root.innerHTML='<div class="page"><p class="qnum">'+esc(A.t('caseN','Case'))+' '+(sess.i+1)+' '+esc(A.t('of','of'))+' '+cases.length+'</p>'+
    '<h1 style="font-size:1.25rem">'+esc(c.title)+'</h1><p class="lead">'+esc(c.stem)+'</p><div id="gopts"></div><div id="gexp"></div><div class="row" id="gnav"></div></div>';
  c.opts.forEach(function(opt, idx){
    const b=document.createElement('button');
    b.type='button'; b.className='gchoice';
    b.textContent=opt;
    if(locked){
      b.disabled=true;
      if(idx===c.a) b.classList.add('right');
      if(idx===picked && picked!==c.a) b.classList.add('wrong');
    }
    b.addEventListener('click', function(){
      if(sess.answers[c.id]!=null) return;
      sess.answers[c.id]=idx;
      renderGame(root);
    });
    root.querySelector('#gopts').appendChild(b);
  });
  if(locked){
    const ok=picked===c.a;
    root.querySelector('#gexp').innerHTML='<div class="callout '+(ok?'ok':'bad')+'"><b>'+(ok?esc(A.t('correct','Correct')):esc(A.t('incorrect','Not quite')))+'</b><p>'+esc(c.exp)+'</p></div>';
    const nxt=document.createElement('button');
    nxt.className='ab primary';
    nxt.textContent = sess.i>=cases.length-1 ? A.t('finish','Finish') : A.t('nextCase','Next case');
    nxt.addEventListener('click', function(){
      if(sess.i>=cases.length-1) sess.done=true; else sess.i++;
      renderGame(root);
    });
    root.querySelector('#gnav').appendChild(nxt);
  }
}

function allStepSources(){
  return A.DATA.knots.concat(A.DATA.stitches);
}
function renderCards(root, id){
  const list=allStepSources();
  const cur=list.filter(function(k){return k.id===id;})[0] || list[0];
  const steps=cur.steps||[];
  A._cardI = Math.min(A._cardI||0, Math.max(0,steps.length-1));
  if(id!==cur.id) A._cardI=0;
  const i=A._cardI||0;
  const s=steps[i]||{title:'', titleAr:'', text:''};
  let nav='<div class="subnav">';
  list.forEach(function(k){ nav += chip('practice/cards/'+k.id, k.id===cur.id, A.LANG==='ar'&&k.titleAr?k.titleAr:k.title); });
  nav += '</div>';
  root.innerHTML='<div class="page"><h1 data-i="cardsTitle">'+esc(A.t('cardsTitle','Step cards (no audio)'))+'</h1>'+
    '<p class="lead" data-i="cardsLead">'+esc(A.t('cardsLead','Large cards for the bench. Arabic and English titles; clinical text in English.'))+'</p>'+
    nav+
    '<div class="stepcard" id="sc">'+
      '<div class="n">'+esc(A.t('stepN','Step'))+' '+(i+1)+' '+esc(A.t('of','of'))+' '+steps.length+'</div>'+
      '<h2>'+esc(s.title)+(s.titleAr?' · '+s.titleAr:'')+'</h2>'+
      '<p>'+esc(s.text)+'</p></div>'+
    '<div class="row" style="margin-top:.8rem">'+
      '<button class="ab ghost" id="cprev" data-i="prev">'+esc(A.t('prev','Previous'))+'</button>'+
      '<button class="ab primary" id="cnext" data-i="next">'+esc(A.t('next','Next'))+'</button>'+
    '</div></div>';
  root.querySelector('#cprev').addEventListener('click', function(){ A._cardI=Math.max(0,i-1); renderCards(root, cur.id); });
  root.querySelector('#cnext').addEventListener('click', function(){ A._cardI=Math.min(steps.length-1,i+1); renderCards(root, cur.id); });
  bindChips(root);
}

function renderAbout(root){
  const a=A.DATA.about;
  let rows=A.DATA.sources.map(function(s){
    return '<tr><td>'+esc(s.source)+'</td><td>'+(s.url&&s.url.indexOf('http')===0?'<a href="'+esc(s.url)+'">'+esc(s.url)+'</a>':esc(s.url))+'</td><td>'+esc(s.licence)+'</td><td>'+esc(s.commercial)+'</td><td>'+esc(s.use)+'</td></tr>';
  }).join('');
  root.innerHTML='<div class="page"><h1 data-i="aboutTitle">'+esc(A.t('aboutTitle','About this trainer'))+'</h1>'+
    '<p class="lead">'+esc(a.audience)+'</p>'+
    '<div class="callout bad"><b data-i="noCert">'+esc(A.t('noCert','There are no paid courses, unlocks or certificates in this app.'))+'</b></div>'+
    '<h2 data-i="howTo">'+esc(A.t('howTo','How to use it'))+'</h2><p>'+esc(a.howto)+'</p>'+
    '<h2 data-i="privacy">'+esc(A.t('privacy','Privacy'))+'</h2><p>'+esc(a.privacy)+'</p>'+
    '<h2 data-i="limitations">'+esc(A.t('limitations','Limits'))+'</h2><ul class="dl">'+a.limits.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>'+
    '<h2>'+esc(A.t('more','Standout features'))+'</h2><ul class="dl">'+A.DATA.features.map(function(f){return '<li><b>'+esc(f.title)+'.</b> '+esc(f.text)+'</li>';}).join('')+'</ul>'+
    '<h2 data-i="sources">'+esc(A.t('sources','Sources and licences'))+'</h2>'+
    '<p>Third-party diagrams live in <code>assets/diagrams/</code> with a copy of their licences in <code>assets/diagrams/LICENSE.txt</code>. Original animations, text and code for this trainer are new work and are not derivatives of the CC BY-SA diagrams (those files are displayed unchanged).</p>'+
    '<div class="table-wrap"><table class="data"><thead><tr><th>Source</th><th>URL</th><th>Licence</th><th>Commercial use?</th><th>What was reused or inspired</th></tr></thead><tbody>'+rows+'</tbody></table></div>'+
    '<p class="muted">Wikimedia file pages are the authoritative licence record if a mark on Commons ever changes.</p></div>';
}

function render(){
  renderTabs();
  const app=document.getElementById('app');
  if(!app) return;
  const p=parts();
  const top=p[0]||'home';
  const sub=p[1];
  const sub2=p[2];
  if(top==='home') renderHome(app);
  else if(top==='cases') { if(A.renderCases) A.renderCases(app, sub); else renderHome(app); }
  else if(top==='instruments') renderInstruments(app);
  else if(top==='knots') renderKnots(app, sub);
  else if(top==='stitches') renderStitches(app, sub);
  else if(top==='wound') renderWound(app);
  else if(top==='checklists') renderChecklists(app, sub);
  else if(top==='practice') renderPractice(app, sub, sub2);
  else if(top==='quiz') renderQuiz(app);
  else if(top==='about') renderAbout(app);
  else renderHome(app);
  bindChips(app);
  // Re-apply translations for any data-i injected as English then overwritten
  // (text already set with A.t at render time)
}

function setupChrome(){
  const langBtn=document.getElementById('btnLang');
  if(langBtn) langBtn.addEventListener('click', function(){
    A.applyLang(A.LANG==='ar'?'en':'ar');
  });
  const help=document.getElementById('btnHelp');
  if(help) help.addEventListener('click', function(){ go('about'); });
  const splash=document.getElementById('splash');
  const goBtn=document.getElementById('splashGo');
  const splashLang=document.getElementById('splashLang');
  function hideSplash(){
    if(splash){ splash.hidden=true; splash.setAttribute('hidden',''); splash.style.display='none'; }
    A.store.set('splashSeen', true);
  }
  if(goBtn) goBtn.addEventListener('click', hideSplash);
  if(splashLang) splashLang.addEventListener('click', function(){
    A.applyLang(A.LANG==='ar'?'en':'ar');
  });
  if(splash && A.store.get('splashSeen', false)) splash.hidden=true;
  else if(splash) splash.hidden=false;
}

function init(){
  let lang='en';
  try{ lang=localStorage.getItem('sutureTrainer.lang')||'en'; }catch(e){}
  A.applyLang(lang==='ar'?'ar':'en');
  try{ A._hand=localStorage.getItem('sutureTrainer.hand')||'right'; }catch(e){ A._hand='right'; }
  setupChrome();
  window.addEventListener('hashchange', render);
  render();
  // Probe storage
  if(!A.store.set('_ping', 1)) {
    /* banner appears on home */
  } else {
    A.store.get('_ping', null);
  }
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
