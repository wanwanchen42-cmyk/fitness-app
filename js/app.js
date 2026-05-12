const EXERCISES = [
  // 下肢
  { id: 'squat',    name: '深蹲',    emoji: '🏋️', category: '下肢', unit: '下', defaultSets: 3, defaultReps: 15, muscles: '股四頭肌、臀大肌、腿後肌', tips: ['雙腳與肩同寬，腳尖略朝外', '膝蓋對齊腳尖方向，不內扣', '背部挺直，核心收緊', '蹲至大腿平行地面再起身'] },
  { id: 'lunge',    name: '弓箭步',  emoji: '🦵', category: '下肢', unit: '下', defaultSets: 3, defaultReps: 12, muscles: '股四頭肌、臀大肌、核心', tips: ['前腳踩穩，後腳尖點地', '後膝靠近地面但不觸地', '上身保持垂直，不前傾', '雙腳交替各做一次算一下'] },
  { id: 'deadlift', name: '硬舉',    emoji: '🏗️', category: '下肢', unit: '下', defaultSets: 3, defaultReps: 10, muscles: '腿後肌、臀大肌、下背、核心', tips: ['背部全程打直，不駝背', '槓/重物貼近身體移動', '臀部帶動發力，不用下背', '下放時緩慢控制動作'] },
  { id: 'glute',    name: '臀橋',    emoji: '🍑', category: '下肢', unit: '下', defaultSets: 3, defaultReps: 20, muscles: '臀大肌、腿後肌、核心', tips: ['仰臥，雙腳踩地與肩同寬', '腳跟發力，臀部向上頂', '頂點時夾緊臀部停 1 秒', '緩慢下放不完全著地'] },
  { id: 'sidekick', name: '側踢腿',  emoji: '🦿', category: '下肢', unit: '下', defaultSets: 3, defaultReps: 15, muscles: '臀中肌、大腿外側', tips: ['側躺或站立皆可', '腳跟向外側踢出', '保持骨盆穩定不歪斜', '緩慢控制回位'] },
  // 上肢推
  { id: 'pushup',   name: '伏地挺身', emoji: '👊', category: '上肢', unit: '下', defaultSets: 3, defaultReps: 15, muscles: '胸大肌、三頭肌、前三角肌', tips: ['手掌略寬於肩，手指朝前', '全程保持身體一直線', '下降至胸口幾乎貼地', '手肘不完全鎖死在頂點'] },
  { id: 'shoulder', name: '肩膀推舉', emoji: '🤸', category: '上肢', unit: '下', defaultSets: 3, defaultReps: 12, muscles: '三角肌、三頭肌、斜方肌', tips: ['核心收緊，不挺腰代償', '啞鈴起始位置在耳朵旁', '向上推至手臂幾乎伸直', '緩慢控制下放'] },
  { id: 'tricep',   name: '三頭下壓', emoji: '💪', category: '上肢', unit: '下', defaultSets: 3, defaultReps: 15, muscles: '肱三頭肌', tips: ['上臂緊貼身體不晃動', '只有前臂在動', '完全伸直時夾緊三頭', '緩慢回位感受張力'] },
  { id: 'diamond',  name: '窄距伏地挺身', emoji: '💎', category: '上肢', unit: '下', defaultSets: 3, defaultReps: 10, muscles: '肱三頭肌、胸大肌內側', tips: ['雙手成菱形貼近胸骨', '手肘向後靠近身體', '下降至手肘與胸齊', '核心收緊保持身體直線'] },
  // 上肢拉
  { id: 'pullup',   name: '引體向上', emoji: '🏆', category: '上肢', unit: '下', defaultSets: 3, defaultReps: 5, muscles: '背闊肌、二頭肌、菱形肌', tips: ['正握（手背朝向自己）', '肩胛骨先下壓再往上拉', '拉到下巴超過橫桿', '緩慢下降充分伸展背部'] },
  { id: 'bicep',    name: '二頭彎舉', emoji: '🦾', category: '上肢', unit: '下', defaultSets: 3, defaultReps: 12, muscles: '肱二頭肌', tips: ['上臂緊貼身體兩側', '完全彎舉至最頂點', '緩慢下放，不甩重量', '可交替或同時進行'] },
  // 核心
  { id: 'plank',    name: '平板支撐', emoji: '⚡', category: '核心', unit: '秒', defaultSets: 3, defaultReps: 30, muscles: '核心全部、肩部穩定肌群', tips: ['手肘在肩膀正下方', '臀部不能翹高或下沉', '全身收緊如一塊木板', '眼神看地面，頸部中立'] },
  { id: 'crunch',   name: '捲腹',    emoji: '🌀', category: '核心', unit: '下', defaultSets: 3, defaultReps: 20, muscles: '腹直肌上部、腹斜肌', tips: ['不要靠脖子的力量拉起來', '只把上背離地，不是坐起', '呼氣時捲腹，更有力', '緩慢回位，不要甩回去'] },
  { id: 'situp',    name: '仰臥起坐', emoji: '🛌', category: '核心', unit: '下', defaultSets: 3, defaultReps: 15, muscles: '腹直肌、髂腰肌', tips: ['雙腳可以固定', '起身時呼氣', '下背保持貼地到中途', '不要用手拉頭部'] },
  { id: 'russian',  name: '俄羅斯扭轉', emoji: '🔄', category: '核心', unit: '下', defaultSets: 3, defaultReps: 20, muscles: '腹斜肌、核心', tips: ['上身後傾約 45 度', '雙腳可懸空增加難度', '轉動時呼氣', '左右各一次算一下'] },
  { id: 'superman', name: '超人式',  emoji: '🦸', category: '核心', unit: '下', defaultSets: 3, defaultReps: 15, muscles: '下背、臀大肌、腿後肌', tips: ['俯臥，手腳同時抬高', '頸部保持中立，不要抬太高', '感受下背收縮後緩慢放下', '呼吸規律不要憋氣'] },
  // 有氧
  { id: 'walk',     name: '散步',    emoji: '🚶', category: '有氧', unit: '分鐘', defaultSets: 1, defaultReps: 30, muscles: '全身有氧、下肢肌群', tips: ['速度以能正常交談為宜', '擺臂自然，步伐輕鬆', '可飯後 30 分鐘進行', '目標每天 7000-10000 步'] },
  { id: 'run',      name: '跑步',    emoji: '🏃', category: '有氧', unit: '分鐘', defaultSets: 1, defaultReps: 20, muscles: '心肺、全身有氧', tips: ['起步慢跑熱身 5 分鐘', '落地在腳掌中部，不要腳跟先著地', '保持輕鬆呼吸節奏', '適當補水'] },
  { id: 'jumprope', name: '跳繩',    emoji: '⏭️', category: '有氧', unit: '分鐘', defaultSets: 3, defaultReps: 5,  muscles: '心肺、小腿、協調性', tips: ['落地以前腳掌著地，輕柔緩衝', '手腕甩繩，手臂不要大幅擺動', '初學可先練單跳', '間歇跳比連續跳更有效'] },
  { id: 'cycling',  name: '騎車',    emoji: '🚴', category: '有氧', unit: '分鐘', defaultSets: 1, defaultReps: 40, muscles: '心肺、股四頭肌、腿後肌', tips: ['座椅高度讓腳幾乎伸直', '保持踏頻 70-90 rpm', '戶外騎車注意安全配備', '室內飛輪可配合音樂增加趣味'] },
  { id: 'swim',     name: '游泳',    emoji: '🏊', category: '有氧', unit: '分鐘', defaultSets: 1, defaultReps: 40, muscles: '全身肌群、心肺', tips: ['熱身踩水 5 分鐘', '換氣節奏一致，不要憋太久', '各種泳姿交替減少疲勞', '游完做伸展'] },
  // 伸展
  { id: 'yoga',     name: '瑜伽',    emoji: '🧘', category: '伸展', unit: '分鐘', defaultSets: 1, defaultReps: 30, muscles: '全身柔韌性、身心放鬆', tips: ['動作緩慢，配合呼吸', '不要強行超過身體極限', '每個姿勢保持 5-10 個呼吸', '在硬木地板上使用瑜伽墊'] },
  { id: 'stretch',  name: '伸展',    emoji: '🤸', category: '伸展', unit: '分鐘', defaultSets: 1, defaultReps: 15, muscles: '全身肌群柔韌性', tips: ['動靜態伸展都有幫助', '感受肌肉拉伸，不要疼痛', '每個動作保持 20-30 秒', '運動後伸展效果最佳'] },
  { id: 'foam',     name: '泡沫滾筒', emoji: '🥐', category: '伸展', unit: '分鐘', defaultSets: 1, defaultReps: 10, muscles: '筋膜放鬆、肌肉恢復', tips: ['緩慢滾動，在痛點停留', '每個部位 30-60 秒', '大腿、小腿、上背都可做', '可運動前後使用'] },
];

