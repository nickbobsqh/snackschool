/* SNACK+ School — app.js */
const KEY = 'snackSchoolData';
const TABS = ['today', 'notes', 'schedule', 'homework', 'exams', 'online', 'profile'];

const THEMES = ['snack', 'light', 'dark', 'pink', 'cream', 'green'];
const tv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
let penPicked = false, penChoice = ''; // penChoice is set only when the user picks a pen color by hand
const T = {
  en: {
    today: 'Today', appLabel: 'school', theme: 'Theme', th_snack: 'SNACK+', th_light: 'White and blue', th_dark: 'Black and blue', th_green: 'Green', th_cream: 'Cream', th_pink: 'Pink',
    notes: 'Notes', boardTitle: 'Whiteboard', notePh: 'Write here…', addImage: 'Image', addText: 'Text', addMath: 'Equation', mathHint: 'LaTeX, e.g. \\frac{a}{b}', removeImage: 'Remove', noteImg: 'Note image', imageTooBig: 'Image is too large to save.', clearInk: 'Clear whiteboard', toolSelect: 'Move', toolPen: 'Pen', toolErase: 'Eraser', toolLine: 'Line', toolShape: 'Shape', toolCircuit: 'Circuit', sh_rect: 'Rectangle', sh_round: 'Rounded box', sh_ellipse: 'Ellipse', sh_triangle: 'Triangle', sh_diamond: 'Diamond', sh_arrow: 'Arrow', sy_resistor: 'Resistor', sy_capacitor: 'Capacitor', sy_battery: 'Battery', sy_inductor: 'Inductor', sy_lamp: 'Lamp', sy_switch: 'Switch', sy_diode: 'Diode', sy_source: 'AC source', sy_ammeter: 'Ammeter', sy_voltmeter: 'Voltmeter', sy_ground: 'Ground', sy_node: 'Junction dot', textSize: 'Text size', penSize: 'Pen size', resetSize: 'Reset size',
    schedule: 'Schedule', homework: 'Homework', exams: 'Exams', profile: 'Profile', online: 'Online classes', linksH: 'Class links', onlineSchedule: 'Online class schedule', linkName: 'Class name', linkUrl: 'Link (https://…)', addLink: '+ Add link', openLink: 'Open',
    name: 'Name', school: 'School', grade: 'Grade', classGroup: 'Class', years: 'Years', lastLogin: 'Last login', date: 'Date',
    firstVisit: 'First visit', noPhoto: 'No photo', photoAlt: 'Profile photo',
    exportData: 'Export data', importData: 'Import data', resetData: 'Reset data', toggleLang: 'فارسی',
    cornerLabel: 'Day / Period', cornerLabelRtl: 'Period / Day', hourPh: 'Hour', dayPh: 'Day', cellPh: '—',
    removeHour: 'Remove hour', removeDay: 'Remove day', addDay: '+ Add day', addHour: '+ Add hour',
    menu: 'Menu', rtlSwitch: 'RTL',
    exportSchedule: 'Export schedule (A4)', exportBoard: 'Export whiteboard (A4)', undo: 'Undo', redo: 'Redo', boardExported: 'Whiteboard image saved', scheduleEmpty: 'Nothing to export yet', scheduleExported: 'Schedule image saved',
    remove: 'Remove', nothing: 'Nothing here yet.',
    required: 'Required', optional: 'Optional', addRequired: '+ Add required', addOptional: '+ Add optional',
    search: 'Search', done: 'Done', daysLeft: n => n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n + ' days left', overdue: 'Overdue', noMatch: 'No matches.',
    assignment: 'Assignment title', dueDate: 'Due date',
    midFinal: 'Midterms & Finals', quizzes: 'Class Quizzes',
    examTitle: 'Exam title', examDate: 'Date', examType: 'Midterm / Final', midterm: 'Midterm', final: 'Final', addExam: '+ Add exam',
    quizTitle: 'Quiz title', quizDate: 'Date', addQuiz: '+ Add quiz',
    upload: 'Upload', removePhoto: 'Remove', selectGrade: 'Select grade', gradeN: n => ord(n) + ' Grade',
    yourName: 'Your name', schoolName: 'School name', classPh: 'e.g. A, 2, Science',
    confirmRemove: 'Remove this item and everything in it?',
    confirmReset: 'Erase all data and start fresh? This cannot be undone. Consider exporting first.',
    confirmImport: 'Replace all current data with this file?',
    badFile: 'That file is not a valid export.', imported: 'Data imported', exported: 'Data exported',
    reset: 'All data reset', saveFail: 'Could not save. Browser storage may be full.',
    badImage: 'That file is not a supported image.',
  },
  fa: {
    today: 'امروز', appLabel: 'مدرسه', theme: 'پوسته', th_snack: 'SNACK+', th_light: 'سفید و آبی', th_dark: 'سیاه و آبی', th_green: 'سبز', th_cream: 'کرمی', th_pink: 'صورتی',
    notes: 'یادداشت‌ها', boardTitle: 'تخته یادداشت', notePh: 'اینجا بنویسید…', addImage: 'تصویر', addText: 'متن', addMath: 'فرمول', mathHint: 'LaTeX، مثلاً \\frac{a}{b}', removeImage: 'حذف', noteImg: 'تصویر یادداشت', imageTooBig: 'تصویر برای ذخیره کردن خیلی بزرگ است.', clearInk: 'پاک کردن تخته', toolSelect: 'جابه‌جایی', toolPen: 'قلم', toolErase: 'پاک‌کن', toolLine: 'خط', toolShape: 'شکل', toolCircuit: 'مدار', sh_rect: 'مستطیل', sh_round: 'مستطیل گرد', sh_ellipse: 'بیضی', sh_triangle: 'مثلث', sh_diamond: 'لوزی', sh_arrow: 'پیکان', sy_resistor: 'مقاومت', sy_capacitor: 'خازن', sy_battery: 'باتری', sy_inductor: 'سلف', sy_lamp: 'لامپ', sy_switch: 'کلید', sy_diode: 'دیود', sy_source: 'منبع AC', sy_ammeter: 'آمپرمتر', sy_voltmeter: 'ولتمتر', sy_ground: 'زمین', sy_node: 'نقطه اتصال', textSize: 'اندازه متن', penSize: 'اندازه قلم', resetSize: 'بازنشانی اندازه',
    schedule: 'برنامه', homework: 'تکالیف', exams: 'امتحان‌ها', profile: 'پروفایل', online: 'کلاس‌های آنلاین', linksH: 'لینک کلاس‌ها', onlineSchedule: 'برنامه کلاس‌های آنلاین', linkName: 'نام کلاس', linkUrl: 'لینک (https://…)', addLink: '+ افزودن لینک', openLink: 'باز کردن',
    name: 'نام', school: 'مدرسه', grade: 'پایه', classGroup: 'کلاس', years: 'سال تحصیلی', lastLogin: 'آخرین ورود', date: 'تاریخ',
    firstVisit: 'اولین بازدید', noPhoto: 'بدون عکس', photoAlt: 'عکس پروفایل',
    exportData: 'خروجی داده‌ها', importData: 'وارد کردن داده', resetData: 'بازنشانی داده', toggleLang: 'English',
    cornerLabel: 'روز / زنگ', cornerLabelRtl: 'زنگ / روز', hourPh: 'ساعت', dayPh: 'روز', cellPh: '—',
    removeHour: 'حذف ساعت', removeDay: 'حذف روز', addDay: '+ افزودن روز', addHour: '+ افزودن ساعت',
    menu: 'منو', rtlSwitch: 'راست‌چین',
    exportSchedule: 'خروجی برنامه (A4)', exportBoard: 'خروجی تخته یادداشت (A4)', undo: 'بازگردانی', redo: 'انجام دوباره', boardExported: 'تصویر تخته ذخیره شد', scheduleEmpty: 'چیزی برای خروجی گرفتن نیست', scheduleExported: 'تصویر برنامه ذخیره شد',
    remove: 'حذف', nothing: 'هنوز چیزی اضافه نشده.',
    required: 'اجباری', optional: 'اختیاری', addRequired: '+ افزودن اجباری', addOptional: '+ افزودن اختیاری',
    search: 'جستجو', done: 'انجام شد', daysLeft: n => n === 0 ? 'امروز' : num(n) + ' روز مانده', overdue: 'گذشته', noMatch: 'موردی پیدا نشد.',
    assignment: 'عنوان تکلیف', dueDate: 'تاریخ تحویل',
    midFinal: 'میان‌ترم و پایان‌ترم', quizzes: 'کوییزهای کلاس',
    examTitle: 'عنوان امتحان', examDate: 'تاریخ', examType: 'میان‌ترم / پایان‌ترم', midterm: 'میان‌ترم', final: 'پایان‌ترم', addExam: '+ افزودن امتحان',
    quizTitle: 'عنوان کوییز', quizDate: 'تاریخ', addQuiz: '+ افزودن کوییز',
    upload: 'بارگذاری', removePhoto: 'حذف', selectGrade: 'انتخاب پایه', gradeN: n => 'پایه ' + GRADE_FA[n],
    yourName: 'نام شما', schoolName: 'نام مدرسه', classPh: 'مثلاً الف، ۲، ریاضی',
    confirmRemove: 'این مورد و همه محتوای آن حذف شود؟',
    confirmReset: 'همه داده‌ها پاک شود و از نو شروع شود؟ این کار قابل بازگشت نیست. بهتر است ابتدا خروجی بگیرید.',
    confirmImport: 'همه داده‌های فعلی با این فایل جایگزین شود؟',
    badFile: 'این فایل یک خروجی معتبر نیست.', imported: 'داده‌ها وارد شد', exported: 'داده‌ها خروجی گرفته شد',
    reset: 'همه داده‌ها بازنشانی شد', saveFail: 'ذخیره نشد. ممکن است حافظه مرورگر پر باشد.',
    badImage: 'این فایل تصویر پشتیبانی‌شده نیست.',
  },
};

