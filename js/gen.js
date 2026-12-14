// مولّدات التمارين: تبني تمارين متنوعة من المحتوى الحقيقي للدرس.
import { LETTER_SETS } from '../data/foundation.js';
import { DIALOGUE_BY_ID, DIALOGUES } from '../data/dialogues.js';
import { numToFr, timeSpoken, timeFormal, DAYS, DAYS_AR, MONTHS, MONTHS_AR, dateFrSpoken } from './numbers.js';
import { byTopic, display, defArticle, VOCAB } from './lex.js';
import { shuffle, pick, sample, uniq } from './ui.js';

const KIND = { mcq: 'grammar', fill: 'grammar', order: 'syntax', tr: 'translate', conj: 'conj', match: 'vocab', listen: 'listen', dict: 'dict', reply: 'dialogue', write: 'write' };
export const KIND_AR = { vocab: 'المفردات', sounds: 'الحروف والأصوات', numbers: 'الأرقام والوقت', grammar: 'القواعد', syntax: 'ترتيب الجمل', translate: 'الترجمة', conj: 'التصريف', listen: 'فهم المسموع', dict: 'الإملاء', dialogue: 'الحوار', write: 'الكتابة', pron: 'النطق' };
export const kindOf = (ex) => ex.k || KIND[ex.t] || 'grammar';

// خيارات: الصحيح + مشتتات فريدة، مخلوطة
export function choices(correct, pool, n = 2) {
  const others = shuffle(uniq(pool.filter((x) => x && x !== correct))).slice(0, n);
  const o = shuffle([correct, ...others]);
  return { o, a: o.indexOf(correct) };
}

function letters(p) {
  const set = LETTER_SETS[p.from] || LETTER_SETS.LETTERS_1;
  const out = [];
  pick(set, 4).forEach((L) => out.push({ t: 'listen', k: 'sounds', say: L.word, ...choices(L.word, set.map((x) => x.word)), fr: true, why: `{${L.word}} ⟨${L.wipa}⟩: ${L.war}.` }));
  pick(set, 3).forEach((L) => out.push({ t: 'mcq', k: 'sounds', q: `كيف يُقرأ اسم الحرف {${L.L}}؟`, ...choices(L.tr, set.map((x) => x.tr)), why: `اسم الحرف {${L.L}} هو {${L.name}} ⟨${L.ipa}⟩.` }));
  pick(set, 2).forEach((L) => out.push({ t: 'listen', k: 'sounds', say: L.L, prompt: 'أي حرف تسمع؟', ...choices(L.L, set.map((x) => x.L), 3), fr: true, why: `هذا الحرف {${L.L}}، واسمه ⟨${L.ipa}⟩.` }));
  out.push({ t: 'match', k: 'vocab', pairs: pick(set, 4).map((L) => [L.word, L.war]) });
  return shuffle(out);
}

function soundsOf(lesson) { return lesson.blocks.filter((b) => b.type === 'sounds').flatMap((b) => b.items); }
function sounds(p, lesson) {
  const S = soundsOf(lesson);
  const out = [];
  const words = S.flatMap((s) => s.words.map((w) => ({ fr: w[0], ipa: w[1], ar: w[2], g: s.g })));
  pick(S.filter((s) => s.tr), 4).forEach((s) => {
    const w = sample(s.words);
    out.push({ t: 'mcq', k: 'sounds', q: `كيف تُقرأ {${s.g.split(' ')[0]}} في {${w[0]}}؟`, ...choices(s.tr, S.map((x) => x.tr)), why: `${s.note} {${w[0]}} ⟨${w[1]}⟩.` });
  });
  pick(words, 4).forEach((w) => {
    const pool = words.filter((x) => x.g !== w.g).map((x) => x.fr);
    out.push({ t: 'listen', k: 'sounds', say: w.fr, ...choices(w.fr, pool), fr: true, why: `{${w.fr}} ⟨${w.ipa}⟩: ${w.ar}.` });
  });
  out.push({ t: 'match', k: 'vocab', pairs: pick(words, 4).map((w) => [w.fr, w.ar]) });
  return shuffle(out);
}

function pairs(p, lesson) {
  const P = lesson.blocks.filter((b) => b.type === 'pairs').flatMap((b) => b.items).filter((x) => x[2]);
  const out = [];
  shuffle([...P, ...P]).slice(0, 8).forEach((x) => {
    const first = Math.random() < 0.5;
    const target = first ? x[0] : x[2];
    const c = [x[0], x[2]];
    out.push({ t: 'listen', k: 'sounds', say: target, o: c, a: first ? 0 : 1, fr: true, why: `{${x[0]}} ⟨${x[1]}⟩ / {${x[2]}} ⟨${x[3]}⟩: ${x[4]}.` });
  });
  return out;
}

