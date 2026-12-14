// الحالة والتخزين المحلي، والتكرار المتباعد (SM-2 مبسّط)، والإحصاءات، والنسخ الاحتياطي.
const KEY = 'lisan.v1';
const DAY = 86400000;

const fresh = () => ({
  v: 1,
  profile: null, // {name, createdAt, startLevel, placement}
  settings: { ui: 'ar', theme: 'system', rate: 0.9, voice: '', translit: true, goalMin: 15, newPerDay: 10, showTr: true },
  lessons: {}, // id -> {done, best, last, attempts, at}
  last: null, // {id, at}
  cards: {}, // wordId -> {due, ivl, ease, reps, lapses, added, seen}
  mydict: [], // معرفات الكلمات المفضلة
  custom: [], // كلمات المستخدم {id, fr, ar, note, ipa}
  days: {}, // 'YYYY-MM-DD' -> {sec, ans, ok, lessons, reviews, newCards}
  skills: {}, // kind -> {n, ok}
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    return migrate(JSON.parse(raw));
  } catch { return fresh(); }
}
function migrate(s) {
  const f = fresh();
  return { ...f, ...s, settings: { ...f.settings, ...(s.settings || {}) } };
}
let saveTimer;
export function save(now = false) {
  clearTimeout(saveTimer);
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('save failed', e); } };
  if (now) write(); else saveTimer = setTimeout(write, 250);
}
export const get = () => state;
export function update(fn) { fn(state); save(); listeners.forEach((l) => l(state)); }
export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

// ——— الأيام ———
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function day(k = dayKey()) {
  if (!state.days[k]) state.days[k] = { sec: 0, ans: 0, ok: 0, lessons: 0, reviews: 0, newCards: 0 };
  return state.days[k];
}

// ——— الوقت الفعلي للدراسة: يُحتسب فقط حين تكون الصفحة ظاهرة وفيها تفاعل حديث ———
let lastInput = Date.now();
export function startActivityClock() {
  const bump = () => { lastInput = Date.now(); };
  ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach((e) => addEventListener(e, bump, { passive: true, capture: true }));
  setInterval(() => {
    if (document.visibilityState !== 'visible' || !state.profile) return;
    if (Date.now() - lastInput > 90000) return;
    day().sec += 10;
    save();
  }, 10000);
  addEventListener('pagehide', () => save(true));
}

// ——— الإجابات ومهارات القوة والضعف ———
export function recordAnswer(kind, ok) {
  update((s) => {
    const d = day(); d.ans++; if (ok) d.ok++;
    const k = s.skills[kind] || (s.skills[kind] = { n: 0, ok: 0, recent: [] });
    k.n++; if (ok) k.ok++;
    k.recent = [...(k.recent || []), ok ? 1 : 0].slice(-30);
  });
}

// ——— الدروس ———
export function completeLesson(id, score) {
  update((s) => {
    const l = s.lessons[id] || (s.lessons[id] = { attempts: 0, best: 0 });
    const first = !l.done;
    l.done = true; l.attempts++; l.best = Math.max(l.best || 0, score); l.last = score; l.at = Date.now();
    if (first) day().lessons++;
  });
}
export function touchLesson(id) { update((s) => { s.last = { id, at: Date.now() }; }); }
export const isDone = (id) => !!state.lessons[id]?.done;

// ——— التكرار المتباعد ———
export function addCards(ids) {
  update((s) => {
    for (const id of ids) if (!s.cards[id]) s.cards[id] = { due: Date.now(), ivl: 0, ease: 2.5, reps: 0, lapses: 0, added: Date.now(), seen: false };
  });
}
export const hasCard = (id) => !!state.cards[id];
export function removeCard(id) { update((s) => { delete s.cards[id]; }); }

