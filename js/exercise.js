// محرك التمارين: يعرض تمرينًا واحدًا ويعيد النتيجة مع شرح عربي فوري.
import { esc, rich, icon, shuffle, $, $$ } from './ui.js';
import { checkFr, checkAr, normFr } from './check.js';
import { checkConj, conjugate, TENSES, VERB_AR, PRONOUNS, PRONOUNS_AR } from './conj.js';
import { speak } from './speech.js';
import { t } from './i18n.js';

const frAttr = 'lang="fr" dir="ltr"';
const playBtns = (say) => `<div class="play-row"><button class="play-big" data-play="${esc(say)}" aria-label="استمع">${icon('speaker')}</button><button class="btn-ghost slow" data-play-slow="${esc(say)}">${icon('turtle')}<span>${t('speakSlow')}</span></button></div>`;
const optList = (ex, isFr) => `<div class="opts" role="list">${ex.o.map((o, i) => `<button class="opt ${isFr ? 'is-fr' : ''}" data-i="${i}" ${isFr ? frAttr : ''}><span class="opt-k" aria-hidden="true">${i + 1}</span><span class="opt-t">${isFr ? esc(o) : rich(o)}</span></button>`).join('')}</div>`;
const inputBox = (ph = '', ar = false) => `<div class="answer-box"><input class="ans-in" type="text" ${ar ? 'lang="ar" dir="rtl"' : frAttr} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(ph)}" enterkeyhint="done"></div>`;
const checkBtn = () => `<button class="btn-primary check-btn" disabled>${t('check')}</button>`;

