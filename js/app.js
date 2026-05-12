/* ── SVG Icon Library (Lucide-style, all with explicit size) ── */
const SVG = {
  // Dumbbell: two weight plates on a bar
  barbell: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1.5" y="9.5" width="3" height="5" rx="1"/><rect x="4.5" y="8" width="2.5" height="8" rx="1"/><line x1="7" y1="12" x2="17" y2="12"/><rect x="17" y="8" width="2.5" height="8" rx="1"/><rect x="19.5" y="9.5" width="3" height="5" rx="1"/></svg>`,

  // Person squatting
  squat: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4" r="2"/><path d="M12 6v4"/><path d="M8 10l4 2 4-2"/><path d="M8 10l-2 7"/><path d="M16 10l2 7"/></svg>`,

  // Glute bridge: arch shape
  glute: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 19c0-9 18-9 18 0"/><line x1="3" y1="19" x2="7" y2="19"/><line x1="17" y1="19" x2="21" y2="19"/></svg>`,

  // Pushup: horizontal figure with push
  pushup: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2"/><path d="M4 10l2-4 2 4"/><line x1="8" y1="12" x2="20" y2="12"/><path d="M20 9v6"/><path d="M18 15h4"/></svg>`,

  // Pull-up: person hanging from bar going up
  pullup: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="3" x2="21" y2="3"/><circle cx="12" cy="10" r="2"/><path d="M10 8V4M14 8V4"/><path d="M10 12l-2 8M14 12l2 8"/></svg>`,

  // Flame: core exercises
  flame: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,

  // Running figure (simplified stick)
  run: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="4" r="2"/><path d="M13 6.5L8 10l-3-.5L3 16"/><path d="M9 10l1.5 8"/><path d="M7 19l2-3"/><path d="M10.5 18l2 3"/></svg>`,

  // Activity / EKG heartrate line: for walking / gentle cardio
  walk: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 18 9 6 6 12 2 12"/></svg>`,

  // Bicycle
  bike: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,

  // Waves: swimming
  wave: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,

  // Zap / lightning: power and energy
  lightning: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,

  // Wind: yoga / flexibility
  lotus: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,

  // Leaf: stretching
  stretch: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,

  // Foam roller: ellipse cylinder
  roller: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="14" rx="9" ry="4"/><path d="M3 14V9a9 4 0 0 1 18 0v5"/><line x1="3" y1="9" x2="21" y2="9"/></svg>`,

  // Jump rope: zap (same energy icon)
  rope: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,

  // Arrow right: superman / back extension
  superman: `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
};

const EX_ICON = {
  squat: 'squat', lunge: 'squat', deadlift: 'barbell', glute: 'glute', sidekick: 'squat',
  pushup: 'pushup', shoulder: 'barbell', tricep: 'barbell', diamond: 'pushup', pullup: 'pullup', bicep: 'barbell',
  plank: 'flame', crunch: 'flame', situp: 'flame', russian: 'flame', superman: 'superman',
  walk: 'walk', run: 'run', jumprope: 'lightning', cycling: 'bike', swim: 'wave',
  yoga: 'lotus', stretch: 'stretch', foam: 'roller',
};

function exIcon(id) { return SVG[EX_ICON[id] || 'barbell'] || ''; }

/* ── Category config ── */
const CAT_CLASS = { '下肢':'cat-lower', '上肢':'cat-upper', '核心':'cat-core', '有氧':'cat-cardio', '伸展':'cat-flex' };
const CAT_TAG   = { '下肢':'cat-lower-text', '上肢':'cat-upper-text', '核心':'cat-core-text', '有氧':'cat-cardio-text', '伸展':'cat-flex-text' };

