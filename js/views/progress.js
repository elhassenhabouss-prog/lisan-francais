import { esc, icon, chain, nf, pct, $ } from '../ui.js';
import { get, range, learnedCount, streak, dueList, setSetting, stage } from '../store.js';
import { LEVELS, levelStats, chainStates, nextLesson, PHARMA_PATH, pharmaNext, lesson, doneCount, totalAvailable } from '../course.js';
import { KIND_AR } from '../gen.js';
import { DAYS_AR } from '../numbers.js';
import { t, tt } from '../i18n.js';

const ADVICE = {
  conj: ['التصريف يحتاج تدريبًا: افتح المصرّف وتدرّب على فعل واحد حتى يثبت.', '#/conjugate'],
  listen: ['فهم المسموع أضعف من غيره: خصّص خمس دقائق لمختبر الاستماع.', '#/listen'],
  dict: ['الإملاء يحتاج انتباهًا: تدرّب على الإملاء في مختبر الاستماع.', '#/listen'],
  vocab: ['المفردات تحتاج تثبيتًا: راجع البطاقات يوميًا ولو لخمس دقائق.', '#/review'],
  sounds: ['أعد درسَي الأصوات المركّبة والأنفية واستمع جيدًا.', '#/lesson/FON-04'],
  numbers: ['الأرقام والوقت مهمة في الأسعار والمواعيد: أعد دروسها.', '#/lesson/FON-09'],
  grammar: ['القواعد تحتاج مراجعة: أعد تمارين آخر درس قواعد أنجزته.', '#/path'],
  syntax: ['ترتيب الجملة يحتاج تدريبًا: استمع إلى الحوارات وكرّر الجمل.', '#/dialogues'],
  dialogue: ['تدرّب على الحوارات واختيار الرد المناسب.', '#/dialogues'],
  translate: ['الترجمة إلى الفرنسية تحتاج تدريبًا: اكتب جملًا قصيرة من الدروس.', '#/path'],
};

function chart(days, label) {
  const vals = days.map((d) => Math.round(d.sec / 60));
  const max = Math.max(10, ...vals);
  const W = 100 / days.length;
  const todayK = days[days.length - 1].k;
  const lbl = (d) => { const dt = new Date(d.k + 'T12:00'); return days.length <= 7 ? DAYS_AR[dt.getDay()].replace('ال', '') : String(dt.getDate()); };
  return `<figure class="chart" aria-label="${esc(label)}">
    <div class="plot" style="--n:${days.length}">
      <div class="grid" aria-hidden="true"><span data-v="${max}"></span><span data-v="${Math.round(max / 2)}"></span><span data-v="0"></span></div>
      ${days.map((d, i) => `<button class="bar ${d.k === todayK ? 'today' : ''}" style="--h:${(vals[i] / max) * 100}%" aria-label="${lbl(d)} ${d.k}: ${vals[i]} دقيقة"><i></i><span class="tip" role="tooltip"><b class="num">${vals[i]}</b> ${t('minutes')} · ${d.ans} ${t('answers')}<br><span class="muted" dir="ltr">${d.k}</span></span></button>`).join('')}
    </div>
    <div class="xlab" style="--n:${days.length}" aria-hidden="true">${days.map((d, i) => `<span class="${d.k === todayK ? 'on' : ''}">${days.length > 14 && i % 5 && i !== days.length - 1 ? '' : lbl(d)}</span>`).join('')}</div>
    <details class="tbl"><summary>عرض البيانات جدولًا</summary><table><thead><tr><th>اليوم</th><th>الدقائق</th><th>الإجابات</th><th>الصحيحة</th></tr></thead><tbody>${days.map((d, i) => `<tr><td dir="ltr">${d.k}</td><td class="num">${vals[i]}</td><td class="num">${d.ans}</td><td class="num">${d.ok}</td></tr>`).join('')}</tbody></table></details>
  </figure>`;
}

