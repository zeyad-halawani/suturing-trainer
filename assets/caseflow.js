/* Branching case engine: history → exam → decision → procedure → scored outcome. */
(function(){
const A = window.APP = window.APP || {};
function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
function t(k,f){ return A.t ? A.t(k,f) : (f||k); }
function go(h){ location.hash = h; }
function cx(c, en, ar){ return (A.LANG==='ar' && c[ar]) ? c[ar] : c[en]; }

A._case = A._case || null;

function freshState(id){
  return {id:id, stage:'history', asked:{}, examined:{}, tests:{}, decisions:{}, proc:{}, procFb:{}};
}

A.startCase = function(id){
  A._case = freshState(id);
  go('cases/'+id);
};

function stagesBar(st, c){
  const order=['history','exam','decision','procedure','outcome'];
  const labels={history:t('stageHist','History'), exam:t('stageExam','Exam'), decision:t('stageDec','Decision'), procedure:t('stageProc','Procedure'), outcome:t('stageOut','Outcome')};
  const idx=order.indexOf(st.stage);
  return '<div class="stages">'+order.map(function(s,i){
    const cls = s===st.stage?' on':(i<idx?' done':'');
    return '<span class="stage'+cls+'">'+(i+1)+'. '+esc(labels[s])+'</span>';
  }).join('')+'</div>';
}

/* ---- wound SVGs (original, schematic, labelled) ---- */
function svgWrap(inner, aria){
  return '<svg viewBox="0 0 440 260" role="img" aria-label="'+esc(aria||'Wound exam')+'">'+
    '<rect width="440" height="260" fill="#f4efe4"/>'+inner+'</svg>';
}
function hotCircle(h){
  return '<g class="hot" data-hot="'+esc(h.id)+'" tabindex="0" role="button" aria-label="'+esc(h.label)+'">'+
    '<circle cx="'+h.cx+'" cy="'+h.cy+'" r="'+(h.r||18)+'" fill="rgba(255,142,126,0.25)" stroke="#c42a2a" stroke-width="2" stroke-dasharray="3 2"/>'+
    '<text x="'+h.cx+'" y="'+(h.cy-h.r-6)+'" text-anchor="middle" font-size="11" fill="#5a3" font-family="DM Sans,sans-serif">'+esc(h.label)+'</text></g>';
}
function woundSVG(type, hotspots){
  let body='';
  if(type==='finger'){
    body += '<ellipse cx="240" cy="130" rx="130" ry="42" fill="#e8b9a0" stroke="#c99" />';
    body += '<rect x="40" y="108" width="80" height="44" fill="#e8b9a0" stroke="#c99"/>';
    body += '<path d="M200 112 L235 148" stroke="#7a2020" stroke-width="3"/>';
    body += '<text x="220" y="40" text-anchor="middle" font-size="12" fill="#5a4a3a">Left index, radial mid-phalanx</text>';
  } else if(type==='forehead'){
    body += '<ellipse cx="220" cy="150" rx="90" ry="100" fill="#e8b9a0" stroke="#c99"/>';
    body += '<ellipse cx="190" cy="160" rx="12" ry="8" fill="#f7f0e8" stroke="#888"/>';
    body += '<ellipse cx="250" cy="160" rx="12" ry="8" fill="#f7f0e8" stroke="#888"/>';
    body += '<path d="M200 95 L240 108" stroke="#7a2020" stroke-width="3"/>';
    body += '<text x="220" y="28" text-anchor="middle" font-size="12" fill="#5a4a3a">Child — mid-forehead</text>';
  } else if(type==='scalp'){
    body += '<ellipse cx="220" cy="140" rx="110" ry="95" fill="#e8b9a0" stroke="#c99"/>';
    body += '<path d="M120 80 Q220 20 320 80" fill="none" stroke="#4a3020" stroke-width="8"/>';
    body += '<path d="M230 70 L270 108" stroke="#7a2020" stroke-width="4"/>';
    body += '<text x="220" y="250" text-anchor="middle" font-size="12" fill="#5a4a3a">Right parietal scalp</text>';
  } else if(type==='bitearm'){
    body += '<rect x="80" y="80" width="280" height="100" rx="40" fill="#e8b9a0" stroke="#c99"/>';
    body += '<circle cx="180" cy="130" r="5" fill="#7a2020"/>';
    body += '<circle cx="200" cy="138" r="5" fill="#7a2020"/>';
    body += '<path d="M225 125 L255 150" stroke="#7a2020" stroke-width="4"/>';
    body += '<text x="220" y="40" text-anchor="middle" font-size="12" fill="#5a4a3a">Extensor forearm — punctures and a tear</text>';
  } else if(type==='cathand'){
    body += '<rect x="90" y="90" width="200" height="120" rx="20" fill="#e8b9a0" stroke="#c99"/>';
    body += '<rect x="290" y="95" width="28" height="90" rx="10" fill="#e8b9a0" stroke="#c99"/>';
    body += '<rect x="322" y="100" width="26" height="95" rx="10" fill="#e8b9a0" stroke="#c99"/>';
    body += '<circle cx="200" cy="120" r="4" fill="#7a2020"/>';
    body += '<circle cx="214" cy="128" r="4" fill="#7a2020"/>';
    body += '<text x="220" y="36" text-anchor="middle" font-size="12" fill="#5a4a3a">Dorsum of hand, 3rd MCP — cat punctures</text>';
  } else if(type==='glasshand'){
    body += '<rect x="60" y="100" width="160" height="80" rx="16" fill="#e8b9a0" stroke="#c99"/>';
    body += '<rect x="220" y="108" width="140" height="36" rx="12" fill="#e8b9a0" stroke="#c99"/>';
    body += '<path d="M250 110 L300 140" stroke="#7a2020" stroke-width="3"/>';
    body += '<text x="220" y="40" text-anchor="middle" font-size="12" fill="#5a4a3a">Volar ring finger, Zone 2</text>';
    body += '<text x="220" y="60" text-anchor="middle" font-size="11" fill="#a33">Test FDP and FDS before any block</text>';
  } else if(type==='foot'){
    body += '<ellipse cx="220" cy="150" rx="130" ry="70" fill="#e8b9a0" stroke="#c99"/>';
    body += '<ellipse cx="210" cy="170" rx="16" ry="12" fill="#7a3a20" stroke="#432"/>';
    body += '<text x="220" y="40" text-anchor="middle" font-size="12" fill="#5a4a3a">Plantar foot — 1st metatarsal head</text>';
  } else if(type==='back'){
    body += '<ellipse cx="220" cy="140" rx="80" ry="100" fill="#e8b9a0" stroke="#c99"/>';
    body += '<circle cx="250" cy="120" r="22" fill="#d15a5a" stroke="#8a2020"/>';
    body += '<text x="220" y="28" text-anchor="middle" font-size="12" fill="#5a4a3a">Upper back — fluctuant swelling</text>';
  } else if(type==='toenail'){
    body += '<rect x="160" y="70" width="120" height="140" rx="24" fill="#e8b9a0" stroke="#c99"/>';
    body += '<rect x="175" y="80" width="90" height="70" rx="8" fill="#e8e0c8" stroke="#aaa"/>';
    body += '<path d="M260 110 L275 150" stroke="#7a2020" stroke-width="4"/>';
    body += '<text x="220" y="36" text-anchor="middle" font-size="12" fill="#5a4a3a">Left hallux — lateral fold</text>';
  } else if(type==='cyst'){
    body += '<ellipse cx="220" cy="150" rx="120" ry="80" fill="#e8b9a0" stroke="#c99"/>';
    body += '<circle cx="220" cy="130" r="20" fill="#d8c4a0" stroke="#8a6"/>';
    body += '<circle cx="220" cy="122" r="3" fill="#5a3"/>';
    body += '<text x="220" y="36" text-anchor="middle" font-size="12" fill="#5a4a3a">Upper back — punctum visible</text>';
  } else if(type==='pretibial'){
    body += '<rect x="140" y="40" width="160" height="200" rx="30" fill="#e8b9a0" stroke="#c99"/>';
    body += '<path d="M180 100 Q230 150 200 200 L170 190 Q200 150 180 110 Z" fill="#c97b7b" stroke="#7a2020"/>';
    body += '<text x="220" y="28" text-anchor="middle" font-size="12" fill="#5a4a3a">Pretibial flap — tip dusky</text>';
  } else if(type==='lip'){
    body += '<ellipse cx="220" cy="130" rx="90" ry="80" fill="#e8b9a0" stroke="#c99"/>';
    body += '<path d="M160 155 Q220 180 280 155" fill="#c45" stroke="#812"/>';
    body += '<path d="M215 140 L225 175" stroke="#7a2020" stroke-width="3"/>';
    body += '<text x="220" y="36" text-anchor="middle" font-size="12" fill="#5a4a3a">Upper lip — crosses the vermillion</text>';
  } else if(type==='eyelid'){
    body += '<ellipse cx="220" cy="140" rx="100" ry="80" fill="#e8b9a0" stroke="#c99"/>';
    body += '<ellipse cx="220" cy="145" rx="28" ry="16" fill="#eef6ff" stroke="#88a"/>';
    body += '<path d="M185 155 L210 168" stroke="#7a2020" stroke-width="3"/>';
    body += '<text x="220" y="32" text-anchor="middle" font-size="12" fill="#5a4a3a">Medial lower lid — margin and punctum</text>';
  } else {
    body += '<rect x="80" y="60" width="280" height="160" rx="16" fill="#e8b9a0"/>';
  }
  (hotspots||[]).forEach(function(h){ body += hotCircle(h); });
  return svgWrap(body, 'Interactive wound');
}

/* ---- scoring ---- */
function scoreCase(c, st){
  const res={hist:0, histMax:0, exam:0, examMax:0, dec:0, decMax:0, proc:0, procMax:0, critical:[], well:[], improve:[], flags:[]};
  (c.questions||[]).forEach(function(q){
    if(!q.essential) return;
    res.histMax += 5;
    if(st.asked[q.id]){ res.hist += 5; res.well.push('Asked: '+q.q); }
    else { res.improve.push('You did not ask: '+q.q); }
  });
  (c.exam.hotspots||[]).forEach(function(h){
    res.examMax += 3;
    if(st.examined[h.id]){ res.exam += 3; }
    else res.improve.push('You did not inspect: '+h.label+'.');
  });
  (c.exam.tests||[]).forEach(function(te){
    const w = te.essential?6:3;
    res.examMax += w;
    if(st.tests[te.id]){
      res.exam += w;
      if(te.abnormal) res.well.push('You found an abnormal test: '+te.label+'.');
    } else if(te.essential){
      res.improve.push('Essential exam not done: '+te.label+'.');
    }
  });
  const d=c.decision||{};
  ['closure','tetanus','abx','suture'].forEach(function(k){
    if(!d[k]) return;
    res.decMax += (k==='closure'?12:6);
    const pick=st.decisions[k];
    if(pick===d[k].correct){
      res.dec += (k==='closure'?12:6);
      res.well.push((k==='closure'?'Closure':'Decision on '+k)+' matches the teaching answer.');
    } else {
      res.improve.push((d[k].why||('The teaching answer for '+k+' was different.')));
    }
  });
  (c.procedure||[]).forEach(function(step){
    res.procMax += 5;
    const pick=st.proc[step.id];
    const opt=(step.options||[]).filter(function(o){return o.v===pick;})[0];
    if(opt && opt.ok){ res.proc += 5; }
    else if(pick){ res.improve.push(opt && opt.fb ? opt.fb : ('A safer choice was available: '+step.prompt)); }
    else res.improve.push('You skipped: '+step.prompt);
    if(opt && opt.last) res.flags.push(t('lastWarn','LAST warning'));
    if(opt && opt.stick) res.flags.push(t('stickWarn','Needle-stick warning'));
    if(opt && opt.tight) res.flags.push('Too-tight / blanched tissue is ischaemic tissue.');
    if(opt && opt.granny) res.flags.push('A granny or air knot will slip — cut it out and start again.');
    if(opt && (opt.biteclose||opt.missedTendon||opt.wrongClose)) res.flags.push(opt.fb);
  });
  (c.critical||[]).forEach(function(cr){
    if(cr.when==='exam-miss'){
      const missed=(cr.ids||[]).every(function(id){ return !st.tests[id] && !st.examined[id]; })
        || (cr.ids||[]).filter(function(id){ return !st.tests[id]; }).length===cr.ids.length;
      // critical if ALL listed essential tests missed
      const allMiss=(cr.ids||[]).every(function(id){ return !st.tests[id]; });
      if(allMiss) res.critical.push(cr.msg);
    }
    if(cr.when==='decision' && st.decisions[cr.field]===cr.equals){
      res.critical.push(cr.msg);
    }
  });
  const tot=res.hist+res.exam+res.dec+res.proc;
  const max=Math.max(1, res.histMax+res.examMax+res.decMax+res.procMax);
  let pct=Math.round(100*tot/max);
  if(res.critical.length) pct=Math.min(pct, 45);
  res.pct=pct; res.tot=tot; res.max=max;
  return res;
}

/* ---- screens ---- */
function renderList(root){
  root.innerHTML='<div class="page"><p class="kicker" data-i="tabCases">'+esc(t('tabCases','Cases'))+'</p>'+
    '<h1 data-i="tabCases">'+esc(t('tabCases','Clinic cases'))+'</h1>'+
    '<p class="lead" data-i="casesLead">'+esc(t('casesLead','History, exam, decision, procedure, scored outcome.'))+'</p>'+
    '<div class="grid cols-2" id="clist"></div></div>';
  const box=root.querySelector('#clist');
  A.CASES.forEach(function(c){
    const b=document.createElement('button');
    b.className='card link';
    const title=cx(c,'title','titleAr');
    const setting=cx(c,'setting','settingAr');
    const patient=cx(c,'patient','patientAr');
    b.innerHTML='<span class="pill">'+esc(c.badge||'')+'</span> <b>'+esc(title)+'</b><span class="muted">'+esc(setting)+'</span><span class="muted">'+esc(patient)+'</span>';
    b.addEventListener('click', function(){ A.startCase(c.id); });
    box.appendChild(b);
  });
}

function renderHistory(root, c, st){
  root.innerHTML='<div class="page">'+stagesBar(st,c)+
    '<h1>'+esc(cx(c,'title','titleAr'))+'</h1>'+
    '<p class="muted">'+esc(cx(c,'setting','settingAr'))+' · '+esc(cx(c,'patient','patientAr'))+'</p>'+
    '<p class="lead">'+esc(cx(c,'stem','stemAr'))+'</p>'+
    '<h2 data-i="stageHist">'+esc(t('stageHist','History'))+'</h2><div id="qs"></div>'+
    '<button class="ab big" id="goexam" data-i="proceed">'+esc(t('proceed','Continue to exam'))+'</button></div>';
  const qs=root.querySelector('#qs');
  c.questions.forEach(function(q){
    const wrap=document.createElement('div');
    wrap.className='card'; wrap.style.marginBottom='.5rem';
    const asked=!!st.asked[q.id];
    wrap.innerHTML='<p><b>'+esc(q.q)+'</b>'+(q.essential?' <span class="pill">essential</span>':'')+'</p>'+
      (asked?'<p>'+esc(q.a)+'</p>':'<button class="ab ghost" data-q="'+esc(q.id)+'">'+esc(t('ask','Ask'))+'</button>');
    qs.appendChild(wrap);
  });
  qs.querySelectorAll('[data-q]').forEach(function(b){
    b.addEventListener('click', function(){ st.asked[b.getAttribute('data-q')]=true; paint(); });
  });
  root.querySelector('#goexam').addEventListener('click', function(){ st.stage='exam'; paint(); });
}

function renderExam(root, c, st){
  root.innerHTML='<div class="page">'+stagesBar(st,c)+
    '<h1 data-i="stageExam">'+esc(t('stageExam','Examination'))+'</h1>'+
    '<p class="lead">'+esc(c.exam.intro)+'</p>'+
    '<p class="muted" data-i="inspect">'+esc(t('inspect','Tap the highlighted areas to inspect. Run the tests before you decide.'))+'</p>'+
    '<div class="wound-exam" id="wsvg"></div>'+
    '<div id="find" class="find-list"></div>'+
    '<h2 data-i="tests">'+esc(t('tests','Tests'))+'</h2><div id="tests"></div>'+
    '<button class="ab big" id="godec" data-i="proceed">'+esc(t('proceed','Continue to decision'))+'</button></div>';
  root.querySelector('#wsvg').innerHTML = woundSVG(c.exam.type, c.exam.hotspots);
  function refreshFindings(){
    const items=[];
    (c.exam.hotspots||[]).forEach(function(h){ if(st.examined[h.id]) items.push('<li><b>'+esc(h.label)+'.</b> '+esc(h.finding)+'</li>'); });
    (c.exam.tests||[]).forEach(function(te){ if(st.tests[te.id]) items.push('<li><b>'+esc(te.label)+'.</b> '+esc(te.result)+'</li>'); });
    root.querySelector('#find').innerHTML = items.length? '<h2>'+esc(t('findings','Findings'))+'</h2><ul class="dl">'+items.join('')+'</ul>' : '<p class="muted">No findings recorded yet.</p>';
    root.querySelectorAll('.hot').forEach(function(g){
      const id=g.getAttribute('data-hot');
      if(st.examined[id]) g.classList.add('on');
    });
  }
  root.querySelectorAll('.hot').forEach(function(g){
    function hit(){ st.examined[g.getAttribute('data-hot')]=true; refreshFindings(); }
    g.addEventListener('click', hit);
    g.addEventListener('keydown', function(e){ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); hit(); } });
  });
  const tb=root.querySelector('#tests');
  c.exam.tests.forEach(function(te){
    const b=document.createElement('button');
    b.type='button';
    b.className='check'+(st.tests[te.id]?' on':'');
    b.innerHTML='<span class="box"></span><span><b>'+esc(te.label)+'</b><br><span class="muted">'+esc(te.how)+'</span></span>';
    b.addEventListener('click', function(){ st.tests[te.id]=true; b.classList.add('on'); refreshFindings(); });
    tb.appendChild(b);
  });
  refreshFindings();
  root.querySelector('#godec').addEventListener('click', function(){ st.stage='decision'; paint(); });
}

