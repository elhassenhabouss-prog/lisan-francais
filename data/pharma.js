// المسار الصيدلاني: Français pharmaceutique
// لتعليم اللغة والمصطلحات فقط، لا للتشخيص ولا لاقتراح العلاج أو الجرعات.

export const PHARMA_DISCLAIMER = 'هذا المسار لتعليم اللغة الفرنسية ومصطلحاتها المهنية فقط. الأمثلة والوثائق نماذج تعليمية مصطنعة، وليست توصيات علاجية ولا جرعات، والقرار العلاجي للطبيب والصيدلي المختص.';

// وصفة طبية تعليمية مصطنعة: كل عنصر قابل للضغط.
export const SAMPLE_ORDONNANCE = {
  doctor: 'Dr Mohamed Lemine OULD SIDI',
  specialty: 'Médecine générale',
  address: 'Cabinet médical, Tevragh Zeina — Nouakchott',
  date: 'Nouakchott, le 14 décembre 2026',
  patient: 'Enfant : Abdallahi M., 6 ans, 21 kg',
  lines: [
    { name: 'Paracétamol 250 mg / 5 mL', form: 'suspension buvable', poso: '1 dose-poids toutes les 6 heures si fièvre', dur: 'pendant 3 jours' },
    { name: 'Amoxicilline 250 mg / 5 mL', form: 'poudre pour suspension buvable', poso: 'matin, midi et soir', dur: 'pendant 7 jours' },
    { name: 'Sérum physiologique', form: 'unidoses', poso: 'lavage du nez 3 fois par jour', dur: 'QSP 1 mois' },
  ],
  footer: 'Ordonnance non renouvelable',
  terms: [
    ['Dr', 'اختصار docteur: الطبيب الذي كتب الوصفة.'],
    ['Médecine générale', 'الطب العام: تخصص الطبيب.'],
    ['le 14 décembre 2026', 'تاريخ الوصفة، ويُكتب اليوم قبل الشهر.'],
    ['21 kg', 'وزن الطفل. يُذكر غالبًا في وصفات الأطفال.'],
    ['250 mg / 5 mL', 'التركيز: 250 مليغرامًا من المادة الفعالة في كل 5 مليلترات.'],
    ['suspension buvable', 'معلّق يُشرب.'],
    ['poudre pour suspension buvable', 'مسحوق يُحضَّر منه معلّق للشرب بإضافة الماء.'],
    ['dose-poids', 'جرعة حسب الوزن: تُقاس بالماصّة المرفقة المدرّجة بالكيلوغرام.'],
    ['toutes les 6 heures', 'كل ست ساعات.'],
    ['si fièvre', 'في حالة الحمّى.'],
    ['matin, midi et soir', 'صباحًا وظهرًا ومساءً.'],
    ['pendant 7 jours', 'لمدة سبعة أيام.'],
    ['unidoses', 'عبوات جرعة واحدة.'],
    ['QSP', 'اختصار «quantité suffisante pour»: كمية كافية لـ… (هنا: لشهر).'],
    ['non renouvelable', 'لا يمكن صرفها مرة ثانية بالوصفة نفسها.'],
  ],
};

// علبة دواء تعليمية.
export const SAMPLE_BOX = {
  brand: 'DOLIPAX®',
  dci: 'paracétamol',
  dose: '500 mg',
  form: 'comprimés pelliculés',
  count: 'Boîte de 16',
  route: 'Voie orale',
  lab: 'Laboratoire exemple — produit fictif',
  lot: 'Lot : B2418',
  exp: 'EXP : 03/2028',
  storage: 'À conserver à une température inférieure à 25 °C, à l\'abri de l\'humidité.',
  warning: 'Tenir hors de portée et de la vue des enfants.',
  terms: [
    ['DOLIPAX®', 'الاسم التجاري (اسم مصطنع للتعلّم). الرمز ® يعني علامة مسجلة.'],
    ['paracétamol', 'الاسم العلمي الدولي (DCI) للمادة الفعالة.'],
    ['500 mg', 'العيار: كمية المادة الفعالة في القرص الواحد.'],
    ['comprimés pelliculés', 'أقراص مغلّفة بطبقة رقيقة.'],
    ['Boîte de 16', 'علبة فيها 16 قرصًا.'],
    ['Voie orale', 'عن طريق الفم.'],
    ['Lot : B2418', 'رقم التشغيلة، ويفيد في التتبّع والسحب.'],
    ['EXP : 03/2028', 'تنتهي الصلاحية في مارس 2028.'],
    ['inférieure à 25 °C', 'أقل من 25 درجة مئوية.'],
    ["à l'abri de l'humidité", 'بعيدًا عن الرطوبة.'],
    ['Tenir hors de portée et de la vue des enfants.', 'يُحفظ بعيدًا عن متناول الأطفال وأنظارهم.'],
  ],
};

