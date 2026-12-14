import { esc, icon, mountInlays, arx } from '../ui.js';
import { get, touchLesson, isDone } from '../store.js';
import { lesson, code, levelOfLesson, LEVEL_BY_ID, MAIN_PATH, PHARMA_PATH } from '../course.js';
import { renderBlock, mountBlocks } from '../blocks.js';
import { PHARMA_DISCLAIMER } from '../../data/pharma.js';
import { t } from '../i18n.js';

export default function lessonView(root, [id]) {
  const L = lesson(id);
  if (!L) { root.innerHTML = `<div class="page"><h1>الدرس غير موجود</h1><a href="#/path">${t('path')}</a></div>`; return; }
  touchLesson(id);
  const lv = levelOfLesson(id);
  const isPh = lv === 'pharma' || L.track === 'pharma' || id.startsWith('PHD');
  const backHref = isPh ? '#/pharma' : id.startsWith('DIA') ? '#/dialogues' : '#/path';
  const seq = isPh && PHARMA_PATH.includes(id) ? PHARMA_PATH : MAIN_PATH;
  const i = seq.indexOf(id);
  const prev = i > 0 ? seq[i - 1] : null, next = i >= 0 && i < seq.length - 1 ? seq[i + 1] : null;
  const st = get().lessons[id];

  root.innerHTML = `<article class="page lesson ${isPh ? 'is-pharma' : ''}">
    <a class="back" href="${backHref}">${icon('arrow', 'flip-back')}<span>${t('back')}</span></a>
    <header class="lesson-head">
      <div class="lh-row"><h1>${arx(L.title.ar)}</h1><span class="code" dir="ltr">${code(id)}</span></div>
      <p class="disp lesson-fr" lang="fr" dir="ltr">${esc(L.title.fr)}</p>
      <p class="lesson-sum">${arx(L.summary)}</p>
      <p class="muted"><span dir="ltr">${LEVEL_BY_ID[lv]?.code || (isPh ? 'Pharma' : '')}</span> · ${L.minutes} ${t('minutes')}${st?.done ? ` · أُنجز بنتيجة ${Math.round((st.best || 0) * 100)}٪` : ''}</p>
    </header>
    ${isPh && !L.blocks.some((b) => b.type === 'ordonnance' || b.type === 'boite') ? `<p class="fine disclaimer">${esc(PHARMA_DISCLAIMER)}</p>` : ''}
    <div class="blocks">${L.blocks.map((b) => { try { return renderBlock(b, L); } catch (e) { console.error('block', b.type, e); return ''; } }).join('')}</div>
    <a class="btn-primary wide lesson-cta" href="#/practice/${id}">${t('startPractice')}${icon('arrow', 'flip')}</a>
    <footer class="lesson-foot">
      <nav class="prevnext">${prev ? `<a href="#/lesson/${prev}" class="muted">${icon('chevron', 'flip-back')}<span dir="ltr">${code(prev)}</span></a>` : '<span></span>'}${next ? `<a href="#/lesson/${next}" class="muted"><span dir="ltr">${code(next)}</span>${isDone(next) ? '' : ''}${icon('chevron', 'flip')}</a>` : ''}</nav>
    </footer>
  </article>`;
  mountInlays(root);
  return mountBlocks(root);
}
