import { esc, icon, inlay, chain, mountInlays, nf, arx } from '../ui.js';
import { get, dueList, newList, day, learnedCount, streak } from '../store.js';
import { nextLesson, lesson, code, levelOfLesson, LEVEL_BY_ID, levelStats, chainStates, pharmaNext, PHARMA_PATH } from '../course.js';
import { VOCAB, display, genderLabel, indefArticle, plural } from '../lex.js';
import { speak } from '../speech.js';
import { openWord } from '../wordsheet.js';
import { t, tt } from '../i18n.js';

function wordOfDay() {
  const lv = get().profile?.startLevel || 'pre';
  const order = { pre: 0, a1: 1, a2: 2 };
  const pool = VOCAB.filter((w) => w.pos === 'n' && order[w.level] <= Math.max(1, order[lv] + 1));
  const n = Math.floor(Date.now() / 86400000);
  return pool[(n * 7919) % pool.length];
}

export default function home(root) {
  const s = get();
  const name = s.profile?.name || '';
  const hour = new Date().getHours();
  const greet = hour < 12 ? t('morning') : t('evening');
  const w = wordOfDay();
  const next = nextLesson();
  const L = next ? lesson(next) : null;
  const lvId = next ? levelOfLesson(next) : 'a2';
  const lv = LEVEL_BY_ID[lvId];
  const st = levelStats(lvId);
  const due = dueList().length;
  const fresh = newList().length;
  const today = day();
  const mins = Math.floor(today.sec / 60);
  const goal = s.settings.goalMin;
  const ph = levelStats('pharma');
  const phNext = pharmaNext();
  const last = s.last && !s.lessons[s.last.id]?.done && s.last.id !== next ? lesson(s.last.id) : null;
  const pl = w.pos === 'n' ? plural(w) : '';

  root.innerHTML = `
  <div class="home">
    <section class="hello"><p>${greet}</p><h1>${esc(name)}</h1></section>

    ${inlay(`<div class="wod">
      <button class="wod-w say-word" lang="fr" dir="ltr" data-id="${w.id}">${esc(display(w))}</button>
      <p class="ipa center" dir="ltr">[${esc(w.ipa)}]</p>
      <div class="seam"><div><b>${esc(w.ar)}</b><small>${esc(genderLabel(w))}</small></div><i aria-hidden="true"></i><div><b lang="fr" dir="ltr">${esc(indefArticle(w) + w.fr)}</b><small lang="fr" dir="ltr">${pl ? 'pl. des ' + esc(pl) : ''}</small></div></div>
      <p class="wod-k">${t('wordOfDay')}</p>
      <button class="icon-btn wod-say" aria-label="استمع إلى الكلمة" data-say-word="${esc(display(w))}">${icon('speaker')}</button>
    </div>`, 'wod-frame')}

    ${L ? `<section class="next">
      <div class="next-row"><h2>${arx(L.title.ar)}</h2><span class="code" dir="ltr">${code(L.id)}</span></div>
      <p class="muted next-sub"><span dir="ltr">${lv?.code || ''}</span> · ${esc(lv?.name.ar || '')} · ${st.done} / ${st.total} ${t('lessons')}</p>
      ${chain(chainStates(lv.path, next), t('progressPct'))}
      <a class="bar-btn" href="#/lesson/${L.id}"><span>${st.done || s.lessons[L.id] ? t('continue') : t('start')}: ${arx(L.title.ar)}</span>${icon('arrow', 'flip')}</a>
    </section>` : `<section class="next"><h2>${tt('أكملت كل الدروس المتاحة', 'Toutes les leçons sont terminées')}</h2><p class="muted">المستويات B1 إلى C2 قيد الإعداد. واصل المراجعة والحوارات.</p></section>`}

    <ul class="rows">
      ${last ? `<li><a href="#/lesson/${last.id}"><span>${t('resume')}: ${arx(last.title.ar)}</span><span class="muted" dir="ltr">${code(last.id)}</span></a></li>` : ''}
      <li><a href="#/review"><span>${due ? `<b class="num">${nf(due)}</b> ${t('dueWords')}` : t('noDue')}${fresh ? ` <span class="muted">· ${nf(fresh)} جديدة</span>` : ''}</span><span class="muted">${t('review')}</span></a></li>
      <li><a href="#/pharma" class="amber-row"><span lang="fr" dir="ltr" class="disp amber">Français pharmaceutique</span><span class="muted"><span dir="ltr">${ph.done} / ${ph.total}</span>${phNext ? ` · ${arx(lesson(phNext).title.ar)}` : ''}</span></a></li>
      <li><div class="goal-row"><span>${t('dailyGoal')}: <b class="num">${nf(mins)}</b> / ${nf(goal)} ${t('minutes')}</span><span class="goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${mins}"><i style="inline-size:${Math.min(100, (mins / goal) * 100)}%"></i></span></div></li>
    </ul>

    <nav class="tiles" aria-label="أدوات">
      <a href="#/conjugate">${icon('conj')}<span>${t('conjugate')}</span></a>
      <a href="#/dialogues">${icon('chat')}<span>${t('dialogues')}</span></a>
      <a href="#/listen">${icon('ear')}<span>${t('listen')}</span></a>
      <a href="#/words">${icon('words')}<span>${t('words')}</span></a>
    </nav>

    <p class="foot-stats muted"><span class="num">${nf(learnedCount())}</span> ${t('wordsLearned')} · <span class="num">${nf(streak())}</span> ${tt('يوم متتالٍ', 'jours de suite')}</p>
  </div>`;

  mountInlays(root);
  root.querySelector('.wod-w').addEventListener('click', () => openWord(w.id));
  root.querySelector('.wod-say').addEventListener('click', (e) => speak(display(w), { el: e.currentTarget }));
}