function choiceGroup(name, spec, current){
  if(!spec) return '';
  let h='<div class="field"><span class="lab">'+esc(spec.label||name)+'</span><div class="choices">';
  (spec.options||[]).forEach(function(o){
    const on=current===o.v;
    h+='<label class="choice'+(on?' on':'')+'"><input type="radio" name="'+esc(name)+'" value="'+esc(o.v)+'" '+(on?'checked':'')+'> <span>'+esc(o.t)+'</span></label>';
  });
  return h+'</div></div>';
}

function renderDecision(root, c, st){
  const d=c.decision;
  let form='<form id="dform">';
  form += choiceGroup('closure', Object.assign({label:t('closure','Closure decision')}, d.closure), st.decisions.closure);
  form += choiceGroup('tetanus', Object.assign({label:t('tetAction','Tetanus action')}, d.tetanus), st.decisions.tetanus);
  form += choiceGroup('abx', Object.assign({label:t('abxAction','Antibiotics')}, d.abx), st.decisions.abx);
  if(d.suture) form += choiceGroup('suture', Object.assign({label:t('sutureChoice','Suture choice')}, d.suture), st.decisions.suture);
  form += '</form>';
  root.innerHTML='<div class="page">'+stagesBar(st,c)+
    '<h1 data-i="stageDec">'+esc(t('stageDec','Decision'))+'</h1>'+
    '<p class="lead">Choose a plan as you would in clinic. The teaching answer is shown after the outcome, not now.</p>'+
    form+
    '<button class="ab big" id="gopro" data-i="proceed">'+esc(t('proceed','Continue'))+'</button></div>';
  const formEl=root.querySelector('#dform');
  formEl.addEventListener('change', function(){
    formEl.querySelectorAll('.choice').forEach(function(l){
      const inp=l.querySelector('input'); l.classList.toggle('on', inp&&inp.checked);
    });
    ['closure','tetanus','abx','suture'].forEach(function(k){
      const el=formEl.querySelector('input[name="'+k+'"]:checked');
      if(el) st.decisions[k]=el.value;
    });
  });
  // apply any pre-existing
  formEl.dispatchEvent(new Event('change'));
  root.querySelector('#gopro').addEventListener('click', function(){
    formEl.dispatchEvent(new Event('change'));
    st.stage = (c.procedure && c.procedure.length) ? 'procedure' : 'outcome';
    paint();
  });
}

