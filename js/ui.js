// أدوات العرض المشتركة: الهروب، النص الغني، الأيقونات، الإطار الفضي، سلسلة المعيّنات.

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// نص عربي فيه مقاطع لاتينية: نعزل كل مقطع لاتيني حتى لا يختلط ترتيب الكلمات.
const LAT = /[A-Za-zÀ-ÖØ-öø-ÿŒœ][A-Za-zÀ-ÖØ-öø-ÿŒœ0-9'’…\-/.]*(?:[ ]+[A-Za-zÀ-ÖØ-öø-ÿŒœ0-9][A-Za-zÀ-ÖØ-öø-ÿŒœ0-9'’…\-/.]*)*/g;
export const arx = (s) => { const t = String(s ?? ''); let out = '', i = 0; for (const m of t.matchAll(LAT)) { out += esc(t.slice(i, m.index)) + `<bdi lang="fr">${esc(m[0])}</bdi>`; i = m.index + m[0].length; } return (out + esc(t.slice(i))).replace(/(^|[\s(«])و(?=<bdi)/g, '$1و\u2009'); };
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// {فرنسي} ⟨ipa⟩ **عريض**
export function rich(s) {
  let out = esc(s);
  out = out.replace(/\{([^{}]+)\}/g, (_, fr) => `<span class="fr-in say" lang="fr" dir="ltr" role="button" tabindex="0" data-say="${fr}">${fr}</span>`);
  out = out.replace(/⟨([^⟩]+)⟩/g, (_, p) => `<span class="ipa" dir="ltr">[${p}]</span>`);
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(«])و(?=<span class="fr-in)/g, '$1و\u2009');
  return out;
}
export const plain = (s) => String(s ?? '').replace(/[{}]/g, '').replace(/\*\*/g, '').replace(/⟨([^⟩]+)⟩/g, '[$1]');

export const fr = (text, cls = '') => `<span class="fr ${cls}" lang="fr" dir="ltr">${esc(text)}</span>`;
export const ipa = (p) => (p ? `<span class="ipa" dir="ltr">[${esc(p)}]</span>` : '');

// أيقونات مرسومة بخط موحّد 1.5
const P = {
  home: '<path d="M4 11.5 12 5l8 6.5"/><path d="M6.5 10v9h11v-9"/><path d="M10.5 19v-4.5h3V19"/>',
  path: '<path d="M12 3.5 15 6.5 12 9.5 9 6.5Z"/><path d="M12 14.5 15 17.5 12 20.5 9 17.5Z"/><path d="M12 9.5v5"/>',
  review: '<rect x="5" y="7" width="11" height="13"/><path d="M8.5 4h10.5v13"/>',
  words: '<path d="M5 4.5h10.5L19 8v11.5H5Z"/><path d="M8.5 10h7M8.5 13.5h7M8.5 17h4"/>',
  progress: '<path d="M4.5 19.5h15"/><path d="M7 16v-4M12 16V7M17 16v-6.5"/>',
  settings: '<path d="M4 7h7.5M18.5 7H20M4 17h1.5M12.5 17H20"/><path d="M15 4.5 17.5 7 15 9.5 12.5 7Z"/><path d="M9 14.5 11.5 17 9 19.5 6.5 17Z"/>',
  speaker: '<path d="M4.5 9.5h3.5L12.5 6v12L8 14.5H4.5Z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21"/>',
  play: '<path d="M8 5.5v13l10.5-6.5Z"/>',
  stop: '<rect x="7" y="7" width="10" height="10"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  arrow: '<path d="M19 12H5"/><path d="M11 6 5 12l6 6"/>',
  check: '<path d="M5 12.5 10 17.5 19 7"/>',
  x: '<path d="M7 7l10 10M17 7 7 17"/>',
  star: '<path d="M12 3.5l2.6 5.6 6 .6-4.5 4 1.3 6-5.4-3.2-5.4 3.2 1.3-6-4.5-4 6-.6Z"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M15.5 15.5 20 20"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  upload: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M5 19.5h14"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>',
  eyeoff: '<path d="M4 4l16 16"/><path d="M9.8 6A9.5 9.5 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3 3.8M6.3 7.6A16 16 0 0 0 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4-.9"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2-4.9"/><path d="M19.5 4v4h-4"/>',
  chevron: '<path d="M14.5 6 8.5 12l6 6"/>',
  pill: '<path d="M4.5 4.5h7v15h-7Z" transform="rotate(45 12 12)"/><path d="M9.5 9.5l5 5"/>',
  chat: '<path d="M4.5 5.5h15v10h-9l-4.5 3.5v-3.5h-1.5Z"/>',
  ear: '<path d="M7.5 9.5a5 5 0 0 1 10 0c0 3-3 4-3 6.5a3 3 0 0 1-5.5 1.5"/><path d="M10.5 10a2 2 0 0 1 4 0"/>',
  conj: '<path d="M5 5.5h14M5 10h9M5 14.5h14M5 19h9"/>',
  lock: '<rect x="6" y="10.5" width="12" height="9"/><path d="M9 10.5V8a3 3 0 0 1 6 0v2.5"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5Z"/>',
  turtle: '<path d="M4 15.5h14.5a2.5 2.5 0 0 0 0-5h-1"/><path d="M6 15.5a6 6 0 0 1 11.5-2.5"/><path d="M7 15.5v2.5M15 15.5v2.5"/>',
};
export const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${P[name] || ''}</svg>`;

// الشعار: معيّن فضي داخله معيّن عقيقي
export const logo = (size = 24) => `<svg class="logo" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="9.2" y="9.2" width="5.6" height="5.6" transform="rotate(45 12 12)" fill="var(--carnelian)"/></svg>`;

// الإطار الفضي المرصّع: خطان رفيعان وأربعة معيّنات في الأركان.
export const inlay = (inner, cls = '') => `<div class="inlay ${cls}"><svg class="frame" aria-hidden="true"><rect class="o" pathLength="1"/><rect class="i" pathLength="1"/><g class="dm"><rect/><rect/><rect/><rect/></g></svg><div class="inlay-body">${inner}</div></div>`;

const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver((entries) => entries.forEach((e) => sizeFrame(e.target))) : null;
function sizeFrame(box) {
  const svg = box.querySelector(':scope > svg.frame');
  if (!svg) return;
  const w = box.clientWidth, h = box.clientHeight;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  const [o, i] = svg.querySelectorAll('rect.o, rect.i');
  const set = (r, a) => { r.setAttribute('x', a); r.setAttribute('y', a); r.setAttribute('width', Math.max(0, w - 2 * a)); r.setAttribute('height', Math.max(0, h - 2 * a)); };
  set(o, 5.5); set(i, 10);
  const d = svg.querySelectorAll('g.dm rect');
  [[5.5, 5.5], [w - 5.5, 5.5], [5.5, h - 5.5], [w - 5.5, h - 5.5]].forEach(([cx, cy], k) => {
    d[k].setAttribute('x', cx - 4.5); d[k].setAttribute('y', cy - 4.5); d[k].setAttribute('width', 9); d[k].setAttribute('height', 9);
    d[k].setAttribute('transform', `rotate(45 ${cx} ${cy})`);
  });
}
export function mountInlays(root) {
  $$('.inlay', root).forEach((b) => { sizeFrame(b); ro?.observe(b); requestAnimationFrame(() => b.classList.add('drawn')); });
}

// سلسلة المعيّنات: states = ['d','c','',…]
export const chain = (states, label = '') => `<ol class="chain" aria-label="${esc(label)}">${states.map((s) => `<li class="${s}"></li>`).join('')}</ol>`;

export const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = (arr, n) => shuffle(arr).slice(0, n);
export const sample = (arr) => arr[Math.floor(Math.random() * arr.length)];
export const uniq = (arr) => [...new Set(arr)];

export function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.innerHTML = rich(msg);
  t.classList.add('on');
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2600);
}

// نافذة سفلية بسيطة
export function sheet(html, { onMount, label = '' } = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet-bg" data-close></div><section class="sheet" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="icon-btn sheet-x" data-close aria-label="إغلاق">${icon('close')}</button>${html}</section>`;
  document.body.appendChild(wrap);
  const prev = document.activeElement;
  const close = () => { wrap.classList.remove('on'); setTimeout(() => wrap.remove(), 220); prev?.focus?.(); document.removeEventListener('keydown', onKey); };
  const onKey = (e) => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  wrap.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  requestAnimationFrame(() => { wrap.classList.add('on'); wrap.querySelector('.sheet').focus({ preventScroll: true }); });
  wrap.querySelector('.sheet').tabIndex = -1;
  onMount?.(wrap.querySelector('.sheet'), close);
  mountInlays(wrap);
  return close;
}

export const pct = (x) => `${Math.round((x || 0) * 100)}${document.documentElement.lang === 'fr' ? ' %' : '٪'}`;
export const nf = (n) => new Intl.NumberFormat('ar-u-nu-latn').format(n || 0);
