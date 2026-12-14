import { FOUNDATION } from './foundation.js';
import { A1, A2 } from './grammar.js';
import { PHARMA } from './pharma.js';
import { DIALOGUES, DIALOGUE_BY_ID } from './dialogues.js';

const dialogueLesson = (d) => ({
  id: d.id, level: d.level, track: d.domain === 'pharma' ? 'pharma-dialogue' : 'dialogue', minutes: 8,
  title: d.title, summary: d.setting,
  blocks: [{ type: 'dialogue', id: d.id }],
  practice: { gen: 'dialogues', ids: [d.id] },
});

export const LESSONS = {};
[...FOUNDATION, ...A1, ...A2, ...PHARMA, ...DIALOGUES.map(dialogueLesson)].forEach((l) => { LESSONS[l.id] = l; });

export const LEVELS = [
  {
    id: 'pre', code: 'Pre-A1', name: { ar: 'التأسيس', fr: 'Fondations' }, status: 'available',
    goal: 'قراءة الحروف والأصوات الفرنسية ونطقها، والأرقام والوقت والتواريخ.',
    path: FOUNDATION.map((l) => l.id),
  },
  {
    id: 'a1', code: 'A1', name: { ar: 'المبتدئ', fr: 'Découverte' }, status: 'available',
    goal: 'التعريف بالنفس، وجمل بسيطة عن الحياة اليومية والعمل، وفهم الأسئلة الأساسية.',
    path: ['A1-01', 'DIA-01', 'A1-02', 'A1-03', 'A1-04', 'A1-05', 'A1-06', 'DIA-07', 'A1-07', 'A1-08', 'DIA-09', 'A1-09', 'DIA-03', 'A1-10', 'A1-11', 'A1-12', 'DIA-02', 'A1-13', 'DIA-04', 'A1-14'],
  },
  {
    id: 'a2', code: 'A2', name: { ar: 'الأساسي', fr: 'Survie' }, status: 'available',
    goal: 'الحديث عن الماضي والمستقبل، والتعامل مع الإدارة والسفر والهاتف.',
    path: ['A2-01', 'A2-02', 'DIA-05', 'A2-03', 'A2-04', 'DIA-06', 'A2-05', 'A2-06', 'DIA-10', 'A2-07', 'A2-08', 'DIA-08', 'A2-09', 'A2-10'],
  },
  { id: 'b1', code: 'B1', name: { ar: 'المتوسط', fr: 'Seuil' }, status: 'planned', planned: ['الماضي الأسبق والشرط', 'الضميران y وen', 'التعبير عن الرأي والتبرير', 'الرسائل المهنية والبريد الإلكتروني', 'قراءة نشرة دواء كاملة'] },
  { id: 'b2', code: 'B2', name: { ar: 'فوق المتوسط', fr: 'Avancé' }, status: 'planned', planned: ['صيغة الـ subjonctif', 'المبني للمجهول', 'أدوات الربط المنطقي', 'التقارير المهنية', 'النقاش والإقناع'] },
  { id: 'c1', code: 'C1', name: { ar: 'المتقدم', fr: 'Autonome' }, status: 'planned', planned: ['الأسلوب الأكاديمي', 'قراءة مقالات علمية صيدلانية', 'الفروق الدقيقة في المعنى'] },
  { id: 'c2', code: 'C2', name: { ar: 'الإتقان', fr: 'Maîtrise' }, status: 'planned', planned: ['النصوص الأدبية', 'المصطلحات المتخصصة الدقيقة', 'الترجمة المهنية'] },
];

export const PHARMA_PATH = ['PHA-01', 'PHA-02', 'PHA-04', 'PHA-05', 'PHA-06', 'PHA-10', 'PHA-03', 'PHA-07', 'PHA-08', 'PHA-09', 'PHA-11'];

