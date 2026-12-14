// عرض كتل الدرس: نصوص، جداول، حروف، أصوات، حوارات، ووثائق صيدلانية تفاعلية.
import { esc, rich, icon, inlay, $, $$ } from './ui.js';
import { numToFr } from './numbers.js';
import { conjugate, TENSES, VERB_AR } from './conj.js';
import { byTopic, display, genderLabel } from './lex.js';
import { DIALOGUE_BY_ID } from '../data/dialogues.js';
import { SAMPLE_ORDONNANCE, SAMPLE_BOX, SAMPLE_NOTICE, PHARMA_DISCLAIMER } from '../data/pharma.js';
import { get, setSetting } from './store.js';
import { speak, speakSequence, stopSpeaking } from './speech.js';
import { openWord } from './wordsheet.js';
import { t } from './i18n.js';

const F = 'lang="fr" dir="ltr"';
const sayable = (fr, cls = '') => `<span class="say ${cls}" ${F} role="button" tabindex="0" data-say="${esc(fr)}">${esc(fr)}</span>`;
const ipaS = (p) => (p ? `<span class="ipa" dir="ltr">[${esc(p)}]</span>` : '');
const trOn = () => get().settings.translit;

const NOTE = { note: ['ملاحظة', 'eye'], tip: ['نصيحة', 'star'], warn: ['انتبه', 'x'] };