const CAT_ORDER = ['全部', '下肢', '上肢', '核心', '有氧', '伸展'];
const QUOTES = [
  '今天的努力是明天的進步 ✨', '堅持才是最好的天賦 💪',
  '每一下都算數！🔥', '動一動，心情好 😊',
  '比昨天好一點點就夠了 🌱', '你比你想的更強！⚡',
];

const db = new FitnessDB();
let state = {
  page: 'home',
  catFilter: '全部',
  selectedExercise: null,
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth(),
  statsRange: 7,
  charts: { weekly: null, cat: null },
};

// ── Init ─────────────────────────────────────────────────────────────────────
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

// ── Navigation ────────────────────────────────────────────────────────────────
function initNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
  });
}

async function showPage(pageId) {
  state.page = pageId;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + pageId).classList.add('active');
  document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
  const titles = { home: '💪 運動日記', record: '➕ 記錄運動', calendar: '📅 日曆', stats: '📊 統計', library: '📚 動作庫' };
  document.getElementById('header-title').textContent = titles[pageId] || '運動日記';
  if (pageId === 'home') await renderHome();
  if (pageId === 'record') renderRecord();
  if (pageId === 'calendar') await renderCalendar();
  if (pageId === 'stats') await renderStats();
  if (pageId === 'library') renderLibrary();
}

