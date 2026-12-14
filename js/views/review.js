import { esc, icon, inlay, mountInlays, nf, $, arx } from '../ui.js';
import { get, dueList, newList, grade, previewIvl, learnedCount, newTotal, stage } from '../store.js';
import { wordById, display, genderLabel, posLabel, plural } from '../lex.js';
import { speak, stopSpeaking } from '../speech.js';
import { nextLesson, lesson } from '../course.js';
import { STAGE_AR, stageDots } from '../wordsheet.js';
import { t, tt } from '../i18n.js';

const fmtIvl = (d) => (d < 1 ? `${Math.max(1, Math.round(d * 1440))} د` : d < 30 ? `${Math.round(d)} ي` : `${Math.round(d / 30)} ش`);

export default function review(root) {
  const s = get();
  const due = dueList(), fresh = newList();
  const total = Object.keys(s.cards).length;
  const stages = [0, 0, 0, 0, 0];
  Object.values(s.cards).forEach((c) => stages[stage(c)]++);

  if (!total) {
    const n = nextLesson();
    root.innerHTML = `<div class="page review"><header class="page-head"><h1>${t('review')}</h1></header>
      ${inlay(`<div class="empty"><h2>لا توجد بطاقات بعد</h2><p class="muted">بعد كل درس فيه مفردات تدخل كلماته المراجعة المتباعدة تلقائيًا. يمكنك أيضًا إضافة أي كلمة من القاموس.</p>${n ? `<a class="btn-primary" href="#/lesson/${n}">${arx(lesson(n).title.ar)}</a>` : ''}<a class="btn-ghost" href="#/words">${t('words')}</a></div>`)}
    </div>`;
    mountInlays(root);
    return;
  }

  root.innerHTML = `<div class="page review">
    <header class="page-head"><h1>${t('review')}</h1><p class="muted">تكرار متباعد: تعود الكلمة الصعبة قريبًا، وتتباعد الكلمة السهلة. قيّم نفسك بصدق.</p></header>
    <dl class="stats3">
      <div><dt>${tt('مستحقة الآن', 'À réviser')}</dt><dd class="num">${nf(due.length)}</dd></div>
      <div><dt>${tt('جديدة اليوم', 'Nouvelles')}</dt><dd class="num">${nf(fresh.length)}<small class="muted"> / ${nf(newTotal())}</small></dd></div>
      <div><dt>${tt('محفوظة', 'Apprises')}</dt><dd class="num">${nf(learnedCount())}</dd></div>
    </dl>
    <ul class="stage-bars">${stages.map((n, i) => `<li><span>${STAGE_AR[i]} ${stageDots(i)}</span><span class="sb"><i style="inline-size:${total ? (n / total) * 100 : 0}%"></i></span><span class="num">${nf(n)}</span></li>`).join('')}</ul>
    <div class="dir-toggle" role="group" aria-label="اتجاه البطاقة"><button class="seg on" data-dir="fr">${tt('الفرنسية أولًا', 'Français d’abord')}</button><button class="seg" data-dir="ar">${tt('العربية أولًا', 'Arabe d’abord')}</button></div>
    ${due.length + fresh.length ? `<button class="btn-primary wide" data-start>${t('start')} · ${nf(due.length + fresh.length)} ${tt('بطاقة', 'cartes')}</button>` : `<p class="all-clear">${tt('لا شيء مستحق الآن. عُد لاحقًا، أو تابع الدرس التالي.', 'Rien à réviser pour le moment.')}</p>`}
  </div>`;
  let dir = 'fr';
  root.querySelectorAll('[data-dir]').forEach((b) => b.addEventListener('click', () => { dir = b.dataset.dir; root.querySelectorAll('[data-dir]').forEach((x) => x.classList.toggle('on', x === b)); }));
  root.querySelector('[data-start]')?.addEventListener('click', () => session(root, [...due, ...fresh], dir));
  return () => { stopSpeaking(); root._cleanupKey?.(); root._key = null; document.body.classList.remove('focus'); };
}

