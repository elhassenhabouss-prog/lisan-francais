// مرحلة التأسيس (Pre-A1): من الحروف إلى القراءة الأولى.
// صيغة النص الغني: {كلمة فرنسية} تُعرض فرنسية قابلة للاستماع، ⟨ipa⟩ تُعرض نطقًا صوتيًا، **عريض**.

const L = (L, name, ipa, tr, word, wipa, war) => ({ L, name, ipa, tr, word, wipa, war });

const LETTERS_1 = [
  L('A', 'a', 'a', 'آ', 'ami', 'a.mi', 'صديق'),
  L('B', 'bé', 'be', 'بيه', 'bonjour', 'bɔ̃.ʒuʁ', 'صباح الخير'),
  L('C', 'cé', 'se', 'سيه', 'café', 'ka.fe', 'قهوة'),
  L('D', 'dé', 'de', 'ديه', 'dos', 'do', 'ظهر'),
  L('E', 'e', 'ə', 'أُ (قصيرة)', 'le', 'lə', 'الـ (للمذكر)'),
  L('F', 'effe', 'ɛf', 'إِف', 'fièvre', 'fjɛvʁ', 'حمّى'),
  L('G', 'gé', 'ʒe', 'ژيه', 'gélule', 'ʒe.lyl', 'كبسولة'),
  L('H', 'ache', 'aʃ', 'آش', 'hôpital', 'ɔ.pi.tal', 'مستشفى'),
  L('I', 'i', 'i', 'إي', 'image', 'i.maʒ', 'صورة'),
  L('J', 'ji', 'ʒi', 'ژي', 'jour', 'ʒuʁ', 'يوم'),
  L('K', 'ka', 'ka', 'كا', 'kilo', 'ki.lo', 'كيلو'),
  L('L', 'elle', 'ɛl', 'إِل', 'lait', 'lɛ', 'حليب'),
  L('M', 'emme', 'ɛm', 'إِم', 'main', 'mɛ̃', 'يد'),
];
const LETTERS_2 = [
  L('N', 'enne', 'ɛn', 'إِن', 'nuit', 'nɥi', 'ليل'),
  L('O', 'o', 'o', 'أو', 'orange', 'ɔ.ʁɑ̃ʒ', 'برتقالة'),
  L('P', 'pé', 'pe', 'پيه', 'pharmacie', 'faʁ.ma.si', 'صيدلية'),
  L('Q', 'qu', 'ky', 'كو (مع ضم الشفتين)', 'quatre', 'katʁ', 'أربعة'),
  L('R', 'erre', 'ɛʁ', 'إِغ (راء حلقية)', 'rue', 'ʁy', 'شارع'),
  L('S', 'esse', 'ɛs', 'إِس', 'sirop', 'si.ʁo', 'شراب'),
  L('T', 'té', 'te', 'تيه', 'tête', 'tɛt', 'رأس'),
  L('U', 'u', 'y', 'يو (بشفتين مضمومتين)', 'une', 'yn', 'واحدة'),
  L('V', 'vé', 've', 'ڤيه', 'ville', 'vil', 'مدينة'),
  L('W', 'double vé', 'du.blə.ve', 'دوبل ڤيه', 'week-end', 'wi.kɛnd', 'عطلة نهاية الأسبوع'),
  L('X', 'ixe', 'iks', 'إِكس', 'taxi', 'tak.si', 'سيارة أجرة'),
  L('Y', 'i grec', 'i.ɡʁɛk', 'إي غريك', 'yaourt', 'ja.uʁt', 'زبادي'),
  L('Z', 'zède', 'zɛd', 'زِد', 'zéro', 'ze.ʁo', 'صفر'),
];

// عنصر صوت: g = الكتابة، ipa، tr = تقريب عربي، note = شرح، words = [fr, ipa, ar]
const S = (g, ipa, tr, note, words) => ({ g, ipa, tr, note, words });