function renderProcedure(root, c, st){
  let steps='';
  c.procedure.forEach(function(step, i){
    steps += '<div class="card" style="margin-bottom:.7rem"><p><b>'+(i+1)+'. '+esc(step.prompt)+'</b></p><div class="choices">';
    step.options.forEach(function(o){
      const on=st.proc[step.id]===o.v;
      steps += '<button type="button" class="choice'+(on?' on':'')+'" data-step="'+esc(step.id)+'" data-v="'+esc(o.v)+'">'+esc(o.t)+'</button>';
    });
    if(st.proc[step.id] && st.procFb[step.id]) steps += '<p class="muted">'+esc(st.procFb[step.id])+'</p>';
    steps += '</div></div>';
  });
  root.innerHTML='<div class="page">'+stagesBar(st,c)+
    '<h1 data-i="procTitle">'+esc(t('procTitle','Procedure'))+'</h1>'+steps+
    '<button class="ab big" id="goout" data-i="proceed">'+esc(t('proceed','See outcome'))+'</button></div>';
  root.querySelectorAll('[data-step]').forEach(function(b){
    b.addEventListener('click', function(){
      const sid=b.getAttribute('data-step'), v=b.getAttribute('data-v');
      st.proc[sid]=v;
      const step=c.procedure.filter(function(s){return s.id===sid;})[0];
      const opt=step.options.filter(function(o){return o.v===v;})[0];
      st.procFb[sid]=opt.fb||'';
      paint();
    });
  });
  root.querySelector('#goout').addEventListener('click', function(){ st.stage='outcome'; paint(); });
}

