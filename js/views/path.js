import { esc, icon, chain, arx } from '../ui.js';
import { get, isDone } from '../store.js';
import { LEVELS, lesson, code, nextLesson, levelStats, chainStates } from '../course.js';
import { t } from '../i18n.js';

const kindLabel = (L) => (L.id.startsWith('DIA') ? 'حوار' : L.id.startsWith('FON') ? 'تأسيس' : L.track === 'grammar' ? 'قواعد' : 'درس');

export const lessonRow = (id, cur) => {
  const L = lesson(id);
  const s = get().lessons[id];
  const state = isDone(id) ? 'd' : id === cur ? 'c' : '';
  return `<li class="lrow ${state}"><a href="#/lesson/${id}"><i class="dia" aria-hidden="true"></i><span class="lt"><span class="lt-ar">${arx(L.title.ar)}</span><span class="lt-fr" lang="fr" dir="ltr">${esc(L.title.fr)}</span></span><span class="lm"><span class="code" dir="ltr">${code(id)}</span><span class="muted">${kindLabel(L)} · ${L.minutes} ${t('minutes')}${s?.best != null && s.done ? ` · ${Math.round(s.best * 100)}٪` : ''}</span></span></a></li>`;
};

export default function path(root) {
  const cur = nextLesson();
  root.innerHTML = `<div class="page path">
    <header class="page-head"><h1>${t('path')}</h1><p class="muted">من الحروف الأولى إلى A2، بالترتيب المقترح. كل الدروس مفتوحة، ويمكنك الرجوع إلى أي درس.</p></header>
    <a class="track-link" href="#/pharma"><span lang="fr" dir="ltr" class="disp amber">Français pharmaceutique</span><span class="muted">مسار موازٍ يمكن بدؤه مع الأساسيات</span>${icon('chevron', 'flip')}</a>
    ${LEVELS.map((lv) => {
      if (lv.status !== 'available') {
        return `<section class="level planned"><header class="lv-head"><h2><span class="lv-code" dir="ltr">${lv.code}</span> ${esc(lv.name.ar)}</h2><span class="tag">${t('planned')}</span></header><p class="muted">المحاور المخطط لها، ولا توجد دروس منشورة بعد:</p><ul class="planned-list">${lv.planned.map((p) => `<li>${esc(p)}</li>`).join('')}</ul></section>`;
      }
      const st = levelStats(lv.id);
      return `<section class="level" id="lv-${lv.id}"><header class="lv-head"><h2><span class="lv-code" dir="ltr">${lv.code}</span> ${esc(lv.name.ar)}</h2><span class="muted" dir="ltr">${st.done} / ${st.total}</span></header><p class="muted lv-goal">${esc(lv.goal)}</p>${chain(chainStates(lv.path, cur), lv.code)}<ol class="lessons">${lv.path.map((id) => lessonRow(id, cur)).join('')}</ol></section>`;
    }).join('')}
  </div>`;
  if (cur) requestAnimationFrame(() => root.querySelector('.lrow.c')?.scrollIntoView({ block: 'center' }));
}
