// بطاقة الكلمة الكاملة: نطق، أداة، جمع، مثال، ومكانها في المراجعة.
import { esc, icon, sheet, inlay, toast } from './ui.js';
import { wordById, display, defArticle, indefArticle, plural, posLabel, genderLabel, TOPICS, LEVEL_NAMES } from './lex.js';
import { get, hasCard, addCards, removeCard, toggleStar, stage, removeCustom } from './store.js';
import { speak } from './speech.js';
import { t } from './i18n.js';

export const STAGE_AR = ['جديدة', 'قيد التعلّم', 'مألوفة', 'راسخة', 'متقنة'];
export const stageDots = (n) => `<span class="stage" aria-label="${STAGE_AR[n]}">${[1, 2, 3, 4].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;

export function openWord(id, onChange) {
  const w = wordById(id);
  if (!w) return;
  const s = get();
  const custom = id.startsWith('my-');
  const card = s.cards[id];
  const st = stage(card);
  const showTr = s.settings.translit && w.tr && (w.level === 'pre' || w.level === 'a1');
  const due = card?.seen ? new Date(card.due) : null;
  const rows = [];
  if (!custom) {
    rows.push(['النوع', `${posLabel(w.pos)}${genderLabel(w) ? ' · ' + genderLabel(w) : ''}`]);
    if (w.pos === 'n') {
      rows.push(['مع الأداة', `<span lang="fr" dir="ltr">${esc(indefArticle(w) + w.fr)} · ${esc(defArticle(w) + w.fr)}</span>`]);
      const pl = plural(w);
      if (pl) rows.push(['الجمع', `<span lang="fr" dir="ltr">des ${esc(pl)}</span>`]);
    }
    if (w.fem) rows.push(['المؤنث', `<span lang="fr" dir="ltr">${esc(w.fem)}</span>`]);
    rows.push(['الموضوع', `${esc(TOPICS[w.topic]?.ar || '')} · <span dir="ltr">${LEVEL_NAMES[w.level] || ''}</span>`]);
  } else if (w.note) rows.push(['ملاحظة', esc(w.note)]);
  rows.push(['المراجعة', card ? `${STAGE_AR[st]} ${stageDots(st)}${due ? ` · <span class="muted">الموعد: ${due.toLocaleDateString('ar-u-nu-latn', { day: 'numeric', month: 'long' })}</span>` : ''}` : 'ليست في المراجعة بعد']);

  const html = `
    ${inlay(`<div class="ws-head"><p class="ws-word" lang="fr" dir="ltr">${esc(custom ? w.fr : display(w))}</p>
      ${w.ipa ? `<p class="ipa" dir="ltr">[${esc(w.ipa)}]</p>` : ''}
      ${showTr ? `<p class="translit">${esc(w.tr)} <span class="muted">· تقريب عربي</span></p>` : ''}
      <p class="ws-ar">${esc(w.ar)}</p>
      <div class="ws-play"><button class="btn-ghost" data-act="say">${icon('speaker')}<span>استمع</span></button><button class="btn-ghost" data-act="slow">${icon('turtle')}<span>${t('speakSlow')}</span></button></div></div>`, 'ws-frame')}
    <dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    ${w.ex ? `<div class="ws-ex"><p class="say" lang="fr" dir="ltr" role="button" tabindex="0" data-say="${esc(w.ex)}">${esc(w.ex)}</p><p class="muted">${esc(w.exAr)}</p></div>` : ''}
    <div class="ws-actions">
      <button class="btn-secondary" data-act="star" aria-pressed="${s.mydict.includes(id)}">${icon('star')}<span>${s.mydict.includes(id) ? 'في قاموسي' : 'أضف إلى قاموسي'}</span></button>
      <button class="btn-secondary" data-act="card">${icon(hasCard(id) ? 'check' : 'plus')}<span>${hasCard(id) ? t('inReview') : t('addToReview')}</span></button>
      ${custom ? `<button class="btn-ghost danger" data-act="del">حذف الكلمة</button>` : ''}
    </div>`;
  sheet(html, {
    label: w.fr,
    onMount: (el, close) => {
      setTimeout(() => speak(w.fr), 250);
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-act]');
        if (!b) return;
        const a = b.dataset.act;
        if (a === 'say') speak(custom ? w.fr : display(w), { el: b });
        if (a === 'slow') speak(custom ? w.fr : display(w), { rate: 0.55, el: b });
        if (a === 'star') { toggleStar(id); const on = get().mydict.includes(id); b.setAttribute('aria-pressed', on); b.querySelector('span').textContent = on ? 'في قاموسي' : 'أضف إلى قاموسي'; onChange?.(); }
        if (a === 'card') {
          if (hasCard(id)) { removeCard(id); b.innerHTML = `${icon('plus')}<span>${t('addToReview')}</span>`; toast('أُزيلت من المراجعة'); }
          else { addCards([id]); b.innerHTML = `${icon('check')}<span>${t('inReview')}</span>`; toast('أُضيفت إلى المراجعة'); }
          onChange?.();
        }
        if (a === 'del') { removeCustom(id); close(); onChange?.(); toast('حُذفت الكلمة'); }
      });
    },
  });
}
