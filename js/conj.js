// محرّك التصريف: المضارع، الماضي المركّب، الماضي الناقص، المستقبل البسيط، المستقبل القريب، الأمر.

export const PRONOUNS = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
export const PRONOUNS_AR = ['أنا', 'أنتَ / أنتِ', 'هو / هي', 'نحن', 'أنتم / حضرتك', 'هم / هنّ'];
export const TENSES = {
  present: { ar: 'المضارع', fr: 'Présent' },
  passe: { ar: 'الماضي المركّب', fr: 'Passé composé' },
  imparfait: { ar: 'الماضي الناقص', fr: 'Imparfait' },
  futur: { ar: 'المستقبل البسيط', fr: 'Futur simple' },
  proche: { ar: 'المستقبل القريب', fr: 'Futur proche' },
  imperatif: { ar: 'الأمر', fr: 'Impératif' },
};
export const TENSE_RULES = {
  present: 'المضارع: لأفعال ‑er النهايات ‑e، ‑es، ‑e، ‑ons، ‑ez، ‑ent. والأفعال الشاذة تُحفظ.',
  passe: 'الماضي المركّب: avoir أو être في المضارع + اسم المفعول. أفعال الحركة والأفعال الضميرية تأخذ être وتطابق الفاعل.',
  imparfait: 'الماضي الناقص: جذر صيغة nous في المضارع + ‑ais، ‑ais، ‑ait، ‑ions، ‑iez، ‑aient. والاستثناء: être ← ét‑.',
  futur: 'المستقبل البسيط: المصدر (أو جذر شاذ) + ‑ai، ‑as، ‑a، ‑ons، ‑ez، ‑ont.',
  proche: 'المستقبل القريب: aller في المضارع + الفعل في المصدر.',
  imperatif: 'الأمر: صيغ tu وnous وvous من المضارع بلا ضمير. وأفعال ‑er تحذف s في صيغة tu.',
};

const ETRE = new Set(['aller', 'venir', 'revenir', 'devenir', 'arriver', 'partir', 'entrer', 'sortir', 'monter', 'descendre', 'rester', 'tomber', 'naître', 'mourir', 'rentrer', 'retourner']);
const IR2 = new Set(['finir', 'choisir', 'guérir', 'remplir', 'réussir', 'grandir', 'agir', 'réfléchir']);
const RE3 = new Set(['vendre', 'attendre', 'répondre', 'entendre', 'descendre', 'rendre', 'perdre']);
const E_GRAVE = new Set(['acheter', 'lever', 'peser', 'amener', 'emmener', 'achever']);
const E_ACUTE = new Set(['préférer', 'répéter', 'espérer', 'compléter', 'considérer']);
const DOUBLE = new Set(['appeler', 'rappeler', 'jeter', 'épeler', 'renouveler']);

const IRR = {
  'être': { pres: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], pp: 'été', fut: 'ser', imp: 'ét', impv: ['sois', 'soyons', 'soyez'] },
  avoir: { pres: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], pp: 'eu', fut: 'aur', impv: ['aie', 'ayons', 'ayez'] },
  aller: { pres: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], pp: 'allé', fut: 'ir', impv: ['va', 'allons', 'allez'] },
  faire: { pres: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], pp: 'fait', fut: 'fer' },
  prendre: { pres: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], pp: 'pris' },
  comprendre: { pres: ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], pp: 'compris' },
  venir: { pres: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], pp: 'venu', fut: 'viendr' },
  revenir: { pres: ['reviens', 'reviens', 'revient', 'revenons', 'revenez', 'reviennent'], pp: 'revenu', fut: 'reviendr' },
  pouvoir: { pres: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], pp: 'pu', fut: 'pourr', impv: null },
  vouloir: { pres: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], pp: 'voulu', fut: 'voudr', impv: ['veuille', 'veuillons', 'veuillez'] },
  devoir: { pres: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], pp: 'dû', fut: 'devr', impv: null },
  savoir: { pres: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], pp: 'su', fut: 'saur', impv: ['sache', 'sachons', 'sachez'] },
  boire: { pres: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], pp: 'bu' },
  dire: { pres: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], pp: 'dit' },
  mettre: { pres: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], pp: 'mis' },
  voir: { pres: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], pp: 'vu', fut: 'verr' },
  lire: { pres: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], pp: 'lu' },
  'écrire': { pres: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], pp: 'écrit' },
  prescrire: { pres: ['prescris', 'prescris', 'prescrit', 'prescrivons', 'prescrivez', 'prescrivent'], pp: 'prescrit' },
  partir: { pres: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], pp: 'parti' },
  sortir: { pres: ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], pp: 'sorti' },
  dormir: { pres: ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], pp: 'dormi' },
  sentir: { pres: ['sens', 'sens', 'sent', 'sentons', 'sentez', 'sentent'], pp: 'senti' },
  ouvrir: { pres: ['ouvre', 'ouvres', 'ouvre', 'ouvrons', 'ouvrez', 'ouvrent'], pp: 'ouvert' },
  recevoir: { pres: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], pp: 'reçu', fut: 'recevr' },
  'connaître': { pres: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], pp: 'connu' },
  envoyer: { pres: ['envoie', 'envoies', 'envoie', 'envoyons', 'envoyez', 'envoient'], pp: 'envoyé', fut: 'enverr' },
  'naître': { pres: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], pp: 'né' },
  mourir: { pres: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], pp: 'mort', fut: 'mourr' },
};

