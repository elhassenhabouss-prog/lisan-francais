// منطق المسار: الدرس التالي، وتقدّم كل مستوى.
import { LESSONS, LEVELS, MAIN_PATH, PHARMA_PATH, LEVEL_BY_ID } from '../data/curriculum.js';
import { get, isDone } from './store.js';

export { LESSONS, LEVELS, MAIN_PATH, PHARMA_PATH, LEVEL_BY_ID };
export const code = (id) => id.replace('-', ' · ');
export const lesson = (id) => LESSONS[id];

export function levelOfLesson(id) {
  if (PHARMA_PATH.includes(id) || id.startsWith('PH')) return 'pharma';
  return LEVELS.find((l) => l.path?.includes(id))?.id || null;
}
export function startIndex() {
  const lv = get().profile?.startLevel || 'pre';
  const i = MAIN_PATH.indexOf(LEVEL_BY_ID[lv]?.path?.[0]);
  return i < 0 ? 0 : i;
}
export function nextLesson() {
  const s = startIndex();
  for (let i = s; i < MAIN_PATH.length; i++) if (!isDone(MAIN_PATH[i])) return MAIN_PATH[i];
  for (let i = 0; i < s; i++) if (!isDone(MAIN_PATH[i])) return MAIN_PATH[i];
  return null;
}
export const pharmaNext = () => PHARMA_PATH.find((id) => !isDone(id)) || null;
export function currentLevel() {
  const n = nextLesson();
  return LEVEL_BY_ID[n ? levelOfLesson(n) : 'a2'];
}
export function levelStats(levelId) {
  const path = levelId === 'pharma' ? PHARMA_PATH : LEVEL_BY_ID[levelId]?.path || [];
  const done = path.filter(isDone).length;
  return { done, total: path.length, ratio: path.length ? done / path.length : 0 };
}
export function chainStates(path, current) {
  return path.map((id) => (isDone(id) ? 'd' : id === current ? 'c' : ''));
}
export const totalAvailable = () => MAIN_PATH.length + PHARMA_PATH.length;
export const doneCount = () => Object.values(get().lessons).filter((l) => l.done).length;