export const FOUNDATION = [
  {
    id: 'FON-01', level: 'pre', track: 'foundation', minutes: 10,
    title: { ar: 'الحروف من A إلى M', fr: "L'alphabet (1)" },
    summary: 'أسماء الحروف الفرنسية الثلاثة عشر الأولى، ونطقها داخل كلمات حقيقية.',
    blocks: [
      { type: 'text', ar: 'تُكتب الفرنسية بستة وعشرين حرفًا لاتينيًا، وهي الحروف نفسها التي تراها على علب الأدوية واللافتات. لكل حرف **اسم** فرنسي، وقد يختلف نطقه داخل الكلمة عن اسمه. نبدأ بأسماء الحروف من {A} إلى {M}، ونسمع كل حرف في كلمة.' },
      { type: 'note', ar: 'الكتابة العربية التقريبية مساعدة مؤقتة في البداية فقط. أصوات فرنسية كثيرة، مثل ⟨y⟩ و⟨ʁ⟩ والأصوات الأنفية، لا يقابلها حرف عربي دقيق. استمع دائمًا وقلّد الصوت المسموع.' },
      { type: 'letters', items: LETTERS_1 },
      { type: 'tip', ar: 'حرفان يحتاجان انتباهًا: {G} و{J}. اسماهما ⟨ʒe⟩ و⟨ʒi⟩، والصوت ⟨ʒ⟩ يشبه الجيم الشامية الناعمة (ژ)، وليس الجيم المعطّشة. والحرف {H} لا يُنطق أبدًا داخل الكلمة: {hôpital} تُنطق ⟨ɔ.pi.tal⟩.' },
    ],
    practice: { gen: 'letters', from: 'LETTERS_1' },
  },
  {
    id: 'FON-02', level: 'pre', track: 'foundation', minutes: 10,
    title: { ar: 'الحروف من N إلى Z', fr: "L'alphabet (2)" },
    summary: 'بقية الحروف، مع الصوتين الصعبين R وU.',
    blocks: [
      { type: 'text', ar: 'نكمل الحروف من {N} إلى {Z}. انتبه إلى حرفين بالتحديد: {R} الفرنسية تخرج من الحلق قريبة من الغين، و{U} صوت لا يوجد في العربية.' },
      { type: 'letters', items: LETTERS_2 },
      { type: 'tip', ar: 'لنطق {U} ⟨y⟩: قل «إي» وأبقِ لسانك مكانه، ثم ضمّ شفتيك كأنك ستقول «و». هذا هو الصوت. سنتدرب عليه كثيرًا في درس {u} و{ou}.' },
      { type: 'tip', ar: 'الحرف {P} غير موجود في العربية، وهو باء بلا اهتزاز في الحلق: ضع يدك على حنجرتك، فلا يجب أن تهتز مع {P}. قارن {pain} (خبز) و{bain} (حمّام).' },
    ],
    practice: { gen: 'letters', from: 'LETTERS_2' },
  },
  {
    id: 'FON-03', level: 'pre', track: 'foundation', minutes: 12,
    title: { ar: 'العلامات فوق الحروف', fr: 'Les accents et la cédille' },
    summary: 'é وè وê وç وà: علامات صغيرة تغيّر النطق أو المعنى.',
    blocks: [
      { type: 'text', ar: 'في الفرنسية علامات توضع فوق بعض الحروف أو تحتها. ليست زينة: بعضها يغيّر النطق، وبعضها يفرّق بين كلمتين. ستراها كل يوم على الوصفات والعلب، مثل {comprimé} و{pâte} و{reçu}.' },
      { type: 'sounds', items: [
        S('é', 'e', 'إيه (مشدودة)', 'accent aigu (النبرة الحادة): صوت ⟨e⟩ مغلق، والفم شبه مبتسم.', [['café', 'ka.fe', 'قهوة'], ['médecin', 'med.sɛ̃', 'طبيب'], ['comprimé', 'kɔ̃.pʁi.me', 'قرص']]),
        S('è', 'ɛ', 'إِ (مفتوحة)', 'accent grave (النبرة الثقيلة): صوت ⟨ɛ⟩ مفتوح، والفم أكثر انفتاحًا من é.', [['mère', 'mɛʁ', 'أم'], ['fièvre', 'fjɛvʁ', 'حمّى'], ['crème', 'kʁɛm', 'كريم']]),
        S('ê', 'ɛ', 'إِ (مفتوحة)', 'accent circonflexe (القبعة): على e يُنطق ⟨ɛ⟩ مثل è.', [['tête', 'tɛt', 'رأس'], ['fenêtre', 'fə.nɛtʁ', 'نافذة'], ['être', 'ɛtʁ', 'يكون']]),
        S('ç', 's', 'س', 'cédille (الذيل): تجعل c تُنطق ⟨s⟩ قبل a وo وu.', [['ça', 'sa', 'هذا'], ['reçu', 'ʁə.sy', 'إيصال'], ['garçon', 'ɡaʁ.sɔ̃', 'ولد']]),
        S('à', 'a', 'آ', 'على a لا يتغيّر النطق، لكنها تفرّق المعنى: {à} حرف جر (إلى، في)، و{a} من فعل avoir (لديه).', [['à Nouakchott', 'a nwak.ʃɔt', 'في نواكشوط'], ['là', 'la', 'هناك'], ['voilà', 'vwa.la', 'ها هو']]),
        S('â î ô û', '—', '', 'القبعة فوق a وi وo وu تغيّر النطق قليلًا أو لا تغيّره، لكن يجب كتابتها.', [['pâte', 'pɑt', 'عجينة'], ['hôpital', 'ɔ.pi.tal', 'مستشفى'], ['sûr', 'syʁ', 'متأكد']]),
        S('ë ï', '—', '', 'tréma (النقطتان): تعني أن الحرف يُنطق منفصلًا عمّا قبله.', [['Noël', 'nɔ.ɛl', 'عيد الميلاد'], ['naïf', 'na.if', 'ساذج']]),
      ] },
      { type: 'warn', ar: 'لا تحذف العلامات عند الكتابة: {a} و{à} كلمتان مختلفتان، و{ou} (أو) غير {où} (أين). في التمارين يقبل لِسان الإجابة إذا نقصت العلامة فقط، لكنه ينبّهك إليها.' },
    ],
    practice: { gen: 'sounds' },
  },
  {
    id: 'FON-04', level: 'pre', track: 'foundation', minutes: 14,
    title: { ar: 'الأصوات المركّبة', fr: 'Les sons composés' },
    summary: 'حرفان يكتبان صوتًا واحدًا: ou وoi وch وgn وai وau وeau وeu وph.',
    blocks: [
      { type: 'text', ar: 'في الفرنسية تجتمع حروف كثيرة لتكتب **صوتًا واحدًا**. هذه أهم قاعدة للقراءة: لا تقرأ الحروف واحدًا واحدًا، بل ابحث عن المجموعات. مثلًا {oi} لا تُقرأ «أُو-إي» بل ⟨wa⟩ «وا».' },
      { type: 'sounds', items: [
        S('ou', 'u', 'و (مضمومة طويلة)', 'مثل الواو في «نور».', [['vous', 'vu', 'أنتم / حضرتك'], ['jour', 'ʒuʁ', 'يوم'], ['douleur', 'du.lœʁ', 'ألم']]),
        S('oi', 'wa', 'وا', 'تُقرأ «وا» دائمًا.', [['moi', 'mwa', 'أنا'], ['trois', 'tʁwa', 'ثلاثة'], ['soir', 'swaʁ', 'مساء']]),
        S('ch', 'ʃ', 'ش', 'مثل الشين العربية تمامًا.', [['chaud', 'ʃo', 'حار'], ['chambre', 'ʃɑ̃bʁ', 'غرفة'], ['bouche', 'buʃ', 'فم']]),
        S('gn', 'ɲ', 'نْي', 'نون تلتصق بياء خفيفة، كما في «كَنْيَا».', [['signature', 'si.ɲa.tyʁ', 'توقيع'], ['montagne', 'mɔ̃.taɲ', 'جبل'], ['saignement', 'sɛɲ.mɑ̃', 'نزيف']]),
        S('ai / ei', 'ɛ', 'إِ', 'تُقرأ ⟨ɛ⟩ مثل è.', [['lait', 'lɛ', 'حليب'], ['semaine', 'sə.mɛn', 'أسبوع'], ['treize', 'tʁɛz', 'ثلاثة عشر']]),
        S('au / eau', 'o', 'أو', 'تُقرأ ⟨o⟩.', [['eau', 'o', 'ماء'], ['chaud', 'ʃo', 'حار'], ['aujourd\'hui', 'o.ʒuʁ.dɥi', 'اليوم']]),
        S('eu / œu', 'ø / œ', 'أُ (بشفتين مدوّرتين)', 'صوت غير موجود في العربية: قل «إيه» مع تدوير الشفتين.', [['deux', 'dø', 'اثنان'], ['bleu', 'blø', 'أزرق'], ['sœur', 'sœʁ', 'أخت']]),
        S('ph', 'f', 'ف', 'تُقرأ فاءً.', [['pharmacie', 'faʁ.ma.si', 'صيدلية'], ['téléphone', 'te.le.fɔn', 'هاتف']]),
        S('qu', 'k', 'ك', 'لا تُنطق الواو بعد q.', [['quatre', 'katʁ', 'أربعة'], ['qui', 'ki', 'من'], ['quantité', 'kɑ̃.ti.te', 'كمية']]),
        S('ill', 'ij', 'ي', 'بعد حرف علّة تُقرأ ياءً.', [['famille', 'fa.mij', 'عائلة'], ['fille', 'fij', 'بنت'], ['travailler', 'tʁa.va.je', 'يعمل']]),
      ] },
      { type: 'warn', ar: 'استثناء مهم: {ville} و{mille} تُقرآن باللام ⟨vil⟩ و⟨mil⟩ وليس بالياء.' },
    ],
    practice: { gen: 'sounds' },
  },
  {
    id: 'FON-05', level: 'pre', track: 'foundation', minutes: 14,
    title: { ar: 'الأصوات الأنفية', fr: 'Les voyelles nasales' },
    summary: 'an وon وin: حين يخرج الصوت من الأنف ولا تُنطق النون.',
    blocks: [
      { type: 'text', ar: 'حين يأتي حرف علّة متبوعًا بـ{n} أو {m} في آخر الكلمة أو قبل حرف ساكن، يتحول الصوت إلى **صوت أنفي**. يمرّ الهواء من الأنف، و**لا تُنطق النون** نونًا كاملة. هذا من أشهر أصوات الفرنسية.' },
      { type: 'sounds', items: [
        S('an / am / en / em', 'ɑ̃', 'آن (أنفية، بلا نون واضحة)', 'الفم مفتوح كأنك تقول «آ»، والهواء يخرج من الأنف.', [['enfant', 'ɑ̃.fɑ̃', 'طفل'], ['chambre', 'ʃɑ̃bʁ', 'غرفة'], ['temps', 'tɑ̃', 'وقت'], ['médicament', 'me.di.ka.mɑ̃', 'دواء']]),
        S('on / om', 'ɔ̃', 'أون (أنفية)', 'الشفتان مدوّرتان كأنك تقول «أو».', [['bon', 'bɔ̃', 'جيد'], ['nom', 'nɔ̃', 'اسم'], ['comprimé', 'kɔ̃.pʁi.me', 'قرص']]),
        S('in / im / ain / ein / un', 'ɛ̃', 'إَن (أنفية)', 'الفم مبتسم قليلًا. أغلب الفرنسيين اليوم ينطقون {un} مثل {in}.', [['matin', 'ma.tɛ̃', 'صباح'], ['pain', 'pɛ̃', 'خبز'], ['plein', 'plɛ̃', 'ممتلئ'], ['lundi', 'lɛ̃.di', 'الاثنين']]),
      ] },
      { type: 'text', ar: '**متى لا يكون الصوت أنفيًا؟** حين يأتي بعد {n} أو {m} حرف علّة، أو حين تتضاعف النون: عندها تُنطق النون عادية.' },
      { type: 'pairs', items: [['bon', 'bɔ̃', 'bonne', 'bɔn', 'جيد / جيدة'], ['plein', 'plɛ̃', 'pleine', 'plɛn', 'ممتلئ / ممتلئة'], ['américain', 'a.me.ʁi.kɛ̃', 'américaine', 'a.me.ʁi.kɛn', 'أمريكي / أمريكية'], ['ordonnance', 'ɔʁ.dɔ.nɑ̃s', '', '', 'وصفة: {donn} عادية، و{ance} أنفية']] },
      { type: 'tip', ar: 'في الصيدلية ستسمع الأنفي كثيرًا: {médicament} و{comprimé} و{traitement} و{ordonnance}.' },
    ],
    practice: { gen: 'sounds' },
  },
  {
    id: 'FON-06', level: 'pre', track: 'foundation', minutes: 10,
    title: { ar: 'الفرق بين u وou', fr: 'u ou ou ?' },
    summary: 'أهم تمييز صوتي للمتعلم العربي: tu وtout ليستا كلمة واحدة.',
    blocks: [
      { type: 'text', ar: 'يخلط كثير من المتعلمين العرب بين {u} ⟨y⟩ و{ou} ⟨u⟩. لكنهما صوتان مختلفان يغيّران المعنى: {rue} (شارع) غير {roue} (عجلة).' },
      { type: 'steps', ar: ['قل «و» طويلة: هذا هو {ou}.', 'قل «إي» طويلة وأبقِ اللسان في مكانه.', 'دون أن تحرك لسانك، ضمّ شفتيك كأنك ستصفّر: هذا هو {u}.'] },
      { type: 'pairs', items: [['tu', 'ty', 'tout', 'tu', 'أنتَ / كل'], ['rue', 'ʁy', 'roue', 'ʁu', 'شارع / عجلة'], ['vu', 'vy', 'vous', 'vu', 'رأى / أنتم'], ['dessus', 'də.sy', 'dessous', 'də.su', 'فوق / تحت'], ['pur', 'pyʁ', 'pour', 'puʁ', 'نقي / من أجل'], ['su', 'sy', 'sous', 'su', 'عرف / تحت']] },
      { type: 'tip', ar: 'في المصطلحات الصيدلانية: {gélule} ⟨ʒe.lyl⟩ فيها {u}، و{douleur} ⟨du.lœʁ⟩ فيها {ou}.' },
    ],
    practice: { gen: 'pairs' },
  },
  {
    id: 'FON-07', level: 'pre', track: 'foundation', minutes: 12,
    title: { ar: 'الحروف الصامتة في أواخر الكلمات', fr: 'Les lettres muettes' },
    summary: 'لماذا تُكتب حروف لا تُنطق؟ وقاعدة CaReFuL، ووصل الكلمات.',
    blocks: [
      { type: 'text', ar: 'أغلب الحروف الساكنة في **آخر** الكلمة الفرنسية لا تُنطق: {petit} ⟨pə.ti⟩، {grand} ⟨ɡʁɑ̃⟩، {trop} ⟨tʁo⟩، {nez} ⟨ne⟩. وحرف {e} في آخر الكلمة لا يُنطق غالبًا: {table} ⟨tabl⟩.' },
      { type: 'text', ar: '**قاعدة CaReFuL:** الحروف {c} و{r} و{f} و{l} في آخر الكلمة تُنطق غالبًا: {sac} ⟨sak⟩، {pour} ⟨puʁ⟩، {neuf} ⟨nœf⟩، {sel} ⟨sɛl⟩. لكن انتبه: الأفعال المنتهية بـ{-er} لا تُنطق فيها الراء: {parler} ⟨paʁ.le⟩.' },
      { type: 'examples', items: [['les médicaments', 'الأدوية: الـ s في آخرهما لا تُنطق', 'le.me.di.ka.mɑ̃'], ['ils parlent', 'هم يتكلمون: النهاية -ent في الفعل صامتة', 'il paʁl'], ['un comprimé', 'قرص', 'œ̃ kɔ̃.pʁi.me'], ['le sirop', 'الشراب: الـ p صامتة', 'lə si.ʁo']] },
      { type: 'text', ar: '**الوصل (la liaison):** حين تأتي كلمة تبدأ بحرف علّة بعد كلمة آخرها حرف صامت، قد يُنطق ذلك الحرف ويتصل بها: {les amis} ⟨le.z‿a.mi⟩، {vous avez} ⟨vu.z‿a.ve⟩. لاحظ أن s تُنطق ⟨z⟩ في الوصل.' },
      { type: 'text', ar: '**الحرف h:** لا يُنطق أبدًا. لذلك نقول {l\'hôpital} و{l\'heure} و{j\'habite}، وتُحذف حروف العلّة قبله كما لو كانت الكلمة تبدأ بحرف علّة.' },
    ],
    practice: { gen: 'silent' },
  },
  {
    id: 'FON-08', level: 'pre', track: 'foundation', minutes: 12,
    title: { ar: 'الأرقام من 0 إلى 20', fr: 'Les nombres de 0 à 20' },
    summary: 'الأرقام الأساسية التي ستستعملها في الأسعار والكميات والمواعيد.',
    blocks: [
      { type: 'text', ar: 'الأرقام من 0 إلى 16 كلمات يجب حفظها. من 17 إلى 19 نقول «عشرة وسبعة»: {dix-sept}.' },
      { type: 'numbers', from: 0, to: 20 },
      { type: 'tip', ar: 'انتبه للحروف الأخيرة: {six} و{dix} تُنطقان ⟨sis⟩ و⟨dis⟩ وحدهما، لكن قبل اسم يبدأ بحرف ساكن تسقط الـ x: {six comprimés} ⟨si kɔ̃.pʁi.me⟩. و{huit} ⟨ɥit⟩ تبدأ بصوت يشبه «ويت» بشفتين مدوّرتين.' },
    ],
    practice: { gen: 'numbers', from: 0, to: 20 },
  },
  {
    id: 'FON-09', level: 'pre', track: 'foundation', minutes: 14,
    title: { ar: 'الأرقام الكبيرة والأسعار', fr: 'Les grands nombres' },
    summary: 'من 20 إلى الآلاف، مع حساب 70 و80 و90 بالطريقة الفرنسية.',
    blocks: [
      { type: 'text', ar: 'العشرات: {vingt} 20، {trente} 30، {quarante} 40، {cinquante} 50، {soixante} 60. بعد ذلك تصبح الفرنسية حسابية: 70 = {soixante-dix} (ستون وعشرة)، 80 = {quatre-vingts} (أربع عشرينات)، 90 = {quatre-vingt-dix}.' },
      { type: 'numbers', list: [21, 22, 30, 45, 60, 70, 71, 75, 80, 81, 90, 99, 100, 200, 250, 500, 1000, 1500, 2026] },
      { type: 'tip', ar: 'نقول {vingt et un} (21) و{trente et un} (31)، لكن {quatre-vingt-un} (81) بلا {et}. و{cent} و{mille} لا يسبقهما {un}: {cent ouguiyas}، {mille ouguiyas}.' },
      { type: 'text', ar: 'العملة الموريتانية هي الأوقية: {l\'ouguiya} (اسم مؤنث، ورمزها MRU). نقول مثلًا {Ça fait deux cent cinquante ouguiyas.} أي: المجموع 250 أوقية.' },
    ],
    practice: { gen: 'numbers', list: [21, 30, 45, 60, 70, 75, 80, 90, 99, 100, 150, 200, 250, 300, 500, 750, 1000, 1200, 2026] },
  },
  {
    id: 'FON-10', level: 'pre', track: 'foundation', minutes: 12,
    title: { ar: 'الساعة والوقت', fr: "L'heure" },
    summary: 'السؤال عن الساعة، والصيغة الرسمية على 24 ساعة، والصيغة اليومية.',
    blocks: [
      { type: 'text', ar: 'للسؤال عن الساعة: {Quelle heure est-il ?} أو في الكلام اليومي {Il est quelle heure ?}. والجواب يبدأ دائمًا بـ{Il est…}.' },
      { type: 'examples', items: [['Il est huit heures.', 'الساعة الثامنة.', 'i.lɛ ɥi.tœʁ'], ['Il est midi.', 'الساعة الثانية عشرة ظهرًا.', 'i.lɛ mi.di'], ['Il est minuit.', 'منتصف الليل.', 'i.lɛ mi.nɥi'], ['Il est trois heures et quart.', 'الثالثة والربع.', ''], ['Il est trois heures et demie.', 'الثالثة والنصف.', ''], ['Il est quatre heures moins le quart.', 'الرابعة إلا ربعًا.', ''], ['Il est dix heures moins dix.', 'العاشرة إلا عشر دقائق.', '']] },
      { type: 'text', ar: '**الصيغة الرسمية (24 ساعة):** تُستعمل في المواعيد والإدارات والصيدليات والمطارات: {14 h 30} تُقرأ {quatorze heures trente}. وتُكتب الساعة في الفرنسية بحرف {h} وليس بنقطتين.' },
      { type: 'examples', items: [['La pharmacie ouvre à 8 h 30.', 'تفتح الصيدلية في 8:30.', ''], ['Le rendez-vous est à 16 h.', 'الموعد في الساعة 16:00.', ''], ['Le vol part à 21 h 15.', 'تغادر الرحلة في 21:15.', '']] },
    ],
    practice: { gen: 'time' },
  },
  {
    id: 'FON-11', level: 'pre', track: 'foundation', minutes: 12,
    title: { ar: 'الأيام والأشهر والتواريخ', fr: 'Les jours, les mois, la date' },
    summary: 'أيام الأسبوع، وأشهر السنة، وطريقة قراءة التاريخ وكتابته.',
    blocks: [
      { type: 'list', title: 'أيام الأسبوع: تُكتب بحرف صغير', items: [['lundi', 'الاثنين'], ['mardi', 'الثلاثاء'], ['mercredi', 'الأربعاء'], ['jeudi', 'الخميس'], ['vendredi', 'الجمعة'], ['samedi', 'السبت'], ['dimanche', 'الأحد']] },
      { type: 'list', title: 'أشهر السنة: تُكتب بحرف صغير أيضًا', items: [['janvier', 'يناير'], ['février', 'فبراير'], ['mars', 'مارس'], ['avril', 'أبريل'], ['mai', 'مايو'], ['juin', 'يونيو'], ['juillet', 'يوليو'], ['août', 'أغسطس'], ['septembre', 'سبتمبر'], ['octobre', 'أكتوبر'], ['novembre', 'نوفمبر'], ['décembre', 'ديسمبر']] },
      { type: 'text', ar: '**التاريخ:** نقول {le} ثم الرقم ثم الشهر ثم السنة: {le 14 décembre 2026}. أول الشهر وحده نقول فيه {le premier} وتُكتب {1er}: {le 1er janvier}. للسؤال: {Nous sommes le combien ?} والجواب {Nous sommes le lundi 14 décembre.}' },
      { type: 'tip', ar: 'على علب الأدوية يُكتب التاريخ غالبًا بالأرقام: {EXP 03/2027} أي ينتهي في مارس 2027. والصيغة الفرنسية تضع اليوم قبل الشهر: 05/03/2027 تعني 5 مارس، لا 3 مايو.' },
    ],
    practice: { gen: 'calendar' },
  },
  {
    id: 'FON-12', level: 'pre', track: 'foundation', minutes: 15,
    title: { ar: 'القراءة الأولى', fr: 'Premières lectures' },
    summary: 'نجمع ما تعلمناه: نقرأ كلمات، ثم عبارات، ثم جملًا عن الحياة والعمل.',
    blocks: [
      { type: 'text', ar: 'طريقة القراءة: (1) ابحث عن المجموعات الصوتية مثل {ou} و{oi} و{an}، (2) تجاهل الحروف الصامتة في الأواخر، (3) استمع، ثم اقرأ بصوت مرتفع. اضغط على أي جملة لتسمعها.' },
      { type: 'reading', items: [
        { fr: 'Bonjour, je m\'appelle Ahmed.', ar: 'صباح الخير، اسمي أحمد.', ipa: 'bɔ̃.ʒuʁ ʒə ma.pɛl a.mɛd', hint: 'm\' = me (ضمير) مع حذف e قبل حرف علّة' },
        { fr: 'J\'habite à Nouakchott.', ar: 'أسكن في نواكشوط.', ipa: 'ʒa.bit a nwak.ʃɔt', hint: 'h صامتة، فنقول j\'habite' },
        { fr: 'Je travaille dans une pharmacie.', ar: 'أعمل في صيدلية.', ipa: 'ʒə tʁa.vaj dɑ̃.z‿yn faʁ.ma.si', hint: 'ill = ي، وph = ف، ووصل dans‿une' },
        { fr: 'La pharmacie ouvre à huit heures.', ar: 'تفتح الصيدلية في الثامنة.', ipa: 'la faʁ.ma.si uvʁ a ɥi.tœʁ', hint: 'ou = و' },
        { fr: 'Le client a une ordonnance.', ar: 'الزبون لديه وصفة طبية.', ipa: 'lə kli.jɑ̃ a yn ɔʁ.dɔ.nɑ̃s', hint: 'ent في client أنفية' },
        { fr: 'Un comprimé matin et soir.', ar: 'قرص واحد صباحًا ومساءً.', ipa: 'œ̃ kɔ̃.pʁi.me ma.tɛ̃ e swaʁ', hint: 'oi = وا' },
        { fr: 'Merci beaucoup, au revoir !', ar: 'شكرًا جزيلًا، مع السلامة!', ipa: 'mɛʁ.si bo.ku o ʁə.vwaʁ', hint: 'eau = أو' },
      ] },
    ],
    practice: { gen: 'reading' },
  },
];

export const LETTER_SETS = { LETTERS_1, LETTERS_2 };
export const ALPHABET = [...LETTERS_1, ...LETTERS_2];
