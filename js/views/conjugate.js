import { esc, icon, rich, $ } from '../ui.js';
import { conjugate, TENSES, TENSE_RULES, VERB_LIST, VERB_AR, participle, usesEtre } from '../conj.js';
import { renderExercise } from '../exercise.js';
import { recordAnswer } from '../store.js';
import { speak, speakSequence, stopSpeaking } from '../speech.js';
import { t } from '../i18n.js';

const F = 'lang="fr" dir="ltr"';

export default function conjView(root, [v0]) {
  let verb = v0 && VERB_AR[decodeURIComponent(v0)] ? decodeURIComponent(v0) : 'être';
  let tense = 'present';
  let ctl = null;
  root.innerHTML = `<div class="page conj">
    <header class="page-head"><h1>${t('conjugate')}</h1><p class="muted">${VERB_LIST.length} فعلًا شائعًا في الحياة والعمل، في ستة أزمنة، مع النطق.</p></header>
    <label class="verb-pick"><span class="muted">الفعل</span><select ${F}>${VERB_LIST.map(([v, a]) => `<option value="${esc(v)}">${esc(v)} — ${esc(a)}</option>`).join('')}</select></label>
    <div class="tabs" role="tablist">${Object.entries(TENSES).map(([k, v]) => `<button role="tab" class="seg ${k === tense ? 'on' : ''}" data-t="${k}" aria-selected="${k === tense}">${v.ar}<small ${F}>${v.fr}</small></button>`).join('')}</div>
    <section class="conj-card"></section>
    <section class="conj-drill"><h2>تدرّب</h2><p class="muted">صيغة عشوائية من الفعل المختار، مع شرح الخطأ.</p><div class="drill-host"></div><div class="drill-foot"><span class="muted drill-score num"></span><button class="btn-secondary" data-drill>${icon('refresh')}<span>سؤال جديد</span></button></div></section>
  </div>`;
  const sel = $('select', root);
  sel.value = verb;
  let score = { n: 0, ok: 0 };

  function draw() {
    const rows = conjugate(verb, tense);
    const aux = usesEtre(verb) ? 'être' : 'avoir';
    $('.conj-card', root).innerHTML = `
      <div class="cc-head"><h2><span class="disp" ${F}>${esc(verb)}</span> <span class="muted">${esc(VERB_AR[verb])}</span></h2>
      <p class="muted">اسم المفعول: <span ${F}>${esc(participle(verb.replace(/^(se |s')/, '')))}</span> · المساعد: <span ${F}>${aux}</span></p></div>
      <ul class="cc-rows">${rows.map((r) => (r ? `<li class="say" role="button" tabindex="0" data-say="${esc(r.speak)}"><span ${F}>${r.pron ? `<span class="pr">${esc(r.pron)}</span> ` : ''}<b>${esc(r.form)}</b></span>${icon('speaker', 'sm')}</li>` : '')).join('')}</ul>
      <div class="cc-foot"><button class="btn-ghost" data-all>${icon('play')}<span>${t('listenAll')}</span></button></div>
      <p class="rule">${rich(TENSE_RULES[tense])}</p>`;
    $('[data-all]', root).addEventListener('click', (e) => {
      if (ctl) { ctl.stop(); ctl = null; return; }
      const lis = [...root.querySelectorAll('.cc-rows li')];
      speakSequence(lis.map((l) => l.dataset.say), { onLine: (i) => lis.forEach((l, k) => l.classList.toggle('now', k === i)) }).then((c) => { ctl = c; c.done.then(() => { ctl = null; }); });
    });
  }
  let offDr;
  function drill() {
    offDr?.();
    const host = $('.drill-host', root);
    const tenses = Object.keys(TENSES);
    let tn, p, tries = 0;
    do { tn = tenses[Math.floor(Math.random() * tenses.length)]; p = Math.floor(Math.random() * 6); tries++; } while (!conjugate(verb, tn)[p] && tries < 30);
    const h = document.createElement('div');
    host.replaceChildren(h);
    offDr = renderExercise(h, { t: 'conj', v: verb, tense: tn, p }, (res) => {
      recordAnswer('conj', res.ok);
      score.n++; if (res.ok) score.ok++;
      $('.drill-score', root).textContent = `${score.ok} / ${score.n}`;
      h.insertAdjacentHTML('beforeend', `<div class="fb-in inline ${res.ok ? (res.accent ? 'almost' : 'correct') : 'wrong'}"><p class="fb-status">${icon(res.ok ? 'check' : 'x')}<span>${t(res.ok ? (res.accent ? 'almost' : 'correct') : 'wrong')}</span></p><p ${F} class="fb-ans">${esc(res.expected)}</p>${res.why ? `<p class="fb-why">${rich(res.why)}</p>` : ''}</div>`);
      speak(res.speakText);
    }, { autofocus: false });
  }
  sel.addEventListener('change', () => { verb = sel.value; history.replaceState(null, '', `#/conjugate/${encodeURIComponent(verb)}`); score = { n: 0, ok: 0 }; $('.drill-score', root).textContent = ''; draw(); drill(); });
  root.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    tense = b.dataset.t;
    root.querySelectorAll('[data-t]').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    draw();
  });
  $('[data-drill]', root).addEventListener('click', drill);
  draw(); drill();
  return () => { ctl?.stop(); offDr?.(); stopSpeaking(); };
}