export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((l) => [l.id, l]));
export const MAIN_PATH = LEVELS.filter((l) => l.status === 'available').flatMap((l) => l.path);
export { DIALOGUES, DIALOGUE_BY_ID };

// اختبار تحديد المستوى (اختياري)
export const PLACEMENT = [
  { lv: 'pre', t: 'listen', say: 'bonjour', o: ['bonjour', 'bonsoir', 'merci'], fr: true, a: 0 },
  { lv: 'pre', t: 'mcq', q: 'كيف تُقرأ {oi} في {moi}؟', o: ['وا', 'أوي', 'وي'], a: 0 },
  { lv: 'pre', t: 'listen', say: 'quinze', o: ['15', '50', '5'], a: 0 },
  { lv: 'pre', t: 'mcq', q: 'ما معنى {mercredi}؟', o: ['الأربعاء', 'الجمعة', 'مارس'], a: 0 },
  { lv: 'pre', t: 'listen', say: 'Il est huit heures et demie.', o: ['8:30', '8:15', '9:30'], a: 0 },
  { lv: 'a1', t: 'mcq', q: 'أكمل: {Je ___ pharmacien.}', o: ['suis', 'ai', 'es'], fr: true, a: 0 },
  { lv: 'a1', t: 'mcq', q: 'أكمل: {___ ordonnance}', o: ["l'", 'le', 'la'], fr: true, a: 0 },
  { lv: 'a1', t: 'mcq', q: 'أكمل: {Nous ___ à Nouakchott.}', o: ['habitons', 'habitez', 'habite'], fr: true, a: 0 },
  { lv: 'a1', t: 'mcq', q: '«عمري ثلاثون سنة» =', o: ["J'ai trente ans.", 'Je suis trente ans.', "J'ai trente années."], fr: true, a: 0 },
  { lv: 'a1', t: 'mcq', q: 'انفِ: {Je comprends.}', o: ['Je ne comprends pas.', 'Je comprends ne pas.', 'Je pas comprends.'], fr: true, a: 0 },
  { lv: 'a1', t: 'mcq', q: 'أكمل: {J\'ai mal ___ ventre.}', o: ['au', 'à la', 'aux'], fr: true, a: 0 },
  { lv: 'a1', t: 'mcq', q: '«في موريتانيا» =', o: ['en Mauritanie', 'au Mauritanie', 'à la Mauritanie'], fr: true, a: 0 },
  { lv: 'a1', t: 'listen', say: 'Combien ça coûte ?', o: ['بكم هذا؟', 'أين هذا؟', 'متى هذا؟'], a: 0 },
  { lv: 'a2', t: 'mcq', q: 'أكمل: {Hier, j\'___ reçu la facture.}', o: ['ai', 'suis', 'avais'], fr: true, a: 0 },
  { lv: 'a2', t: 'mcq', q: 'أكمل: {Elle est ___ à l\'hôpital.}', o: ['allée', 'allé', 'aller'], fr: true, a: 0 },
  { lv: 'a2', t: 'mcq', q: 'أكمل: {Quand j\'___ petit, j\'habitais à Atar.}', o: ['étais', 'ai été', 'suis'], fr: true, a: 0 },
  { lv: 'a2', t: 'mcq', q: 'أكمل: {Demain, nous ___ la commande.}', o: ['recevrons', 'recevons', 'avons reçu'], fr: true, a: 0 },
  { lv: 'a2', t: 'mcq', q: '{— La facture ? — Je ___ vérifie.}', o: ['la', 'le', 'lui'], fr: true, a: 0 },
  { lv: 'a2', t: 'mcq', q: 'ما معنى {Agiter avant emploi}؟', o: ['يُرجّ قبل الاستعمال', 'يُحفظ في الثلاجة', 'لا يُبلع'], a: 0 },
  { lv: 'a2', t: 'mcq', q: 'أكمل: {Je me sens ___ aujourd\'hui.}', o: ['mieux', 'meilleur', 'bon'], fr: true, a: 0 },
];