const EXERCISES = [
  { id:'squat',    name:'深蹲',        category:'下肢', unit:'下', ds:3, dr:15, muscles:'股四頭肌、臀大肌、腿後肌',   tips:['雙腳與肩同寬，腳尖略朝外','膝蓋對齊腳尖方向，不內扣','背部全程挺直，核心收緊','蹲至大腿平行地面再起身'] },
  { id:'lunge',    name:'弓箭步',      category:'下肢', unit:'下', ds:3, dr:12, muscles:'股四頭肌、臀大肌、核心',    tips:['前腳踩穩，後腳尖點地','後膝靠近地面但不觸地','上身保持垂直不前傾','左右腳交替各做一次算一下'] },
  { id:'deadlift', name:'硬舉',        category:'下肢', unit:'下', ds:3, dr:10, muscles:'腿後肌、臀大肌、下背、核心', tips:['背部全程打直，絕不駝背','重物貼近身體垂直移動','臀部帶動發力，不用下背','下放時緩慢控制動作'] },
  { id:'glute',    name:'臀橋',        category:'下肢', unit:'下', ds:3, dr:20, muscles:'臀大肌、腿後肌、核心',    tips:['仰臥，雙腳踩地與肩同寬','腳跟發力，臀部向上頂','頂點夾緊臀部停 1 秒','緩慢下放，不完全著地'] },
  { id:'sidekick', name:'側踢腿',      category:'下肢', unit:'下', ds:3, dr:15, muscles:'臀中肌、大腿外側',       tips:['側躺或站立皆可','腳跟向外側踢出','保持骨盆穩定不歪斜','緩慢控制回位'] },
  { id:'pushup',   name:'伏地挺身',    category:'上肢', unit:'下', ds:3, dr:15, muscles:'胸大肌、三頭肌、前三角肌', tips:['手掌略寬於肩，手指朝前','全程保持身體一直線','下降至胸口幾乎貼地','手肘不完全鎖死在頂點'] },
  { id:'shoulder', name:'肩膀推舉',    category:'上肢', unit:'下', ds:3, dr:12, muscles:'三角肌、三頭肌、斜方肌',  tips:['核心收緊，不挺腰代償','啞鈴起始位置在耳朵旁','向上推至手臂幾乎伸直','緩慢控制下放'] },
  { id:'tricep',   name:'三頭下壓',    category:'上肢', unit:'下', ds:3, dr:15, muscles:'肱三頭肌',           tips:['上臂緊貼身體不晃動','只有前臂在動','完全伸直時夾緊三頭','緩慢回位感受張力'] },
  { id:'diamond',  name:'窄距伏地挺身', category:'上肢', unit:'下', ds:3, dr:10, muscles:'肱三頭肌、胸大肌內側',  tips:['雙手成菱形貼近胸骨','手肘向後靠近身體','下降至手肘與胸齊','核心收緊保持直線'] },
  { id:'pullup',   name:'引體向上',    category:'上肢', unit:'下', ds:3, dr:5,  muscles:'背闊肌、二頭肌、菱形肌', tips:['正握（手背朝向自己）','肩胛骨先下壓再往上拉','拉到下巴超過橫桿','緩慢下降充分伸展背部'] },
  { id:'bicep',    name:'二頭彎舉',    category:'上肢', unit:'下', ds:3, dr:12, muscles:'肱二頭肌',           tips:['上臂緊貼身體兩側','完全彎舉至最頂點','緩慢下放，不甩重量','可交替或同時進行'] },
  { id:'plank',    name:'平板支撐',    category:'核心', unit:'秒', ds:3, dr:30, muscles:'核心全部、肩部穩定肌群', tips:['手肘在肩膀正下方','臀部不能翹高或下沉','全身收緊如一塊木板','眼神看地面，頸部中立'] },
  { id:'crunch',   name:'捲腹',        category:'核心', unit:'下', ds:3, dr:20, muscles:'腹直肌上部、腹斜肌',   tips:['不要靠脖子的力量拉起','只把上背離地不是坐起','呼氣時捲腹更有力','緩慢回位，不要甩回去'] },
  { id:'situp',    name:'仰臥起坐',    category:'核心', unit:'下', ds:3, dr:15, muscles:'腹直肌、髂腰肌',      tips:['雙腳可以固定','起身時呼氣','下背保持貼地到中途','不要用手拉頭部'] },
  { id:'russian',  name:'俄羅斯扭轉',  category:'核心', unit:'下', ds:3, dr:20, muscles:'腹斜肌、核心',        tips:['上身後傾約 45 度','雙腳可懸空增加難度','轉動時呼氣','左右各一次算一下'] },
  { id:'superman', name:'超人式',      category:'核心', unit:'下', ds:3, dr:15, muscles:'下背、臀大肌、腿後肌',  tips:['俯臥，手腳同時抬高','頸部保持中立','感受下背收縮後緩慢放下','呼吸規律不要憋氣'] },
  { id:'walk',     name:'散步',        category:'有氧', unit:'分鐘', ds:1, dr:30, muscles:'全身有氧、下肢肌群',  tips:['速度以能正常交談為宜','擺臂自然，步伐輕鬆','可飯後 30 分鐘進行','目標每天 7000-10000 步'] },
  { id:'run',      name:'跑步',        category:'有氧', unit:'分鐘', ds:1, dr:20, muscles:'心肺、全身有氧',      tips:['起步慢跑熱身 5 分鐘','落地在腳掌中部','保持輕鬆呼吸節奏','適當補水'] },
  { id:'jumprope', name:'跳繩',        category:'有氧', unit:'分鐘', ds:3, dr:5,  muscles:'心肺、小腿、協調性',  tips:['落地以前腳掌緩衝','手腕甩繩，手臂不大幅擺動','初學可先練單跳','間歇跳比連續跳更有效'] },
  { id:'cycling',  name:'騎車',        category:'有氧', unit:'分鐘', ds:1, dr:40, muscles:'心肺、股四頭肌、腿後肌', tips:['座椅高度讓腳幾乎伸直','保持踏頻 70-90 rpm','戶外騎車注意安全配備','室內飛輪配音樂更有趣'] },
  { id:'swim',     name:'游泳',        category:'有氧', unit:'分鐘', ds:1, dr:40, muscles:'全身肌群、心肺',      tips:['熱身踩水 5 分鐘','換氣節奏一致','各種泳姿交替減少疲勞','游完做伸展'] },
  { id:'yoga',     name:'瑜伽',        category:'伸展', unit:'分鐘', ds:1, dr:30, muscles:'全身柔韌性、身心放鬆', tips:['動作緩慢，配合呼吸','不要強行超過身體極限','每個姿勢保持 5-10 個呼吸','使用瑜伽墊'] },
  { id:'stretch',  name:'伸展',        category:'伸展', unit:'分鐘', ds:1, dr:15, muscles:'全身肌群柔韌性',      tips:['動靜態伸展都有幫助','感受肌肉拉伸，不要疼痛','每個動作保持 20-30 秒','運動後伸展效果最佳'] },
  { id:'foam',     name:'泡沫滾筒',    category:'伸展', unit:'分鐘', ds:1, dr:10, muscles:'筋膜放鬆、肌肉恢復',   tips:['緩慢滾動，在痛點停留','每個部位 30-60 秒','大腿、小腿、上背都可做','可運動前後使用'] },
];

