import { esc, arx } from '../ui.js';
import { DIALOGUES } from '../../data/dialogues.js';
import { isDone } from '../store.js';
import { code } from '../course.js';
import { t } from '../i18n.js';

const row = (d) => `<li class="lrow ${isDone(d.id) ? 'd' : ''}"><a href="#/lesson/${d.id}"><i class="dia" aria-hidden="true"></i><span class="lt"><span class="lt-ar">${arx(d.title.ar)}</span><span class="lt-fr" lang="fr" dir="ltr">${esc(d.title.fr)}</span><span class="muted small">${esc(d.setting)}</span></span><span class="lm"><span class="code" dir="ltr">${code(d.id)}</span><span class="muted" dir="ltr">${d.level.toUpperCase()}</span></span></a></li>`;

export default function dialogues(root) {
  const gen = DIALOGUES.filter((d) => d.domain === 'general');
  const ph = DIALOGUES.filter((d) => d.domain === 'pharma');
  root.innerHTML = `<div class="page dialogues">
    <header class="page-head"><h1>${t('dialogues')}</h1><p class="muted">مواقف واقعية من الحياة في موريتانيا. استمع إلى الحوار كاملًا، وأظهر الترجمة أو أخفها، ثم تدرّب على اختيار الرد وإكمال الجمل.</p></header>
    <section><h2>الحياة اليومية</h2><ol class="lessons">${gen.map(row).join('')}</ol></section>
    <section class="is-pharma"><h2>في الصيدلية</h2><ol class="lessons">${ph.map(row).join('')}</ol></section>
  </div>`;
}