const def = () => ({
  profile: { name: '', school: '', grade: '', class: '', pfp: '', lastLogin: '' },
  notes: { items: [], strokes: [] }, // items: {id,t:'text'|'img',x,y,w,h,v|src}; strokes: {c,w,pts:[[x,y],..]} in board px
  schedule: { hours: [], days: [], cells: {} },
  homework: { required: [], optional: [] },
  exams: { exams: [], quizzes: [] },
  online: { links: [], schedule: { hours: [], days: [], cells: {} } },
  ui: { tab: 'today', lang: 'en', theme: 'snack' },
});

function load(data) {
  const d = def();
  try {
    const saved = data || JSON.parse(localStorage.getItem(KEY)) || {};
    for (const k in d) if (saved[k] && typeof saved[k] === 'object') Object.assign(d[k], saved[k]);
  } catch (e) { /* corrupt data: start fresh */ }
  if (!TABS.includes(d.ui.tab)) d.ui.tab = 'notes';
  if (!Array.isArray(d.notes.items)) d.notes.items = [];
  if (!Array.isArray(d.notes.strokes)) d.notes.strokes = [];
  if (d.notes.text) { d.notes.items.unshift({ t: 'text', v: d.notes.text }); delete d.notes.text; }
  d.notes.items.forEach((it, i) => { it.id ??= 'n' + Date.now().toString(36) + i; it.x ??= 20 + (i % 4) * 30; it.y ??= 20 + i * 30; it.w ??= it.t === 'text' ? 260 : 300; it.h ??= it.t === 'text' ? 120 : 220; });
  if (!['en', 'fa'].includes(d.ui.lang)) d.ui.lang = 'en';
  if (!THEMES.includes(d.ui.theme)) d.ui.theme = 'snack';
  document.documentElement.dataset.theme = d.ui.theme;
  return d;
}

let D = load();
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(D));
    return true;
  } catch (e) {
    toast(t('saveFail'));
    return false;
  }
}

/* ---------- Language helpers ---------- */
function t(key, ...args) {
  const v = (T[D.ui.lang] && T[D.ui.lang][key]) ?? T.en[key] ?? key;
  return typeof v === 'function' ? v(...args) : v;
}
const fa = () => D.ui.lang === 'fa';
const loc = () => (fa() ? 'fa-IR' : 'en-US');
const num = n => (fa() ? Number(n).toLocaleString('fa-IR', { useGrouping: false }) : String(n));
const fmt = d => d.toLocaleString(loc(), { dateStyle: 'medium', timeStyle: 'short' });
const autoYears = () => {
  const n = new Date(), y = n.getFullYear();
  const start = n.getMonth() >= 6 ? y : y - 1; // school year starts in July
  return num(start) + '-' + num(start + 1);
};
const autoDate = () => new Date().toLocaleDateString(loc(), { dateStyle: 'long' });
// Persian ordinal words for grades 1-12, e.g. 'پایه دوازدهم'.
const GRADE_FA = ['', 'اول', 'دوم', 'سوم', 'چهارم', 'پنجم', 'ششم', 'هفتم', 'هشتم', 'نهم', 'دهم', 'یازدهم', 'دوازدهم'];
const ord = n => {
  if (fa()) return num(n);
  const v = n % 100, s = ['th', 'st', 'nd', 'rd'];
  return n + (s[(v - 20) % 10] || s[v] || 'th');
};

// Last login: remember the previous visit for display, then record this one.
const PREV_LOGIN = D.profile.lastLogin || '';
D.profile.lastLogin = new Date().toISOString();
save();
const prevLoginText = () => {
  if (!PREV_LOGIN) return t('firstVisit');
  const d = new Date(PREV_LOGIN);
  return isNaN(d) ? PREV_LOGIN : fmt(d);
};

/* ---------- DOM helpers ---------- */
function $(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'on') for (const ev in attrs.on) el.addEventListener(ev, attrs.on[ev]);
    else if (k === 'text') el.textContent = attrs[k];
    else if (k === 'value') el.value = attrs[k];
    else if (typeof attrs[k] === 'boolean') { if (attrs[k]) el.setAttribute(k, ''); }
    else el.setAttribute(k, attrs[k]);
  }
  kids.flat().forEach(c => { if (c != null) el.append(c); });
  if (tag === 'select' && attrs.value != null) el.value = attrs.value;
  return el;
}

// Click-to-edit text. Empty values show the placeholder.
function ed(get, set, ph = '', cls = '') {
  const e = $('span', { contenteditable: 'plaintext-only', class: 'ed ' + cls, 'data-ph': ph, spellcheck: 'false' });
  e.textContent = get() || '';
  e.addEventListener('input', () => { set(e.textContent); save(); });
  e.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === 'Escape') { ev.preventDefault(); e.blur(); }
  });
  return e;
}

const icon = (txt, fn, title) => $('button', { class: 'icon-btn', title, 'aria-label': title, text: txt, on: { click: fn } });
const btn = (txt, fn, cls = '') => $('button', { class: 'btn ' + cls, text: txt, on: { click: fn } });
const sure = hasContent => !hasContent || confirm(t('confirmRemove'));

function toast(msg) {
  const el = $('div', { class: 'toast', role: 'status', text: msg });
  document.body.append(el);
  setTimeout(() => el.classList.add('out'), 2200);
  setTimeout(() => el.remove(), 2600);
}

/* ---------- App shell ---------- */
function go(tab) {
  D.ui.tab = tab;
  save(); render();
  document.getElementById('main').scrollTop = 0;
  document.querySelector('.tabs .on').focus({preventScroll:true});
}