function renderOutcome(root, c, st){
  const sc=scoreCase(c, st);
  const saved=A.store ? A.store.get('caseScores', {}) : {};
  saved[c.id]={pct:sc.pct, when:Date.now(), title:c.title};
  if(A.store) A.store.set('caseScores', saved);
  const crit=sc.critical.length? '<div class="crit"><b>'+esc(t('critical','Critical miss'))+'</b><ul class="dl">'+sc.critical.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>' : '';
  const flags=sc.flags.length? '<div class="callout bad"><b>Consequences and safety</b><ul class="dl">'+sc.flags.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul></div>' : '';
  const why=['closure','tetanus','abx','suture'].map(function(k){
    if(!c.decision[k]) return '';
    const pick=st.decisions[k];
    const ok=pick===c.decision[k].correct;
    return '<p><b>'+esc(k)+':</b> '+(ok?'✓ ':'✗ ')+esc(c.decision[k].why)+'</p>';
  }).join('');
  root.innerHTML='<div class="page">'+stagesBar(st,c)+
    '<h1 data-i="outcome">'+esc(t('outcome','Outcome'))+'</h1>'+
    '<div class="score-hero"><div class="ring" style="--p:'+sc.pct+'"><span>'+sc.pct+'%</span></div>'+
    '<div><p class="lead">'+(sc.critical.length?'The case exposed a serious miss. ':'')+esc(cx(c,'goodIfClosed','teachingAr')||'')+'</p>'+
    '<p class="muted">'+esc(t('scoreBreak','Score breakdown'))+': history '+sc.hist+'/'+sc.histMax+', exam '+sc.exam+'/'+sc.examMax+', decision '+sc.dec+'/'+sc.decMax+', procedure '+sc.proc+'/'+sc.procMax+'. Critical misses cap the total at 45%.</p></div></div>'+
    crit+flags+
    '<div class="card"><h2 data-i="well">'+esc(t('well','What went well'))+'</h2>'+(sc.well.length?'<ul class="dl">'+sc.well.slice(0,8).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>':'<p class="muted">Ask, examine, then decide.</p>')+'</div>'+
    '<div class="card" style="margin-top:.6rem"><h2 data-i="improve">'+esc(t('improve','To improve'))+'</h2>'+(sc.improve.length?'<ul class="dl">'+sc.improve.slice(0,10).map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ul>':'<p>A tight, safe case.</p>')+why+'</div>'+
    '<div class="row" style="margin-top:1rem">'+
      '<button class="ab primary" id="retry" data-i="tryAgain">'+esc(t('tryAgain','Retry case'))+'</button>'+
      '<button class="ab ghost" id="another" data-i="nextCase">'+esc(t('nextCase','Another case'))+'</button></div></div>';
  root.querySelector('#retry').addEventListener('click', function(){ A._case=freshState(c.id); paint(); });
  root.querySelector('#another').addEventListener('click', function(){ A._case=null; go('cases'); });
}

function paint(){
  // called internally; the router calls A.renderCases
  const root=document.getElementById('app');
  if(!root || !A._case) return;
  A.renderCases(root, A._case.id, true);
}

A.renderCases = function(root, sub, keep){
  if(!sub){ A._case=null; renderList(root); return; }
  const c=A.CASE_BY_ID[sub];
  if(!c){ renderList(root); return; }
  if(!A._case || A._case.id!==sub) A._case=freshState(sub);
  const st=A._case;
  if(st.stage==='history') renderHistory(root,c,st);
  else if(st.stage==='exam') renderExam(root,c,st);
  else if(st.stage==='decision') renderDecision(root,c,st);
  else if(st.stage==='procedure') renderProcedure(root,c,st);
  else renderOutcome(root,c,st);
};
})();