// ── Home ─────────────────────────────────────────────────────────────────────
async function renderHome() {
  const [streak, todayStats] = await Promise.all([db.getStreak(), db.getTodayStats()]);
  const weeklyStats = await db.getWeeklyStats();
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? '早安 ☀️' : hour < 17 ? '午安 🌤️' : '晚安 🌙';
  const dateStr = now.toLocaleDateString('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' });

  document.getElementById('home-greeting').textContent = greeting;
  document.getElementById('home-date').textContent = dateStr;
  document.getElementById('stat-streak').textContent = streak;
  document.getElementById('stat-today').textContent = todayStats.count;
  document.getElementById('stat-week').textContent = weeklyStats.total;

  // streak banner
  document.getElementById('streak-num').textContent = streak;
  document.getElementById('streak-flame').textContent = streak >= 7 ? '🔥' : streak >= 3 ? '⭐' : '🌱';

  // today records
  const container = document.getElementById('today-records');
  if (todayStats.records.length === 0) {
    container.innerHTML = `<div class="today-empty"><div class="empty-icon">🏃</div><div>今天還沒有運動記錄</div><div style="font-size:12px;margin-top:4px">點下方「記錄」開始吧！</div></div>`;
  } else {
    container.innerHTML = todayStats.records.map(r => `
      <div class="today-record">
        <span class="rec-emoji">${r.emoji}</span>
        <div class="rec-info">
          <div class="rec-name">${r.exerciseName}</div>
          <div class="rec-detail">${r.sets} 組 × ${r.reps} ${r.unit}${r.notes ? '　' + r.notes : ''}</div>
        </div>
        <button class="rec-del" onclick="deleteRecord(${r.id})">🗑️</button>
      </div>
    `).join('');
  }

  // motivational quote
  document.getElementById('quote-text').textContent = QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

async function deleteRecord(id) {
  await db.deleteRecord(id);
  toast('已刪除 🗑️');
  await renderHome();
}

// ── Record ────────────────────────────────────────────────────────────────────
function renderRecord() {
  renderCatTabs();
  renderExerciseGrid();
  document.getElementById('log-form').style.display = 'none';
  state.selectedExercise = null;
}

