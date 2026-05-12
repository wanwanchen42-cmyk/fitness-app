class FitnessDB {
  constructor() { this.db = null; }

  async init() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open('FitnessAppDB', 2);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('records')) {
          const s = db.createObjectStore('records', { keyPath: 'id', autoIncrement: true });
          s.createIndex('date', 'date');
          s.createIndex('exerciseId', 'exerciseId');
        }
        if (!db.objectStoreNames.contains('bodyData')) {
          const s = db.createObjectStore('bodyData', { keyPath: 'id', autoIncrement: true });
          s.createIndex('date', 'date', { unique: true });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      };
      req.onsuccess = e => { this.db = e.target.result; resolve(); };
      req.onerror = () => reject(req.error);
    });
  }

  dateStr(d = new Date()) { return d.toLocaleDateString('sv-SE'); }

  _write(store, data) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readwrite');
      const req = tx.objectStore(store).put(data);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  _getByIndex(store, idx, val) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).index(idx).getAll(val);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  _getAll(store) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  _getRange(store, idx, start, end) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, 'readonly');
      const req = tx.objectStore(store).index(idx).getAll(IDBKeyRange.bound(start, end));
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  saveRecord(r) { return this._write('records', r); }
  getRecordsByDate(d) { return this._getByIndex('records', 'date', d); }
  getRecordsByRange(s, e) { return this._getRange('records', 'date', s, e); }

  deleteRecord(id) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('records', 'readwrite');
      const req = tx.objectStore('records').delete(id);
      req.onsuccess = resolve;
      req.onerror = () => reject(req.error);
    });
  }

  async getAllDatesWithRecords() {
    const all = await this._getAll('records');
    return [...new Set(all.map(r => r.date))];
  }

  async getStreak() {
    const dates = await this.getAllDatesWithRecords();
    if (!dates.length) return 0;
    const sorted = [...dates].sort().reverse();
    const today = this.dateStr();
    const yesterday = this.dateStr(new Date(Date.now() - 86400000));
    if (sorted[0] !== today && sorted[0] !== yesterday) return 0;
    let streak = 0;
    let check = new Date(sorted[0] + 'T00:00:00');
    for (const d of sorted) {
      if (d === this.dateStr(check)) { streak++; check = new Date(check.getTime() - 86400000); }
      else break;
    }
    return streak;
  }

  async getTodayStats() {
    const records = await this.getRecordsByDate(this.dateStr());
    return {
      count: records.length,
      totalReps: records.reduce((s, r) => s + (r.sets || 1) * (r.reps || 0), 0),
      records
    };
  }

  async getWeeklyStats() {
    const end = this.dateStr();
    const start = this.dateStr(new Date(Date.now() - 6 * 86400000));
    const records = await this.getRecordsByRange(start, end);
    const days = new Set(records.map(r => r.date)).size;
    const totalReps = records.reduce((s, r) => s + (r.sets || 1) * (r.reps || 0), 0);
    const byEx = {};
    records.forEach(r => { byEx[r.exerciseName] = (byEx[r.exerciseName] || 0) + 1; });
    const top = Object.entries(byEx).sort((a, b) => b[1] - a[1])[0];
    return { total: records.length, days, totalReps, topExercise: top?.[0], records };
  }

  async getChartData(days = 7) {
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = this.dateStr(new Date(Date.now() - i * 86400000));
      const records = await this.getRecordsByDate(date);
      result.push({ date, count: records.length, reps: records.reduce((s, r) => s + (r.sets || 1) * (r.reps || 0), 0) });
    }
    return result;
  }

  async getCategoryStats(days = 30) {
    const end = this.dateStr();
    const start = this.dateStr(new Date(Date.now() - (days - 1) * 86400000));
    const records = await this.getRecordsByRange(start, end);
    const byCat = {};
    records.forEach(r => { byCat[r.category || '其他'] = (byCat[r.category || '其他'] || 0) + 1; });
    return byCat;
  }

  async getRanking(days = 30) {
    const end = this.dateStr();
    const start = this.dateStr(new Date(Date.now() - (days - 1) * 86400000));
    const records = await this.getRecordsByRange(start, end);
    const m = {};
    records.forEach(r => {
      if (!m[r.exerciseName]) m[r.exerciseName] = { count: 0, emoji: r.emoji || '💪' };
      m[r.exerciseName].count++;
    });
    return Object.entries(m).sort((a, b) => b[1].count - a[1].count).slice(0, 8);
  }

  async saveBodyData(data) {
    const today = this.dateStr();
    const existing = await this._getByIndex('bodyData', 'date', today);
    const merged = { ...(existing[0] || {}), ...data, date: today };
    if (!merged.id) delete merged.id;
    return this._write('bodyData', merged);
  }

  async getBodyDataRange(days = 30) {
    const result = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = this.dateStr(new Date(Date.now() - i * 86400000));
      const rows = await this._getByIndex('bodyData', 'date', date);
      result.push({ date, ...(rows[0] || {}) });
    }
    return result;
  }

  async getLatestBodyData() {
    const all = await this._getAll('bodyData');
    return all.sort((a, b) => b.date.localeCompare(a.date))[0] || null;
  }

  async exportData() {
    const records = await this._getAll('records');
    const bodyData = await this._getAll('bodyData');
    return JSON.stringify({ records, bodyData, exportedAt: new Date().toISOString() }, null, 2);
  }

  async clearAll() {
    for (const s of ['records', 'bodyData', 'settings']) {
      await new Promise((res, rej) => {
        const tx = this.db.transaction(s, 'readwrite');
        const req = tx.objectStore(s).clear();
        req.onsuccess = res; req.onerror = () => rej(req.error);
      });
    }
  }
}