// معاينة الفاصل الزمني لكل تقييم (بالأيام)
export function previewIvl(c, g) {
  if (g === 0) return 10 / 1440;
  if (c.reps === 0) return [0, 1, 1, 3][g];
  if (c.reps === 1) return [0, 2, 3, 6][g];
  return Math.max(1, Math.round(c.ivl * [0, 1.2, c.ease, c.ease * 1.3][g]));
}
export function grade(id, g) {
  update((s) => {
    const c = s.cards[id] || (s.cards[id] = { due: Date.now(), ivl: 0, ease: 2.5, reps: 0, lapses: 0, added: Date.now() });
    const wasNew = !c.seen;
    c.seen = true;
    const ivl = previewIvl(c, g);
    if (g === 0) { c.lapses++; c.reps = 0; c.ease = Math.max(1.3, c.ease - 0.2); c.ivl = 0; }
    else { c.ivl = ivl; c.reps++; c.ease = Math.max(1.3, c.ease + [0, -0.15, 0, 0.15][g]); }
    c.due = Date.now() + ivl * DAY;
    const d = day(); d.reviews++; if (wasNew) d.newCards++;
  });
}
// إجابات التمارين تغذّي البطاقات: الخطأ يعيدها، والصواب يقدّمها فقط إن كانت مستحقة.
export function feedCard(id, ok) {
  if (!id) return;
  const c = state.cards[id];
  if (!ok) { if (c) grade(id, 0); else addCards([id]); return; }
  if (c && c.seen && c.due <= Date.now()) grade(id, 2);
}
export function dueList(now = Date.now()) {
  return Object.entries(state.cards).filter(([, c]) => c.seen && c.due <= now).sort((a, b) => a[1].due - b[1].due).map(([id]) => id);
}
export function newList() {
  const left = Math.max(0, state.settings.newPerDay - (state.days[dayKey()]?.newCards || 0));
  return Object.entries(state.cards).filter(([, c]) => !c.seen).sort((a, b) => a[1].added - b[1].added).slice(0, left).map(([id]) => id);
}
export const newTotal = () => Object.values(state.cards).filter((c) => !c.seen).length;
// المرحلة: 0 جديدة، 1 قيد التعلم، 2 مألوفة، 3 راسخة، 4 متقنة
export function stage(c) {
  if (!c || !c.seen) return 0;
  if (c.ivl < 1) return 1;
  if (c.ivl < 7) return 2;
  if (c.ivl < 21) return 3;
  return 4;
}
export const learnedCount = () => Object.values(state.cards).filter((c) => c.seen && c.ivl >= 1).length;

// ——— الإحصاءات ———
export function range(days) {
  const out = { sec: 0, ans: 0, ok: 0, lessons: 0, reviews: 0, days: [] };
  for (let i = days - 1; i >= 0; i--) {
    const k = dayKey(new Date(Date.now() - i * DAY));
    const d = state.days[k] || { sec: 0, ans: 0, ok: 0, lessons: 0, reviews: 0 };
    out.sec += d.sec; out.ans += d.ans; out.ok += d.ok; out.lessons += d.lessons; out.reviews += d.reviews;
    out.days.push({ k, ...d });
  }
  return out;
}
export function streak() {
  let n = 0;
  for (let i = 0; i < 400; i++) {
    const d = state.days[dayKey(new Date(Date.now() - i * DAY))];
    const active = d && (d.sec >= 60 || d.ans > 0);
    if (active) n++; else if (i > 0) break;
  }
  return n;
}

// ——— القاموس الشخصي ———
export function toggleStar(id) { update((s) => { const i = s.mydict.indexOf(id); if (i >= 0) s.mydict.splice(i, 1); else s.mydict.push(id); }); }
export function addCustom(w) {
  const id = 'my-' + Date.now().toString(36);
  update((s) => { s.custom.push({ id, ...w }); s.mydict.push(id); });
  addCards([id]);
  return id;
}
export function removeCustom(id) { update((s) => { s.custom = s.custom.filter((w) => w.id !== id); s.mydict = s.mydict.filter((x) => x !== id); delete s.cards[id]; }); }

// ——— النسخ الاحتياطي ———
export function exportData() {
  return JSON.stringify({ app: 'lisan', exportedAt: new Date().toISOString(), data: state }, null, 1);
}
export function importData(text) {
  const obj = JSON.parse(text);
  const data = obj?.app === 'lisan' ? obj.data : obj;
  if (!data || typeof data !== 'object' || !('lessons' in data) || !('cards' in data)) throw new Error('bad file');
  state = migrate(data);
  save(true);
  listeners.forEach((l) => l(state));
}
export function resetAll() { state = fresh(); save(true); listeners.forEach((l) => l(state)); }
export function setProfile(p) { update((s) => { s.profile = { ...(s.profile || {}), ...p }; }); }
export function setSetting(k, v) { update((s) => { s.settings[k] = v; }); }