const CATS = ['全部','下肢','上肢','核心','有氧','伸展'];
const QUOTES = ['今天的努力是明天的進步 ✨','堅持才是最好的天賦 💪','每一下都算數！🔥','動一動，心情好 😊','比昨天好一點點就夠了 🌱','你比你想的更強！⚡','運動是給自己最好的禮物 🎁'];

const db = new FitnessDB();
const state = { page:'home', cat:'全部', selEx:null, calY:new Date().getFullYear(), calM:new Date().getMonth(), range:7, charts:{} };

/* ── Init ─────────────────────────────────────────────────────────────────── */
async function init() {
  await db.init();
  initNav();
  await showPage('home');
  setTimeout(hideSplash, 1200);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(() => {});
}
function hideSplash() {
  document.getElementById('splash').classList.add('hidden');
  document.getElementById('app').style.display = 'flex';
}
function initNav() {
  document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => showPage(b.dataset.page)));
  document.querySelectorAll('.overlay').forEach(m => m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); }));
}
async function showPage(id) {
  state.page = id;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.page === id));
  document.getElementById('page-' + id).classList.add('active');
  const titles = { home:'運動日記', record:'記錄運動', calendar:'日曆', stats:'統計', library:'動作庫' };
  document.getElementById('header-title').textContent = titles[id] || '運動日記';
  if (id === 'home')     await renderHome();
  if (id === 'record')   renderRecord();
  if (id === 'calendar') await renderCalendar();
  if (id === 'stats')    await renderStats();
  if (id === 'library')  renderLibrary();
}