// Language switch: everything slides in from the side the new direction starts on.
function switchLang(lang) {
  D.ui.lang = lang; save(); render();
  // Switching to Persian moves left to right; switching back moves right to left.
  const cls = lang === 'fa' ? 'slide-ltr' : 'slide-rtl';
  ['tabs', 'side', 'main'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('slide-rtl', 'slide-ltr');
    void el.offsetWidth;
    el.classList.add(cls);
  });
}

function render() {
  document.documentElement.lang = D.ui.lang;
  document.documentElement.dir = fa() ? 'rtl' : 'ltr';
  document.querySelector('.logo span').textContent = t('appLabel');
  document.documentElement.dataset.theme = D.ui.theme;

  const tabs = document.getElementById('tabs');
  tabs.replaceChildren(...TABS.map(id => $('button', {
    class: id === D.ui.tab ? 'on' : '',
    text: id === 'notes' ? t('boardTitle') : t(id),
    'aria-current': id === D.ui.tab ? 'page' : 'false',
    on: { click: () => go(id) },
  })));
  tabs.querySelectorAll('button').forEach((b,i)=>b.prepend(glyph(TABS[i])));
  renderSide();
  menuBtn.replaceChildren(glyph('menu'),t('menu'));
  tabs.querySelector('.on').scrollIntoView({inline:'nearest',block:'nearest'});
  const views = { today, notes, schedule, homework, exams, online, profile };
  const main=document.getElementById('main');
  const view=views[D.ui.tab]();
  main.replaceChildren(view);
  if(['homework','exams','profile','online'].includes(D.ui.tab)){
    const title=$('header',{class:'page-title'},glyph(D.ui.tab),$('h1',{text:t(D.ui.tab)}));
    const search=view.querySelector('.search');
    if(search) title.append($('label',{class:'find'},glyph('search'),search));
    main.prepend(title);
  }
}

// Sidebar is display-only. Edit values in the Profile tab.
function renderSide() {
  const p = D.profile;
  const info = (label, value) => !value ? null : $('div', { class: 'info' },
    $('div', { class: 'lbl', text: label }),
    $('div', { class: 'val', text: value || '—' }));
  const entries = [
    btn(fa() ? 'بستن' : 'Close', () => setSide(false), 'close-side'),
    btn(t('toggleLang'), () => switchLang(fa() ? 'en' : 'fa'), 'lang'),
    $('button', { class: 'pfp', title:t('profile'), on:{click:()=>{if(sideEl.classList.contains('open'))setSide(false);go('profile');}} }, p.pfp ? $('img', { src: p.pfp, alt: t('photoAlt') }) : $('span', {},glyph('profile'),t('profile'))),
    info(t('name'), p.name),
    info(t('school'), p.school),
    info(t('grade'), p.grade ? t('gradeN', +p.grade) : ''),
    info(t('classGroup'), p.class),
    info(t('years'), autoYears()),
    info(t('lastLogin'), prevLoginText()),
    info(t('date'), autoDate()),
    $('select', { class: 'select theme-pick', 'aria-label': t('theme'), on: { change: (e) => { D.ui.theme = e.target.value; document.documentElement.dataset.theme = D.ui.theme; save(); render(); } } },
      ...THEMES.map((k) => $('option', { value: k, text: t('th_' + k), selected: D.ui.theme === k }))),
    $('div', { class: 'side-actions' },
      btn(t('exportData'), exportData, 'primary'),
      btn(t('importData'), importData),
      btn(t('resetData'), resetData, 'danger')),
  ];
  document.getElementById('side').replaceChildren(...entries.filter(Boolean));
}

