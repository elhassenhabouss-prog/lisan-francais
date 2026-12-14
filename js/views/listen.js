import { esc, icon, sample, $, rich } from '../ui.js';
import { get, setSetting, recordAnswer } from '../store.js';
import { frVoices, onVoices, currentVoice, speak, stopSpeaking, ttsSupported, sttSupported, recognize, compareWords } from '../speech.js';
import { renderExercise } from '../exercise.js';
import { choices } from '../gen.js';
import { FOUNDATION } from '../../data/foundation.js';
import { DIALOGUES } from '../../data/dialogues.js';
import { t } from '../i18n.js';

const F = 'lang="fr" dir="ltr"';
const SENTENCES = [
  ...FOUNDATION.flatMap((l) => l.blocks.filter((b) => b.type === 'reading').flatMap((b) => b.items.map((r) => [r.fr, r.ar]))),
  ...DIALOGUES.flatMap((d) => d.lines.filter((l) => l[1].split(' ').length <= 9).map((l) => [l[1], l[2]])),
];
const PAIRS = FOUNDATION.flatMap((l) => l.blocks.filter((b) => b.type === 'pairs').flatMap((b) => b.items.filter((x) => x[2])));

export function voiceControls() {
  return `<div class="voice-ctl">
    <label><span>${t('voice')}</span><select class="voice-sel" ${F}></select></label>
    <label><span>${t('rate')} <b class="num rate-v" dir="ltr"></b></span><input class="rate" type="range" min="0.5" max="1.3" step="0.05"></label>
    <button class="btn-ghost" data-test>${icon('speaker')}<span>تجربة الصوت</span></button>
    <p class="voice-status fine"></p></div>`;
}
export function mountVoiceControls(root) {
  const sel = $('.voice-sel', root), rate = $('.rate', root), rv = $('.rate-v', root), status = $('.voice-status', root);
  const fill = () => {
    const vs = frVoices();
    const cur = currentVoice();
    sel.innerHTML = vs.length ? vs.map((v) => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})${v.localService ? '' : ' · إنترنت'}</option>`).join('') : '<option value="">صوت المتصفح الافتراضي</option>';
    status.innerHTML = !ttsSupported() ? 'متصفحك لا يدعم النطق الآلي.' : vs.length ? `${vs.length} صوت فرنسي متاح. الأصوات المحلية تعمل دون إنترنت، والأصوات الموسومة «إنترنت» تحتاج اتصالًا.` : 'لم يُعثر على صوت فرنسي في جهازك، وسيُستعمل الصوت الافتراضي وقد يكون نطقه غير فرنسي. على أندرويد: الإعدادات ← تحويل النص إلى كلام ← ثبّت بيانات اللغة الفرنسية.';
  };
  fill();
  const off = onVoices(fill);
  rate.value = get().settings.rate; rv.textContent = `×${(+rate.value).toFixed(2)}`;
  sel.addEventListener('change', () => setSetting('voice', sel.value));
  rate.addEventListener('input', () => { rv.textContent = `×${(+rate.value).toFixed(2)}`; });
  rate.addEventListener('change', () => setSetting('rate', +rate.value));
  $('[data-test]', root).addEventListener('click', (e) => speak('Bonjour ! Bienvenue à la pharmacie. Vous avez une ordonnance ?', { el: e.currentTarget }));
  return off;
}

export default function listen(root) {
  let target = sample(SENTENCES);
  root.innerHTML = `<div class="page listen">
    <header class="page-head"><h1>${t('listen')}</h1><p class="muted">النطق الآلي من متصفحك مجاني ولا يحتاج إلى أي خدمة مدفوعة.</p></header>
    <section class="panel"><h2>الصوت والسرعة <span class="tag ok">${t('offline')}*</span></h2>${voiceControls()}<p class="fine">* إذا كان الصوت الفرنسي مثبّتًا في الجهاز.</p></section>

    <section class="panel"><h2>تدريب النطق <span class="tag net">${t('online')}</span></h2>
      <p class="fine">يحوّل المتصفح كلامك إلى نص، ثم نقارن الكلمات بالجملة الهدف. <strong>هذه ليست درجة للنطق.</strong> محرك التعرّف قد يخطئ مع نطق سليم، وقد يقبل نطقًا تقريبيًا، ولا يقيس اللكنة ولا مخارج الحروف. استعمله مرآة تقريبية، واعتمد على الاستماع والتقليد.</p>
      <div class="pron">
        <p class="pron-target say" ${F} role="button" tabindex="0"></p><p class="pron-ar muted"></p>
        <div class="pron-actions"><button class="btn-ghost" data-hear>${icon('speaker')}<span>استمع</span></button><button class="btn-primary" data-rec ${sttSupported() ? '' : 'disabled'}>${icon('mic')}<span>${t('record')}</span></button><button class="btn-ghost" data-other>${icon('refresh')}<span>جملة أخرى</span></button></div>
        <div class="pron-out" aria-live="polite">${sttSupported() ? '' : '<p class="fine">متصفحك لا يدعم التعرّف على الكلام. جرّب Chrome على أندرويد أو الحاسوب. بقية التمارين تعمل.</p>'}</div>
      </div></section>

    <section class="panel"><h2>إملاء <span class="tag ok">${t('offline')}*</span></h2><div class="dict-host"></div><button class="btn-ghost" data-dict>${icon('refresh')}<span>جملة جديدة</span></button></section>

    <section class="panel"><h2>تمييز الأصوات المتقاربة <span class="tag ok">${t('offline')}*</span></h2><p class="muted">استمع واختر الكلمة التي سمعتها: u أم ou؟ صوت أنفي أم لا؟</p><div class="pair-host"></div><button class="btn-ghost" data-pair>${icon('refresh')}<span>زوج آخر</span></button></section>
  </div>`;
  const offV = mountVoiceControls(root);

  const setTarget = () => { $('.pron-target', root).textContent = target[0]; $('.pron-target', root).dataset.say = target[0]; $('.pron-ar', root).textContent = target[1]; $('.pron-out', root).innerHTML = ''; };
  setTarget();
  $('[data-other]', root).addEventListener('click', () => { target = sample(SENTENCES); setTarget(); });
  $('[data-hear]', root).addEventListener('click', (e) => speak(target[0], { el: e.currentTarget }));
  $('[data-rec]', root).addEventListener('click', async (e) => {
    const b = e.currentTarget, out = $('.pron-out', root);
    stopSpeaking();
    b.disabled = true; b.classList.add('rec'); b.querySelector('span').textContent = t('recording');
    try {
      const alts = await recognize();
      if (!alts.length) out.innerHTML = '<p class="fine">لم يُلتقط كلام واضح. اقترب من الميكروفون وأعد المحاولة.</p>';
      else {
        const heard = alts[0].text;
        const cmp = compareWords(target[0], alts.map((a) => a.text).join(' '));
        const hit = cmp.filter((c) => c.hit).length;
        recordAnswer('pron', hit === cmp.length);
        out.innerHTML = `<p><span class="muted">فهم المتصفح:</span> <span ${F} class="heard">«${esc(heard)}»</span></p>
          <p class="cmp" ${F}>${cmp.map((c) => `<span class="${c.hit ? 'hit' : 'miss'}">${esc(c.w)}</span>`).join(' ')}</p>
          <p class="fine">${hit === cmp.length ? 'تعرّف المتصفح على كل الكلمات.' : `تعرّف على ${hit} من ${cmp.length} كلمات. الكلمات المسطّرة لم يلتقطها: استمع إليها وأعد المحاولة.`}</p>`;
      }
    } catch (err) {
      const m = String(err.message);
      out.innerHTML = `<p class="fine">${m.includes('not-allowed') ? 'لم يُسمح باستعمال الميكروفون. اسمح به من إعدادات المتصفح.' : m.includes('network') ? 'التعرّف على الكلام يحتاج اتصالًا بالإنترنت في هذا المتصفح.' : 'تعذّر التعرّف على الكلام في هذا المتصفح.'}</p>`;
    }
    b.disabled = false; b.classList.remove('rec'); b.querySelector('span').textContent = t('record');
  });

  let offD, offP;
  const dict = () => {
    offD?.();
    const [fr] = sample(SENTENCES.filter((s) => s[0].split(' ').length <= 7));
    const h = document.createElement('div');
    $('.dict-host', root).replaceChildren(h);
    offD = renderExercise(h, { t: 'dict', say: fr, a: [fr] }, (res) => {
      recordAnswer('dict', res.ok);
      h.insertAdjacentHTML('beforeend', `<div class="fb-in inline ${res.ok ? (res.accent || res.typo ? 'almost' : 'correct') : 'wrong'}"><p class="fb-status">${icon(res.ok ? 'check' : 'x')}<span>${t(res.ok ? (res.accent || res.typo ? 'almost' : 'correct') : 'wrong')}</span></p><p ${F} class="fb-ans">${esc(res.expected)}</p></div>`);
    }, { autofocus: false, autoplay: false });
  };
  const pair = () => {
    offP?.();
    const x = sample(PAIRS);
    const first = Math.random() < 0.5;
    const h = document.createElement('div');
    $('.pair-host', root).replaceChildren(h);
    offP = renderExercise(h, { t: 'listen', say: first ? x[0] : x[2], o: [x[0], x[2]], a: first ? 0 : 1, fr: true }, (res) => {
      recordAnswer('listen', res.ok);
      h.insertAdjacentHTML('beforeend', `<p class="fb-why">${res.ok ? icon('check', 'sm') : icon('x', 'sm')} ${rich(`{${x[0]}} ⟨${x[1]}⟩ / {${x[2]}} ⟨${x[3]}⟩: ${x[4]}`)}</p>`);
    }, { autofocus: false, autoplay: false });
  };
  $('[data-dict]', root).addEventListener('click', dict);
  $('[data-pair]', root).addEventListener('click', pair);
  dict(); pair();
  return () => { offV(); offD?.(); offP?.(); stopSpeaking(); };
}
