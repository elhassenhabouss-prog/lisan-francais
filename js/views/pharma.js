import { esc, icon, chain, inlay, mountInlays, arx } from '../ui.js';
import { PHARMA_PATH, levelStats, chainStates, pharmaNext, lesson } from '../course.js';
import { PHARMA_DISCLAIMER } from '../../data/pharma.js';
import { DIALOGUES } from '../../data/dialogues.js';
import { TOPICS } from '../lex.js';
import { lessonRow } from './path.js';

export default function pharma(root) {
  const st = levelStats('pharma');
  const cur = pharmaNext();
  const dl = DIALOGUES.filter((d) => d.domain === 'pharma');
  root.innerHTML = `<div class="page pharma is-pharma">
    <header class="page-head"><h1 lang="fr" dir="ltr" class="disp amber big">Français pharmaceutique</h1><p>الفرنسية المهنية للعمل في الصيدلية: الجسم والأعراض، والأشكال الدوائية، وقراءة الوصفة، والوحدات، والتخزين، والتواصل مع الزبائن والموردين.</p></header>
    ${inlay(`<p class="disc"><strong>للغة فقط.</strong> ${esc(PHARMA_DISCLAIMER)}</p>`, 'disc-frame')}
    <section class="level"><header class="lv-head"><h2>دروس المسار</h2><span class="muted" dir="ltr">${st.done} / ${st.total}</span></header>
      ${chain(chainStates(PHARMA_PATH, cur), 'مسار الصيدلة')}
      ${cur ? `<a class="bar-btn amber-bar" href="#/lesson/${cur}"><span>${st.done ? 'تابع' : 'ابدأ'}: ${arx(lesson(cur).title.ar)}</span>${icon('arrow', 'flip')}</a>` : ''}
      <ol class="lessons">${PHARMA_PATH.map((id) => lessonRow(id, cur)).join('')}</ol></section>
    <section><h2>أدوات تفاعلية</h2><ul class="rows">
      <li><a href="#/lesson/PHA-05"><span>قراءة وصفة طبية تعليمية</span><span class="muted" lang="fr" dir="ltr">L'ordonnance</span></a></li>
      <li><a href="#/lesson/PHA-09"><span>قراءة علبة دواء: التشغيلة والصلاحية والحفظ</span><span class="muted" lang="fr" dir="ltr">La boîte</span></a></li>
      <li><a href="#/lesson/PHA-08"><span>أقسام النشرة الداخلية</span><span class="muted" lang="fr" dir="ltr">La notice</span></a></li>
    </ul></section>
    <section><h2>حوارات مهنية</h2><ol class="lessons">${dl.map((d) => lessonRow(d.id, null)).join('')}</ol></section>
    <section><h2>مفردات الصيدلة في القاموس</h2><div class="chips">${Object.entries(TOPICS).filter(([, v]) => v.domain === 'pharma').map(([k, v]) => `<a class="chip" href="#/words?topic=${k}">${esc(v.ar)}</a>`).join('')}</div></section>
  </div>`;
  mountInlays(root);
}
