// تصحيح الإجابات المكتوبة: الفرنسية (مع التسامح في العلامات والأخطاء المطبعية البسيطة) والعربية.

export function normFr(s) {
  return String(s ?? '').normalize('NFC').toLowerCase()
    .replace(/[’‘`´ʼ]/g, "'").replace(/[«»"“”]/g, ' ')
    .replace(/[.,!?;:…]/g, ' ')
    .replace(/\s*'\s*/g, "'").replace(/\s*-\s*/g, '-')
    .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
    .replace(/\s+/g, ' ').trim();
}
export const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m || !n) return m || n;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// يعيد {ok, accent, typo, expected}
export function checkFr(input, answers) {
  const list = (Array.isArray(answers) ? answers : [answers]).filter(Boolean);
  const u = normFr(input);
  if (!u) return { ok: false, empty: true, expected: list[0] };
  for (const a of list) if (normFr(a) === u) return { ok: true, expected: a };
  for (const a of list) if (stripAccents(normFr(a)) === stripAccents(u)) return { ok: true, accent: true, expected: a };
  for (const a of list) {
    const na = stripAccents(normFr(a)), nu = stripAccents(u);
    if (na.length >= 5 && lev(na, nu) <= (na.length > 14 ? 2 : 1)) return { ok: true, typo: true, expected: a };
  }
  return { ok: false, expected: list[0] };
}

// العربية: نوحّد الهمزات والتاء المربوطة والألف المقصورة ونحذف التشكيل والترقيم
export function normAr(s) {
  return String(s ?? '').replace(/[ً-ٰٟـ]/g, '')
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[.,!?؟،؛:«»"()\-]/g, ' ').replace(/\s+/g, ' ').trim();
}
export function checkAr(input, answers) {
  const list = (Array.isArray(answers) ? answers : [answers]);
  const u = normAr(input);
  if (!u) return { ok: false, empty: true, expected: list[0] };
  for (const a of list) {
    const n = normAr(a);
    if (n === u || n.replace(/^ال/, '') === u.replace(/^ال/, '') || lev(n, u) <= 1) return { ok: true, expected: a };
  }
  return { ok: false, expected: list[0] };
}

// للبحث في القاموس: بلا علامات وبلا أدوات
export const searchKey = (s) => stripAccents(normFr(s)).replace(/^(l'|le |la |les |un |une |des )/, '');