function renderCatTabs() {
  const container = document.getElementById('cat-tabs');
  container.innerHTML = CAT_ORDER.map(cat => `
    <button class="cat-tab ${state.catFilter === cat ? 'active' : ''}" onclick="setCatFilter('${cat}')">${cat}</button>
  `).join('');
}

function setCatFilter(cat) {
  state.catFilter = cat;
  renderCatTabs();
  renderExerciseGrid();
}

function renderExerciseGrid() {
  const filtered = state.catFilter === '全部' ? EXERCISES : EXERCISES.filter(e => e.category === state.catFilter);
  document.getElementById('exercise-grid').innerHTML = filtered.map(ex => `
    <div class="exercise-card ${state.selectedExercise?.id === ex.id ? 'selected' : ''}" onclick="selectExercise('${ex.id}')">
      <div class="ex-emoji">${ex.emoji}</div>
      <div class="ex-name">${ex.name}</div>
      <div class="ex-muscle">${ex.muscles.split('、')[0]}</div>
      <button class="ex-tutorial-btn" onclick="event.stopPropagation();showTutorial('${ex.id}')">▶ 教學影片</button>
    </div>
  `).join('');
}

function selectExercise(id) {
  state.selectedExercise = EXERCISES.find(e => e.id === id);
  renderExerciseGrid();
  const form = document.getElementById('log-form');
  const ex = state.selectedExercise;
  document.getElementById('form-emoji').textContent = ex.emoji;
  document.getElementById('form-name').textContent = ex.name;
  document.getElementById('form-sets').value = ex.defaultSets;
  document.getElementById('form-reps').value = ex.defaultReps;
  document.getElementById('form-unit').textContent = ex.unit;
  document.getElementById('form-notes').value = '';
  form.style.display = 'block';
  form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function saveRecord() {
  const ex = state.selectedExercise;
  if (!ex) return;
  const sets = parseInt(document.getElementById('form-sets').value) || 1;
  const reps = parseInt(document.getElementById('form-reps').value) || 0;
  const notes = document.getElementById('form-notes').value.trim();
  await db.saveRecord({
    exerciseId: ex.id, exerciseName: ex.name, emoji: ex.emoji, category: ex.category, unit: ex.unit,
    sets, reps, notes, date: db.dateStr(), timestamp: Date.now(),
  });
  toast(`✅ 已記錄 ${ex.name} ${sets}×${reps}${ex.unit}`);
  document.getElementById('log-form').style.display = 'none';
  state.selectedExercise = null;
  renderExerciseGrid();
}

// ── Calendar ──────────────────────────────────────────────────────────────────
async function renderCalendar() {
  const datesWithRecords = await db.getAllDatesWithRecords();
  const dateSet = new Set(datesWithRecords);
  const countMap = {};
  for (const d of datesWithRecords) countMap[d] = (countMap[d] || 0) + 1;
  const recordsPerDate = {};
  for (const d of datesWithRecords) {
    const records = await db.getRecordsByDate(d);
    recordsPerDate[d] = records.length;
  }

  const y = state.calYear, m = state.calMonth;
  const monthNames = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  document.getElementById('cal-month-title').textContent = `${y}年 ${monthNames[m]}`;

  const firstDay = new Date(y, m, 1).getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const today = db.dateStr();

  let html = '';
  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day empty"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const cnt = recordsPerDate[dateStr] || 0;
    const dow = new Date(y, m, d).getDay();
    const cls = [
      'cal-day',
      dateStr === today ? 'today' : '',
      cnt > 0 ? 'has-record' : '',
      dow === 0 ? 'sun' : dow === 6 ? 'sat' : '',
    ].filter(Boolean).join(' ');
    const dots = cnt > 0 ? `<div class="cal-day-dots">${Array.from({length: Math.min(cnt, 3)}).map(() => `<div class="cal-dot${cnt >= 3 ? ' many' : ''}"></div>`).join('')}</div>` : '';
    html += `<div class="${cls}" onclick="showDayDetail('${dateStr}')"><div class="cal-day-num">${d}</div>${dots}</div>`;
  }
  document.getElementById('cal-days').innerHTML = html;
}

