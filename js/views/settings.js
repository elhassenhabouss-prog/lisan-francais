import { esc, icon, toast, sheet, $ } from '../ui.js';
import { get, setSetting, setProfile, exportData, importData, resetAll, dayKey } from '../store.js';
import { voiceControls, mountVoiceControls } from './listen.js';
import { t, tt } from '../i18n.js';

const seg = (key, opts, cur) => `<div class="segs" role="radiogroup">${opts.map(([v, l]) => `<button class="seg ${v === cur ? 'on' : ''}" role="radio" aria-checked="${v === cur}" data-set="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;

export default function settings(root, _p, { apply }) {
  const s = get();
  root.innerHTML = `<div class="page settings">
    <header class="page-head"><h1>${t('settings')}</h1></header>
    <section class="panel"><h2>${tt('الملف الشخصي', 'Profil')}</h2>
      <label class="field"><span>${t('name')}</span><input class="name-in" value="${esc(s.profile?.name || '')}" autocomplete="given-name" maxlength="40"></label>
      <p class="muted">${tt('المستوى الذي بدأت منه', 'Niveau de départ')}: <span dir="ltr">${{ pre: 'Pre-A1', a1: 'A1', a2: 'A2' }[s.profile?.startLevel || 'pre']}</span> · <a href="#/placement">${t('placement')}</a></p>
    </section>
    <section class="panel"><h2>${tt('الواجهة', 'Interface')}</h2>
      <div class="field"><span>${t('language')}</span>${seg('ui', [['ar', 'العربية'], ['fr', 'Français']], s.settings.ui)}</div>
      <p class="fine">${tt('الشروح التعليمية مكتوبة بالعربية وتبقى بالعربية في الوضعين.', 'Les explications des leçons restent en arabe.')}</p>
      <div class="field"><span>${t('theme')}</span>${seg('theme', [['system', t('system')], ['dark', t('dark')], ['light', t('light')]], s.settings.theme)}</div>
      <label class="switch"><input type="checkbox" data-check="translit" ${s.settings.translit ? 'checked' : ''}><span>${t('translit')}</span></label>
      <p class="fine">تظهر في مرحلة التأسيس وA1 فقط. وهي تقريب للنطق: أصوات فرنسية كثيرة لا يقابلها حرف عربي دقيق.</p>
    </section>
    <section class="panel"><h2>${t('voice')}</h2>${voiceControls()}</section>
    <section class="panel"><h2>${t('backup')}</h2>
      <p class="muted">بياناتك محفوظة في هذا المتصفح فقط، ولا تُرسل إلى أي خادم. صدّر نسخة احتياطية لتنقلها إلى جهاز آخر أو لتحفظها.</p>
      <div class="btns"><button class="btn-secondary" data-export>${icon('download')}<span>${t('export')}</span></button><label class="btn-secondary file-btn">${icon('upload')}<span>${t('import')}</span><input type="file" accept="application/json,.json" hidden></label></div>
      <button class="btn-ghost danger" data-reset>${t('reset')}</button>
    </section>
    <section class="panel install-panel" hidden><h2>${tt('تثبيت التطبيق', 'Installer')}</h2><p class="muted">ثبّت لِسان على الشاشة الرئيسية ليعمل كتطبيق، ودون اتصال.</p><button class="btn-primary" data-install>${tt('ثبّت', 'Installer')}</button></section>
    <section class="panel about"><h2>${tt('عن لِسان', 'À propos')}</h2>
      <ul class="about-list">
        <li>المحتوى: التأسيس وA1 وA2 ومسار الفرنسية الصيدلانية. المستويات B1 إلى C2 قيد الإعداد، ولا توجد لها دروس منشورة بعد.</li>
        <li>المسار الصيدلاني لتعليم اللغة فقط، وليس مرجعًا طبيًا ولا يقدّم تشخيصًا أو جرعات.</li>
        <li>النطق: محرك النطق في متصفحك (Web Speech API). يعمل دون اتصال إذا كان الصوت الفرنسي مثبتًا. التعرّف على الكلام يحتاج اتصالًا غالبًا، وهو ليس تقييمًا للنطق.</li>
        <li>يعمل التطبيق دون اتصال بعد أول زيارة. <span class="sw-state muted"></span></li>
        <li>الخطوط: Alexandria وMarcellus، برخصة SIL Open Font License 1.1، ومستضافة داخل التطبيق.</li>
      </ul><p class="fine" dir="ltr">LISAN v1.0</p>
    </section>
  </div>`;

  $('.name-in', root).addEventListener('change', (e) => { const v = e.target.value.trim(); if (v) { setProfile({ name: v }); toast('حُفظ الاسم'); } });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-set]');
    if (!b) return;
    setSetting(b.dataset.set, b.dataset.v);
    b.parentElement.querySelectorAll('.seg').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    apply();
    if (b.dataset.set === 'ui') settings(root, _p, { apply });
  });
  root.querySelectorAll('[data-check]').forEach((c) => c.addEventListener('change', () => setSetting(c.dataset.check, c.checked)));
  const offV = mountVoiceControls(root);

  $('[data-export]', root).addEventListener('click', () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `lisan-backup-${dayKey()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast('صُدّرت النسخة الاحتياطية');
  });
  $('input[type=file]', root).addEventListener('change', async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { importData(await f.text()); apply(); toast('استُعيدت بياناتك'); location.hash = '#/'; }
    catch { toast('الملف غير صالح: اختر ملف نسخة لِسان الاحتياطية (JSON)'); }
    e.target.value = '';
  });
  $('[data-reset]', root).addEventListener('click', () => {
    sheet(`<h2 class="sheet-title">${t('reset')}</h2><p>سيُحذف تقدّمك وبطاقاتك وقاموسك من هذا الجهاز نهائيًا. صدّر نسخة احتياطية أولًا إن أردت الاحتفاظ بها.</p><label class="field"><span>اكتب <b>مسح</b> للتأكيد</span><input class="confirm-in" autocomplete="off"></label><button class="btn-primary danger-bg wide" data-do disabled>${t('reset')}</button>`, {
      label: t('reset'),
      onMount: (el, close) => {
        const i = $('.confirm-in', el), d = $('[data-do]', el);
        i.addEventListener('input', () => { d.disabled = i.value.trim() !== 'مسح'; });
        d.addEventListener('click', () => { resetAll(); close(); apply(); location.hash = '#/onboarding'; });
      },
    });
  });
  const ip = window.__lisanInstall;
  if (ip) { $('.install-panel', root).hidden = false; $('[data-install]', root).addEventListener('click', async () => { ip.prompt(); await ip.userChoice; window.__lisanInstall = null; $('.install-panel', root).hidden = true; }); }
  navigator.serviceWorker?.getRegistration?.().then((r) => { $('.sw-state', root).textContent = r?.active ? '(التخزين دون اتصال مفعّل)' : '(سيُفعّل بعد إعادة التحميل)'; });
  return offV;
}