const SILENT = [['petit', 0, 'pə.ti'], ['grand', 0, 'ɡʁɑ̃'], ['trop', 0, 'tʁo'], ['nez', 0, 'ne'], ['sac', 1, 'sak'], ['pour', 1, 'puʁ'], ['neuf', 1, 'nœf'], ['sel', 1, 'sɛl'], ['parler', 0, 'paʁ.le'], ['avec', 1, 'a.vɛk'], ['froid', 0, 'fʁwa'], ['mal', 1, 'mal'], ['sirop', 0, 'si.ʁo'], ['chef', 1, 'ʃɛf'], ['dos', 0, 'do'], ['bonjour', 1, 'bɔ̃.ʒuʁ']];
function silent() {
  const out = pick(SILENT, 7).map(([w, pron, i]) => ({ t: 'mcq', k: 'sounds', q: `هل يُنطق الحرف الأخير في {${w}}؟`, o: ['لا، هو صامت', 'نعم، يُنطق'], a: pron, why: `{${w}} تُنطق ⟨${i}⟩.` }));
  out.push({ t: 'listen', k: 'sounds', say: 'les amis', o: ['les amis', 'les ami', 'le zami'], a: 0, fr: true, why: 'الوصل: s تُنطق ⟨z⟩ قبل حرف علّة: ⟨le.z‿a.mi⟩.' });
  out.push({ t: 'mcq', k: 'sounds', q: 'كيف نكتب «المستشفى» مع الأداة؟', o: ["l'hôpital", 'le hôpital', 'la hôpital'], a: 0, fr: true, why: 'h صامتة، فنحذف حرف العلّة من الأداة: {l\'hôpital}.' });
  return shuffle(out);
}

function near(n) {
  const c = new Set();
  const t = n % 100, h = n - t;
  if (t >= 60 && t < 80) c.add(h + (t < 70 ? t + 10 : t - 10));
  if (t >= 80) c.add(h + (t < 90 ? t + 10 : t - 10));
  c.add(n + 1); c.add(Math.max(0, n - 1)); c.add(n + 10); if (n >= 10) c.add(n - 10);
  if (n % 100 === 0 && n >= 100) c.add(n / 10);
  c.delete(n);
  return [...c];
}
function numbers(p) {
  const list = p.list || Array.from({ length: p.to - p.from + 1 }, (_, i) => p.from + i);
  const out = [];
  pick(list, 4).forEach((n) => out.push({ t: 'listen', k: 'numbers', say: numToFr(n), ...choices(String(n), near(n).map(String)), num: true, why: `${n} = {${numToFr(n)}}.` }));
  pick(list, 3).forEach((n) => out.push({ t: 'mcq', k: 'numbers', q: `كيف يُقرأ العدد ${n}؟`, ...choices(numToFr(n), near(n).map(numToFr)), fr: true, why: `${n} = {${numToFr(n)}}.` }));
  pick(list, 3).forEach((n) => out.push({ t: 'dict', k: 'numbers', say: numToFr(n), a: [String(n), numToFr(n)], prompt: 'اكتب العدد الذي تسمعه بالأرقام', num: true, why: `${n} = {${numToFr(n)}}.` }));
  return shuffle(out);
}

const hm = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
function time() {
  const out = [];
  const T = [[8, 30], [3, 45], [10, 15], [12, 0], [9, 50], [7, 20], [4, 30], [11, 45], [2, 10], [6, 15]];
  pick(T, 4).forEach(([h, m]) => {
    const pool = [hm(h, (m + 15) % 60), hm(h + 1, m), hm(m === 45 ? h : h - 1 || 12, m === 45 ? 15 : m), hm(h, m === 30 ? 15 : 30)];
    out.push({ t: 'listen', k: 'numbers', say: `Il est ${timeSpoken(h, m)}.`, ...choices(hm(h, m), pool), num: true, why: `${hm(h, m)} = {Il est ${timeSpoken(h, m)}.}` });
  });
  const F = [[14, 30], [8, 15], [16, 0], [21, 45], [13, 5], [18, 20]];
  pick(F, 3).forEach(([h, m]) => {
    const pool = [timeFormal(h - 12 > 0 ? h - 12 : h + 2, m), timeFormal(h, (m + 10) % 60), timeFormal(h + 1, m)];
    out.push({ t: 'mcq', k: 'numbers', q: `كيف تُقرأ ${h} h ${String(m).padStart(2, '0')}؟`, ...choices(timeFormal(h, m), pool), fr: true, why: `الصيغة الرسمية: {${timeFormal(h, m)}}.` });
  });
  out.push({ t: 'mcq', k: 'numbers', q: 'ما معنى {Il est midi et demi.}؟', o: ['الثانية عشرة والنصف ظهرًا', 'منتصف الليل', 'الواحدة إلا ربعًا'], a: 0 });
  out.push({ t: 'fill', k: 'numbers', s: 'Il est quatre heures moins le ___.', a: ['quart'], o: ['quart', 'demie', 'dix'], ar: 'الرابعة إلا ربعًا.', why: 'إلا ربعًا = {moins le quart}.' });
  return shuffle(out);
}

