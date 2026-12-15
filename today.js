function validateBackup(d) {
  const record = x => x && typeof x === 'object' && !Array.isArray(x);
  const check = ok => { if (!ok) throw Error('Invalid backup'); };
  for (const s of [d.schedule,d.online.schedule]) {
    check(record(s) && record(s.cells));
    for (const a of [s.days,s.hours]) check(Array.isArray(a) && a.every(v=>typeof v === 'string'));
  }
  for(const a of [d.homework.required,d.homework.optional,d.exams.exams,d.exams.quizzes,d.online.links,d.notes.items,d.notes.strokes]) {
    check(Array.isArray(a) && a.every(record));
    for(const item of a) for(const k of ['title','date','due','url']) check(item[k]==null || typeof item[k]==='string');
  }
  for(const x of [d.exams,d.homework]) check(x.filter==null || typeof x.filter==='string');
}

const glyphs = {
  today:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2h-4v-8H9v8H5a2 2 0 0 1-2-2Z',
  notes:'M4 17H2V4h20v13h-4M12 17v4m-4 0h8M6 13l4-4 3 3 5-5',
  schedule:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4M8 14h1m5 0h1m-7 3h1',
  homework:'M12 4H5q-2 0-2 2v13q0 2 2 2h13q2 0 2-2v-7M9 16l1-4L19 3l3 3-9 9Z',
  exams:'M8 5H5q-1 0-1 2v12q0 2 2 2h12q2 0 2-2V7q0-2-1-2h-3M8 3h8v4H8zM8 12h8m-8 4h5',
  online:'M5 6h9q2 0 2 2v8q0 2-2 2H5q-3 0-3-3V9q0-3 3-3M16 10l6-3v10l-6-3',
  profile:'M8 8a4 4 0 1 1 8 0 4 4 0 1 1-8 0M4 21a8 6 0 0 1 16 0Z',
  done:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  menu:'M3 6h18M3 12h18M3 18h18',
  plus:'M5 12h14M12 5v14',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6'
};
function glyph(key){
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg'), path=document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('class','glyph');svg.setAttribute('aria-hidden','true');
  path.setAttribute('d',glyphs[key]);svg.append(path);return svg;
}

function today() {
  const tr = (en,ir) => fa()?ir:en;
  const h = D.homework, x = D.exams;
  const tasks = [...h.required,...h.optional];
  const pending = tasks.filter(a=>!a.done);
  const tests = [...x.exams,...x.quizzes].filter(a=>!a.date || daysUntil(a.date)>=0);
  const done = tasks.length-pending.length;
  const open = key => { if(D[key]) D[key].filter=''; go(key); };
  const heading = D.profile.name ? tr('Hi, ','سلام، ')+D.profile.name+'!' : tr('Your school day','روز مدرسهٔ تو');
  const hero = $('header',{class:'day-hero'},$('div',{},
    $('p',{text:new Date().toLocaleDateString(loc(),{dateStyle:'full'})}),
    $('h1',{text:heading,dir:'auto'}),
    btn(tr('Open whiteboard','باز کردن تخته'),()=>go('notes'),'primary')),
    $('img',{src:'study.svg',alt:''}));
  hero.querySelector('p').prepend(glyph('schedule'));
  hero.querySelector('button').prepend(glyph('notes'));
  const cards = $('div',{class:'metrics'});
  function metric(label,value,key,sub) {
    cards.append($('button',{class:'metric',on:{click:()=>open(key)}},$('i',{},glyph(cards.childElementCount===2?'done':key)),$('span',{text:label}),$('strong',{text:num(value)}),$('small',{text:sub})));
  }
  metric(t('homework'),pending.length,'homework',tr('Still to do','انجام‌نشده'));
  metric(t('exams'),tests.length,'exams',tr('Including quizzes','با احتساب آزمونک‌ها'));
  metric(t('done'),done,'homework',tr('Out of '+tasks.length+' assignments','از '+num(tasks.length)+' تکلیف'));
  const agenda = $('section',{class:'agenda'},$('h2',{text:tr('Deadlines','موعدها')}));
  const rows = [...pending.map(item=>({item,date:item.due,key:'homework'})),...tests.map(item=>({item,date:item.date,key:'exams'}))];
  rows.sort((a,b)=>(a.date||'z').localeCompare(b.date||'z'));
  agenda.querySelector('h2').prepend(glyph('clock'));
  if(!rows.length) agenda.append($('div',{class:'free-day'},glyph('done'),$('strong',{text:tr('No deadlines','موعدی نداری')}),$('p',{text:tr('Add homework or an exam to see it here.','با افزودن تکلیف یا امتحان، موعد آن اینجا نمایش داده می‌شود.')})));
  for(const {item,date,key} of rows) {
    const n = date ? daysUntil(date) : null;
    const label = item.title || t(key==='homework'?'assignment':'examTitle');
    const row = $('div',{class:'entry'});
    if(key==='homework') row.append($('input',{type:'checkbox',class:'done-check','aria-label':t('done')+': '+label,on:{change:()=>{item.done=true;save();render();}}}));
    row.append($('button',{on:{click:()=>open(key)}},$('small',{text:t(key)}),$('bdi',{text:label})),
      $('span',{class:'chip'+(n<0?' late':''),text:n===null?tr('No date','بدون تاریخ'):n<0?t('overdue'):n<7?t('daysLeft',n):new Date(date+'T12:00:00').toLocaleDateString(loc(),{dateStyle:'medium'})}));
    agenda.append(row);
  }
  const actions = $('div',{class:'quick'});
  function add(key,group) {
    D[key][group].push({}); open(key);
    document.querySelectorAll('.list')[0].querySelectorAll('.row .ed')[D[key][group].length-1]?.focus();
  }
  actions.append(btn(tr('+ Add homework','+ افزودن تکلیف'),()=>add('homework','required'),'primary'),btn(t('addExam'),()=>add('exams','exams')),btn(t('schedule'),()=>go('schedule')));
  actions.querySelectorAll('button').forEach((button,i)=>{
    button.textContent=button.textContent.replace(/^\+\s*/, '');
    button.prepend(glyph(i===2?'schedule':'plus'));
  });
  actions.prepend($('h2',{text:tr('Quick actions','دسترسی سریع')}));
  return $('section',{class:'day'},hero,cards,$('div',{class:'day-bottom'},agenda,actions));
}
window.addEventListener('resize',()=>{if(innerWidth>700 && sideEl.classList.contains('open')) setSide(false);});