function prevMonth() {
  state.calMonth--;
  if (state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
  renderCalendar();
}
function nextMonth() {
  state.calMonth++;
  if (state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
  renderCalendar();
}

async function showDayDetail(dateStr) {
  const records = await db.getRecordsByDate(dateStr);
  const modal = document.getElementById('modal-day');
  const d = new Date(dateStr + 'T00:00:00');
  document.getElementById('day-detail-date').textContent = d.toLocaleDateString('zh-TW', { month: 'long', day: 'numeric', weekday: 'long' });
  if (records.length === 0) {
    document.getElementById('day-records-list').innerHTML = `<div class="today-empty"><div class="empty-icon">😴</div><div>這天沒有運動記錄</div></div>`;
  } else {
    document.getElementById('day-records-list').innerHTML = records.map(r => `
      <div class="day-record-item">
        <span style="font-size:28px">${r.emoji}</span>
        <div style="flex:1"><div style="font-weight:700">${r.exerciseName}</div><div style="font-size:12px;color:var(--text-light)">${r.sets} 組 × ${r.reps} ${r.unit}${r.notes ? '　' + r.notes : ''}</div></div>
        <button class="day-record-del" onclick="deleteDayRecord(${r.id},'${dateStr}')">🗑️</button>
      </div>
    `).join('');
  }
  openModal('modal-day');
}

async function deleteDayRecord(id, dateStr) {
  await db.deleteRecord(id);
  toast('已刪除 🗑️');
  await showDayDetail(dateStr);
  await renderCalendar();
}

// ── Stats ─────────────────────────────────────────────────────────────────────
async function renderStats() {
  const range = state.statsRange;
  const [chartData, catStats, ranking] = await Promise.all([
    db.getChartData(range), db.getCategoryStats(range), db.getRanking(range)
  ]);
  renderWeeklyChart(chartData);
  renderCatChart(catStats);
  renderRanking(ranking);
  await renderHealthSection();
}

function renderWeeklyChart(data) {
  const ctx = document.getElementById('chart-weekly').getContext('2d');
  if (state.charts.weekly) state.charts.weekly.destroy();
  const labels = data.map(d => {
    const dt = new Date(d.date + 'T00:00:00');
    return state.statsRange <= 7 ? ['日','一','二','三','四','五','六'][dt.getDay()] : `${dt.getMonth()+1}/${dt.getDate()}`;
  });
  state.charts.weekly = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: '運動次數',
        data: data.map(d => d.count),
        backgroundColor: 'rgba(255,107,157,0.7)',
        borderColor: '#FF6B9D',
        borderWidth: 2,
        borderRadius: 8,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: '#FFE4EE' } },
        x: { grid: { display: false } }
      }
    }
  });
}

function renderCatChart(catStats) {
  const ctx = document.getElementById('chart-cat').getContext('2d');
  if (state.charts.cat) state.charts.cat.destroy();
  const entries = Object.entries(catStats);
  if (!entries.length) { document.getElementById('chart-cat-wrap').innerHTML = '<div style="text-align:center;color:var(--text-light);padding:40px">尚無數據</div>'; return; }
  const colors = ['#FF6B9D','#4ECDC4','#FFD93D','#B8B5FF','#68D391','#FF8E6B'];
  state.charts.cat = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: entries.map(e => e[0]),
      datasets: [{ data: entries.map(e => e[1]), backgroundColor: colors, borderWidth: 2, borderColor: 'white' }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { padding: 12, font: { size: 12 } } } },
      cutout: '60%',
    }
  });
}

function renderRanking(ranking) {
  if (!ranking.length) { document.getElementById('ranking-list').innerHTML = '<div style="text-align:center;color:var(--text-light);padding:20px">尚無數據</div>'; return; }
  const max = ranking[0][1].count;
  document.getElementById('ranking-list').innerHTML = ranking.map(([name, { count, emoji }], i) => `
    <div class="ranking-item">
      <span class="ranking-num ${i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : ''}">${i + 1}</span>
      <span class="ranking-emoji">${emoji}</span>
      <span class="ranking-name">${name}</span>
      <div class="ranking-bar-wrap"><div class="ranking-bar" style="width:${(count/max*100).toFixed(0)}%"></div></div>
      <span class="ranking-count">${count} 次</span>
    </div>
  `).join('');
}