export function renderExercise(host, ex, onResult, { autofocus = true, autoplay = true } = {}) {
  let answered = false;
  const finish = (res) => {
    if (answered) return;
    answered = true;
    host.classList.add('answered');
    $$('button.opt, .ans-in, .check-btn, .tok', host).forEach((b) => { b.disabled = true; });
    onResult({ why: ex.why, ...res });
  };
  const H = (s) => `<h2 class="ex-q">${s}</h2>`;
  let html = '';

  switch (ex.t) {
    case 'mcq':
      html = H(rich(ex.q)) + optList(ex, !!ex.fr);
      break;
    case 'listen':
      html = H(ex.prompt ? rich(ex.prompt) : 'استمع ثم اختر ما سمعته') + playBtns(ex.say) + optList(ex, !!(ex.fr || ex.num));
      break;
    case 'reply':
      html = `<div class="ctx">${ex.ctx.map(([who, f, a]) => `<div class="bubble"><span class="who">${esc(who)}</span><p class="say" ${frAttr} role="button" tabindex="0" data-say="${esc(f)}">${esc(f)}</p><p class="tr-line">${esc(a)}</p></div>`).join('')}</div>` + H('اختر الرد المناسب') + optList(ex, true);
      break;
    case 'fill': {
      const parts = ex.s.split('___');
      html = H('أكمل الجملة') + `<p class="sentence" ${frAttr}>${esc(parts[0])}<span class="slot">&nbsp;</span>${esc(parts[1] || '')}</p>${ex.ar ? `<p class="hint-ar">${esc(ex.ar)}</p>` : ''}`;
      if (ex.o) { const o = shuffle(ex.o); ex._o = o; html += `<div class="chips">${o.map((x, i) => `<button class="opt chip is-fr" ${frAttr} data-i="${i}">${esc(x)}</button>`).join('')}</div>`; }
      else html += inputBox('…') + checkBtn();
      break;
    }
    case 'order': {
      const end = (ex.s.match(/\s*[?!.]+$/) || [''])[0];
      const body = ex.s.slice(0, ex.s.length - end.length);
      const toks = body.split(/\s+/);
      ex._end = end; ex._toks = toks;
      let sh = shuffle(toks.map((w, i) => ({ w, i })));
      if (sh.every((x, k) => x.i === k) && toks.length > 1) sh = sh.reverse();
      html = H('رتّب الكلمات لتكوّن الجملة') + `<p class="hint-ar">${esc(ex.ar)}</p><div class="order-zone" ${frAttr} aria-label="جملتك"></div><div class="order-end" ${frAttr}>${esc(end.trim())}</div><div class="bank" ${frAttr}>${sh.map((x) => `<button class="tok" data-w="${esc(x.w)}">${esc(x.w)}</button>`).join('')}</div>` + checkBtn();
      break;
    }
    case 'tr':
      html = H(ex.dir === 'fr' ? 'ترجم إلى العربية' : 'ترجم إلى الفرنسية') + `<p class="src ${ex.dir === 'fr' ? 'is-fr' : ''}" ${ex.dir === 'fr' ? frAttr : ''}>${ex.dir === 'fr' ? esc(ex.src) : rich(ex.src)}</p>` + inputBox(ex.dir === 'fr' ? 'اكتب الترجمة' : 'Écrivez en français', ex.dir === 'fr') + checkBtn();
      break;
    case 'conj': {
      const p = ex.p;
      const sub = ex.tense === 'imperatif' ? `<span class="sub-ar">${PRONOUNS_AR[p]} (أمر)</span>` : `<span class="sub" ${frAttr}>${PRONOUNS[p]}</span>`;
      html = H(`صرّف {${ex.v}} <span class="muted">(${esc(VERB_AR[ex.v] || '')})</span> في ${TENSES[ex.tense].ar}`) + `<div class="conj-line">${sub}${inputBox('…')}</div>` + checkBtn();
      break;
    }
    case 'match': {
      const L = shuffle(ex.pairs.map((p, i) => ({ s: p[0], i })));
      const R = shuffle(ex.pairs.map((p, i) => ({ s: p[1], i })));
      html = H('صِل كل كلمة بمعناها') + `<div class="match"><div class="col" ${frAttr}>${L.map((x) => `<button class="tok m" data-side="l" data-i="${x.i}">${esc(x.s)}</button>`).join('')}</div><div class="col" lang="ar" dir="rtl">${R.map((x) => `<button class="tok m" data-side="r" data-i="${x.i}">${esc(x.s)}</button>`).join('')}</div></div>`;
      break;
    }
    case 'dict':
      html = H(ex.prompt ? rich(ex.prompt) : 'اكتب ما تسمعه بالفرنسية') + playBtns(ex.say) + (ex.hint ? `<p class="hint-ar">${esc(ex.hint)}</p>` : '') + inputBox(ex.num ? '0' : '…') + checkBtn();
      break;
    case 'write':
      html = H(rich(ex.q)) + `<div class="answer-box"><textarea class="ans-in" rows="3" ${frAttr} spellcheck="false" placeholder="Écrivez ici…"></textarea></div><p class="fine">التحقق الآلي هنا يفحص وجود العناصر المطلوبة فقط، ولا يكتشف كل الأخطاء. قارن جملتك بالنموذج.</p>` + checkBtn();
      break;
    default:
      html = '<p>تمرين غير معروف</p>';
  }
  host.innerHTML = `<div class="ex ex-${ex.t}">${html}</div>`;

  // التشغيل
  host.addEventListener('click', (e) => {
    const p = e.target.closest('[data-play]');
    if (p) speak(p.dataset.play, { el: p });
    const s = e.target.closest('[data-play-slow]');
    if (s) speak(s.dataset.playSlow, { rate: 0.6, el: s });
  });
  if (autoplay && (ex.t === 'listen' || ex.t === 'dict')) setTimeout(() => speak(ex.say, { el: $('.play-big', host) }), 350);

  const inp = $('.ans-in', host);
  const cb = $('.check-btn', host);
  if (inp && cb) {
    inp.addEventListener('input', () => { cb.disabled = !inp.value.trim(); });
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && inp.value.trim()) { e.preventDefault(); cb.click(); } });
    if (autofocus) setTimeout(() => inp.focus({ preventScroll: true }), 400);
  }

  // اختيار من متعدد
  if (['mcq', 'listen', 'reply'].includes(ex.t)) {
    host.addEventListener('click', (e) => {
      const b = e.target.closest('button.opt');
      if (!b || answered) return;
      const i = +b.dataset.i;
      const ok = i === ex.a;
      b.classList.add(ok ? 'ok' : 'bad');
      $$('button.opt', host)[ex.a]?.classList.add('ok');
      const expected = ex.o[ex.a];
      finish({ ok, expected, isFr: !!(ex.fr || ex.num || ex.t === 'reply'), user: ex.o[i] });
    });
  }

  if (ex.t === 'fill') {
    const slot = $('.slot', host);
    if (ex.o) host.addEventListener('click', (e) => {
      const b = e.target.closest('button.opt');
      if (!b || answered) return;
      const v = ex._o[+b.dataset.i];
      slot.textContent = v; slot.classList.add('filled');
      const res = checkFr(v, ex.a);
      b.classList.add(res.ok ? 'ok' : 'bad');
      slot.classList.add(res.ok ? 'ok' : 'bad');
      finish({ ok: res.ok, expected: ex.s.replace('___', ex.a[0]), isFr: true, user: v });
    });
    else cb.addEventListener('click', () => {
      const res = checkFr(inp.value, ex.a);
      slot.textContent = inp.value.trim(); slot.classList.add('filled', res.ok ? 'ok' : 'bad');
      finish({ ...res, expected: ex.s.replace('___', res.expected), isFr: true, user: inp.value });
    });
  }

  if (ex.t === 'order') {
    const zone = $('.order-zone', host), bank = $('.bank', host);
    const sync = () => { cb.disabled = bank.querySelectorAll('.tok').length > 0; };
    host.addEventListener('click', (e) => {
      const tk = e.target.closest('.tok');
      if (!tk || answered) return;
      (tk.parentElement === bank ? zone : bank).appendChild(tk);
      sync();
    });
    cb.addEventListener('click', () => {
      const got = $$('.tok', zone).map((x) => x.dataset.w).join(' ');
      const ok = normFr(got) === normFr(ex._toks.join(' '));
      zone.classList.add(ok ? 'ok' : 'bad');
      finish({ ok, expected: ex.s, isFr: true, user: got + ex._end });
    });
  }

  if (ex.t === 'tr') cb.addEventListener('click', () => {
    const res = ex.dir === 'fr' ? checkAr(inp.value, ex.a) : checkFr(inp.value, ex.a);
    finish({ ...res, isFr: ex.dir !== 'fr', user: inp.value, canOverride: !res.ok });
  });

  if (ex.t === 'conj') cb.addEventListener('click', () => {
    const res = checkConj(inp.value, ex.v, ex.tense, ex.p);
    const row = conjugate(ex.v, ex.tense)[ex.p];
    finish({ ok: res.ok, accent: res.accent, expected: row.full, speakText: row.speak, isFr: true, user: inp.value, why: res.ok ? (res.accent ? res.msg : null) : res.msg });
  });

  if (ex.t === 'dict') cb.addEventListener('click', () => {
    let res;
    if (ex.num) {
      const v = inp.value.replace(/\s/g, '');
      res = { ok: ex.a.some((a) => a.replace(/\s/g, '') === v) || checkFr(inp.value, ex.a.slice(1)).ok, expected: `${ex.a[0]} — ${ex.a[1] || ''}` };
    } else res = checkFr(inp.value, ex.a);
    finish({ ...res, expected: ex.num ? res.expected : res.expected, speakText: ex.say, isFr: true, user: inp.value });
  });

  if (ex.t === 'write') cb.addEventListener('click', () => {
    const v = normFr(inp.value);
    const miss = ex.req.filter((r) => !new RegExp(r.re, 'i').test(v));
    const ok = miss.length === 0 && v.split(' ').length >= 3;
    const why = ok ? 'جملتك تحتوي العناصر المطلوبة. قارنها بالنموذج.' : [...miss.map((m) => m.hint), ...(v.split(' ').length < 3 ? ['اكتب جملة كاملة.'] : [])].join(' · ');
    finish({ ok, expected: ex.model, isFr: true, user: inp.value, why, canOverride: !ok });
  });

  if (ex.t === 'match') {
    let sel = null, mistakes = 0, left = ex.pairs.length;
    host.addEventListener('click', (e) => {
      const b = e.target.closest('.tok.m');
      if (!b || answered || b.classList.contains('done')) return;
      if (b.dataset.side === 'l') speak(b.textContent);
      if (!sel || sel.dataset.side === b.dataset.side) { sel?.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
      if (sel.dataset.i === b.dataset.i) {
        [sel, b].forEach((x) => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
        sel = null; left--;
        if (!left) finish({ ok: mistakes === 0, mistakes, expected: null, why: mistakes ? `أكملت المطابقة مع ${mistakes} ${mistakes === 1 ? 'خطأ' : 'أخطاء'}.` : 'كل المطابقات صحيحة.' });
      } else {
        mistakes++;
        [sel, b].forEach((x) => { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake', 'sel'), 450); });
        sel = null;
      }
    });
  }

  // اختصارات لوحة المفاتيح: 1-4 للخيارات
  host._key = (e) => {
    if (answered || /input|textarea/i.test(document.activeElement?.tagName)) return;
    const n = +e.key;
    if (n >= 1 && n <= 9) $$('button.opt', host)[n - 1]?.click();
  };
  document.addEventListener('keydown', host._key);
  return () => document.removeEventListener('keydown', host._key);
}