export const VERB_LIST = [
  ['être', 'يكون'], ['avoir', 'يملك'], ['aller', 'يذهب'], ['faire', 'يفعل'], ['parler', 'يتكلم'], ['travailler', 'يعمل'], ['habiter', 'يسكن'],
  ['manger', 'يأكل'], ['commencer', 'يبدأ'], ['chercher', 'يبحث'], ['donner', 'يعطي'], ['fermer', 'يغلق'], ['commander', 'يطلب (طلبية)'], ['vérifier', 'يتحقق'],
  ['signer', 'يوقّع'], ['acheter', 'يشتري'], ['appeler', 'يتصل / ينادي'], ['payer', 'يدفع'], ['préférer', 'يفضّل'], ['arriver', 'يصل'], ['entrer', 'يدخل'],
  ['rester', 'يبقى'], ['tomber', 'يسقط'], ['rentrer', 'يعود'], ['finir', 'ينهي'], ['choisir', 'يختار'], ['guérir', 'يشفى / يشفي'], ['remplir', 'يملأ'],
  ['vendre', 'يبيع'], ['attendre', 'ينتظر'], ['répondre', 'يجيب'], ['descendre', 'ينزل'], ['prendre', 'يأخذ'], ['comprendre', 'يفهم'], ['venir', 'يأتي'],
  ['pouvoir', 'يستطيع'], ['vouloir', 'يريد'], ['devoir', 'يجب عليه'], ['savoir', 'يعرف'], ['boire', 'يشرب'], ['dire', 'يقول'], ['mettre', 'يضع'],
  ['voir', 'يرى'], ['lire', 'يقرأ'], ['écrire', 'يكتب'], ['prescrire', 'يصف (دواءً)'], ['partir', 'يغادر'], ['sortir', 'يخرج'], ['dormir', 'ينام'],
  ['ouvrir', 'يفتح'], ['recevoir', 'يستلم'], ['connaître', 'يعرف (شخصًا)'], ['envoyer', 'يرسل'], ['se reposer', 'يستريح'], ['se lever', 'ينهض'],
  ["s'appeler", 'يُسمّى'], ['se laver', 'يغتسل'], ['se sentir', 'يشعر'], ["s'habiller", 'يلبس'],
];
export const VERB_AR = Object.fromEntries(VERB_LIST);

const VOWEL = /^[aeiouyàâäéèêëîïôöûùœh]/i;
const elide = (w, next) => (VOWEL.test(next) ? w.slice(0, -1) + "'" : w + ' ');
const join = (a, b) => (a.endsWith("'") ? a + b : a.trimEnd() + ' ' + b);

