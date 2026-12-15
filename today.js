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
  const cards = $('div',{class:'metrics'});
  function metric(label,value,key,sub) {
    cards.append($('button',{class:'metric',on:{click:()=>open(key)}},$('span',{text:label}),$('strong',{text:num(value)}),$('small',{text:sub})));
  }
  metric(t('homework'),pending.length,'homework',tr('Still to do','انجام‌نشده'));
  metric(t('exams'),tests.length,'exams',tr('Including quizzes','با احتساب آزمونک‌ها'));
  metric(t('done'),done,'homework',tr('Out of '+tasks.length+' assignments','از '+num(tasks.length)+' تکلیف'));
  const agenda = $('section',{class:'agenda'},$('h2',{text:tr('Deadlines','موعدها')}));
  const rows = [...pending.map(item=>({item,date:item.due,key:'homework'})),...tests.map(item=>({item,date:item.date,key:'exams'}))];
  rows.sort((a,b)=>(a.date||'z').localeCompare(b.date||'z'));
  if(!rows.length) agenda.append($('p',{text:tr('No deadlines yet. Add homework or an exam to see it here.','هنوز موعدی ثبت نشده. یک تکلیف یا امتحان اضافه کنید.')}));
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
  agenda.append(actions);
  return $('section',{class:'day'},hero,cards,agenda);
}
window.addEventListener('resize',()=>{if(innerWidth>700 && sideEl.classList.contains('open')) setSide(false);});