function exportData() {
  const blob = new Blob(
    [JSON.stringify({ app: 'SNACK+ School', exportedAt: new Date().toISOString(), data: D }, null, 2)],
    { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = $('a', { href: url, download: 'snack-school-export.json' });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(t('exported'));
}

function resetData() {
  if (!confirm(t('confirmReset'))) return;
  const lastLogin = D.profile.lastLogin, lang = D.ui.lang;
  D = def();
  D.profile.lastLogin = lastLogin;
  D.ui.lang = lang;
  save();
  render();
  toast(t('reset'));
}

function importData() {
  const input = $('input', { type: 'file', accept: '.json,application/json', hidden: '' });
  input.onchange = () => {
    const f = input.files[0];
    input.remove();
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      let s;
      try { s = JSON.parse(r.result).data; } catch (e) { s = null; }
      if (!s || typeof s !== 'object' || !s.schedule) { toast(t('badFile')); return; }
      if (!confirm(t('confirmImport'))) return;
      const before = D;
      try {
        const candidate = load(s);
        validateBackup(candidate);
        D = candidate;
        render();
        if (!save()) { D = before; render(); return; }
      } catch {
        D = before; render(); toast(t('badFile')); return;
      }
      toast(t('imported'));
    };
    r.readAsText(f);
  };
  document.body.append(input);
  input.click();
}

/* ---------- A4 schedule image ---------- */
// A4 landscape at 300 dpi (3508 x 2480 px), exported as PNG.
async function exportSchedule() {
  const days = D.schedule.days, hours = D.schedule.hours, cells = D.schedule.cells;
  if (!days.length || !hours.length) { toast(t('scheduleEmpty')); return; }
  try { if (document.fonts) await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 3000))]); } catch (e) { /* ignore */ }
  const logo = await new Promise(res => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = window.LOGO_DATA || 'SNACK-3D.webp';
  });

  const W = 3508, H = 2480, M = 150;
  const rtl = !!D.ui.schedRtl;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const font = (px, weight = 400) => `${weight} ${px}px Inter, Vazirmatn, Vazir, Tahoma, system-ui, sans-serif`;
  const edge = rtl ? W - M : M;           // logical start edge
  const dirX = rtl ? -1 : 1;
  const at = (x) => edge + dirX * x;      // logical x -> canvas x

  // Same palette as the site: dark violet base, orange glow, light text, glass panels.
  const tv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  g.fillStyle = tv('--bg');
  g.fillRect(0, 0, W, H);
  g.textBaseline = 'middle';
  g.textAlign = rtl ? 'right' : 'left';
  g.font = font(96, 700);
  g.fillStyle = tv('--text');
  g.fillText(D.profile.school || 'SNACK+ School', at(0), M + 60);
  g.font = font(56);
  g.fillStyle = tv('--muted');
  const sub = [D.profile.name, D.profile.grade ? t('gradeN', +D.profile.grade) : '', D.profile.class, autoYears()].filter(Boolean).join('  ·  ');
  g.fillText(sub, at(0), M + 160);
  if (logo) {
    const lh = 170, lwid = lh * logo.naturalWidth / logo.naturalHeight;
    const lx = rtl ? M : W - M - lwid;
    g.drawImage(logo, lx, M + 100 - lh / 2, lwid, lh);
  }

  // Grid: days as rows (label on the start side), hours as columns.
  const top = M + 230, tw = W - 2 * M, hh = 120;
  const lw = 340;
  const cw = (tw - lw) / hours.length;
  const rh = Math.min(400, (H - M - top - hh) / days.length);
  const colX = c => rtl ? W - M - lw - (c + 1) * cw : M + lw + c * cw; // left edge of hour column
  const rowY = r => top + hh + r * rh;
  const R = 36; // corner radius for grid cells, matching the site's rounded shapes
  const rr = (x, y, w, h, r) => {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  };
  const box = (x, y, w, h, fill) => {
    rr(x, y, w, h, R);
    g.fillStyle = fill; g.fill();
    g.strokeStyle = tv('--line-2'); g.lineWidth = 3; g.stroke();
  };
  const wrap = (text, maxW) => {
    const lines = []; let line = '';
    for (const w of String(text).split(/\s+/).filter(Boolean)) {
      const test = line ? line + ' ' + w : w;
      if (g.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    }
    if (line) lines.push(line);
    return lines.slice(0, 3);
  };
  const label = (text, x, y, w, h, px, weight, color = tv('--text')) => {
    g.font = font(px, weight); g.fillStyle = color;
    g.textAlign = 'center';
    const lines = wrap(text, w - 40);
    const lh = px * 1.25, start = y + h / 2 - (lines.length - 1) * lh / 2;
    lines.forEach((ln, k) => g.fillText(ln, x + w / 2, start + k * lh));
  };

  const glass = tv('--panel'), glassStrong = tv('--panel-2');
  box(rtl ? W - M - lw : M, top, lw, hh, glassStrong);
  hours.forEach((h, c) => {
    box(colX(c), top, cw, hh, glassStrong);
    label(h || '', colX(c), top, cw, hh, 60, 700);
  });
  days.forEach((d, r) => {
    box(rtl ? W - M - lw : M, rowY(r), lw, rh, glassStrong);
    label(d || '', rtl ? W - M - lw : M, rowY(r), lw, rh, 60, 700);
    hours.forEach((_, c) => {
      box(colX(c), rowY(r), cw, rh, glass);
      label(cells[r + '|' + c] || '', colX(c), rowY(r), cw, rh, 52, 400);
    });
  });
  label(t(rtl ? 'cornerLabelRtl' : 'cornerLabel'), rtl ? W - M - lw : M, top, lw, hh, 52, 700, tv('--accent'));

  cv.toBlob(blob => {
    if (!blob) { toast('Export failed'); return; }
    const url = URL.createObjectURL(blob);
    const a = $('a', { href: url, download: 'snack-school-schedule-A4.png' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(t('scheduleExported'));
  }, 'image/png');
}

/* ---------- Schedule ---------- */
function schedule(S = D.schedule, exportable = true) {
  // Data: S.days = rows, S.hours = columns, S.cells keyed 'dayIndex|hourIndex'.
  const cell = (r, i) => S.cells[r + '|' + i] || '';
  const colUsed = i => S.days.some((_, r) => cell(r, i));
  const rowUsed = r => S.hours.some((_, i) => cell(r, i));
  // Rebuild cell keys after a day or hour is removed.
  const reshape = fn => {
    const out = {};
    for (const k in S.cells) {
      const [r, i] = k.split('|').map(Number);
      const n = fn(r, i);
      if (n) out[n[0] + '|' + n[1]] = S.cells[k];
    }
    S.cells = out;
  };

  const head = $('tr', {}, $('th', { class: 'corner', text: t(D.ui.schedRtl ? 'cornerLabelRtl' : 'cornerLabel') }));
  S.hours.forEach((_, i) => head.append($('th', {},
    ed(() => S.hours[i], v => S.hours[i] = v, t('hourPh')),
    icon('−', () => {
      if (!sure(colUsed(i))) return;
      S.hours.splice(i, 1);
      reshape((r, x) => x === i ? null : [r, x > i ? x - 1 : x]);
      save(); render();
    }, t('removeHour')))));

  const tbl = $('table', {}, head);
  S.days.forEach((_, r) => {
    const tr = $('tr', {}, $('td', { class: 'rowhead' },
      ed(() => S.days[r], v => S.days[r] = v, t('dayPh')),
      icon('−', () => {
        if (!sure(rowUsed(r))) return;
        S.days.splice(r, 1);
        reshape((a, x) => a === r ? null : [a > r ? a - 1 : a, x]);
        save(); render();
      }, t('removeDay'))));
    S.hours.forEach((_, i) => tr.append($('td', {},
      ed(() => cell(r, i), v => S.cells[r + '|' + i] = v, t('cellPh')))));
    tbl.append(tr);
  });

  tbl.setAttribute('dir', D.ui.schedRtl ? 'rtl' : 'ltr');
  return $('section', { class: 'card' },
    $('div', { class: 'actions' },
      btn(t('addDay'), () => { S.days.push(''); save(); render(); }),
      btn(t('addHour'), () => { S.hours.push(ord(S.hours.length + 1)); save(); render(); }),
      btn(t('rtlSwitch') + ': ' + (D.ui.schedRtl ? 'ON' : 'OFF'), () => { D.ui.schedRtl = !D.ui.schedRtl; save(); render(); })),
    $('div', { class: 'table-wrap' }, tbl),
    exportable ? $('div', { class: 'export-row' }, btn(t('exportSchedule'), () => exportSchedule())) : null);
}

/* ---------- Lists (homework / exams) ---------- */
// Fields whose key is listed here use a date picker instead of text.
const DATE_KEYS = new Set(['due', 'date']);
function typeSelect(obj, key) {
  const sel = $('select', { class: 'select type-pick', 'aria-label': t('examType'),
    on: { change: () => { obj[key] = sel.value; save(); } } },
    $('option', { value: '', text: t('examType') }),
    $('option', { value: 'midterm', text: t('midterm') }),
    $('option', { value: 'final', text: t('final') }));
  sel.value = ['midterm', 'final'].includes(obj[key]) ? obj[key] : '';
  return sel;
}
function dateInput(obj, key) {
  const inp = $('input', { type: 'date', class: 'date-pick', 'aria-label': key === 'due' ? t('dueDate') : t('date') });
  inp.value = obj[key] || '';
  inp.addEventListener('input', () => { obj[key] = inp.value; save(); });
  return inp;
}

// Whole days from today until an ISO date (negative when past).
const daysUntil = iso => {
  const [y, m, d] = iso.split('-').map(Number);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((new Date(y, m - 1, d) - today) / 864e5);
};

function list(arr, fields, placeholders, addLabel, opts = {}) {
  const wrap = $('div', { class: 'list' });
  const q = (opts.filter || '').trim().toLowerCase();
  const shown = arr.map((it, i) => [it, i]).filter(([it]) => !q || String(it.title || '').toLowerCase().includes(q));
  if (!arr.length) wrap.append($('p', { class: 'empty', text: t('nothing') }));
  else if (!shown.length) wrap.append($('p', { class: 'empty', text: t('noMatch') }));
  shown.forEach(([it, i]) => {
    const row = $('div', { class: 'row' + (it.done ? ' is-done' : '') });
    if (opts.check) row.append($('input', { type: 'checkbox', class: 'done-check', title: t('done'), 'aria-label': t('done'), checked: !!it.done,
      on: { change: e => { it.done = e.target.checked; save(); render(); } } }));
    fields.forEach((f, j) => row.append(f === 'type' ? typeSelect(it, f) : DATE_KEYS.has(f)
      ? dateInput(it, f)
      : ed(() => it[f], v => it[f] = v, placeholders[j], j === 0 ? 'main' : '')));
    const updateChip = () => {
      row.querySelector('.chip')?.remove();
      if (!it[opts.dateKey] || it.done) return;
      const n = daysUntil(it[opts.dateKey]);
      row.insertBefore($('span', { class: 'chip' + (n < 0 ? ' late' : ''), text: n < 0 ? t('overdue') : t('daysLeft', n) }), row.querySelector('button'));
    };
    updateChip();
    row.querySelector('.date-pick')?.addEventListener('input', updateChip);
    row.append(icon('−', () => {
      if (!sure(Object.entries(it).some(([k, v]) => k !== 'done' && Boolean(v)))) return;
      arr.splice(arr.indexOf(it), 1); save(); render();
    }, t('remove')));
    wrap.append(row);
  });
  wrap.append($('div', { class: 'actions' }, btn(addLabel, () => { arr.push({}); if(opts.state) opts.state.filter = ''; save(); render(); document.querySelectorAll('.list')[opts.index].querySelectorAll('.row .ed')[arr.length-1]?.focus(); })));
  return wrap;
}

const BOARD_W = 2000, BOARD_H = 1414; // A4 landscape ratio (1.4142)
// Draws one ink stroke: freehand, line, shape (bbox drag) or circuit symbol (drag = its two terminals).
const SHAPES = ['rect', 'round', 'ellipse', 'triangle', 'diamond', 'arrow'];
const SYMBOLS = ['resistor', 'capacitor', 'battery', 'inductor', 'lamp', 'switch', 'diode', 'source', 'ammeter', 'voltmeter', 'ground', 'node'];
function drawStroke(g, st) {
  if (!st.pts.length) return;
  g.strokeStyle = st.c; g.fillStyle = st.c; g.lineWidth = st.w;
  g.globalCompositeOperation = st.e ? 'destination-out' : 'source-over';
  g.beginPath();
  const [a, b] = [st.pts[0], st.pts[1] || st.pts[0]];
  if (st.kind === 'shape') {
    const x = Math.min(a[0], b[0]), y = Math.min(a[1], b[1]), w = Math.abs(b[0] - a[0]), h = Math.abs(b[1] - a[1]);
    if (st.name === 'rect') g.rect(x, y, w, h);
    else if (st.name === 'round') g.roundRect(x, y, w, h, Math.min(w, h) * 0.25);
    else if (st.name === 'ellipse') g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
    else if (st.name === 'triangle') { g.moveTo(x + w / 2, y); g.lineTo(x + w, y + h); g.lineTo(x, y + h); g.closePath(); }
    else if (st.name === 'diamond') { g.moveTo(x + w / 2, y); g.lineTo(x + w, y + h / 2); g.lineTo(x + w / 2, y + h); g.lineTo(x, y + h / 2); g.closePath(); }
    else if (st.name === 'arrow') {
      g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]);
      const an = Math.atan2(b[1] - a[1], b[0] - a[0]), hl = Math.max(24, st.w * 4);
      g.moveTo(b[0] - hl * Math.cos(an - 0.5), b[1] - hl * Math.sin(an - 0.5)); g.lineTo(b[0], b[1]); g.lineTo(b[0] - hl * Math.cos(an + 0.5), b[1] - hl * Math.sin(an + 0.5));
    }
    g.stroke(); return;
  }
  if (st.kind === 'sym') {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (st.name === 'node') { g.arc(a[0], a[1], st.w * 1.6, 0, Math.PI * 2); g.fill(); return; }
    if (L < 4) return;
    g.save(); g.translate(a[0], a[1]); g.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
    const bl = Math.min(L, Math.max(60, Math.min(L * 0.5, 170))), h = bl * 0.3, x0 = (L - bl) / 2;
    const n = st.name;
    g.moveTo(0, 0); g.lineTo(x0, 0); g.moveTo(x0 + bl, 0); g.lineTo(L, 0);
    if (n === 'ground') { g.moveTo(x0 + bl, 0); g.lineTo(L, 0); }
    g.translate(x0, 0);
    const X = f => bl * f;
    if (n === 'resistor') { g.moveTo(0, 0); [[.1, 0], [.2, -h], [.35, h], [.5, -h], [.65, h], [.8, -h], [.9, 0], [1, 0]].forEach(p => g.lineTo(X(p[0]), p[1])); }
    else if (n === 'capacitor') { g.moveTo(0, 0); g.lineTo(X(.42), 0); g.moveTo(X(.42), -h * 1.3); g.lineTo(X(.42), h * 1.3); g.moveTo(X(.58), -h * 1.3); g.lineTo(X(.58), h * 1.3); g.moveTo(X(.58), 0); g.lineTo(bl, 0); }
    else if (n === 'battery') { g.moveTo(0, 0); g.lineTo(X(.42), 0); g.moveTo(X(.42), -h * 1.4); g.lineTo(X(.42), h * 1.4); g.moveTo(X(.58), -h * .7); g.lineTo(X(.58), h * .7); g.moveTo(X(.58), 0); g.lineTo(bl, 0); }
    else if (n === 'inductor') { const r = bl / 8; g.moveTo(0, 0); for (let i = 0; i < 4; i++) g.arc(r * (2 * i + 1), 0, r, Math.PI, 0); g.lineTo(bl, 0); }
    else if (n === 'lamp') { const r = bl / 2; g.moveTo(bl, 0); g.arc(r, 0, r, 0, Math.PI * 2); const k = r * .7071; g.moveTo(r - k, -k); g.lineTo(r + k, k); g.moveTo(r + k, -k); g.lineTo(r - k, k); }
    else if (n === 'switch') { g.moveTo(0, 0); g.lineTo(X(.9), -h * 1.6); g.moveTo(bl + g.lineWidth, 0); g.arc(bl, 0, g.lineWidth, 0, Math.PI * 2); g.moveTo(g.lineWidth, 0); g.arc(0, 0, g.lineWidth, 0, Math.PI * 2); }
    else if (n === 'diode') { g.moveTo(X(.2), -h); g.lineTo(X(.2), h); g.lineTo(X(.8), 0); g.closePath(); g.moveTo(X(.8), -h); g.lineTo(X(.8), h); }
    else if (n === 'source') { const r = bl / 2; g.moveTo(bl, 0); g.arc(r, 0, r, 0, Math.PI * 2); g.moveTo(r - r * .6, 0); g.bezierCurveTo(r - r * .3, -r * .6, r - r * .15, -r * .6, r, 0); g.bezierCurveTo(r + r * .15, r * .6, r + r * .3, r * .6, r + r * .6, 0); }
    else if (n === 'ammeter' || n === 'voltmeter') {
      const r = bl / 2; g.moveTo(bl, 0); g.arc(r, 0, r, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.font = `700 ${Math.round(r * 1.1)}px Inter, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(n === 'ammeter' ? 'A' : 'V', r, 0); g.restore(); return;
    }
    else if (n === 'ground') { g.moveTo(0, 0); g.lineTo(X(.3), 0); g.moveTo(X(.3), -h * 1.5); g.lineTo(X(.3), h * 1.5); g.moveTo(X(.5), -h); g.lineTo(X(.5), h); g.moveTo(X(.7), -h * .5); g.lineTo(X(.7), h * .5); }
    g.stroke(); g.restore(); return;
  }
  g.moveTo(st.pts[0][0], st.pts[0][1]);
  st.pts.slice(1).forEach(p => g.lineTo(p[0], p[1]));
  g.stroke();
}
// Exports the whiteboard (items + ink) as an A4 landscape PNG, scaled to fit.
async function exportBoardA4() {
  try { if (document.fonts) { await Promise.race([document.fonts.load("28px Shabnam", 'سلام').then(() => document.fonts.ready), new Promise(r => setTimeout(r, 3000))]); } } catch (e) { /* font failed: export with fallback font */ }
  const W = 3508, H = 2480, M = 60;
  const tv = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
  const loadImg = (src) => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  const s = Math.min((W - 2 * M) / BOARD_W, (H - 2 * M) / BOARD_H);
  const ox = (W - BOARD_W * s) / 2, oy = (H - BOARD_H * s) / 2;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  g.fillStyle = tv('--board') || tv('--panel');
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(ox, oy); g.scale(s, s);
  g.beginPath(); g.roundRect(0, 0, BOARD_W, BOARD_H, 60); g.clip();
  g.fillStyle = tv('--panel');
  g.fillRect(0, 0, BOARD_W, BOARD_H);
  // items first
  for (const it of D.notes.items) {
    if (it.t === 'text') {
      g.save();
      g.beginPath(); g.rect(it.x, it.y, it.w, it.h); g.clip();
      g.fillStyle = it.c || tv('--text');
      const fs = it.fs || 60, lh = Math.round(fs * 1.3);
      g.font = `400 ${fs}px Inter, Shabnam, system-ui, sans-serif`;
      g.textBaseline = 'top';
      const maxW = it.w - 20;
      const fm = g.measureText('Hg');
      let y = it.y + 30 + (lh - (fm.fontBoundingBoxAscent + fm.fontBoundingBoxDescent)) / 2;
      for (const para of (it.v || '').split('\n')) {
        const rtl = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/.test(para);
        g.direction = rtl ? 'rtl' : 'ltr';
        g.textAlign = rtl ? 'right' : 'left';
        const px = rtl ? it.x + it.w - 10 : it.x + 10;
        let line = '';
        for (const w of para.split(/(\s+)/)) {
          const test = line + w;
          if (g.measureText(test).width > maxW && line) { g.fillText(line.trimEnd(), px, y); line = w.trimStart(); y += lh; }
          else line = test;
        }
        g.fillText(line.trimEnd(), px, y); y += lh;
      }
      g.direction = 'ltr'; g.textAlign = 'left';
      g.restore();
    } else if (it.t === 'math') {
      const im = await mathToImage(it, it.c || tv('--text'));
      if (im) g.drawImage(im, it.x, it.y, it.w, it.h - MATH_SRC_H);
    } else if (it.src) {
      const im = await loadImg(it.src);
      if (im) {
        const k = Math.min(it.w / im.width, it.h / im.height);
        const w = im.width * k, h = im.height * k;
        g.drawImage(im, it.x + (it.w - w) / 2, it.y + (it.h - h) / 2, w, h);
      }
    }
  }
  // ink on its own layer so erasers only remove strokes
  const ink = document.createElement('canvas');
  ink.width = BOARD_W; ink.height = BOARD_H;
  const ig = ink.getContext('2d');
  ig.lineCap = ig.lineJoin = 'round';
  D.notes.strokes.forEach(st => {
    drawStroke(ig, st);
  });
  g.drawImage(ink, 0, 0, BOARD_W, BOARD_H);
  g.restore();
  cv.toBlob(blob => {
    if (!blob) { toast('Export failed'); return; }
    const url = URL.createObjectURL(blob);
    const a = $('a', { href: url, download: 'snack-school-whiteboard-A4.png' });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(t('boardExported'));
  }, 'image/png');
}

// Whiteboard undo/redo: snapshots of items + strokes. Stacks live at module level so they survive re-renders.
const hist = { undo: [], redo: [] };
let histBtns = [];
const boardSnap = () => JSON.stringify({ items: D.notes.items, strokes: D.notes.strokes });
// Call boardRec() before a change; the returned function records the old state if something changed.
const boardRec = () => {
  const before = boardSnap();
  return () => {
    if (boardSnap() === before) return;
    hist.undo.push(before);
    if (hist.undo.length > 100) hist.undo.shift();
    hist.redo.length = 0;
    refreshHist();
  };
};
const refreshHist = () => histBtns.forEach(([b, k]) => { b.disabled = !hist[k].length; });
const boardApply = (s) => { const v = JSON.parse(s); D.notes.items = v.items; D.notes.strokes = v.strokes; save(); render(); };
function boardUndo() { if (!hist.undo.length) return; hist.redo.push(boardSnap()); boardApply(hist.undo.pop()); }
function boardRedo() { if (!hist.redo.length) return; hist.undo.push(boardSnap()); boardApply(hist.redo.pop()); }
document.addEventListener('keydown', e => {
  if (D.ui.tab !== 'notes' || !(e.ctrlKey || e.metaKey)) return;
  const tag = e.target.tagName || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) return; // keep native undo in text fields
  const k = e.key.toLowerCase();
  if (k === 'z' && !e.shiftKey) { e.preventDefault(); boardUndo(); }
  else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); boardRedo(); }
});

function mathRender(el, v) {
  try { katex.render(v || '', el, { throwOnError: true, displayMode: true, output: 'html' }); el.classList.remove('bad'); }
  catch (e) { el.classList.add('bad'); try { katex.render(v || '', el, { throwOnError: false, displayMode: true, output: 'html' }); } catch (_) { el.textContent = v; } }
}
const MATH_SRC_H = 76;
// Rasterizes an equation item (KaTeX HTML + embedded fonts) through an SVG foreignObject.
async function mathToImage(it, col) {
  const w = Math.round(it.w), h = Math.round(it.h - MATH_SRC_H);
  const host = document.createElement('div');
  host.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  host.style.cssText = `width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:30px 10px 0;overflow:hidden;font-size:${it.fs || 60}px;color:${col};`;
  const inner = document.createElement('div');
  inner.style.cssText = 'max-width:100%;overflow:hidden;';
  host.append(inner);
  try { katex.render(it.v || '', inner, { throwOnError: false, displayMode: true, output: 'html' }); } catch (e) { inner.textContent = it.v; }
  const body = new XMLSerializer().serializeToString(host);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><style>${(window.KATEX_CSS || '').replace(/</g, '&lt;')}.katex-display{margin:0}.katex{text-indent:0}</style><foreignObject width="100%" height="100%">${body}</foreignObject></svg>`;
  return new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); });
}