// مقتطف نشرة تعليمي.
export const SAMPLE_NOTICE = [
  { h: 'Qu\'est-ce que ce médicament et dans quel cas est-il utilisé ?', ar: 'ما هذا الدواء وفي أي حالة يُستعمل؟ (عنوان القسم الأول في النشرات الفرنسية)' },
  { h: 'Contre-indications', ar: 'موانع الاستعمال: الحالات التي يجب فيها عدم استعمال الدواء.' },
  { h: 'Mises en garde et précautions d\'emploi', ar: 'تحذيرات واحتياطات الاستعمال.' },
  { h: 'Grossesse et allaitement', ar: 'الحمل والرضاعة.' },
  { h: 'Conduite de véhicules', ar: 'قيادة المركبات: قد يذكر النعاس.' },
  { h: 'Comment prendre ce médicament ?', ar: 'كيف يؤخذ هذا الدواء؟ (يحيل دائمًا إلى ما يحدده الطبيب أو الصيدلي)' },
  { h: 'Si vous avez pris plus de médicament que vous n\'auriez dû', ar: 'إذا أخذت أكثر مما ينبغي (الجرعة الزائدة).' },
  { h: 'Effets indésirables éventuels', ar: 'الآثار غير المرغوب فيها المحتملة.' },
  { h: 'Comment conserver ce médicament ?', ar: 'كيف يُحفظ هذا الدواء؟' },
];