function calendar() {
  const out = [];
  const di = pick([0, 1, 2, 3, 4, 5, 6], 4);
  out.push({ t: 'match', k: 'numbers', pairs: di.map((i) => [DAYS[i], DAYS_AR[i]]) });
  const mi = pick([...Array(12).keys()], 4);
  out.push({ t: 'match', k: 'numbers', pairs: mi.map((i) => [MONTHS[i], MONTHS_AR[i]]) });
  pick([...Array(7).keys()], 2).forEach((i) => out.push({ t: 'listen', k: 'numbers', say: DAYS[i], ...choices(DAYS_AR[i], DAYS_AR), why: `{${DAYS[i]}} = ${DAYS_AR[i]}.` }));
  pick([...Array(12).keys()], 2).forEach((i) => out.push({ t: 'listen', k: 'numbers', say: MONTHS[i], ...choices(MONTHS_AR[i], MONTHS_AR), why: `{${MONTHS[i]}} = ${MONTHS_AR[i]}.` }));
  const d = new Date(2027, 2, 5);
  out.push({ t: 'mcq', k: 'numbers', q: 'على علبة دواء فرنسية: 05/03/2027. ما التاريخ؟', o: ['5 مارس 2027', '3 مايو 2027', '5 مايو 2027'], a: 0, why: 'في الفرنسية يأتي اليوم أولًا ثم الشهر.' });
  out.push({ t: 'listen', k: 'numbers', say: dateFrSpoken(d), o: ['05/03/2027', '03/05/2027', '15/03/2027'], a: 0, num: true, why: `{${dateFrSpoken(d)}}` });
  out.push({ t: 'mcq', k: 'numbers', q: 'كيف نكتب «أول يناير»؟', o: ['le 1er janvier', 'le un janvier', 'le premier Janvier'], a: 0, fr: true, why: 'أول الشهر: {le 1er} (premier)، والأشهر بحرف صغير.' });
  return shuffle(out);
}

function readingOf(lesson) { return lesson.blocks.filter((b) => b.type === 'reading').flatMap((b) => b.items); }
function reading(p, lesson) {
  const R = readingOf(lesson);
  const out = [];
  pick(R, 3).forEach((r) => out.push({ t: 'listen', k: 'listen', say: r.fr, ...choices(r.ar, R.map((x) => x.ar)) }));
  pick(R, 3).forEach((r) => out.push({ t: 'order', s: r.fr, ar: r.ar }));
  pick(R.filter((r) => r.fr.split(' ').length <= 6), 2).forEach((r) => out.push({ t: 'dict', say: r.fr, a: [r.fr] }));
  return out;
}

// المفردات: كل تمرين يحمل معرف الكلمة ليغذي بطاقات المراجعة
export function vocabItems(words, n = 8) {
  const W = pick(words, Math.min(n, words.length));
  const out = [];
  W.forEach((w, i) => {
    const pool = words.filter((x) => x.id !== w.id);
    const r = i % 5;
    if (r === 0) out.push({ t: 'mcq', k: 'vocab', w: w.id, q: `ما معنى {${display(w)}}؟`, ...choices(w.ar, pool.map((x) => x.ar)), why: `{${display(w)}} ⟨${w.ipa}⟩: ${w.ar}.` });
    else if (r === 1) out.push({ t: 'mcq', k: 'vocab', w: w.id, q: `كيف تقول بالفرنسية: «${w.ar}»؟`, ...choices(display(w), pool.map(display)), fr: true, why: `${w.ar} = {${display(w)}}.` });
    else if (r === 2) out.push({ t: 'listen', k: 'vocab', w: w.id, say: display(w), ...choices(w.ar, pool.map((x) => x.ar)), why: `{${display(w)}}: ${w.ar}.` });
    else if (r === 3 && w.pos === 'n' && (w.g === 'm' || w.g === 'f') && !w.plOnly) {
      const art = defArticle(w).trim();
      const o = art === "l'" ? ['un', 'une'] : ['le', 'la'];
      const ans = art === "l'" ? (w.g === 'f' ? 'une' : 'un') : art;
      out.push({ t: 'mcq', k: 'vocab', w: w.id, q: `اختر الأداة: ___ {${w.fr}} (${w.ar})`, o, a: o.indexOf(ans), fr: true, why: `{${w.fr}} ${w.g === 'f' ? 'مؤنث' : 'مذكر'}: {${ans} ${w.fr}}.` });
    } else out.push({ t: 'dict', k: 'vocab', w: w.id, say: w.fr, a: [w.fr], hint: w.ar, why: `{${w.fr}}: ${w.ar}.` });
  });
  if (words.length >= 4) out.push({ t: 'match', k: 'vocab', pairs: pick(words, 4).map((w) => [display(w), w.ar]) });
  return out;
}