/* ── Home ─────────────────────────────────────────────────────────────────── */
function renderQuickGrid() {
  const QUICK = [
    { id:'squat',  name:'深蹲',     cls:'cat-lower'  },
    { id:'pushup', name:'伏地挺身', cls:'cat-upper'  },
    { id:'plank',  name:'平板支撐', cls:'cat-core'   },
    { id:'walk',   name:'散步',     cls:'cat-cardio' },
  ];
  document.getElementById('quick-grid').innerHTML = QUICK.map(q => `
    <button class="quick-btn" onclick="showPage('record');setTimeout(()=>selectExercise('${q.id}'),80)">
      <div class="quick-icon ${q.cls}">${exIcon(q.id)}</div>
      <span class="quick-name">${q.name}</span>
    </button>`).join('');
}

async function renderHome() {
  renderQuickGrid();
  const [streak, today, weekly] = await Promise.all([db.getStreak(), db.getTodayStats(), db.getWeeklyStats()]);
  const h = new Date().getHours();
  document.getElementById('home-greeting').textContent = h < 12 ? '早安 ☀️' : h < 17 ? '午安 🌤️' : '晚安 🌙';
  document.getElementById('home-date').textContent = new Date().toLocaleDateString('zh-TW', { month:'long', day:'numeric', weekday:'long' });
  document.getElementById('streak-num').textContent = streak;
  document.getElementById('streak-badge').innerHTML = streak >= 7 ? SVG.lightning : streak >= 3 ? SVG.run : SVG.walk;
  document.getElementById('stat-today').textContent = today.count;
  document.getElementById('stat-week').textContent  = weekly.total;
  document.getElementById('stat-streak2').textContent = streak;
  document.getElementById('quote-text').textContent = QUOTES[new Date().getDate() % QUOTES.length];
  renderTodayRecords(today.records);
}
function renderTodayRecords(recs) {
  const el = document.getElementById('today-records');
  if (!recs.length) {
    el.innerHTML = `<div class="today-empty"><div class="today-empty-icon">${SVG.run}</div><div class="today-empty-text">今天還沒有運動記錄</div><div class="today-empty-sub">點下方「記錄」開始吧！</div></div>`;
    return;
  }
  el.innerHTML = recs.map(r => `
    <div class="rec-item">
      <div class="rec-icon ${CAT_CLASS[r.category]||''}">${exIcon(r.exerciseId)}</div>
      <div class="rec-info">
        <div class="rec-name">${r.exerciseName}</div>
        <div class="rec-detail">${r.sets} 組 × ${r.reps} ${r.unit}${r.notes ? '　' + r.notes : ''}</div>
      </div>
      <button class="rec-del" onclick="deleteRec(${r.id})">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>
      </button>
    </div>`).join('');
}
async function deleteRec(id) { await db.deleteRecord(id); toast('已刪除'); await renderHome(); }