export const PHARMA = [
  {
    id: 'PHA-01', level: 'a1', track: 'pharma', minutes: 12,
    title: { ar: 'أعضاء الجسم', fr: 'Le corps humain' },
    summary: 'من الرأس إلى القدم، مع عبارة «avoir mal à» للتعبير عن الألم.',
    blocks: [
      { type: 'note', ar: 'هذا المسار يمكن البدء به بالتوازي مع الأساسيات. احفظ كل اسم مع أداته: {la tête} و{le ventre}.' },
      { type: 'text', ar: 'حين يصف الزبون ألمه سيقول غالبًا {J\'ai mal à…} + العضو: {J\'ai mal à la tête}، {J\'ai mal au dos}، {J\'ai mal aux yeux}. تذكّر: {à + le = au}، و{à + les = aux}.' },
      { type: 'vocab', topic: 'corps' },
      { type: 'warn', ar: 'جموع شاذة مهمة: {un œil} ← {des yeux}، {un genou} ← {des genoux}، {le bras} و{le dos} و{le nez} لا تتغير.' },
    ],
    practice: { gen: 'vocab', topic: 'corps', extra: [
      { t: 'fill', s: "J'ai mal ___ yeux.", a: ['aux'], o: ['aux', 'au', 'à la'], ar: 'عيناي تؤلمانني.', why: 'جمع: {aux}.' },
      { t: 'fill', s: "Il a mal ___ dos.", a: ['au'], o: ['au', 'à la', 'aux'], ar: 'ظهره يؤلمه.', why: '{le dos}: {au}.' },
    ] },
  },
  {
    id: 'PHA-02', level: 'a1', track: 'pharma', minutes: 14,
    title: { ar: 'الأعراض', fr: 'Les symptômes' },
    summary: 'فهم ما يقوله الزبون عن حاله، والسؤال «منذ متى؟».',
    blocks: [
      { type: 'text', ar: 'لفهم الزبون اسأل: {Qu\'est-ce qui ne va pas ?} (ما المشكلة؟)، {Depuis quand ?} (منذ متى؟)، {Vous avez de la fièvre ?} (هل لديك حمّى؟)، {Vous prenez d\'autres médicaments ?} (هل تأخذ أدوية أخرى؟).' },
      { type: 'vocab', topic: 'symptomes' },
      { type: 'examples', items: [["J'ai de la fièvre depuis hier.", 'لدي حمّى منذ أمس.'], ["J'ai une toux sèche.", 'لدي سعال جاف.'], ["J'ai des vertiges.", 'أشعر بالدوار.'], ["Il a vomi deux fois.", 'تقيأ مرتين.']] },
      { type: 'tip', ar: 'حين تكون الأعراض شديدة أو مستمرة تأتي العبارة المهنية: {Il faut consulter un médecin} (يجب مراجعة طبيب).' },
    ],
    practice: { gen: 'vocab', topic: 'symptomes', extra: [
      { t: 'reply', ctx: [['Client', "J'ai mal à la gorge.", 'حلقي يؤلمني.']], o: ['Depuis quand ?', 'Ça fait combien ?', 'Au revoir.'], a: 0, why: 'أول سؤال لفهم الحالة: {Depuis quand ?}' },
    ] },
  },
  {
    id: 'PHA-03', level: 'a2', track: 'pharma', minutes: 12,
    title: { ar: 'أمراض شائعة', fr: 'Les maladies courantes' },
    summary: 'أسماء الأمراض التي تسمعها كثيرًا في الصيدلية.',
    blocks: [
      { type: 'text', ar: 'تأتي أسماء الأمراض غالبًا مع {avoir}: {Il a du diabète}، {Elle a de l\'asthme}، {Il a la grippe}. ومع العلاج نستعمل {un traitement pour…} أو {contre…}.' },
      { type: 'vocab', topic: 'maladies' },
      { type: 'tip', ar: 'كثير من المصطلحات الطبية تنتهي بـ {-ite} وتعني التهابًا: {otite} (الأذن)، {hépatite} (الكبد)، {gastro-entérite}.' },
    ],
    practice: { gen: 'vocab', topic: 'maladies' },
  },
  {
    id: 'PHA-04', level: 'a1', track: 'pharma', minutes: 14,
    title: { ar: 'الأشكال الدوائية', fr: 'Les formes galéniques' },
    summary: 'قرص، كبسولة، شراب، مرهم، قطرة… والفروق بينها.',
    blocks: [
      { type: 'vocab', topic: 'formes' },
      { type: 'table', head: ['الشكل', 'يُستعمل', 'فعل مرتبط'], rows: [['un comprimé', 'عن طريق الفم', 'avaler / croquer'], ['une gélule', 'عن طريق الفم', 'avaler'], ['un sirop', 'عن طريق الفم', 'boire / agiter'], ['une pommade', 'على الجلد', 'appliquer'], ['un collyre', 'في العين', 'instiller'], ['un suppositoire', 'شرجيًا', 'introduire']], fr: [0, 2] },
    ],
    practice: { gen: 'vocab', topic: 'formes' },
  },
  {
    id: 'PHA-05', level: 'a1', track: 'pharma', minutes: 18,
    title: { ar: 'قراءة الوصفة الطبية', fr: "Lire une ordonnance" },
    summary: 'وصفة تعليمية تفاعلية: اضغط على كل عنصر لتعرف معناه.',
    blocks: [
      { type: 'text', ar: 'للوصفة الفرنسية ترتيب ثابت تقريبًا: الطبيب وتخصصه، التاريخ، المريض، ثم كل دواء على سطر (الاسم والعيار والشكل، ثم نظام الجرعات، ثم المدة). اضغط على أي عبارة مسطّرة.' },
      { type: 'ordonnance' },
      { type: 'vocab', topic: 'ordonnance' },
    ],
    practice: { gen: 'vocab', topic: 'ordonnance', extra: [
      { t: 'mcq', q: 'ما معنى {non renouvelable}؟', o: ['لا تُجدَّد الوصفة', 'دواء جديد', 'لا يُستعمل'], a: 0 },
      { t: 'mcq', q: 'ما معنى {QSP 1 mois}؟', o: ['كمية كافية لشهر', 'مرة في الشهر', 'بعد شهر'], a: 0 },
    ] },
  },
  {
    id: 'PHA-06', level: 'a1', track: 'pharma', minutes: 15,
    title: { ar: 'الوحدات والتركيز', fr: 'Unités et concentration' },
    summary: 'mg وmL وUI والنسبة المئوية، والفاصلة العشرية الفرنسية.',
    blocks: [
      { type: 'vocab', topic: 'unites' },
      { type: 'warn', ar: '**الفاصلة العشرية:** في الفرنسية تُكتب الفاصلة لا النقطة: {0,5 mL} تُقرأ {zéro virgule cinq millilitre}. أما {1.000} فقد تعني ألفًا في بعض الكتابات. انتبه دائمًا.' },
      { type: 'examples', items: [['250 mg / 5 mL', 'deux cent cinquante milligrammes pour cinq millilitres'], ['1 g', 'un gramme'], ['0,5 %', 'zéro virgule cinq pour cent'], ['100 000 UI', 'cent mille unités internationales']] },
    ],
    practice: { gen: 'vocab', topic: 'unites', extra: [
      { t: 'listen', say: 'zéro virgule cinq millilitre', o: ['0,5 mL', '5 mL', '0,05 mL'], a: 0 },
      { t: 'mcq', q: 'كيف تُقرأ {2,5 mL}؟', o: ['deux virgule cinq millilitres', 'deux point cinq millilitres', 'vingt-cinq millilitres'], fr: true, a: 0 },
    ] },
  },
  {
    id: 'PHA-07', level: 'a2', track: 'pharma', minutes: 15,
    title: { ar: 'مفردات الجرعات وطرق الاستعمال', fr: 'Posologie et voies' },
    summary: 'لفهم ما كتبه الطبيب: متى، وكيف، وكم مرة، وإلى متى.',
    blocks: [
      { type: 'note', ar: 'نتعلم هنا **كلمات** الجرعات لا الجرعات نفسها: الكمية الصحيحة يحددها الطبيب في الوصفة.' },
      { type: 'vocab', topic: 'posologie' },
      { type: 'table', head: ['السؤال', 'أمثلة'], rows: [['Quand ? (متى)', 'le matin, le soir, au coucher, à jeun'], ['Comment ? (كيف)', 'à avaler, à croquer, à dissoudre'], ['Combien de fois ? (كم مرة)', 'une fois par jour, deux fois par jour'], ['Pendant combien de temps ? (إلى متى)', 'pendant cinq jours, pendant une semaine']], fr: [1] },
    ],
    practice: { gen: 'vocab', topic: 'posologie' },
  },
  {
    id: 'PHA-08', level: 'a2', track: 'pharma', minutes: 15,
    title: { ar: 'موانع الاستعمال والتحذيرات', fr: 'Contre-indications et mises en garde' },
    summary: 'أقسام النشرة الداخلية وعبارات التحذير المعتادة.',
    blocks: [
      { type: 'text', ar: 'النشرة ({la notice}) مقسّمة دائمًا إلى أقسام بالعناوين نفسها تقريبًا. معرفة هذه العناوين تساعدك على إيجاد المعلومة بسرعة.' },
      { type: 'notice' },
      { type: 'vocab', topic: 'precautions' },
    ],
    practice: { gen: 'vocab', topic: 'precautions' },
  },
  {
    id: 'PHA-09', level: 'a2', track: 'pharma', minutes: 14,
    title: { ar: 'التخزين وتواريخ الصلاحية', fr: 'Conservation et péremption' },
    summary: 'علبة تعليمية تفاعلية: الرقم، والتشغيلة، والصلاحية، وشروط الحفظ.',
    blocks: [
      { type: 'boite' },
      { type: 'vocab', topic: 'conservation' },
      { type: 'tip', ar: '{EXP 03/2028} تعني أن الدواء صالح حتى **آخر** مارس 2028. وبعض المنتجات لها مدة بعد الفتح: {à utiliser dans les 28 jours après ouverture}.' },
    ],
    practice: { gen: 'vocab', topic: 'conservation' },
  },
  {
    id: 'PHA-10', level: 'a1', track: 'pharma', minutes: 18,
    title: { ar: 'التواصل مع الزبائن', fr: 'Communiquer au comptoir' },
    summary: 'الاستقبال، والسؤال، والتوجيه إلى الطبيب، والدفع.',
    blocks: [
      { type: 'vocab', topic: 'comptoir' },
      { type: 'dialogue', id: 'PHD-01' },
      { type: 'dialogue', id: 'PHD-02' },
    ],
    practice: { gen: 'dialogues', ids: ['PHD-01', 'PHD-02'], extra: [] },
  },
  {
    id: 'PHA-11', level: 'a2', track: 'pharma', minutes: 18,
    title: { ar: 'الموردون والفواتير والمخزون', fr: 'Fournisseurs, factures, stock' },
    summary: 'الطلبيات، واستلامها، والفواتير، والجرد، والمرتجعات.',
    blocks: [
      { type: 'vocab', topic: 'stock' },
      { type: 'dialogue', id: 'PHD-03' },
      { type: 'dialogue', id: 'PHD-04' },
      { type: 'dialogue', id: 'PHD-05' },
    ],
    practice: { gen: 'dialogues', ids: ['PHD-03', 'PHD-04', 'PHD-05'], extra: [] },
  },
];