function dialogueItems(ids) {
  const out = [];
  for (const id of ids) {
    const d = DIALOGUE_BY_ID[id];
    if (!d) continue;
    const L = d.lines;
    const youLines = L.filter((l) => l[0] === d.you);
    const otherPool = DIALOGUES.filter((x) => x.id !== id).flatMap((x) => x.lines.map((l) => l[1]));
    const turns = [];
    for (let i = 0; i < L.length - 1; i++) if (L[i][0] !== d.you && L[i + 1][0] === d.you) turns.push(i);
    pick(turns, 2).forEach((i) => {
      const pool = [...youLines.filter((l) => l !== L[i + 1]).map((l) => l[1]), ...pick(otherPool, 3)];
      out.push({ t: 'reply', ctx: [L[i]], ...choices(L[i + 1][1], pool), why: `الرد المناسب: {${L[i + 1][1]}} (${L[i + 1][2]})` });
    });
    const ln = sample(L);
    out.push({ t: 'listen', say: ln[1], ...choices(ln[2], L.map((l) => l[2])) });
    const short = L.filter((l) => l[1].split(' ').length >= 3 && l[1].split(' ').length <= 8);
    if (short.length) { const s = sample(short); out.push({ t: 'order', s: s[1], ar: s[2] }); }
    const fl = sample(youLines.length ? youLines : L);
    const words = fl[1].replace(/[.,!?…]/g, '').split(' ').filter((w) => w.length >= 4 && !/'/.test(w));
    if (words.length) {
      const target = words.sort((a, b) => b.length - a.length)[0];
      const allWords = uniq(L.flatMap((l) => l[1].replace(/[.,!?…]/g, '').split(' ')).filter((w) => w.length >= 4 && w !== target && !/'/.test(w)));
      out.push({ t: 'fill', s: fl[1].replace(target, '___'), a: [target], ...choices(target, allWords), ar: fl[2], why: `{${fl[1]}}` });
    }
  }
  return out;
}

export function buildPractice(lesson) {
  const p = lesson.practice;
  if (!p) return [];
  let items;
  if (Array.isArray(p)) items = p.slice();
  else {
    switch (p.gen) {
      case 'letters': items = letters(p); break;
      case 'sounds': items = sounds(p, lesson); break;
      case 'pairs': items = pairs(p, lesson); break;
      case 'silent': items = silent(); break;
      case 'numbers': items = numbers(p); break;
      case 'time': items = time(); break;
      case 'calendar': items = calendar(); break;
      case 'reading': items = reading(p, lesson); break;
      case 'vocab': items = vocabItems(byTopic(p.topic), 8); break;
      case 'dialogues': items = dialogueItems(p.ids); break;
      default: items = [];
    }
    if (p.extra?.length) items = [...items, ...p.extra];
  }
  // دروس القواعد التي فيها كتلة مفردات: نضيف تمرينين للمفردات
  if (Array.isArray(p)) {
    lesson.blocks.filter((b) => b.type === 'vocab').forEach((b) => { items.push(...vocabItems(byTopic(b.topic), 2).filter((x) => x.t !== 'match')); });
  }
  return items.map((x) => ({ ...x }));
}

// كلمات الدرس التي تدخل المراجعة بعد إتمامه
export function lessonWords(lesson) {
  const topics = new Set(lesson.blocks.filter((b) => b.type === 'vocab').map((b) => b.topic));
  if (lesson.practice && !Array.isArray(lesson.practice) && lesson.practice.topic) topics.add(lesson.practice.topic);
  return VOCAB.filter((w) => topics.has(w.topic)).map((w) => w.id);
}
