/* ── Phosphor Bold Icons (inline SVG, official paths from phosphoricons.com) ── */
const P = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="1em" height="1em">`;
const SVG = {
  barbell:  P+`<path fill="currentColor" d="M244 116V88a20 20 0 0 0-20-20h-16v-4a20 20 0 0 0-20-20h-24a20 20 0 0 0-20 20v52h-32V64a20 20 0 0 0-20-20H68a20 20 0 0 0-20 20v4H32a20 20 0 0 0-20 20v28a12 12 0 0 0 0 24v28a20 20 0 0 0 20 20h16v4a20 20 0 0 0 20 20h24a20 20 0 0 0 20-20v-52h32v52a20 20 0 0 0 20 20h24a20 20 0 0 0 20-20v-4h16a20 20 0 0 0 20-20v-28a12 12 0 0 0 0-24M36 164V92h12v72Zm52 24H72V68h16Zm96 0h-16V68h16Zm36-24h-12V92h12Z"/></svg>`,
  fire:     P+`<path fill="currentColor" d="M177.62 159.6a52 52 0 0 1-34 34a12.2 12.2 0 0 1-3.6.55a12 12 0 0 1-3.6-23.45a28 28 0 0 0 18.32-18.32a12 12 0 0 1 22.9 7.2ZM220 144a92 92 0 0 1-184 0c0-28.81 11.27-58.18 33.48-87.28a12 12 0 0 1 17.9-1.33l19.69 19.11L127 19.89a12 12 0 0 1 18.94-5.12C168.2 33.25 220 82.85 220 144m-24 0c0-41.71-30.61-78.39-52.52-99.29l-20.21 55.4a12 12 0 0 1-19.63 4.5L80.71 82.36C67 103.38 60 124.06 60 144a68 68 0 0 0 136 0"/></svg>`,
  run:      P+`<path fill="currentColor" d="M152 92a36 36 0 1 0-36-36a36 36 0 0 0 36 36m0-48a12 12 0 1 1-12 12a12 12 0 0 1 12-12m76 93.4a12 12 0 0 1-7 10.91a66 66 0 0 1-21.47 3.78c-14 0-34.25-3.82-59.77-19a177 177 0 0 1-10.27 21C153.12 162.83 188 183.8 188 232a12 12 0 0 1-24 0c0-18.69-6.95-33.06-21.26-43.94c-9.16-7-19.55-11-27.43-13.34c-.81 1-1.64 2-2.5 2.95c-20 22.87-44.82 34.76-72.25 34.76a97 97 0 0 1-9.75-.49a12 12 0 1 1 2.39-23.88c52.3 5.22 77.48-45.92 85.79-67.75c-34.19-17.85-55.25-1.53-55.48-1.31a12 12 0 0 1-15-18.72C50.08 99 88 69.44 142.75 106.62c43.1 29.31 68.1 19.92 68.5 19.76a12 12 0 0 1 16.75 11Z"/></svg>`,
  walk:     P+`<path fill="currentColor" d="M152 84a36 36 0 1 0-36-36a36 36 0 0 0 36 36m0-48a12 12 0 1 1-12 12a12 12 0 0 1 12-12m68 112a12 12 0 0 1-12 12c-37 0-55.27-18.47-70-33.3c-1.71-1.72-3.36-3.4-5-5l-8.63 19.85L159 166.23a12 12 0 0 1 5 9.77v56a12 12 0 0 1-24 0v-49.83l-25.37-18.12L83 236.78a12 12 0 1 1-22-9.57l50.06-115.13q-10.64.75-25 8.4a159.8 159.8 0 0 0-29.83 21.23a12 12 0 0 1-16.43-17.5c2.61-2.45 64.36-59.67 104.09-25.18c3.94 3.42 7.64 7.16 11.22 10.78C168.43 123.28 181 136 208 136a12 12 0 0 1 12 12"/></svg>`,
  bike:     P+`<path fill="currentColor" d="M204 108a51.8 51.8 0 0 0-15.13 2.25L168.89 76H192a4 4 0 0 1 4 4a12 12 0 0 0 24 0a28 28 0 0 0-28-28h-44a12 12 0 0 0-10.37 18l8.14 14h-36.21L94.37 58A12 12 0 0 0 84 52H52a12 12 0 0 0 0 24h25.11l11.07 19L74 112.89a52.17 52.17 0 1 0 18.8 14.92l8.37-10.57L118 146.05A12 12 0 1 0 138.7 134l-15.14-26h36.21l8.39 14.38A52 52 0 1 0 204 108M80 160a28 28 0 1 1-21.71-27.28l-15.7 19.83a12 12 0 0 0 18.82 14.9l15.7-19.83A27.84 27.84 0 0 1 80 160m124 28a28 28 0 0 1-23.11-43.79l12.74 21.84A12 12 0 0 0 214.37 154l-12.75-21.84c.79-.07 1.58-.11 2.38-.11a28 28 0 0 1 0 56Z"/></svg>`,
  waves:    P+`<path fill="currentColor" d="M225.24 174.74a12 12 0 0 1-1.58 16.89c-18.17 15.08-34.6 20.37-49.51 20.37c-19.76 0-36.86-9.29-51.88-17.44c-25.06-13.62-44.86-24.37-74.61.3a12 12 0 1 1-15.32-18.48c42.25-35 75-17.23 101.39-2.92c25.06 13.61 44.86 24.37 74.61-.3a12 12 0 0 1 16.9 1.58m-16.9-57.59c-29.75 24.67-49.55 13.91-74.61.3c-26.35-14.3-59.14-32.11-101.39 2.92a12 12 0 0 0 15.32 18.48c29.75-24.67 49.55-13.92 74.61-.3c15 8.15 32.12 17.44 51.88 17.44c14.91 0 31.34-5.29 49.51-20.36a12 12 0 0 0-15.32-18.48M47.66 82.84c29.75-24.67 49.55-13.92 74.61-.3c15 8.15 32.12 17.44 51.88 17.44c14.91 0 31.34-5.29 49.51-20.36a12 12 0 0 0-15.32-18.48c-29.75 24.67-49.55 13.92-74.61.3c-26.35-14.3-59.14-32.11-101.39 2.93a12 12 0 1 0 15.32 18.47"/></svg>`,
  lightning:P+`<path fill="currentColor" d="M219.71 117.38a12 12 0 0 0-7.25-8.52l-51.18-20.47l10.59-70.61a12 12 0 0 0-20.64-10l-112 120a12 12 0 0 0 4.31 19.33l51.18 20.47l-10.59 70.64a12 12 0 0 0 20.64 10l112-120a12 12 0 0 0 2.94-10.84M113.6 203.55l6.27-41.77a12 12 0 0 0-7.41-12.92l-43.72-17.49l73.66-78.92l-6.27 41.77a12 12 0 0 0 7.41 12.92l43.72 17.49Z"/></svg>`,
  leaf:     P+`<path fill="currentColor" d="M227.42 39.86a12 12 0 0 0-11.28-11.28c-39.6-2.33-74.59 2.34-104 13.87C84 53.48 62.31 70.58 49.39 91.9c-17.62 29.11-17.66 64.45-.45 98.19l-17.43 17.43a12 12 0 0 0 17 17l17.43-17.43c16.74 8.54 33.88 12.85 50.45 12.85a91.3 91.3 0 0 0 47.74-13.3c21.32-12.92 38.42-34.62 49.45-62.75c11.5-29.43 16.17-64.43 13.84-104.03m-75.76 146.22C131.57 198.25 108 199.17 83.94 189l84.54-84.54a12 12 0 1 0-17-17L67 172.06c-10.14-24-9.22-47.63 3-67.72c20.91-34.53 70.54-53.72 134-52.25c1.38 63.44-17.81 113.08-52.34 133.99"/></svg>`,
};

const EX_ICON = {
  squat: 'barbell', lunge: 'barbell', deadlift: 'barbell', glute: 'barbell', sidekick: 'barbell',
  pushup: 'barbell', shoulder: 'barbell', tricep: 'barbell', diamond: 'barbell', pullup: 'barbell', bicep: 'barbell',
  plank: 'fire', crunch: 'fire', situp: 'fire', russian: 'fire', superman: 'fire',
  walk: 'walk', run: 'run', jumprope: 'lightning', cycling: 'bike', swim: 'waves',
  yoga: 'leaf', stretch: 'leaf', foam: 'leaf',
};

function exIcon(id) { return SVG[EX_ICON[id] || 'barbell']; }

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
    el.innerHTML = `<div class="today-empty"><div class="today-empty-icon">${SVG.barbell}</div><div class="today-empty-text">今天還沒有運動記錄</div><div class="today-empty-sub">點下方「記錄」開始吧！</div></div>`;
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
