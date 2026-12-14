// لِسان: الهيكل والتوجيه والمظهر واللغة.
import { get, startActivityClock, subscribe } from './store.js';
import { setLang, t } from './i18n.js';
import { icon, logo, $, $$ } from './ui.js';
import { speak } from './speech.js';
import { currentLevel } from './course.js';
import home from './views/home.js';
import path from './views/path.js';
import lessonView from './views/lesson.js';
import practice from './views/practice.js';
import review from './views/review.js';
import words from './views/words.js';
import conjugate from './views/conjugate.js';
import dialogues from './views/dialogues.js';
import pharma from './views/pharma.js';
import listen from './views/listen.js';
import progress from './views/progress.js';
import settings from './views/settings.js';
import onboarding from './views/onboarding.js';
import placement from './views/placement.js';

const ROUTES = [
  [/^\/?$/, home, 'home'], [/^\/path$/, path, 'path'], [/^\/lesson\/([\w-]+)$/, lessonView, 'path'], [/^\/practice\/([\w-]+)$/, practice, 'path'],
  [/^\/review$/, review, 'review'], [/^\/words(?:\/([\w-]+))?$/, words, 'words'], [/^\/conjugate(?:\/(.+))?$/, conjugate, 'conjugate'],
  [/^\/dialogues$/, dialogues, 'dialogues'], [/^\/pharma$/, pharma, 'pharma'], [/^\/listen$/, listen, 'listen'], [/^\/progress$/, progress, 'progress'],
  [/^\/settings$/, settings, 'settings'], [/^\/onboarding$/, onboarding, null], [/^\/placement$/, placement, null],
];
const MAIN_NAV = [['home', '#/', 'home'], ['path', '#/path', 'path'], ['review', '#/review', 'review'], ['words', '#/words', 'words'], ['progress', '#/progress', 'progress']];
const MORE_NAV = [['pharma', '#/pharma', 'pill'], ['conjugate', '#/conjugate', 'conj'], ['dialogues', '#/dialogues', 'chat'], ['listen', '#/listen', 'ear'], ['settings', '#/settings', 'settings']];

const view = $('#view');
let cleanup = null;
let lastPath = null;

function applyPrefs() {
  const s = get().settings;
  setLang(s.ui);
  const html = document.documentElement;
  html.lang = s.ui === 'fr' ? 'fr' : 'ar';
  html.dir = s.ui === 'fr' ? 'ltr' : 'rtl';
  const dark = s.theme === 'dark' || (s.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  html.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name=theme-color]').content = dark ? '#14110F' : '#EEEFF1';
  renderChrome();
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyPrefs);

function renderChrome() {
  $('#brand').innerHTML = `${logo(22)}<span class="brand-ar">لِسان</span><span class="brand-fr" lang="fr">LISAN</span>`;
  const lv = get().profile ? currentLevel() : null;
  $('#lvl').textContent = lv ? lv.code : '';
  $('#setBtn').setAttribute('aria-label', t('settings'));
  $('#setBtn').innerHTML = icon('settings');
  $('#nav').innerHTML = `<ul class="nav-main">${MAIN_NAV.map(([k, h, ic]) => `<li><a href="${h}" data-nav="${k}">${icon(ic)}<span>${t(k)}</span></a></li>`).join('')}</ul>
    <ul class="nav-more">${MORE_NAV.map(([k, h, ic]) => `<li><a href="${h}" data-nav="${k}">${icon(ic)}<span>${t(k)}</span></a></li>`).join('')}</ul>`;
  markNav();
}
let navKey = 'home';
function markNav() { $$('[data-nav]').forEach((a) => { const on = a.dataset.nav === navKey; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

function route() {
  const raw = location.hash.slice(1) || '/';
  const [p, qs] = raw.split('?');
  const query = Object.fromEntries(new URLSearchParams(qs || ''));
  if (!get().profile && !/^\/(onboarding)$/.test(p)) { location.replace('#/onboarding'); return; }
  let match = null;
  for (const [re, fn, nav] of ROUTES) { const m = p.match(re); if (m) { match = [fn, m.slice(1).filter((x) => x !== undefined), nav]; break; } }
  if (!match) { location.replace('#/'); return; }
  const [fn, params, nav] = match;
  const go = () => {
    try { cleanup?.(); } catch (e) { console.warn(e); }
    cleanup = null;
    document.body.classList.remove('focus');
    if (nav) navKey = nav;
    markNav();
    $('#lvl').textContent = get().profile ? currentLevel().code : '';
    const r = fn(view, params, { apply: applyPrefs, query });
    cleanup = typeof r === 'function' ? r : null;
    if (lastPath !== p) { window.scrollTo(0, 0); view.focus({ preventScroll: true }); }
    lastPath = p;
    const h1 = view.querySelector('h1');
    document.title = h1 && p !== '/' ? `${h1.textContent.trim()} · لِسان` : 'لِسان | LISAN — Le français à votre portée';
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !reduce && lastPath !== null && lastPath !== p) {
    const vt = document.startViewTransition(go);
    vt.ready.catch(() => {}); vt.finished.catch(() => {}); vt.updateCallbackDone.catch((e) => console.warn(e));
  }
  else go();
}

// نطق أي عنصر فرنسي قابل للنقر في كل الصفحات
function onSay(e) {
  const el = e.target.closest('.say[data-say]');
  if (!el) return;
  if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
  if (e.type === 'keydown') e.preventDefault();
  speak(el.dataset.say, { el });
}
document.addEventListener('click', onSay);
document.addEventListener('keydown', onSay);

addEventListener('hashchange', route);
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); window.__lisanInstall = e; });
subscribe(() => { const lv = get().profile ? currentLevel() : null; $('#lvl').textContent = lv ? lv.code : ''; });

applyPrefs();
startActivityClock();
route();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch((e) => console.warn('SW', e)));
}