function notes() {
  const N = D.notes;
  const board = $('div', { class: 'board' });
  const canvas = $('canvas', { class: 'board-ink', width: BOARD_W, height: BOARD_H });
  const ctx = canvas.getContext('2d');
  const inner = $('div', { class: 'board-inner' }, canvas);
  board.append(inner);
  // Logical board space is fixed (BOARD_W x BOARD_H); the screen size is derived from the window.
  let scale = 1;
  const fit = () => {
    const dpr = window.devicePixelRatio || 1;
    scale = board.clientWidth / BOARD_W || 1;
    inner.style.transform = `scale(${scale})`;
    canvas.width = Math.round(BOARD_W * scale * dpr);
    canvas.height = Math.round(BOARD_H * scale * dpr);
    drawAll();
  };
  const drawAll = () => {
    ctx.setTransform(canvas.width / BOARD_W, 0, 0, canvas.height / BOARD_H, 0, 0);
    ctx.clearRect(0, 0, BOARD_W, BOARD_H);
    ctx.lineCap = ctx.lineJoin = 'round';
    N.strokes.forEach(st => {
      drawStroke(ctx, st);
    });
    ctx.globalCompositeOperation = 'source-over';
  };
  const pos = (e) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * BOARD_W / r.width, (e.clientY - r.top) * BOARD_H / r.height]; };

  // tool bar
  let tool = 'select', color = penPicked ? penChoice : tv('--logo'), size = 6;
  const tools = $('div', { class: 'board-tools' });
  const toolBtn = (id, label) => { const b = btn(label, () => { tool = id; refreshTools(); }, ''); b.dataset.tool = id; return b; };
  const colorIn = $('input', { type: 'color', value: color, title: 'Color' });
  colorIn.addEventListener('input', () => { color = penChoice = colorIn.value; penPicked = true; });
  const sizeIn = $('input', { type: 'range', min: 2, max: 24, value: size, title: t('penSize'), class: 'board-size' });
  const sizeNum = $('input', { type: 'number', min: 2, max: 24, step: 1, value: size, class: 'board-size-num', 'aria-label': t('penSize') });
  const setPenSize = v => {
    v = Math.min(24, Math.max(2, Math.round(+v || 12)));
    size = v; sizeIn.value = v; sizeNum.value = v;
  };
  sizeIn.addEventListener('input', () => setPenSize(sizeIn.value));
  sizeNum.addEventListener('change', () => setPenSize(sizeNum.value));
  const resetBtn = (fn) => { const b = $('button', { class: 'icon-btn size-reset', title: t('resetSize'), 'aria-label': t('resetSize'), on: { click: fn } }); b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>'; return b; };
  const sizeReset = resetBtn(() => setPenSize(6));
  // text size: applies to the text box being edited, and to new boxes
  let textSize = D.ui.textSize || 60, activeText = null;
  const textSizeIn = $('input', { type: 'range', min: 16, max: 96, value: textSize, title: t('textSize'), 'aria-label': t('textSize'), class: 'board-size' });
  const textSizeNum = $('input', { type: 'number', min: 16, max: 96, step: 1, value: textSize, class: 'board-size-num', 'aria-label': t('textSize') });
  const setTextSize = v => {
    v = Math.min(96, Math.max(16, Math.round(+v || 60)));
    textSize = v; D.ui.textSize = v; save();
    textSizeIn.value = v; textSizeNum.value = v;
    if (activeText) { activeText.it.fs = v; activeText.ta.style.fontSize = v + 'px'; activeText.ta.style.lineHeight = Math.round(v * 1.3) + 'px'; save(); }
  };
  textSizeIn.addEventListener('input', () => setTextSize(textSizeIn.value));
  textSizeNum.addEventListener('change', () => setTextSize(textSizeNum.value));
  const textSizeReset = resetBtn(() => setTextSize(60));
  const mkSel = (list, pre, tl) => {
    const sel = document.createElement('select'); sel.className = 'select tool-sel'; sel.setAttribute('aria-label', t(tl));
    list.forEach(k => { const o = document.createElement('option'); o.value = k; o.textContent = t(pre + k); sel.append(o); });
    sel.addEventListener('change', () => { tool = tl === 'toolShape' ? 'shape' : 'circuit'; refreshTools(); });
    return sel;
  };
  const shapeSel = mkSel(SHAPES, 'sh_', 'toolShape'), symSel = mkSel(SYMBOLS, 'sy_', 'toolCircuit');
  const refreshTools = () => tools.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('primary', b.dataset.tool === tool));
  const addText = btn(t('addText'), () => {
    const it = { id: 'n' + Date.now().toString(36), t: 'text', x: 60, y: 60, w: 480, h: 220, v: '', c: color, fs: textSize };
    const done = boardRec();
    N.items.push(it); done(); save(); render();
  });
  const addMath = btn(t('addMath'), () => {
    const it = { id: 'n' + Date.now().toString(36), t: 'math', x: 60, y: 60, w: 560, h: 300, v: 'x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', c: color, fs: textSize };
    const done = boardRec();
    N.items.push(it); done(); save(); render();
  });
  const file = $('input', { type: 'file', accept: 'image/*', hidden: '' });
  file.addEventListener('change', () => {
    const f = file.files[0];
    if (!f) return;
    const done = boardRec();
    resizePhoto(f, data => {
      const it = { id: 'n' + Date.now().toString(36), t: 'img', x: 80, y: 80, w: 320, h: 240, src: data };
      N.items.push(it);
      if (save()) { done(); render(); } else { N.items.pop(); toast(t('imageTooBig')); }
    }, 1000, true);
  });
  const addImg = btn(t('addImage'), () => file.click());
  const clearBtn = btn(t('clearInk'), () => { if (confirm(t('confirmRemove'))) { const done = boardRec(); N.strokes = []; N.items = []; done(); save(); render(); } });
  const undoBtn = btn(t('undo'), () => boardUndo());
  const redoBtn = btn(t('redo'), () => boardRedo());
  histBtns = [[undoBtn, 'undo'], [redoBtn, 'redo']];
  refreshHist();
  const exportBtn = btn(t('exportBoard'), () => exportBoardA4());
  tools.append(toolBtn('select', t('toolSelect')), toolBtn('pen', t('toolPen')), toolBtn('erase', t('toolErase')), toolBtn('line', t('toolLine')), toolBtn('shape', t('toolShape')), shapeSel, toolBtn('circuit', t('toolCircuit')), symSel, colorIn, addText, addMath, addImg, undoBtn, redoBtn, clearBtn, file);
  const side = $('div', { class: 'board-side' }, $('div', { class: 'size-group' }, $('span', { class: 'size-label', text: t('penSize') }), sizeIn, sizeNum, sizeReset), $('div', { class: 'size-group' }, $('span', { class: 'size-label', text: t('textSize') }), textSizeIn, textSizeNum, textSizeReset));
  refreshTools();

  // items
  const itemEls = new Map();
  let zTop = 1;
  const mountItem = (it) => {
    const el = $('div', { class: 'board-item ' + it.t });
    el.style.left = it.x + 'px'; el.style.top = it.y + 'px';
    el.style.width = it.w + 'px'; el.style.height = it.h + 'px';
    const grip = $('div', { class: 'board-grip' });
    const del = $('button', { class: 'board-del', text: '×', title: t('removeImage') });
    del.addEventListener('pointerdown', e => e.stopPropagation());
    del.addEventListener('click', e => { e.stopPropagation(); const done = boardRec(); N.items = N.items.filter(x => x !== it); done(); itemEls.delete(it); el.remove(); save(); });
    if (it.t === 'text') {
      const ta = $('textarea', { class: 'board-text', placeholder: t('notePh'), dir: 'auto' });
      ta.value = it.v || '';
      ta.style.color = it.c || color;
      ta.style.fontSize = (it.fs || 60) + 'px'; ta.style.lineHeight = Math.round((it.fs || 60) * 1.3) + 'px';
      ta.addEventListener('input', () => { it.v = ta.value; save(); });
      ta.addEventListener('pointerdown', e => e.stopPropagation());
      let done = null; // one undo step per editing session
      ta.addEventListener('focus', () => { done = boardRec(); activeText = { it, ta }; textSizeIn.value = textSizeNum.value = it.fs || textSize; });
      ta.addEventListener('blur', () => { if (done) done(); done = null; if (activeText && activeText.ta === ta) activeText = null; });
      el.append(ta);
    } else if (it.t === 'math') {
      const view = $('div', { class: 'math-view' });
      view.style.color = it.c || color; view.style.fontSize = (it.fs || 60) + 'px';
      const src = $('textarea', { class: 'math-src', placeholder: t('mathHint'), dir: 'ltr', spellcheck: 'false' });
      src.value = it.v || '';
      const draw = () => mathRender(view, it.v);
      draw();
      src.addEventListener('input', () => { it.v = src.value; draw(); save(); });
      src.addEventListener('pointerdown', e => e.stopPropagation());
      let done = null;
      src.addEventListener('focus', () => { done = boardRec(); activeText = { it, ta: view }; textSizeIn.value = textSizeNum.value = it.fs || textSize; });
      src.addEventListener('blur', () => { if (done) done(); done = null; if (activeText && activeText.ta === view) activeText = null; });
      el.append(view, src);
    } else {
      el.append($('img', { src: it.src, alt: t('noteImg'), draggable: 'false' }));
    }
    const rz = $('div', { class: 'board-resize' });
    el.append(grip, del, rz);
    // drag / resize
    const drag = (handle, mode) => handle.addEventListener('pointerdown', e => {
      if (tool !== 'select') return;
      e.preventDefault(); e.stopPropagation();
      handle.setPointerCapture(e.pointerId);
      const [sx, sy] = pos(e); const ox = it.x, oy = it.y, ow = it.w, oh = it.h;
      const done = boardRec();
      const move = ev => {
        const [px, py] = pos(ev); const dx = px - sx, dy = py - sy;
        if (mode === 'move') { it.x = Math.max(0, ox + dx); it.y = Math.max(0, oy + dy); }
        else { it.w = Math.max(120, ow + dx); it.h = Math.max(60, oh + dy); }
        el.style.left = it.x + 'px'; el.style.top = it.y + 'px';
        el.style.width = it.w + 'px'; el.style.height = it.h + 'px';
      };
      const up = () => { handle.removeEventListener('pointermove', move); handle.removeEventListener('pointerup', up); done(); save(); };
      handle.addEventListener('pointermove', move); handle.addEventListener('pointerup', up);
    });
    drag(grip, 'move'); drag(rz, 'resize');
    el.addEventListener('pointerdown', () => { el.style.zIndex = ++zTop; });
    itemEls.set(it, el);
    return el;
  };
  N.items.forEach(it => inner.append(mountItem(it)));

  // ink
  let cur = null, inkDone = null;
  canvas.addEventListener('pointerdown', e => {
    if (tool === 'select') return;
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    const erase = tool === 'erase', two = tool === 'shape' || tool === 'circuit';
    inkDone = boardRec();
    const p0 = pos(e);
    cur = { c: color, w: erase ? size * 3 : size, e: erase, pts: (tool === 'line' || two) ? [p0, p0] : [p0], line: tool === 'line' || two };
    if (tool === 'shape') { cur.kind = 'shape'; cur.name = shapeSel.value; }
    if (tool === 'circuit') { cur.kind = 'sym'; cur.name = symSel.value; }
    N.strokes.push(cur); drawAll();
  });
  canvas.addEventListener('pointermove', e => {
    if (!cur) return;
    if (cur.line) cur.pts[1] = pos(e); else cur.pts.push(pos(e));
    drawAll();
  });
  const endInk = () => { if (cur) { cur = null; if (inkDone) inkDone(); inkDone = null; save(); } };
  canvas.addEventListener('pointerup', endInk);
  canvas.addEventListener('pointercancel', endInk);
  new ResizeObserver(fit).observe(board);
  fit();

  // mirror inner sizing to board so scrolling works
  return $('section', { class: 'card notes' },
    tools, $('div', { class: 'board-area' }, side, board), $('div', { class: 'export-row' }, exportBtn));
}

