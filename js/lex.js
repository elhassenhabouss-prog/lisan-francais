// معجم: الوصول إلى الكلمة وأداتها وجمعها ونوعها.
import { VOCAB, VOCAB_BY_ID, TOPICS } from '../data/vocab.js';
import { get } from './store.js';

export { VOCAB, TOPICS };
export const wordById = (id) => VOCAB_BY_ID[id] || get().custom.find((w) => w.id === id) || null;

const VOW = /^[aeiouyàâäéèêëîïôöûùœh]/i;
const H_ASPIRE = new Set(['haricot', 'hauteur', 'hanche', 'hasard', 'haut']);
const startsVowel = (w) => VOW.test(w) && !H_ASPIRE.has(w.split(/[\s-]/)[0].toLowerCase());

export function defArticle(w) {
  if (w.pos !== 'n') return '';
  if (w.plOnly) return 'les ';
  if (startsVowel(w.fr)) return "l'";
  return w.g === 'f' ? 'la ' : w.g === 'mf' ? 'le / la ' : 'le ';
}
export function indefArticle(w) {
  if (w.pos !== 'n') return '';
  if (w.plOnly) return 'des ';
  return w.g === 'f' ? 'une ' : w.g === 'mf' ? 'un / une ' : 'un ';
}
export const display = (w) => (w.pos === 'n' ? defArticle(w) + w.fr : w.fr);

export function plural(w) {
  if (w.pos !== 'n' || w.plOnly) return '';
  if (w.pl === '=') return w.fr;
  if (w.pl) return w.pl;
  const s = w.fr;
  if (/[sxz]$/.test(s)) return s;
  if (/al$/.test(s) && !['festival', 'bal', 'carnaval'].includes(s)) return s.slice(0, -2) + 'aux';
  if (/(eau|eu|au)$/.test(s)) return s + 'x';
  return s + 's';
}

const POS = { n: ['اسم', 'nom'], v: ['فعل', 'verbe'], adj: ['صفة', 'adjectif'], adv: ['ظرف', 'adverbe'], expr: ['عبارة', 'expression'], prep: ['حرف جر', 'préposition'], num: ['عدد', 'nombre'], pron: ['ضمير', 'pronom'] };
export const posLabel = (p) => (POS[p] || ['', ''])[0];
export const posFr = (p) => (POS[p] || ['', ''])[1];
export function genderLabel(w) {
  if (w.pos !== 'n') return '';
  if (w.plOnly) return 'جمع دائمًا';
  return { m: 'مذكر', f: 'مؤنث', mf: 'مذكر ومؤنث' }[w.g] || '';
}

export const byTopic = (topic) => VOCAB.filter((w) => w.topic === topic);
export const LEVEL_NAMES = { pre: 'Pre-A1', a1: 'A1', a2: 'A2' };
