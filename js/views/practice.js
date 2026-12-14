import { esc, rich, icon, inlay, chain, mountInlays, $, arx } from '../ui.js';
import { recordAnswer, feedCard, completeLesson, addCards, get } from '../store.js';
import { lesson, code, MAIN_PATH, PHARMA_PATH } from '../course.js';
import { buildPractice, lessonWords, kindOf, KIND_AR } from '../gen.js';
import { renderExercise } from '../exercise.js';
import { speak, stopSpeaking } from '../speech.js';
import { t } from '../i18n.js';

// جلسة تمارين عامة: تُستعمل للدروس ولأي قائمة تمارين أخرى
export function runSession(root, items, { title, closeHref, onFinish, lessonId }) {
  const queue = items.map((ex, i) => ({ ex, i, retry: false }));
  const first = new Map(); // i -> ok في المحاولة الأولى
  const wrong = [];
  let pos = 0, cleanupEx = null;
  const total = items.length;
  const t0 = Date.now();

  root.innerHTML = `<div class="practice">
    <header class="pr-head"><a class="icon-btn" href="${closeHref}" aria-label="${t('close')}">${icon('close')}</a><div class="pr-bar" role="progressbar" aria-label="${esc(title)}" aria-valuemin="0" aria-valuemax="${total}"><i></i></div><span class="pr-count num" dir="ltr"></span></header>
    <div class="pr-stage"></div>
    <div class="fb" aria-live="polite" hidden></div>
  </div>`;
  const stage = $('.pr-stage', root), fb = $('.fb', root), bar = $('.pr-bar', root);

  const progress = () => {
    const done = first.size;
    bar.querySelector('i').style.inlineSize = `${(done / total) * 100}%`;
    bar.setAttribute('aria-valuenow', done);
    $('.pr-count', root).textContent = `${Math.min(done + 1, total)} / ${total}`;
  };

  function show() {
    cleanupEx?.();
    fb.hidden = true; fb.className = 'fb';
    if (pos >= queue.length) return end();
    progress();
    const { ex, retry } = queue[pos];
    const host = document.createElement('div');
    host.className = 'ex-host enter';
    stage.replaceChildren(host);
    if (retry) host.insertAdjacentHTML('afterbegin', '');
    cleanupEx = renderExercise(host, ex, (res) => feedback(res));
    if (retry) host.querySelector('.ex')?.insertAdjacentHTML('afterbegin', `<p class="retry-note muted">${icon('refresh', 'sm')} محاولة ثانية</p>`);
    stage.scrollTo?.(0, 0);
    root.closest('main')?.scrollTo?.(0, 0);
    window.scrollTo(0, 0);
  }

  function feedback(res) {
    const { ex, i, retry } = queue[pos];
    let ok = res.ok;
    const status = ok ? (res.accent || res.typo ? 'almost' : 'correct') : 'wrong';
    const note = res.accent ? 'انتبه إلى العلامات فوق الحروف.' : res.typo ? 'يبدو خطأً مطبعيًا بسيطًا. قارن بالإجابة.' : '';
    const showExp = res.expected && (!ok || res.accent || res.typo || ex.t === 'write');
    const speakText = res.speakText || (res.isFr ? res.expected : null);
    fb.innerHTML = `<div class="fb-in ${status}">
      <p class="fb-status">${icon(ok ? 'check' : 'x')}<span>${t(status)}</span></p>
      ${showExp ? `<p class="fb-exp"><span class="muted">${ex.t === 'write' ? 'نموذج:' : t('answer') + ':'}</span> <span ${res.isFr ? 'lang="fr" dir="ltr"' : ''} class="fb-ans">${res.isFr ? esc(res.expected) : rich(res.expected)}</span>${speakText ? `<button class="icon-btn sm" data-fb-say aria-label="استمع">${icon('speaker')}</button>` : ''}</p>` : ''}
      ${!ok && res.user && ex.t !== 'match' && !['mcq', 'listen', 'reply'].includes(ex.t) ? `<p class="fb-user muted">${t('yourAnswer')}: <span lang="fr" dir="ltr">${esc(res.user)}</span></p>` : ''}
      ${note ? `<p class="fb-why">${note}</p>` : ''}
      ${res.why ? `<p class="fb-why">${rich(res.why)}</p>` : ''}
      <div class="fb-actions">${res.canOverride ? `<button class="btn-ghost" data-override>${t('iWasRight')}</button>` : ''}<button class="btn-primary" data-next>${t('next')}${icon('arrow', 'flip')}</button></div>
    </div>`;
    fb.hidden = false;
    fb.classList.add('on', status);
    requestAnimationFrame(() => fb.querySelector('[data-next]').focus({ preventScroll: true }));
    const commit = () => {
      recordAnswer(kindOf(ex), ok);
      if (ex.w) feedCard(ex.w, ok);
      if (!first.has(i)) first.set(i, ok);
      if (!ok) {
        if (!retry) { queue.push({ ex, i, retry: true }); wrong.push({ ex, res }); }
      }
      pos++;
      show();
    };
    fb.querySelector('[data-next]').addEventListener('click', commit, { once: true });
    fb.querySelector('[data-override]')?.addEventListener('click', (e) => { ok = true; e.currentTarget.remove(); fb.querySelector('.fb-in').className = 'fb-in correct'; fb.querySelector('.fb-status span').textContent = t('correct'); });
    fb.querySelector('[data-fb-say]')?.addEventListener('click', (e) => speak(speakText, { el: e.currentTarget }));
  }

  function end() {
    cleanupEx?.();
    progress();
    const okN = [...first.values()].filter(Boolean).length;
    const score = total ? okN / total : 0;
    const secs = Math.round((Date.now() - t0) / 1000);
    onFinish?.(score);
    const states = Array.from({ length: total }, (_, k) => (first.get(k) ? 'd' : 'c'));
    fb.hidden = true;
    root.querySelector('.pr-bar i').style.inlineSize = '100%';
    const nextId = lessonId ? (() => { const seq = PHARMA_PATH.includes(lessonId) ? PHARMA_PATH : MAIN_PATH; const k = seq.indexOf(lessonId); return k >= 0 ? seq[k + 1] : null; })() : null;
    stage.innerHTML = `<div class="finish">
      ${inlay(`<div class="done-in"><p class="done-score num" dir="ltr">${Math.round(score * 100)}<small>%</small></p><h2>${score >= 0.8 ? t('wellDone') : score >= 0.5 ? 'نتيجة جيدة' : t('keepGoing')}</h2><p class="muted">${okN} / ${total} صحيحة من المحاولة الأولى · ${Math.max(1, Math.round(secs / 60))} ${t('minutes')}</p>${chain(states, t('score'))}</div>`, 'done-frame')}
      ${wrong.length ? `<section class="mist"><h3>${t('mistakes')}</h3><ul>${wrong.map(({ ex, res }) => `<li><span class="muted">${esc(KIND_AR[kindOf(ex)] || '')}</span>${res.expected ? `<span lang="fr" dir="ltr" class="say" role="button" tabindex="0" data-say="${esc(res.speakText || res.expected)}">${esc(res.expected)}</span>` : ''}</li>`).join('')}</ul></section>` : ''}
      <div class="done-actions">
        ${nextId ? `<a class="btn-primary wide" href="#/lesson/${nextId}">${t('nextLesson')}: ${arx(lesson(nextId).title.ar)}${icon('arrow', 'flip')}</a>` : ''}
        <a class="btn-secondary" href="${closeHref}">${lessonId ? t('backToLesson') : t('close')}</a>
        <button class="btn-ghost" data-again>${icon('refresh')}<span>${t('retry')}</span></button>
      </div></div>`;
    mountInlays(stage);
    stage.querySelector('[data-again]').addEventListener('click', () => onAgain());
  }
  let onAgain = () => {};
  show();
  return { cleanup: () => { cleanupEx?.(); stopSpeaking(); }, setAgain: (f) => { onAgain = f; } };
}

export default function practice(root, [id]) {
  const L = lesson(id);
  if (!L) { location.hash = '#/path'; return; }
  document.body.classList.add('focus');
  let sess;
  const start = () => {
    sess?.cleanup();
    const items = buildPractice(L);
    sess = runSession(root, items, {
      title: `${code(id)} · ${L.title.ar}`,
      closeHref: `#/lesson/${id}`,
      lessonId: id,
      onFinish: (score) => { completeLesson(id, score); addCards(lessonWords(L)); },
    });
    sess.setAgain(start);
  };
  start();
  return () => { sess?.cleanup(); document.body.classList.remove('focus'); };
}