export function renderBlock(b, lesson) {
  switch (b.type) {
    case 'text': return `<p class="b-text">${rich(b.ar)}</p>`;
    case 'note': case 'tip': case 'warn':
      return `<aside class="b-aside ${b.type}"><p><strong class="aside-k">${NOTE[b.type][0]}:</strong> ${rich(b.ar)}</p></aside>`;
    case 'steps': return `<ol class="b-steps">${b.ar.map((s) => `<li>${rich(s)}</li>`).join('')}</ol>`;
    case 'letters':
      return `<div class="b-letters">${b.items.map((L) => `<button class="letter" data-say-seq="${esc(L.L)}|${esc(L.word)}" aria-label="${esc(L.L)}"><span class="L" ${F}>${esc(L.L)}<small>${esc(L.L.toLowerCase())}</small></span><span class="nm" ${F}>${esc(L.name)} ${ipaS(L.ipa)}</span>${trOn() ? `<span class="tr">${esc(L.tr)}</span>` : ''}<span class="lw"><span ${F}>${esc(L.word)}</span> · ${esc(L.war)}</span></button>`).join('')}</div>
        ${trOn() ? '<p class="fine">الكتابة العربية تقريبية ومؤقتة. الصوت المسموع هو المرجع.</p>' : ''}`;
    case 'sounds':
      return `<div class="b-sounds">${b.items.map((s) => `<div class="sound"><div class="sg"><span class="g" ${F}>${esc(s.g)}</span>${s.ipa !== '—' ? ipaS(s.ipa) : ''}${trOn() && s.tr ? `<span class="tr">${esc(s.tr)}</span>` : ''}</div><p class="sn">${rich(s.note)}</p><ul class="sw">${s.words.map((w) => `<li>${sayable(w[0])} ${ipaS(w[1])} <span class="muted">${esc(w[2])}</span></li>`).join('')}</ul></div>`).join('')}</div>`;
    case 'pairs':
      return `<ul class="b-pairs">${b.items.map((p) => `<li><span>${sayable(p[0])} ${ipaS(p[1])}</span>${p[2] ? `<span class="vs" aria-hidden="true">/</span><span>${sayable(p[2])} ${ipaS(p[3])}</span>` : ''}<span class="pa">${rich(p[4])}</span></li>`).join('')}</ul>`;
    case 'examples':
      return `<ul class="b-examples">${b.items.map((x) => `<li>${sayable(x[0], 'ex-fr')}${x[2] ? ipaS(x[2]) : ''}<span class="ex-ar">${rich(x[1])}</span></li>`).join('')}</ul>`;
    case 'numbers': {
      const list = b.list || Array.from({ length: b.to - b.from + 1 }, (_, i) => b.from + i);
      return `<div class="b-numbers">${list.map((n) => `<button class="num" data-say="${esc(numToFr(n))}"><span class="n">${n}</span><span class="w" ${F}>${esc(numToFr(n))}</span></button>`).join('')}</div>`;
    }
    case 'list':
      return `<div class="b-list"><h2 class="bh">${esc(b.title)}</h2><ul>${b.items.map((x) => `<li>${sayable(x[0])}<span class="muted">${esc(x[1])}</span></li>`).join('')}</ul></div>`;
    case 'reading':
      return `<ol class="b-reading">${b.items.map((r) => `<li>${sayable(r.fr, 'rd-fr')}${r.ipa ? ipaS(r.ipa) : ''}<span class="rd-ar">${esc(r.ar)}</span>${r.hint ? `<span class="fine">${esc(r.hint)}</span>` : ''}</li>`).join('')}</ol>`;
    case 'table': {
      const frc = new Set(b.fr || []);
      return `<div class="b-table" tabindex="0" role="region" aria-label="جدول"><table><thead><tr>${b.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => `<td>${frc.has(i) ? sayable(c) : esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    case 'conj': {
      const rows = conjugate(b.v, b.tense).filter(Boolean);
      return `<div class="b-conj"><div class="bc-head"><h2 class="bh"><span ${F} class="disp">${esc(b.v)}</span> · ${esc(VERB_AR[b.v] || '')}</h2><span class="muted">${TENSES[b.tense].ar}</span></div><ul>${rows.map((r) => `<li class="say" role="button" tabindex="0" data-say="${esc(r.speak)}"><span ${F}>${r.pron ? `<span class="pr">${esc(r.pron)}</span> ` : ''}${esc(r.form)}</span>${icon('speaker', 'sm')}</li>`).join('')}</ul><a class="link" href="#/conjugate/${encodeURIComponent(b.v)}">افتح في المصرّف</a></div>`;
    }
    case 'mistakes':
      return `<ul class="b-mistakes">${b.items.map((m) => `<li><span class="w" ${F}><s>${esc(m.w)}</s></span><span class="r">${icon('check', 'sm')}${sayable(m.r)}</span><span class="muted">${esc(m.ar)}</span></li>`).join('')}</ul>`;
    case 'vocab': {
      const W = byTopic(b.topic);
      return `<div class="b-vocab"><h2 class="bh">المفردات · ${W.length} كلمة</h2><ul class="wlist">${W.map((w, i) => `<li class="${i >= 10 ? 'more' : ''}"><button class="wrow" data-word="${w.id}"><span class="wf" ${F}>${esc(display(w))}</span><span class="wa">${esc(w.ar)}</span><span class="wg muted">${esc(genderLabel(w))}</span></button></li>`).join('')}</ul>${W.length > 10 ? `<button class="btn-ghost more-btn" data-more>عرض كل الكلمات (${W.length})</button>` : ''}<p class="fine">تدخل هذه الكلمات المراجعة المتباعدة تلقائيًا بعد أن تُنهي تمرين الدرس.</p></div>`;
    }
    case 'dialogue': return dialogueBlock(DIALOGUE_BY_ID[b.id]);
    case 'ordonnance': return ordonnanceBlock();
    case 'boite': return boxBlock();
    case 'notice':
      return `<div class="b-notice"><h2 class="bh">أقسام النشرة الداخلية <span ${F} class="muted">(la notice)</span></h2><ol>${SAMPLE_NOTICE.map((n) => `<li>${sayable(n.h)}<span class="muted">${esc(n.ar)}</span></li>`).join('')}</ol></div>`;
    default: return '';
  }
}

export function dialogueBlock(d) {
  if (!d) return '';
  const showTr = get().settings.showTr;
  return `<section class="dlg ${showTr ? '' : 'hide-tr'}" data-dlg="${d.id}">
    <div class="dlg-bar"><button class="btn-secondary dlg-play">${icon('play')}<span>${t('listenAll')}</span></button><button class="btn-ghost dlg-tr" aria-pressed="${showTr}">${icon(showTr ? 'eye' : 'eyeoff')}<span>${t('translation')}</span></button></div>
    <p class="dlg-set muted">${esc(d.setting)}</p>
    <ol class="dlg-lines">${d.lines.map(([who, f, a], i) => `<li class="ln ${who === d.you ? 'me' : ''}" data-i="${i}"><span class="who">${esc(who)}</span><p class="say" ${F} role="button" tabindex="0" data-say="${esc(f)}">${esc(f)}</p><p class="tr-line">${esc(a)}</p></li>`).join('')}</ol>
  </section>`;
}

function markTerms(str, terms, used) {
  let s = str;
  terms.forEach(([term], k) => {
    if (used.has(k)) return;
    const i = s.indexOf(term);
    if (i < 0) return;
    used.add(k);
    s = s.slice(0, i) + `\u0001${k}\u0002` + s.slice(i + term.length);
  });
  return esc(s).replace(/\u0001(\d+)\u0002/g, (_, k) => `<button class="term" data-term="${k}">${esc(terms[k][0])}</button>`);
}

function ordonnanceBlock() {
  const O = SAMPLE_ORDONNANCE;
  const terms = [...O.terms].sort((a, b) => b[0].length - a[0].length);
  const used = new Set();
  const m = (s) => markTerms(s, terms, used);
  const doc = `<div class="doc ordo" ${F}>
    <div class="doc-head"><p class="doc-dr">${m(O.doctor)}</p><p>${m(O.specialty)}</p><p class="small">${m(O.address)}</p></div>
    <p class="doc-date">${m(O.date)}</p>
    <p class="doc-pat">${m(O.patient)}</p>
    <ol class="doc-lines">${O.lines.map((l) => `<li><p class="dl-name">${m(l.name)}</p><p>${m(l.form)}</p><p>${m(l.poso)}</p><p>${m(l.dur)}</p></li>`).join('')}</ol>
    <p class="doc-foot">${m(O.footer)}</p>
  </div>`;
  return `<div class="b-doc" data-terms="ordo">${inlay(doc, 'paper')}<p class="term-exp" aria-live="polite">اضغط على أي عبارة مسطّرة لترى معناها.</p><p class="fine">${esc(PHARMA_DISCLAIMER)}</p></div>`;
}
function boxBlock() {
  const B = SAMPLE_BOX;
  const terms = [...B.terms].sort((a, b) => b[0].length - a[0].length);
  const used = new Set();
  const m = (s) => markTerms(s, terms, used);
  const doc = `<div class="doc box" ${F}>
    <div class="box-front"><p class="box-brand">${m(B.brand)}</p><p class="box-dci">${m(B.dci)} <b>${m(B.dose)}</b></p><p>${m(B.form)}</p><p class="small">${m(B.count)} · ${m(B.route)}</p></div>
    <div class="box-side"><p>${m(B.lot)}</p><p>${m(B.exp)}</p><p class="small">${m(B.storage)}</p><p class="small">${m(B.warning)}</p><p class="small muted">${esc(B.lab)}</p></div>
  </div>`;
  return `<div class="b-doc" data-terms="box">${inlay(doc, 'paper')}<p class="term-exp" aria-live="polite">اضغط على أي عبارة مسطّرة لترى معناها.</p><p class="fine">${esc(PHARMA_DISCLAIMER)}</p></div>`;
}

// ربط التفاعل بعد إدراج الكتل
export function mountBlocks(root) {
  const cleanups = [];
  root.addEventListener('click', (e) => {
    const ls = e.target.closest('[data-say-seq]');
    if (ls) { const [a, b] = ls.dataset.saySeq.split('|'); speak(a, { el: ls }).then(() => speak(b, { el: ls })); return; }
    const num = e.target.closest('.num[data-say]');
    if (num) { speak(num.dataset.say, { el: num }); return; }
    const wr = e.target.closest('[data-word]');
    if (wr) { openWord(wr.dataset.word); return; }
    const more = e.target.closest('[data-more]');
    if (more) { more.closest('.b-vocab').classList.add('all'); more.remove(); return; }
    const term = e.target.closest('.term');
    if (term) {
      const box = term.closest('.b-doc');
      const src = box.dataset.terms === 'ordo' ? SAMPLE_ORDONNANCE.terms : SAMPLE_BOX.terms;
      const sorted = [...src].sort((a, b) => b[0].length - a[0].length);
      const [fr, ar] = sorted[+term.dataset.term];
      $$('.term.on', box).forEach((x) => x.classList.remove('on'));
      term.classList.add('on');
      $('.term-exp', box).innerHTML = `<span lang="fr" dir="ltr" class="fr-in">${esc(fr)}</span> · ${esc(ar)}`;
      speak(fr);
      return;
    }
    const tr = e.target.closest('.dlg-tr');
    if (tr) {
      const d = tr.closest('.dlg'); const on = d.classList.toggle('hide-tr') === false;
      tr.setAttribute('aria-pressed', on); tr.querySelector('svg').outerHTML = icon(on ? 'eye' : 'eyeoff');
      setSetting('showTr', on);
      return;
    }
    const pl = e.target.closest('.dlg-play');
    if (pl) {
      const d = pl.closest('.dlg');
      if (d._ctl) { d._ctl.stop(); d._ctl = null; pl.innerHTML = `${icon('play')}<span>${t('listenAll')}</span>`; return; }
      const lines = $$('.ln', d);
      pl.innerHTML = `${icon('stop')}<span>${t('stop')}</span>`;
      speakSequence(lines.map((l) => l.querySelector('[data-say]').dataset.say), {
        onLine: (i) => { lines.forEach((l, k) => l.classList.toggle('now', k === i)); if (i >= 0) lines[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
      }).then((ctl) => { d._ctl = ctl; ctl.done.then(() => { d._ctl = null; pl.innerHTML = `${icon('play')}<span>${t('listenAll')}</span>`; }); });
    }
  });
  cleanups.push(() => stopSpeaking());
  return () => cleanups.forEach((f) => f());
}
