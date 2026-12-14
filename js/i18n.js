// نصوص الواجهة: العربية افتراضيًا، والفرنسية اختيارية. الشروح التعليمية تبقى بالعربية.
const D = {
  home: ['الرئيسية', 'Accueil'], path: ['المسار', 'Parcours'], review: ['المراجعة', 'Révision'], words: ['القاموس', 'Dictionnaire'], progress: ['التقدّم', 'Progrès'],
  settings: ['الإعدادات', 'Réglages'], conjugate: ['التصريف', 'Conjugaison'], dialogues: ['الحوارات', 'Dialogues'], pharma: ['الفرنسية الصيدلانية', 'Français pharmaceutique'], listen: ['الاستماع والنطق', 'Écoute et prononciation'],
  morning: ['صباح الخير', 'Bonjour'], evening: ['مساء الخير', 'Bonsoir'],
  wordOfDay: ['كلمة اليوم', 'Mot du jour'], continue: ['تابع', 'Continuer'], start: ['ابدأ', 'Commencer'], resume: ['استئناف آخر درس', 'Reprendre la dernière leçon'],
  nextLesson: ['الدرس التالي', 'Leçon suivante'], dueWords: ['كلمات مستحقة للمراجعة', 'mots à réviser'], noDue: ['لا كلمات مستحقة الآن', 'Aucun mot à réviser'],
  dailyGoal: ['هدف اليوم', 'Objectif du jour'], minutes: ['دقيقة', 'min'], studyTime: ['وقت الدراسة', "Temps d'étude"], progressPct: ['التقدّم في المستوى', 'Progression du niveau'],
  lessons: ['دروس', 'leçons'], lesson: ['درس', 'Leçon'], practice: ['التمرين', 'Exercices'], startPractice: ['ابدأ التمرين', "Commencer l'exercice"],
  check: ['تحقّق', 'Vérifier'], next: ['التالي', 'Suivant'], correct: ['صحيح', 'Correct'], wrong: ['غير صحيح', 'Incorrect'], almost: ['صحيح مع ملاحظة', 'Correct, avec une remarque'],
  answer: ['الإجابة الصحيحة', 'Bonne réponse'], yourAnswer: ['إجابتك', 'Votre réponse'], iWasRight: ['إجابتي صحيحة أيضًا', "Ma réponse était juste aussi"],
  finish: ['إنهاء', 'Terminer'], close: ['إغلاق', 'Fermer'], back: ['رجوع', 'Retour'], skip: ['تخطَّ', 'Passer'],
  score: ['النتيجة', 'Score'], wellDone: ['أحسنت', 'Bravo'], keepGoing: ['واصل التدرّب', 'Continuez'], retry: ['أعد التمرين', 'Recommencer'], backToLesson: ['العودة إلى الدرس', 'Retour à la leçon'],
  mistakes: ['أخطاء للمراجعة', 'Erreurs à revoir'], planned: ['قيد الإعداد', 'En préparation'], available: ['متاح', 'Disponible'],
  again: ['أعد', 'À revoir'], hard: ['صعب', 'Difficile'], good: ['جيد', 'Bien'], easy: ['سهل', 'Facile'], show: ['اكشف', 'Afficher'],
  search: ['ابحث بالعربية أو الفرنسية', 'Rechercher en arabe ou en français'], all: ['الكل', 'Tout'], myDict: ['قاموسي', 'Mon dictionnaire'],
  addWord: ['أضف كلمة', 'Ajouter un mot'], addToReview: ['أضف إلى المراجعة', 'Ajouter à la révision'], inReview: ['في المراجعة', 'En révision'],
  listenAll: ['استمع إلى الحوار', 'Écouter le dialogue'], translation: ['الترجمة', 'Traduction'], stop: ['إيقاف', 'Arrêter'],
  name: ['الاسم', 'Prénom'], language: ['لغة الواجهة', "Langue de l'interface"], theme: ['المظهر', 'Thème'], system: ['حسب الجهاز', 'Système'], dark: ['داكن', 'Sombre'], light: ['فاتح', 'Clair'],
  voice: ['الصوت الفرنسي', 'Voix française'], rate: ['سرعة النطق', 'Vitesse'], translit: ['الكتابة العربية التقريبية', 'Transcription arabe approximative'],
  backup: ['النسخ الاحتياطي', 'Sauvegarde'], export: ['تصدير نسخة', 'Exporter'], import: ['استيراد نسخة', 'Importer'], reset: ['مسح كل البيانات', 'Tout effacer'],
  today: ['اليوم', "Aujourd'hui"], week: ['هذا الأسبوع', 'Cette semaine'], month: ['هذا الشهر', 'Ce mois-ci'],
  wordsLearned: ['كلمة محفوظة', 'mots appris'], lessonsDone: ['درسًا مكتملًا', 'leçons terminées'], accuracy: ['الدقة', 'Précision'], answers: ['إجابة', 'réponses'],
  strengths: ['نقاط القوة', 'Points forts'], weaknesses: ['تحتاج تدريبًا', 'À travailler'], advice: ['توصيات', 'Recommandations'],
  online: ['يحتاج اتصالًا بالإنترنت غالبًا', 'Nécessite souvent Internet'], offline: ['يعمل دون اتصال', 'Fonctionne hors ligne'],
  placement: ['اختبار تحديد المستوى', 'Test de niveau'], fromZero: ['أبدأ من الصفر', 'Je commence à zéro'],
  level: ['المستوى', 'Niveau'], foundation: ['التأسيس', 'Fondations'], open: ['افتح', 'Ouvrir'],
  speakSlow: ['نطق بطيء', 'Lentement'], record: ['سجّل نطقك', 'Enregistrer'], recording: ['أستمع إليك…', 'Écoute en cours…'],
};

let lang = 'ar';
export const setLang = (l) => { lang = l === 'fr' ? 'fr' : 'ar'; };
export const getLang = () => lang;
export const t = (k) => (D[k] ? D[k][lang === 'fr' ? 1 : 0] : k);
// نص ثنائي سريع لعناصر غير موجودة في القاموس
export const tt = (ar, frText) => (lang === 'fr' ? frText : ar);