// Search box shared by the homework and exams tabs; it filters rows by title.
function searchBox(state) {
  const inp = $('input', { type: 'search', class: 'search', placeholder: t('search'), 'aria-label': t('search'), value: state.filter || '' });
  inp.addEventListener('input', () => { state.filter = inp.value; save(); renderList(); });
  return inp;
}
let renderList = () => {};

function homework() {
  const H = D.homework;
  const f = ['title', 'due'], ph = [t('assignment'), t('dueDate')];
  const opts = { state: H, get filter(){ return H.filter; }, check: true, dateKey: 'due' };
  const box = $('div', { class: 'list-wrap' });
  const draw = () => box.replaceChildren(
    $('h2', { text: t('required') }), list(H.required, f, ph, t('addRequired'), {...opts,index:0}),
    $('h2', { text: t('optional') }), list(H.optional, f, ph, t('addOptional'), {...opts,index:1}));
  renderList = draw; draw();
  return $('section', { class: 'card' }, searchBox(H), box);
}

function exams() {
  const X = D.exams;
  const opts = { state:X, get filter(){ return X.filter; }, dateKey: 'date' };
  const box = $('div', { class: 'list-wrap' });
  const draw = () => box.replaceChildren(
    $('h2', { text: t('midFinal') }),
    list(X.exams, ['title', 'date', 'type'], [t('examTitle'), t('examDate'), t('examType')], t('addExam'), {...opts,index:0}),
    $('h2', { text: t('quizzes') }),
    list(X.quizzes, ['title', 'date'], [t('quizTitle'), t('quizDate')], t('addQuiz'), {...opts,index:1}));
  renderList = draw; draw();
  return $('section', { class: 'card' }, searchBox(X), box);
}

