// الأرقام والوقت والتواريخ بالفرنسية (الكتابة التقليدية).
const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const T = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };

function below100(n) {
  if (n < 20) return U[n];
  if (n < 70) {
    const t = Math.floor(n / 10) * 10, u = n % 10;
    return T[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + U[u]);
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : 'soixante-' + U[n - 60];
  if (n === 80) return 'quatre-vingts';
  return 'quatre-vingt-' + U[n - 80];
}

function below1000(n) {
  if (n < 100) return below100(n);
  const h = Math.floor(n / 100), r = n % 100;
  const head = h === 1 ? 'cent' : U[h] + (r === 0 ? ' cents' : ' cent');
  return r === 0 ? head : head + ' ' + below100(r);
}

export function numToFr(n) {
  n = Math.floor(Math.abs(n));
  if (n < 1000) return below1000(n);
  if (n < 1000000) {
    const th = Math.floor(n / 1000), r = n % 1000;
    let head = th === 1 ? 'mille' : below1000(th).replace(/cents$/, 'cent') + ' mille';
    return r === 0 ? head : head + ' ' + below1000(r);
  }
  return String(n);
}

export const DAYS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
export const DAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const heureWord = (h) => (h === 1 ? 'une heure' : (h === 21 ? 'vingt et une' : numToFr(h)) + ' heures');

// الصيغة الرسمية على 24 ساعة: 14 h 30 → quatorze heures trente
export function timeFormal(h, m) {
  const hh = h === 0 ? 'zéro heure' : h === 1 ? 'une heure' : h === 21 ? 'vingt et une heures' : numToFr(h) + ' heures';
  if (m === 0) return hh;
  return hh + ' ' + (m === 1 ? 'une' : m === 21 ? 'vingt et une' : m === 31 ? 'trente et une' : m === 41 ? 'quarante et une' : m === 51 ? 'cinquante et une' : numToFr(m));
}

// الصيغة اليومية: 3 h 45 → quatre heures moins le quart
export function timeSpoken(h, m) {
  const base = (x) => { x = ((x % 24) + 24) % 24; if (x === 0) return 'minuit'; if (x === 12) return 'midi'; return heureWord(x > 12 ? x - 12 : x); };
  if (m === 0) return base(h);
  if (m === 15) return base(h) + ' et quart';
  if (m === 30) return base(h) + (h % 12 === 0 ? ' et demi' : ' et demie');
  if (m === 45) return base(h + 1) + ' moins le quart';
  if (m > 30) return base(h + 1) + ' moins ' + numToFr(60 - m);
  return base(h) + ' ' + numToFr(m);
}

export function dateFr(d) {
  const day = d.getDate();
  return `le ${DAYS[d.getDay()]} ${day === 1 ? '1er' : day} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
export function dateFrSpoken(d) {
  const day = d.getDate();
  return `le ${DAYS[d.getDay()]} ${day === 1 ? 'premier' : numToFr(day)} ${MONTHS[d.getMonth()]} ${numToFr(d.getFullYear())}`;
}
