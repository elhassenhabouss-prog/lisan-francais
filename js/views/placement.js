import { esc, icon, inlay, chain, mountInlays, shuffle, $ } from '../ui.js';
import { setProfile, get } from '../store.js';
import { PLACEMENT } from '../../data/curriculum.js';
import { renderExercise } from '../exercise.js';
import { LEVEL_BY_ID } from '../course.js';
import { stopSpeaking } from '../speech.js';
import { t } from '../i18n.js';

// خيارات الاختبار تُخلط في كل مرة، مع حفظ موقع الإجابة الصحيحة
const prep = (q) => { const o = shuffle(q.o); return { ...q, o, a: o.indexOf(q.o[q.a]) }; };

export default function placement(root) {
  document.body.classList.add('focus');
  const items = PLACEMENT.map(prep);
  const res = [];
  let i = 0, off = null;
  root.innerHTML = `<div class="practice"><header class="pr-head"><a class="icon-btn" href="#/" aria-label="${t('close')}">${icon('close')}</a><div class="pr-bar"><i></i></div><span class="pr-count num" dir="ltr"></span></header><div class="pr-stage"></div><div class="pl-foot"><p class="fine">${t('placement')}: أجب بما تعرفه، ولا بأس بالتخمين أو التخطي.</p><button class="btn-ghost" data-skip>${t('skip')}: لا أعرف</button></div></div>`;
  const stage = $('.pr-stage', root);
  const show = () => {
    off?.();
    if (i >= items.length) return end();
    $('.pr-bar i', root).style.inlineSize = `${(i / items.length) * 100}%`;
    $('.pr-count', root).textContent = `${i + 1} / ${items.length}`;
    const h = document.createElement('div');
    h.className = 'ex-host enter';
    stage.replaceChildren(h);
    off = renderExercise(h, items[i], (r) => { res[i] = r.ok; i++; setTimeout(show, 550); });
  };
  $('[data-skip]', root).addEventListener('click', () => { res[i] = false; i++; show(); });
  function end() {
    $('.pl-foot', root).remove();
    const by = (lv) => { const idx = PLACEMENT.map((q, k) => (q.lv === lv ? k : -1)).filter((k) => k >= 0); return { ok: idx.filter((k) => res[k]).length, n: idx.length }; };
    const pre = by('pre'), a1 = by('a1'), a2 = by('a2');
    let level = 'pre';
    if (pre.ok >= 4) level = 'a1';
    if (level === 'a1' && a1.ok >= 6) level = 'a2';
    const score = res.filter(Boolean).length;
    setProfile({ startLevel: level, placement: { at: Date.now(), score, level, pre: pre.ok, a1: a1.ok, a2: a2.ok } });
    const lv = LEVEL_BY_ID[level];
    const note = level === 'a2' && a2.ok >= 6 ? 'نتيجتك في A2 مرتفعة. المستوى B1 قيد الإعداد، فابدأ بـ A2 لتثبيت الأساس والمراجعة.' : level === 'pre' ? 'نبدأ بالتأسيس: الحروف والأصوات هي ما يجعل القراءة سهلة بعد ذلك.' : 'يمكنك دائمًا العودة إلى الدروس السابقة من صفحة المسار.';
    $('.pr-bar i', root).style.inlineSize = '100%';
    stage.innerHTML = `<div class="finish">${inlay(`<div class="done-in"><p class="done-score num" dir="ltr">${score}<small>/${items.length}</small></p><h2>نقترح أن تبدأ من: <span dir="ltr">${lv.code}</span> ${esc(lv.name.ar)}</h2>${chain(res.map((x) => (x ? 'd' : 'c')), 'نتائج الأسئلة')}
      <dl class="stats3"><div><dt dir="ltr">Pre-A1</dt><dd class="num">${pre.ok}/${pre.n}</dd></div><div><dt dir="ltr">A1</dt><dd class="num">${a1.ok}/${a1.n}</dd></div><div><dt dir="ltr">A2</dt><dd class="num">${a2.ok}/${a2.n}</dd></div></dl>
      <p class="muted">${note}</p></div>`, 'done-frame')}
      <div class="done-actions"><a class="btn-primary wide" href="#/">${t('home')}${icon('arrow', 'flip')}</a><button class="btn-ghost" data-zero>${t('fromZero')}</button></div></div>`;
    mountInlays(stage);
    $('[data-zero]', stage).addEventListener('click', () => { setProfile({ startLevel: 'pre' }); location.hash = '#/'; });
  }
  show();
  return () => { off?.(); stopSpeaking(); document.body.classList.remove('focus'); };
}