/* ---------- Online classes ---------- */
function onlineLinks() {
  const L = D.online.links;
  const wrap = $('div', { class: 'list' });
  if (!L.length) wrap.append($('p', { class: 'empty', text: t('nothing') }));
  L.forEach(it => {
    const link = $('a', { class: 'btn ghost', target: '_blank', rel: 'noopener noreferrer', text: t('openLink') });
    const update = url => {
      it.url = url;
      link.hidden = !/^https?:\/\/[^\s/]+/i.test(url.trim());
      if (link.hidden) link.removeAttribute('href'); else link.href = url.trim();
    };
    update(it.url || '');
    const row = $('div', { class: 'row' });
    row.append(ed(() => it.name, v => it.name = v, t('linkName'), 'main'));
    row.append(ed(() => it.url, update, t('linkUrl')), link);
    row.append(icon('−', () => {
      if (!sure(Boolean(it.name || it.url))) return;
      L.splice(L.indexOf(it), 1); save(); render();
    }, t('remove')));
    wrap.append(row);
  });
  wrap.append($('div', { class: 'actions' }, btn(t('addLink'), () => { L.push({ name: '', url: '' }); save(); render(); })));
  return wrap;
}

function online() {
  return $('section', { class: 'card' },
    $('h2', { text: t('linksH') }), onlineLinks(),
    $('h2', { text: t('onlineSchedule') }), schedule(D.online.schedule, false));
}

