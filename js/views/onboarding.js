import { esc, icon, inlay, logo, mountInlays, $ } from '../ui.js';
import { get, setProfile, setSetting } from '../store.js';
import { t } from '../i18n.js';

export default function onboarding(root) {
  document.body.classList.add('focus');
  let step = 0;
  const data = { name: get().profile?.name || '', goal: get().settings.goalMin };
  const draw = () => {
    if (step === 0) {
      root.innerHTML = `<div class="onb">
        ${inlay(`<div class="onb-hero">${logo(56)}<p class="onb-name">لِسان</p><p class="disp onb-fr" lang="fr" dir="ltr">LISAN</p><p class="onb-tag" lang="fr" dir="ltr">Le français à votre portée</p></div>`, 'onb-frame')}
        <h1>تعلّم الفرنسية من الصفر، بالعربية</h1>
        <p class="muted">من الحروف والأصوات إلى المستوى A2، مع مسار موازٍ للفرنسية الصيدلانية، ومراجعة متباعدة للكلمات. يعمل دون اتصال، وبياناتك تبقى في جهازك.</p>
        <form class="form" novalidate><label><span>ما اسمك؟</span><input name="name" value="${esc(data.name)}" autocomplete="given-name" maxlength="40" required placeholder="مثلًا: أحمد"></label>
        <button class="btn-primary wide" type="submit">${t('next')}${icon('arrow', 'flip')}</button></form>
      </div>`;
      mountInlays(root);
      $('form', root).addEventListener('submit', (e) => {
        e.preventDefault();
        const v = new FormData(e.target).get('name').trim();
        if (!v) { $('input', root).focus(); $('input', root).setAttribute('aria-invalid', 'true'); return; }
        data.name = v; step = 1; draw();
      });
    } else if (step === 1) {
      root.innerHTML = `<div class="onb"><h1>أهلًا ${esc(data.name)}. من أين نبدأ؟</h1>
        <div class="choices">
          <button class="choice" data-c="zero"><b>${t('fromZero')}</b><span class="muted">نبدأ بالحروف والأصوات. مناسب إن لم تدرس الفرنسية من قبل.</span></button>
          <button class="choice" data-c="test"><b>${t('placement')}</b><span class="muted">20 سؤالًا قصيرًا (5 دقائق تقريبًا) لنقترح عليك مستوى البداية.</span></button>
        </div>
        <h2>هدفك اليومي</h2>
        <div class="segs">${[5, 10, 15, 20, 30].map((n) => `<button class="seg ${n === data.goal ? 'on' : ''}" data-g="${n}">${n} ${t('minutes')}</button>`).join('')}</div>
        <p class="fine">يمكنك تغيير كل ذلك لاحقًا من الإعدادات.</p></div>`;
      root.querySelectorAll('[data-g]').forEach((b) => b.addEventListener('click', () => { data.goal = +b.dataset.g; root.querySelectorAll('[data-g]').forEach((x) => x.classList.toggle('on', x === b)); }));
      root.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('click', () => {
        setSetting('goalMin', data.goal);
        setProfile({ name: data.name, createdAt: get().profile?.createdAt || Date.now(), startLevel: get().profile?.startLevel || 'pre' });
        document.body.classList.remove('focus');
        location.hash = b.dataset.c === 'test' ? '#/placement' : '#/';
      }));
    }
  };
  draw();
  return () => document.body.classList.remove('focus');
}