function setStatsRange(days) {
  state.statsRange = days;
  document.querySelectorAll('.range-tab').forEach(t => t.classList.toggle('active', +t.dataset.days === days));
  renderStats();
}

async function renderHealthSection() {
  const latest = await db.getLatestBodyData();
  if (latest) {
    document.getElementById('health-weight').value = latest.weight || '';
    document.getElementById('health-steps').value = latest.steps || '';
    document.getElementById('health-heart').value = latest.heartRate || '';
    document.getElementById('health-sleep').value = latest.sleep || '';
  }
}

async function saveHealthData() {
  const data = {
    weight: parseFloat(document.getElementById('health-weight').value) || null,
    steps: parseInt(document.getElementById('health-steps').value) || null,
    heartRate: parseInt(document.getElementById('health-heart').value) || null,
    sleep: parseFloat(document.getElementById('health-sleep').value) || null,
  };
  await db.saveBodyData(data);
  toast('✅ 健康數據已儲存');
}

// ── Library ───────────────────────────────────────────────────────────────────
function renderLibrary() {
  const catFilter = document.getElementById('lib-cat-filter').value;
  const filtered = catFilter === '全部' ? EXERCISES : EXERCISES.filter(e => e.category === catFilter);
  document.getElementById('library-list').innerHTML = filtered.map(ex => `
    <div class="library-card" onclick="showTutorial('${ex.id}')">
      <span class="library-emoji">${ex.emoji}</span>
      <div class="library-info">
        <div class="library-name">${ex.name}</div>
        <div class="library-muscles">${ex.muscles}</div>
      </div>
      <span class="library-category">${ex.category}</span>
      <span class="library-arrow">›</span>
    </div>
  `).join('');
}

// ── Tutorial Modal ────────────────────────────────────────────────────────────
function showTutorial(id) {
  const ex = EXERCISES.find(e => e.id === id);
  if (!ex) return;
  document.getElementById('tutorial-emoji').textContent = ex.emoji;
  document.getElementById('tutorial-name').textContent = ex.name;
  document.getElementById('tutorial-muscles').textContent = '目標肌群：' + ex.muscles;
  document.getElementById('tutorial-tips').innerHTML = ex.tips.map((t, i) => `
    <div class="tip-item"><span class="tip-num">${i+1}</span><span>${t}</span></div>
  `).join('');
  const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(ex.name + ' 教學 正確姿勢')}`;
  document.getElementById('btn-youtube').href = ytUrl;
  openModal('modal-tutorial');
}

// ── Weekly Report ─────────────────────────────────────────────────────────────
async function showWeeklyReport() {
  const stats = await db.getWeeklyStats();
  const msgs = [
    [7, '太厲害了！！整整一週都有運動，你是真正的健身達人 🏆'],
    [5, '非常棒！本週運動超過 5 天，保持這個節奏！💪'],
    [3, '不錯喔！已經運動 3 天以上，繼續加油 ⭐'],
    [1, '有開始就是勝利！下週再多挑戰一天 🌱'],
    [0, '本週還沒有運動記錄，現在開始還不晚！🏃'],
  ];
  const msg = msgs.find(([n]) => stats.days >= n)[1];
  const emojis = ['😴', '💪', '⭐', '🔥', '🏆'];
  document.getElementById('report-emoji').textContent = emojis[Math.min(stats.days, 4)];
  document.getElementById('report-days').textContent = stats.days;
  document.getElementById('report-total').textContent = stats.total;
  document.getElementById('report-reps').textContent = stats.totalReps;
  document.getElementById('report-top').textContent = stats.topExercise || '-';
  document.getElementById('report-message').textContent = msg;
  openModal('modal-weekly-report');
}

// ── Modal helpers ─────────────────────────────────────────────────────────────
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
  });
});

// ── Toast ─────────────────────────────────────────────────────────────────────
let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

// ── Export ────────────────────────────────────────────────────────────────────
async function exportData() {
  const json = await db.exportData();
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = `fitness-${db.dateStr()}.json`;
  a.click(); URL.revokeObjectURL(url);
  toast('✅ 資料已匯出');
}

window.addEventListener('DOMContentLoaded', init);