/* ---------- Profile ---------- */
// keepAlpha: keep transparent pixels (PNG output, no white fill) for images that can hold alpha.
function resizePhoto(file, done, maxSide = 400, keepAlpha = false) {
  const alpha = keepAlpha && /^image\/(png|webp|gif|svg\+xml)$/.test(file.type);
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const s = Math.min(1, maxSide / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * s);
    c.height = Math.round(img.height * s);
    const g = c.getContext('2d');
    if (!alpha) { g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); }
    g.drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    done(alpha ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.88));
  };
  img.onerror = () => { URL.revokeObjectURL(url); toast(t('badImage')); };
  img.src = url;
}

function profile() {
  const p = D.profile;
  const file = $('input', { type: 'file', accept: 'image/*', hidden: '' });
  file.onchange = () => {
    const f = file.files[0];
    if (f) resizePhoto(f, data => { p.pfp = data; if (save()) render(); }, 800);
  };
  const grade = $('select', { class: 'select', 'aria-label': t('grade'), on: { change: () => { p.grade = grade.value; save(); renderSide(); } } },
    $('option', { value: '', text: t('selectGrade') }),
    ...Array.from({ length: 12 }, (_, i) => $('option', { value: String(i + 1), text: t('gradeN', i + 1) })));
  grade.value = p.grade || '';

  const field = (label, k, ph) => $('div', { class: 'field' },
    $('div', { class: 'flabel', text: label }),
    ed(() => p[k], v => p[k] = v, ph));

  return $('section', { class: 'card profile' },
    $('div', { class: 'photo' },
      p.pfp ? $('img', { src: p.pfp, alt: t('photoAlt') }) : $('div', { class: 'photo-empty' },glyph('profile'),t('noPhoto')),
      $('div', { class: 'photo-btns' },
        btn(t('upload'), () => file.click()),
        p.pfp ? btn(t('removePhoto'), () => { if (confirm(t('confirmRemove'))) { p.pfp = ''; save(); render(); } }, 'danger') : null),
      file),
    $('div', { class: 'fields' },
      field(t('name'), 'name', t('yourName')),
      field(t('school'), 'school', t('schoolName')),
      field(t('classGroup'), 'class', t('classPh')),
      $('div', { class: 'field' }, $('div', { class: 'flabel', text: t('grade') }), grade)));
}
// Mobile sidebar popup
const menuBtn = document.getElementById('menuBtn');
const scrim = document.getElementById('scrim');
const sideEl = document.getElementById('side');
const setSide = open => {
  sideEl.classList.toggle('open', open);
  scrim.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  for(const id of ['main','tabs']) document.getElementById(id).inert = open;
  if(open) sideEl.querySelector('button').focus(); else menuBtn.focus();
};
menuBtn.addEventListener('click', () => setSide(!sideEl.classList.contains('open')));
scrim.addEventListener('click', () => setSide(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sideEl.classList.contains('open')) setSide(false); });

render();