/* ── Record ───────────────────────────────────────────────────────────────── */
function renderRecord() { renderCatRow(); renderExGrid(); document.getElementById('log-form').style.display = 'none'; state.selEx = null; }
function renderCatRow() {
  document.getElementById('cat-row').innerHTML = CATS.map(c =>
    `<button class="cat-chip${state.cat===c?' on':''}" onclick="setCat('${c}')">${c}</button>`).join('');
}
function setCat(c) { state.cat = c; renderCatRow(); renderExGrid(); }
function renderExGrid() {
  const list = state.cat === '全部' ? EXERCISES : EXERCISES.filter(e => e.category === state.cat);
  document.getElementById('ex-grid').innerHTML = list.map(ex => `
    <div class="ex-card${state.selEx?.id===ex.id?' sel':''}" onclick="selectExercise('${ex.id}')">
      <button class="ex-tut-btn" onclick="event.stopPropagation();showTutorial('${ex.id}')">▶ 教學</button>
      <div class="ex-icon-box ${CAT_CLASS[ex.category]||''}">${exIcon(ex.id)}</div>
      <div class="ex-name">${ex.name}</div>
      <div class="ex-cat ${CAT_TAG[ex.category]||''}">${ex.category}</div>
    </div>`).join('');
}
function selectExercise(id) {
  state.selEx = EXERCISES.find(e => e.id === id);
  renderExGrid();
  const ex = state.selEx, form = document.getElementById('log-form');
  const iconEl = document.getElementById('form-icon');
  iconEl.className = `log-form-icon ${CAT_CLASS[ex.category]||''}`;
  iconEl.innerHTML = exIcon(ex.id);
  document.getElementById('form-title').textContent = ex.name;
  document.getElementById('form-sets').value = ex.ds;
  document.getElementById('form-reps').value = ex.dr;
  document.getElementById('form-unit').textContent = ex.unit;
  document.getElementById('form-notes').value = '';
  form.style.display = 'block';
  form.scrollIntoView({ behavior:'smooth', block:'nearest' });
}
async function saveRecord() {
  if (!state.selEx) return;
  const ex = state.selEx;
  await db.saveRecord({ exerciseId:ex.id, exerciseName:ex.name, category:ex.category, unit:ex.unit,
    sets: +document.getElementById('form-sets').value || 1,
    reps: +document.getElementById('form-reps').value || 0,
    notes: document.getElementById('form-notes').value.trim(),
    date: db.dateStr(), timestamp: Date.now() });
  toast(`✅ 已記錄 ${ex.name}`);
  document.getElementById('log-form').style.display = 'none';
  state.selEx = null;
  renderExGrid();
}