function session(root, ids, dir) {
  document.body.classList.add('focus');
  const queue = ids.slice();
  let done = 0, again = 0;
  const total = queue.length;
  root.innerHTML = `<div class="practice review-s"><header class="pr-head"><a class="icon-btn" href="#/review" data-exit aria-label="${t('close')}">${icon('close')}</a><div class="pr-bar"><i></i></div><span class="pr-count num" dir="ltr"></span></header><div class="card-stage"></div></div>`;
  root.querySelector('[data-exit]').addEventListener('click', (e) => { e.preventDefault(); document.body.classList.remove('focus'); review(root); });
  const stageEl = $('.card-stage', root);

  function show() {
    if (!queue.length) return finish();
    const id = queue[0];
    const w = wordById(id);
    if (!w) { queue.shift(); return show(); }
    const c = get().cards[id];
    root.querySelector('.pr-bar i').style.inlineSize = `${(done / total) * 100}%`;
    root.querySelector('.pr-count').textContent = `${done + 1} / ${total}`;
    const frText = id.startsWith('my-') ? w.fr : display(w);
    const front = dir === 'fr' ? `<p class="fc-fr" lang="fr" dir="ltr">${esc(frText)}</p>` : `<p class="fc-ar">${esc(w.ar)}</p>`;
    const pl = w.pos === 'n' ? plural(w) : '';
    stageEl.innerHTML = `${inlay(`<div class="fc">
      ${c && !c.seen ? '<span class="tag">جديدة</span>' : ''}
      ${front}
      <button class="icon-btn fc-say" aria-label="استمع">${icon('speaker')}</button>
      <div class="fc-back" hidden>
        ${dir === 'fr' ? `<p class="fc-ar">${esc(w.ar)}</p>` : `<p class="fc-fr" lang="fr" dir="ltr">${esc(frText)}</p>`}
        ${w.ipa ? `<p class="ipa center" dir="ltr">[${esc(w.ipa)}]</p>` : ''}
        <p class="muted center">${esc([posLabel(w.pos), genderLabel(w)].filter(Boolean).join(' · '))}${pl ? ` · <span lang="fr" dir="ltr">des ${esc(pl)}</span>` : ''}</p>
        ${w.ex ? `<p class="fc-ex say" lang="fr" dir="ltr" role="button" tabindex="0" data-say="${esc(w.ex)}">${esc(w.ex)}</p><p class="muted center">${esc(w.exAr || '')}</p>` : ''}
      </div></div>`, 'fc-frame')}
      <div class="fc-actions"><button class="btn-primary wide" data-show>${t('show')}</button>
        <div class="grades" hidden>${['again', 'hard', 'good', 'easy'].map((g, i) => `<button class="grade g${i}" data-g="${i}"><span>${t(g)}</span><small class="num">${fmtIvl(previewIvl(c || { reps: 0, ivl: 0, ease: 2.5 }, i))}</small></button>`).join('')}</div></div>`;
    mountInlays(stageEl);
    const sayIt = () => speak(frText, { el: stageEl.querySelector('.fc-say') });
    stageEl.querySelector('.fc-say').addEventListener('click', sayIt);
    if (dir === 'fr') setTimeout(sayIt, 200);
    const reveal = () => {
      stageEl.querySelector('.fc-back').hidden = false;
      stageEl.querySelector('[data-show]').hidden = true;
      stageEl.querySelector('.grades').hidden = false;
      stageEl.querySelector('.grade.g2').focus({ preventScroll: true });
      if (dir === 'ar') sayIt();
    };
    stageEl.querySelector('[data-show]').addEventListener('click', reveal);
    stageEl.querySelector('.grades').addEventListener('click', (e) => {
      const b = e.target.closest('[data-g]');
      if (!b) return;
      const g = +b.dataset.g;
      grade(id, g);
      queue.shift();
      if (g === 0) { again++; queue.splice(Math.min(queue.length, 4), 0, id); } else done++;
      show();
    });
    root._key = (e) => {
      if (e.key === ' ' || e.key === 'Enter') { if (!stageEl.querySelector('.fc-back').hidden) return; e.preventDefault(); reveal(); }
      if (['1', '2', '3', '4'].includes(e.key) && !stageEl.querySelector('.grades').hidden) stageEl.querySelector(`[data-g="${+e.key - 1}"]`).click();
    };
  }
  const onKey = (e) => root._key?.(e);
  document.addEventListener('keydown', onKey);
  root._cleanupKey = () => document.removeEventListener('keydown', onKey);
  function finish() {
    document.removeEventListener('keydown', onKey);
    document.body.classList.remove('focus');
    root.innerHTML = `<div class="page review">${inlay(`<div class="empty"><h2>${t('wellDone')}</h2><p class="muted">راجعت ${nf(done)} ${tt('بطاقة', 'cartes')}${again ? `، وأعدت ${nf(again)} مرة` : ''}.</p><a class="btn-primary" href="#/">${t('home')}</a></div>`)}</div>`;
    mountInlays(root);
  }
  show();
}