export default function progress(root) {
  let period = 7;
  const draw = () => {
    const s = get();
    const r = range(period === 1 ? 1 : period);
    const acc = r.ans ? r.ok / r.ans : 0;
    const skills = Object.entries(s.skills).filter(([, v]) => v.n >= 5).map(([k, v]) => {
      const rec = v.recent?.length ? v.recent : [];
      const a = rec.length >= 5 ? rec.reduce((x, y) => x + y, 0) / rec.length : v.ok / v.n;
      return { k, a, n: v.n };
    }).sort((x, y) => y.a - x.a);
    const strong = skills.filter((x) => x.a >= 0.8);
    const weak = skills.filter((x) => x.a < 0.7).sort((x, y) => x.a - y.a);
    const advice = [];
    const due = dueList().length;
    if (due >= 10) advice.push([`لديك ${due} كلمة مستحقة: ابدأ بالمراجعة قبل درس جديد حتى لا تتراكم.`, '#/review']);
    weak.slice(0, 2).forEach((w) => ADVICE[w.k] && advice.push(ADVICE[w.k]));
    const today = range(1);
    if (today.sec / 60 < s.settings.goalMin) { const n = nextLesson(); if (n) advice.push([`لم تبلغ هدف اليوم بعد. الدرس التالي: ${lesson(n).title.ar}.`, `#/lesson/${n}`]); }
    if (levelStats('pharma').done === 0 && doneCount() >= 3) advice.push(['ابدأ مسار الفرنسية الصيدلانية بالتوازي: درس أعضاء الجسم قصير ومفيد في العمل.', '#/lesson/PHA-01']);
    if (!advice.length) advice.push(['أداؤك متوازن. واصل بالترتيب، وراجع البطاقات يوميًا.', '#/']);

    const totalCards = Object.keys(s.cards).length;
    const mastered = Object.values(s.cards).filter((c) => stage(c) >= 3).length;

    root.innerHTML = `<div class="page progress">
      <header class="page-head"><h1>${t('progress')}</h1></header>
      <div class="tabs" role="tablist">${[[1, t('today')], [7, t('week')], [30, t('month')]].map(([p, l]) => `<button class="seg ${p === period ? 'on' : ''}" data-p="${p}" role="tab" aria-selected="${p === period}">${l}</button>`).join('')}</div>
      <dl class="stats4">
        <div><dt>${t('studyTime')}</dt><dd><span class="num">${nf(Math.round(r.sec / 60))}</span> <small>${t('minutes')}</small></dd></div>
        <div><dt>${t('accuracy')}</dt><dd class="num">${r.ans ? pct(acc) : '—'}</dd><small class="muted">${nf(r.ans)} ${t('answers')}</small></div>
        <div><dt>${tt('دروس أُنجزت', 'Leçons')}</dt><dd class="num">${nf(r.lessons)}</dd></div>
        <div><dt>${tt('بطاقات روجعت', 'Révisions')}</dt><dd class="num">${nf(r.reviews)}</dd></div>
      </dl>
      ${period > 1 ? chart(r.days, 'دقائق الدراسة يوميًا') : ''}

      <section><h2>${tt('الحصيلة', 'Bilan')}</h2>
        <ul class="rows"><li><div><span>${t('wordsLearned')}</span><span class="num">${nf(learnedCount())} <small class="muted">/ ${nf(totalCards)} · ${nf(mastered)} ${tt('راسخة', 'solides')}</small></span></div></li>
        <li><div><span>${t('lessonsDone')}</span><span class="num">${nf(doneCount())} <small class="muted">/ ${nf(totalAvailable())}</small></span></div></li>
        <li><div><span>${tt('أيام متتالية', 'Jours de suite')}</span><span class="num">${nf(streak())}</span></div></li></ul>
      </section>

      <section><h2>${t('level')}</h2>
        ${LEVELS.filter((l) => l.status === 'available').map((l) => { const st = levelStats(l.id); return `<div class="lvp"><p><span dir="ltr" class="lv-code">${l.code}</span> ${esc(l.name.ar)} <span class="muted num" dir="ltr">${st.done} / ${st.total}</span></p>${chain(chainStates(l.path, nextLesson()), l.code)}</div>`; }).join('')}
        <div class="lvp is-pharma"><p><span lang="fr" dir="ltr" class="amber">Pharma</span> الفرنسية الصيدلانية <span class="muted num" dir="ltr">${levelStats('pharma').done} / ${PHARMA_PATH.length}</span></p>${chain(chainStates(PHARMA_PATH, pharmaNext()), 'Pharma')}</div>
        <p class="muted">B1 · B2 · C1 · C2: ${t('planned')}</p>
      </section>

      <section><h2>${t('strengths')} و${t('weaknesses')}</h2>
        ${skills.length ? `<ul class="skills">${skills.map((x) => `<li class="${x.a >= 0.8 ? 'good' : x.a < 0.7 ? 'weak' : ''}"><span>${KIND_AR[x.k] || x.k}</span><span class="sb"><i style="inline-size:${x.a * 100}%"></i></span><span class="num">${pct(x.a)}</span><span class="muted small">${x.a >= 0.8 ? 'قوة' : x.a < 0.7 ? 'يحتاج تدريبًا' : 'متوسط'}</span></li>`).join('')}</ul><p class="fine">محسوبة من آخر 30 إجابة في كل مهارة (5 إجابات على الأقل).</p>` : '<p class="muted">تظهر نقاط القوة والضعف بعد خمس إجابات على الأقل في كل مهارة.</p>'}
      </section>

      <section><h2>${t('advice')}</h2><ul class="rows advice">${advice.slice(0, 4).map(([txt, href]) => `<li><a href="${href}"><span>${esc(txt)}</span>${icon('chevron', 'flip')}</a></li>`).join('')}</ul></section>

      <section><h2>${tt('أهدافي', 'Mes objectifs')}</h2>
        <div class="goals"><label><span>${t('dailyGoal')}</span><select data-goal="goalMin">${[5, 10, 15, 20, 30, 45].map((n) => `<option value="${n}" ${n === s.settings.goalMin ? 'selected' : ''}>${n} ${t('minutes')}</option>`).join('')}</select></label>
        <label><span>${tt('كلمات جديدة يوميًا', 'Nouveaux mots par jour')}</span><select data-goal="newPerDay">${[5, 10, 15, 20, 30].map((n) => `<option value="${n}" ${n === s.settings.newPerDay ? 'selected' : ''}>${n}</option>`).join('')}</select></label></div>
      </section>
    </div>`;
    root.querySelectorAll('[data-p]').forEach((b) => b.addEventListener('click', () => { period = +b.dataset.p; draw(); }));
    root.querySelectorAll('[data-goal]').forEach((sel) => sel.addEventListener('change', () => setSetting(sel.dataset.goal, +sel.value)));
  };
  draw();
}