/* ── Calendar ─────────────────────────────────────────────────────────────── */
async function renderCalendar() {
  const allDates = await db.getAllDatesWithRecords();
  const perDate = {};
  for (const d of allDates) { const r = await db.getRecordsByDate(d); perDate[d] = r.length; }
  const y = state.calY, m = state.calM;
  const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  document.getElementById('cal-title').textContent = `${y}年 ${months[m]}`;
  const first = new Date(y, m, 1).getDay(), days = new Date(y, m+1, 0).getDate(), today = db.dateStr();
  let html = Array(first).fill('<div class="cal-day empty"></div>').join('');
  for (let d = 1; d <= days; d++) {
    const ds = `${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const cnt = perDate[ds]||0, dow = new Date(y,m,d).getDay();
    const cls = ['cal-day', ds===today?'today':'', cnt?'has-record':'', dow===0?'sun':dow===6?'sat':''].filter(Boolean).join(' ');
    const dots = cnt ? `<div class="cal-dots">${Array.from({length:Math.min(cnt,3)}).map((_,i)=>`<div class="cal-dot${i>=2?' more':''}"></div>`).join('')}</div>` : '';
    html += `<div class="${cls}" onclick="showDayDetail('${ds}')"><div class="cal-day-num">${d}</div>${dots}</div>`;
  }
  document.getElementById('cal-days').innerHTML = html;
}
function prevMonth() { if (--state.calM < 0) { state.calM=11; state.calY--; } renderCalendar(); }
function nextMonth() { if (++state.calM > 11) { state.calM=0;  state.calY++; } renderCalendar(); }
async function showDayDetail(ds) {
  const recs = await db.getRecordsByDate(ds);
  const dt = new Date(ds + 'T00:00:00');
  document.getElementById('day-date-title').textContent = dt.toLocaleDateString('zh-TW', { month:'long', day:'numeric', weekday:'long' });
  document.getElementById('day-recs-list').innerHTML = recs.length
    ? recs.map(r => `<div class="day-rec-item"><div class="${CAT_CLASS[r.category]||''}" style="width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;flex-shrink:0;padding:8px">${exIcon(r.exerciseId)}</div><div style="flex:1"><div style="font-size:15px;font-weight:800">${r.exerciseName}</div><div style="font-size:12px;color:var(--text-light);font-weight:600">${r.sets} 組 × ${r.reps} ${r.unit}${r.notes?'　'+r.notes:''}</div></div><button class="day-del-btn" onclick="deleteDayRec(${r.id},'${ds}')">🗑</button></div>`).join('')
    : '<div class="no-data">這天沒有運動記錄 😴</div>';
  openModal('modal-day');
}
async function deleteDayRec(id, ds) { await db.deleteRecord(id); toast('已刪除'); await showDayDetail(ds); renderCalendar(); }

/* ── Stats ────────────────────────────────────────────────────────────────── */
async function renderStats() {
  const [chartData, catStats, ranking] = await Promise.all([db.getChartData(state.range), db.getCategoryStats(state.range), db.getRanking(state.range)]);
  renderWeeklyChart(chartData); renderCatChart(catStats); renderRanking(ranking);
  const latest = await db.getLatestBodyData();
  if (latest) {
    document.getElementById('health-weight').value = latest.weight || '';
    document.getElementById('health-steps').value  = latest.steps  || '';
    document.getElementById('health-heart').value  = latest.heartRate || '';
    document.getElementById('health-sleep').value  = latest.sleep  || '';
  }
}
function renderWeeklyChart(data) {
  const ctx = document.getElementById('chart-weekly').getContext('2d');
  if (state.charts.weekly) state.charts.weekly.destroy();
  state.charts.weekly = new Chart(ctx, {
    type: 'bar',
    data: { labels: data.map(d => { const dt = new Date(d.date+'T00:00:00'); return state.range<=7 ? ['日','一','二','三','四','五','六'][dt.getDay()] : `${dt.getMonth()+1}/${dt.getDate()}`; }),
      datasets: [{ data: data.map(d => d.count), backgroundColor:'rgba(255,77,141,0.7)', borderColor:'#FF4D8D', borderWidth:0, borderRadius:10, hoverBackgroundColor:'#FF4D8D' }] },
    options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ display:false } },
      scales: { y:{ beginAtZero:true, ticks:{ stepSize:1, font:{ family:'Nunito', weight:'700' } }, grid:{ color:'#F0E8F5' } }, x:{ grid:{ display:false }, ticks:{ font:{ family:'Nunito', weight:'700' } } } } }
  });
}
function renderCatChart(catStats) {
  const ctx = document.getElementById('chart-cat').getContext('2d');
  if (state.charts.cat) state.charts.cat.destroy();
  const entries = Object.entries(catStats);
  if (!entries.length) { document.getElementById('chart-cat-wrap').innerHTML = '<div class="no-data">尚無數據</div>'; return; }
  state.charts.cat = new Chart(ctx, {
    type: 'doughnut',
    data: { labels: entries.map(e=>e[0]), datasets:[{ data:entries.map(e=>e[1]), backgroundColor:['#FF4D8D','#7C6EFA','#00C896','#38BDF8','#F59E0B'], borderWidth:3, borderColor:'white' }] },
    options: { responsive:true, maintainAspectRatio:false, plugins:{ legend:{ position:'bottom', labels:{ padding:14, font:{ family:'Nunito', weight:'700', size:12 } } } }, cutout:'62%' }
  });
}
function renderRanking(ranking) {
  document.getElementById('ranking-list').innerHTML = !ranking.length
    ? '<div class="no-data">尚無數據</div>'
    : ranking.map(([name, {count}], i) => {
        const ex = EXERCISES.find(e => e.name === name);
        const icon = ex ? `<div class="${CAT_CLASS[ex.category]||''}" style="width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;padding:5px;flex-shrink:0">${exIcon(ex.id)}</div>` : '';
        return `<div class="rank-item">${icon}<span class="rank-no${i<3?' r'+(i+1):''}">${i+1}</span><span class="rank-name">${name}</span><div class="rank-bar-wrap"><div class="rank-bar" style="width:${(count/ranking[0][1].count*100).toFixed(0)}%"></div></div><span class="rank-cnt">${count}次</span></div>`;
      }).join('');
}
function setRange(days) {
  state.range = days;
  document.querySelectorAll('.range-btn').forEach(b => b.classList.toggle('on', +b.dataset.days === days));
  renderStats();
}
async function saveHealthData() {
  await db.saveBodyData({ weight: parseFloat(document.getElementById('health-weight').value)||null, steps: parseInt(document.getElementById('health-steps').value)||null, heartRate: parseInt(document.getElementById('health-heart').value)||null, sleep: parseFloat(document.getElementById('health-sleep').value)||null });
  toast('✅ 健康數據已儲存');
}

/* ── Library ──────────────────────────────────────────────────────────────── */
function renderLibrary() {
  const f = document.getElementById('lib-filter').value;
  const list = f==='全部' ? EXERCISES : EXERCISES.filter(e => e.category === f);
  document.getElementById('lib-list').innerHTML = list.map(ex => `
    <div class="lib-item" onclick="showTutorial('${ex.id}')">
      <div class="lib-icon-box ${CAT_CLASS[ex.category]||''}">${exIcon(ex.id)}</div>
      <div class="lib-info"><div class="lib-name">${ex.name}</div><div class="lib-muscles">${ex.muscles}</div></div>
      <span class="lib-cat-tag ${CAT_TAG[ex.category]||''}">${ex.category}</span>
      <svg class="lib-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
    </div>`).join('');
}

/* ── Tutorial ─────────────────────────────────────────────────────────────── */
function showTutorial(id) {
  const ex = EXERCISES.find(e => e.id === id);
  const icon = document.getElementById('tut-icon');
  icon.className = `tut-icon-box ${CAT_CLASS[ex.category]||''}`;
  icon.innerHTML = exIcon(ex.id);
  document.getElementById('tut-name').textContent = ex.name;
  document.getElementById('tut-muscles').textContent = '目標肌群：' + ex.muscles;
  document.getElementById('tut-tips').innerHTML = ex.tips.map((t,i) => `<div class="tip-row"><span class="tip-badge">${i+1}</span><span>${t}</span></div>`).join('');
  document.getElementById('btn-yt').href = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + ' 教學 正確姿勢')}`;
  openModal('modal-tutorial');
}

/* ── Weekly Report ────────────────────────────────────────────────────────── */
async function showWeeklyReport() {
  const s = await db.getWeeklyStats();
  const msgs = [[7,'太厲害了！整整一週都有運動，你是真正的健身達人 🏆'],[5,'非常棒！本週運動超過 5 天，保持這個節奏！💪'],[3,'不錯喔！已經運動 3 天以上，繼續加油 ⭐'],[1,'有開始就是勝利！下週再多挑戰一天 🌱'],[0,'本週還沒有運動記錄，現在開始還不晚！🏃']];
  document.getElementById('report-icon').innerHTML = [SVG.walk, SVG.run, SVG.run, SVG.lightning, SVG.barbell][Math.min(s.days,4)];
  document.getElementById('r-days').textContent  = s.days;
  document.getElementById('r-total').textContent = s.total;
  document.getElementById('r-reps').textContent  = s.totalReps;
  document.getElementById('r-top').textContent   = s.topExercise || '-';
  document.getElementById('report-msg').textContent = msgs.find(([n]) => s.days >= n)[1];
  openModal('modal-report');
}

/* ── Modals / Toast ───────────────────────────────────────────────────────── */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
let _tt;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(_tt); _tt = setTimeout(() => el.classList.remove('show'), 2200);
}
async function exportData() {
  const json = await db.exportData();
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([json],{type:'application/json'})), download:`fitness-${db.dateStr()}.json` });
  a.click(); toast('✅ 資料已匯出');
}

window.addEventListener('DOMContentLoaded', init);
