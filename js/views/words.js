import { esc, icon, sheet, toast, nf, $ } from '../ui.js';
import { get, stage, addCustom } from '../store.js';
import { VOCAB, TOPICS, display, genderLabel, posLabel, wordById } from '../lex.js';
import { searchKey, normAr } from '../check.js';
import { openWord, stageDots } from '../wordsheet.js';
import { t, tt } from '../i18n.js';

const LVL = [['all', 'الكل'], ['mine', 'قاموسي'], ['pre', 'Pre-A1'], ['a1', 'A1'], ['a2', 'A2'], ['pharma', 'صيدلة']];

export default function words(root, [openId], { query = {} } = {}) {
  const st = { q: '', f: 'all', topic: TOPICS[query.topic] ? query.topic : '', limit: 80 };
  root.innerHTML = `<div class="page words">
    <header class="page-head row"><h1>${t('words')}</h1><button class="btn-secondary" data-add>${icon('plus')}<span>${t('addWord')}</span></button></header>
    <div class="search">${icon('search')}<input type="search" placeholder="${t('search')}" aria-label="${t('search')}" autocomplete="off" spellcheck="false"></div>
    <div class="chips filters" role="group" aria-label="تصفية">${LVL.map(([k, l]) => `<button class="chip seg ${k === 'all' ? 'on' : ''}" data-f="${k}" ${/^(Pre|A)/.test(l) ? 'dir="ltr"' : ''}>${l}</button>`).join('')}</div>
    <label class="topic-sel"><span class="muted">الموضوع</span><select><option value="">كل المواضيع</option>${Object.entries(TOPICS).map(([k, v]) => `<option value="${k}">${esc(v.ar)} · ${esc(v.fr)}</option>`).join('')}</select></label>
    <p class="count muted" aria-live="polite"></p>
    <ul class="wlist big"></ul>
    <button class="btn-ghost wide more" hidden>عرض المزيد</button>
  </div>`;
  $('select', root).value = st.topic;
  const list = $('.wlist', root), count = $('.count', root), more = $('.more', root);

  function items() {
    const s = get();
    let W = [...VOCAB, ...s.custom.map((c) => ({ ...c, pos: 'custom', topic: '', level: '' }))];
    if (st.f === 'mine') W = W.filter((w) => s.mydict.includes(w.id));
    else if (st.f === 'pharma') W = W.filter((w) => w.domain === 'pharma');
    else if (st.f !== 'all') W = W.filter((w) => w.level === st.f);
    if (st.topic) W = W.filter((w) => w.topic === st.topic);
    if (st.q) {
      const qf = searchKey(st.q), qa = normAr(st.q);
      const isAr = /[؀-ۿ]/.test(st.q);
      W = W.filter((w) => (isAr ? normAr(w.ar).includes(qa) : searchKey(w.fr).includes(qf) || searchKey(w.ex || '').includes(qf)))
        .sort((a, b) => (isAr ? 0 : (searchKey(a.fr).startsWith(qf) ? 0 : 1) - (searchKey(b.fr).startsWith(qf) ? 0 : 1)));
    }
    return W;
  }
  function draw() {
    const s = get();
    const W = items();
    count.textContent = `${nf(W.length)} ${tt('كلمة', 'mots')}`;
    list.innerHTML = W.slice(0, st.limit).map((w) => {
      const c = s.cards[w.id];
      return `<li><button class="wrow" data-word="${w.id}"><span class="wf" lang="fr" dir="ltr">${esc(w.pos === 'custom' ? w.fr : display(w))}</span><span class="wa">${esc(w.ar)}</span><span class="wg muted">${w.pos === 'custom' ? 'كلمتي' : esc(genderLabel(w) || posLabel(w.pos))}</span>${c ? stageDots(stage(c)) : '<span class="stage"></span>'}${s.mydict.includes(w.id) ? icon('star', 'sm starred') : ''}</button></li>`;
    }).join('') || `<li class="empty-row muted">${st.f === 'mine' ? 'قاموسك فارغ. افتح أي كلمة واضغط «أضف إلى قاموسي»، أو أضف كلمة جديدة.' : 'لا نتائج. جرّب كلمة أخرى أو اكتبها دون علامات.'}</li>`;
    more.hidden = W.length <= st.limit;
  }
  let tm;
  $('input', root).addEventListener('input', (e) => { clearTimeout(tm); tm = setTimeout(() => { st.q = e.target.value.trim(); st.limit = 80; draw(); }, 120); });
  $('.filters', root).addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    st.f = b.dataset.f; st.limit = 80;
    root.querySelectorAll('[data-f]').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  });
  $('select', root).addEventListener('change', (e) => { st.topic = e.target.value; draw(); });
  more.addEventListener('click', () => { st.limit += 120; draw(); });
  list.addEventListener('click', (e) => { const b = e.target.closest('[data-word]'); if (b) openWord(b.dataset.word, draw); });
  $('[data-add]', root).addEventListener('click', () => addForm(draw));
  draw();
  if (openId && wordById(openId)) openWord(openId, draw);
}

function addForm(after) {
  sheet(`<h2 class="sheet-title">${t('addWord')}</h2>
    <form class="form" novalidate>
      <label><span>الكلمة بالفرنسية (مع الأداة إن كانت اسمًا)</span><input name="fr" lang="fr" dir="ltr" required autocomplete="off" spellcheck="false" placeholder="une seringue"></label>
      <label><span>المعنى بالعربية</span><input name="ar" required autocomplete="off" placeholder="حقنة"></label>
      <label><span>ملاحظة (اختياري)</span><input name="note" autocomplete="off"></label>
      <p class="fine">تُحفظ الكلمة في قاموسك وتدخل المراجعة المتباعدة. تحقّق من كتابتها وأداتها في مصدر موثوق.</p>
      <button class="btn-primary wide" type="submit">حفظ</button>
    </form>`, {
    label: t('addWord'),
    onMount: (el, close) => {
      el.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        const fr = String(f.get('fr')).trim(), ar = String(f.get('ar')).trim();
        if (!fr || !ar) { toast('اكتب الكلمة ومعناها'); return; }
        addCustom({ fr, ar, note: String(f.get('note')).trim() });
        close(); toast('أُضيفت الكلمة إلى قاموسك والمراجعة'); after();
      });
      setTimeout(() => el.querySelector('input').focus(), 250);
    },
  });
}