function parse(inf) {
  const m = /^(se |s')(.+)$/.exec(inf);
  return m ? { base: m[2], pron: true } : { base: inf, pron: false };
}
function group(base) {
  if (IRR[base]) return 'irr';
  if (IR2.has(base)) return 'ir';
  if (RE3.has(base)) return 're';
  if (base.endsWith('er')) return 'er';
  return 'irr';
}

function erForm(base, i) {
  let stem = base.slice(0, -2);
  const end = ['e', 'es', 'e', 'ons', 'ez', 'ent'][i];
  const silent = i !== 3 && i !== 4;
  if (silent) {
    if (E_GRAVE.has(base)) stem = stem.replace(/e([^e]*)$/, 'è$1');
    else if (E_ACUTE.has(base)) stem = stem.replace(/é([^é]*)$/, 'è$1');
    else if (DOUBLE.has(base)) stem = stem + stem.slice(-1);
    else if (/[ou]yer$/.test(base) || /ayer$/.test(base)) stem = stem.slice(0, -1) + 'i';
  }
  if (/^[oa]/.test(end)) {
    if (stem.endsWith('g')) stem += 'e';
    else if (stem.endsWith('c')) stem = stem.slice(0, -1) + 'ç';
  }
  return stem + end;
}

export function presentForms(base) {
  const g = group(base);
  if (g === 'irr') return IRR[base].pres.slice();
  if (g === 'ir') { const s = base.slice(0, -2); return ['is', 'is', 'it', 'issons', 'issez', 'issent'].map((e) => s + e); }
  if (g === 're') { const s = base.slice(0, -2); return ['s', 's', '', 'ons', 'ez', 'ent'].map((e) => s + e); }
  return [0, 1, 2, 3, 4, 5].map((i) => erForm(base, i));
}

export function participle(base) {
  if (IRR[base]) return IRR[base].pp;
  const g = group(base);
  if (g === 'ir') return base.slice(0, -2) + 'i';
  if (g === 're') return base.slice(0, -2) + 'u';
  return base.slice(0, -2) + 'é';
}

export function usesEtre(inf) { const { base, pron } = parse(inf); return pron || ETRE.has(base); }

function futStem(base) {
  if (IRR[base]?.fut) return IRR[base].fut;
  if (base.endsWith('re')) return base.slice(0, -1);
  if (base.endsWith('er')) {
    if (E_GRAVE.has(base)) return base.replace(/e([^e]*er)$/, 'è$1');
    if (DOUBLE.has(base)) { const s = base.slice(0, -2); return s + s.slice(-1) + 'er'; }
    if (/yer$/.test(base)) return base.slice(0, -3) + 'ier';
  }
  return base;
}

function impStem(base) {
  if (IRR[base]?.imp) return IRR[base].imp;
  return presentForms(base)[3].replace(/ons$/, '');
}
function impForm(base, i) {
  let s = impStem(base);
  const e = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'][i];
  if (e[0] === 'i') { if (s.endsWith('ge')) s = s.slice(0, -1); else if (s.endsWith('ç')) s = s.slice(0, -1) + 'c'; }
  return s + e;
}

const REFL = ['me', 'te', 'se', 'nous', 'vous', 'se'];
const SUBJ = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const reflex = (i, next) => (i === 3 || i === 4 ? REFL[i] + ' ' : elide(REFL[i], next));
const ppAgree = (pp, i) => (i === 3 || i === 5 ? pp + '(e)s' : i === 4 ? pp + '(e)(s)' : pp + '(e)');
const ppVariants = (pp, i) => (i >= 3 ? [pp + 's', pp + 'es', ...(i === 4 ? [pp, pp + 'e'] : [])] : [pp, pp + 'e']);

// الصيغة بلا ضمير الفاعل (مع الضمير الانعكاسي والفعل المساعد): للعرض وللتصحيح.
export function core(inf, tense, i) {
  const { base, pron } = parse(inf);
  const r = (next) => (pron ? reflex(i, next) : '');
  const withR = (verb) => (pron ? join(r(verb), verb) : verb);
  switch (tense) {
    case 'present': { const f = presentForms(base)[i]; return { show: withR(f), accept: [withR(f), ...altPresent(base, i).map(withR)] }; }
    case 'imparfait': { const f = impForm(base, i); return { show: withR(f), accept: [withR(f)] }; }
    case 'futur': { const f = futStem(base) + ['ai', 'as', 'a', 'ons', 'ez', 'ont'][i]; const alts = /ayer$/.test(base) ? [base + ['ai', 'as', 'a', 'ons', 'ez', 'ont'][i]] : []; return { show: withR(f), accept: [withR(f), ...alts.map(withR)] }; }
    case 'proche': { const a = IRR.aller.pres[i]; const tail = pron ? join(reflex(i, base), base) : base; return { show: a + ' ' + tail, accept: [a + ' ' + tail] }; }
    case 'passe': {
      const etre = pron || ETRE.has(base);
      const aux = (etre ? IRR['être'] : IRR.avoir).pres[i];
      const pp = participle(base);
      const auxR = pron ? join(reflex(i, aux), aux) : aux;
      if (!etre) return { show: auxR + ' ' + pp, accept: [auxR + ' ' + pp] };
      return { show: auxR + ' ' + ppAgree(pp, i), accept: ppVariants(pp, i).map((v) => auxR + ' ' + v) };
    }
    case 'imperatif': {
      if (i !== 1 && i !== 3 && i !== 4) return null;
      const k = { 1: 0, 3: 1, 4: 2 }[i];
      let f;
      if (IRR[base] && IRR[base].impv !== undefined) { if (IRR[base].impv === null) return null; f = IRR[base].impv[k]; } else {
        f = presentForms(base)[i];
        if (i === 1 && (group(base) === 'er' || f.endsWith('es'))) f = f.replace(/s$/, '');
      }
      if (pron) f += '-' + ['toi', 'nous', 'vous'][k];
      return { show: f, accept: [f] };
    }
    default: return null;
  }
}

function altPresent(base, i) {
  // payer: je paie / je paye (الصيغتان صحيحتان)
  if (/ayer$/.test(base) && i !== 3 && i !== 4) return [base.slice(0, -2) + ['e', 'es', 'e', '', '', 'ent'][i]];
  return [];
}

export function subject(i, next) {
  if (i === 0) return VOWEL.test(next) ? "j'" : 'je ';
  return PRONOUNS[i] + ' ';
}

export function conjugate(inf, tense) {
  return [0, 1, 2, 3, 4, 5].map((i) => {
    const c = core(inf, tense, i);
    if (!c) return null;
    const full = tense === 'imperatif' ? c.show : subject(i, c.show) + c.show;
    const speak = tense === 'imperatif' ? c.show : (i === 0 ? subject(0, c.show) : SUBJ[i] + ' ') + c.show.replace(/\(e\)|\(s\)/g, '');
    return { i, pron: tense === 'imperatif' ? '' : PRONOUNS[i], form: c.show, full: full.replace(/^je '/, "j'"), speak, accept: c.accept };
  });
}

// ——— التصحيح وشرح الخطأ ———
export const normFr = (s) => s.normalize('NFC').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/\s*'\s*/g, "'").trim().replace(/[.!?]+$/, '').trim();
export const noAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const stripSubject = (s) => s.replace(/^(j'|je |tu |il |elle |on |nous |vous |ils |elles |il\/elle |ils\/elles )/, '');

export function checkConj(input, inf, tense, i) {
  const c = core(inf, tense, i);
  const got = stripSubject(normFr(input));
  const acc = c.accept.map(normFr);
  if (acc.includes(got)) return { ok: true };
  if (acc.map(noAccent).includes(noAccent(got))) return { ok: true, accent: true, msg: `صحيح، لكن انتبه للعلامات: الصواب {${c.accept[0]}}.` };
  return { ok: false, expected: c.show, msg: explainConj(got, inf, tense, i) };
}

export function explainConj(got, inf, tense, i) {
  const { base } = parse(inf);
  const right = core(inf, tense, i);
  // صيغة شخص آخر؟
  for (let j = 0; j < 6; j++) {
    if (j === i) continue;
    const o = core(inf, tense, j);
    if (o && o.accept.map(normFr).includes(got)) return `هذه صيغة {${PRONOUNS[j]}}. المطلوب صيغة {${PRONOUNS[i]}}: {${right.show}}.`;
  }
  // صيغة زمن آخر؟
  for (const t of Object.keys(TENSES)) {
    if (t === tense) continue;
    const o = core(inf, t, i);
    if (o && o.accept.map(normFr).includes(got)) return `كتبتَ الفعل في ${TENSES[t].ar}، والمطلوب ${TENSES[tense].ar}: {${right.show}}.`;
  }
  if (tense === 'passe') {
    const etre = usesEtre(inf);
    const auxWrong = (etre ? IRR.avoir : IRR['être']).pres;
    const first = got.split(' ').find((w) => !['me', 'te', 'se', 'nous', 'vous'].includes(w) && !/^[mts]'/.test(w)) || '';
    if (auxWrong.includes(first) || auxWrong.some((a) => got.includes("'" + a))) {
      return etre
        ? `الفعل {${inf}} يأخذ المساعد {être} لأنه ${parse(inf).pron ? 'فعل ضميري' : 'فعل حركة'}: {${right.show}}.`
        : `الفعل {${inf}} يأخذ المساعد {avoir}: {${right.show}}.`;
    }
    const pp = participle(base);
    if (!got.includes(noAccent(pp)) && !got.includes(pp)) return `اسم المفعول من {${base}} هو {${pp}}: {${right.show}}.`;
    if (etre) return `مع {être} يطابق اسم المفعول الفاعل في الجنس والعدد: {${right.show}}.`;
  }
  if (tense === 'futur' && IRR[base]?.fut) return `جذر {${base}} في المستقبل شاذ: {${IRR[base].fut}-}. الصواب: {${right.show}}.`;
  if (tense === 'imparfait' && base === 'être') return `{être} في الماضي الناقص جذرها {ét-}: {${right.show}}.`;
  if (tense === 'imperatif' && i === 1 && group(base) === 'er') return `في الأمر تُحذف s من صيغة tu لأفعال ‑er: {${right.show}}.`;
  if (IRR[base] && tense === 'present') return `{${base}} فعل شاذ في المضارع، فاحفظ صيغه. الصواب: {${right.show}}.`;
  return `الصواب: {${right.show}}. ${TENSE_RULES[tense]}`;
}
