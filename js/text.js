// Every word a visitor reads outside the projects' own English text, in English, French and Arabic.
export const LANGS = { en: ['English', 'EN'], fr: ['Français', 'FR'], ar: ['العربية', 'ع'] };

export const TEXT = {
  en: {
    first: 'Aya', last: 'Laajoul', name: 'Aya Laajoul', title: 'Aya Laajoul, AI and machine learning engineering',
    intro: 'Final-year AI and machine learning engineering student, looking for a six\u2060-\u2060month final\u2060-\u2060year (PFE) internship in AI, data or GenAI.', cue: 'Scroll to sew the story', pick: 'Short on time? See these three:', reach: 'Email Aya', askCv: 'CV on request',
    all: 'All projects', back: 'Back to the story', backShort: 'Back', allShort: 'Projects', herald: 'Ask the herald', heraldShort: 'Ask',
    demo: 'Live demo', code: 'Code', how: 'How it works', less: 'Less', noCode: 'No public code', later: 'Code not published yet', filter: 'Filter by field', story: 'Story', langs: 'Language', world: 'World', music: 'Music', soundOn: 'Play music', soundOff: 'Stop music', sewing: 'Sewing',
    roles: { all: 'All', ai: 'AI and language', data: 'Data', systems: 'Backend' }, parts: ['Background', 'AI and language', 'Data', 'Backend', 'Contact'], stops: { start: 'Start', study: 'Studies', ask: 'Ask the herald', end: 'Contact' },
    worlds: { normandy: 'Normandy', sahara: 'Sahara', paris: 'Paris', moon: 'The Moon' },
    study: ['AI and ML engineering', 'ISMAGI, Mohammed V University of Rabat, 2022 to 2027.', 'I speak Arabic and Darija, English and French, and I’m a beginner in Chinese.', 'Python, SQL, PyTorch, scikit-learn, spaCy, FastAPI, Redis, PostgreSQL, Docker'],
    ocp: ['Software development intern, June to July 2024.', 'I built a central inventory system in El Jadida.'], dcm: ['DevOps and technical analysis intern, February to July 2025, remote.', 'I compared five over-the-air update systems, planned the move to Mender, and sent updates to Raspberry Pi devices.'],
    askMe: 'Ask me anything about Aya.', placeholder: 'In English, French or Darija', question: 'Your question about Aya', ask: 'Ask', chips: ['Why should I hire Aya?', 'Which projects use Python?', 'Does she work with LLMs?'], fine: 'The herald picks from answers written in advance. It isn’t an AI model.',
    end: ['Shall we travel together?', 'I’m open to final-year (PFE) internships in Casablanca, Rabat and Ben Guerir.'], gate: 'Here the road is open',
  },
  fr: {
    first: 'Aya', last: 'Laajoul', name: 'Aya Laajoul', title: 'Aya Laajoul, ingénierie en IA et machine learning',
    intro: 'Étudiante en dernière année d’ingénierie en IA et machine learning, je cherche un stage de fin d’études (PFE) de six mois en IA, data ou GenAI.', cue: 'Faites défiler pour coudre l’histoire', pick: 'Peu de temps ? Voyez ces trois projets :', reach: 'Écrire à Aya', askCv: 'CV sur demande',
    all: 'Tous les projets', back: 'Retour à l’histoire', backShort: 'Retour', allShort: 'Projets', herald: 'Interroger le héraut', heraldShort: 'Question',
    demo: 'Démo en ligne', code: 'Code', how: 'En détail', less: 'Réduire', noCode: 'Code non public', later: 'Code pas encore publié', filter: 'Filtrer par domaine', story: 'Histoire', langs: 'Langue', world: 'Monde', music: 'Musique', soundOn: 'Lancer la musique', soundOff: 'Couper la musique', sewing: 'Couture en cours',
    roles: { all: 'Tous', ai: 'IA et langage', data: 'Data', systems: 'Backend' }, parts: ['Parcours', 'IA et langage', 'Data', 'Backend', 'Contact'], stops: { start: 'Début', study: 'Études', ask: 'Interroger le héraut', end: 'Contact' },
    worlds: { normandy: 'Normandie', sahara: 'Sahara', paris: 'Paris', moon: 'La Lune' },
    study: ['Ingénierie en IA et ML', 'ISMAGI, Université Mohammed V de Rabat, de 2022 à 2027.', 'Je parle arabe, darija, anglais et français, et je débute en chinois.', 'Python, SQL, PyTorch, scikit-learn, spaCy, FastAPI, Redis, PostgreSQL, Docker'],
    ocp: ['Stage en développement logiciel, de juin à juillet 2024.', 'J’ai construit un système d’inventaire centralisé à El Jadida.'], dcm: ['Stage DevOps et analyse technique, de février à juillet 2025, à distance.', 'J’ai comparé cinq systèmes de mise à jour à distance, planifié le passage à Mender et envoyé des mises à jour à des Raspberry Pi.'],
    askMe: 'Posez-moi vos questions sur Aya.', placeholder: 'En français, anglais ou darija', question: 'Votre question sur Aya', ask: 'Demander', chips: ['Pourquoi recruter Aya ?', 'Quels projets utilisent Python ?', 'Quel stage cherche Aya ?'], fine: 'Le héraut choisit parmi des réponses écrites à l’avance. Ce n’est pas un modèle d’IA.',
    end: ['On fait route ensemble ?', 'Je suis ouverte aux stages de fin d’études (PFE) à Casablanca, Rabat et Ben Guerir.'], gate: 'Ici la route est ouverte',
  },
  ar: {
    first: 'آية', last: 'لعجول', name: 'آية لعجول', title: 'آية لعجول، هندسة الذكاء الاصطناعي وتعلّم الآلة',
    intro: 'طالبة في السنة الأخيرة من هندسة الذكاء الاصطناعي وتعلّم الآلة، أبحث عن تدريب نهاية الدراسة (PFE) لمدة ستة أشهر في الذكاء الاصطناعي أو البيانات أو GenAI.', cue: 'مرّر للأسفل لتُخاط الحكاية', pick: 'وقتك ضيق؟ شاهد هذه الثلاثة:', reach: 'راسل آية', askCv: 'السيرة الذاتية عند الطلب',
    all: 'كل المشاريع', back: 'العودة إلى الحكاية', backShort: 'عودة', allShort: 'المشاريع', herald: 'اسأل المنادي', heraldShort: 'اسأل',
    demo: 'تجربة مباشرة', code: 'الشيفرة', how: 'كيف يعمل', less: 'أقل', noCode: 'الشيفرة غير منشورة', later: 'لم تُنشر الشيفرة بعد', filter: 'تصفية حسب المجال', story: 'الحكاية', langs: 'اللغة', world: 'العالم', music: 'الموسيقى', soundOn: 'تشغيل الموسيقى', soundOff: 'إيقاف الموسيقى', sewing: 'تُخاط الآن',
    roles: { all: 'الكل', ai: 'الذكاء الاصطناعي واللغة', data: 'البيانات', systems: 'Backend' }, parts: ['المسار', 'الذكاء الاصطناعي', 'البيانات', 'Backend', 'التواصل'], stops: { start: 'البداية', study: 'الدراسة', ask: 'اسأل المنادي', end: 'التواصل' },
    worlds: { normandy: 'نورماندي', sahara: 'الصحراء', paris: 'باريس', moon: 'القمر' },
    study: ['هندسة الذكاء الاصطناعي وتعلّم الآلة', 'معهد ISMAGI، جامعة محمد الخامس بالرباط، من 2022 إلى 2027.', 'أتحدث العربية والدارجة والإنجليزية والفرنسية، وأنا مبتدئة في الصينية.', 'Python, SQL, PyTorch, scikit-learn, spaCy, FastAPI, Redis, PostgreSQL, Docker'],
    ocp: ['تدريب في تطوير البرمجيات، من يونيو إلى يوليوز 2024.', 'بنيت نظامًا مركزيًا لإدارة المخزون في الجديدة.'], dcm: ['تدريب في DevOps والتحليل التقني، من فبراير إلى يوليوز 2025، عن بُعد.', 'قارنت خمسة أنظمة للتحديث عن بُعد، وخططت للانتقال إلى Mender، وأرسلت تحديثات إلى أجهزة Raspberry Pi.'],
    askMe: 'اسألني ما تشاء عن آية.', placeholder: 'بالدارجة أو الفرنسية أو الإنجليزية', question: 'سؤالك عن آية', ask: 'اسأل', chips: ['علاش نخدّم آية؟', 'شنو هما المشاريع ديالها؟', 'فين كتقرا آية؟'], fine: 'يختار المنادي من أجوبة مكتوبة مسبقًا، وهو ليس نموذج ذكاء اصطناعي.',
    end: ['هل نسافر معًا؟', 'أنا متاحة لتدريب نهاية الدراسة (PFE) في الدار البيضاء والرباط وبن جرير.'], gate: 'هنا الطريق مفتوح',
  },
};

// The captions sewn above each picture. English ones live with the pictures, in scenes.js.
export const CAPTIONS = {
  fr: { study: 'Ici j’apprends le métier', ocp: 'Ici je compte les réserves', dcm: 'Ici j’écris aux tours lointaines', stego: 'Ici une image cache un secret', cognee: 'Ici la parole devient mémoire', shinobi: 'Ici un conseil pèse chaque nom', chariot: 'Ici un chariot apprend la route', yemma: 'Ici une mère trouve réponse', 'job-market': 'Ici le marché dit ses besoins', sunflower: 'Ici le champ parle', wolf: 'Ici un retard change le récit', dispatch: 'Ici l’homme tombe, la lettre file', raft: 'Ici cinq tours élisent un chef', canvas: 'Ici deux mains tissent une toile', ratelimiter: 'Ici la porte en laisse passer peu', snip: 'Ici la longue route raccourcit', votes: 'Ici chats et chiens vont voter', ask: 'Ici un héraut répond pour moi' },
  ar: { study: 'هنا أتعلم الصنعة', ocp: 'هنا أحصي المؤن', dcm: 'هنا أراسل الأبراج البعيدة', stego: 'هنا تخفي الصورة سرا', cognee: 'هنا يصير الكلام ذاكرة', shinobi: 'هنا مجلس يزن كل اسم', chariot: 'هنا عربة تتعلم الطريق', yemma: 'هنا تجد الأم جوابا', 'job-market': 'هنا يبوح السوق بحاجاته', sunflower: 'هنا يتكلم الحقل', wolf: 'هنا خبر متأخر يغير الحكاية', dispatch: 'هنا يسقط فارس وتمضي الرسالة', raft: 'هنا خمسة أبراج تختار قائدا', canvas: 'هنا يدان تنسجان ثوبا واحدا', ratelimiter: 'هنا البوابة لا تمرر إلا قليلا', snip: 'هنا يقصر الطريق الطويل', votes: 'هنا تصوت القطط والكلاب', ask: 'هنا مناد يجيب عني' },
};

// Projects: [line, how it works, measured result or null]. The English is in projects.js.
export const WORK = {
  fr: {
    'job-market': ['Un pipeline terminé qui a lu des sites d’emploi marocains et montre les compétences demandées.', 'Il a collecté deux sites d’emploi, extrait les compétences avec spaCy et prédit les secteurs manquants, et alimente un tableau de bord avec analyse de CV et chatbot d’orientation. La collecte est arrêtée : les données datent d’avril 2026.', 'Les données contiennent 600 offres et 109 compétences différentes.'],
    dispatch: ['Une file de tâches sur Postgres : arrêtez un worker en plein travail et regardez la reprise.', 'Les workers empruntent les tâches au lieu de les posséder. Si l’un s’arrête, son bail expire et un autre termine la tâche.', 'Avec un worker arrêté en pleine exécution, les 140 tâches ont toutes été terminées.'],
    stego: ['Des détecteurs de messages cachés dans des images, d’une simple formule aux réseaux de neurones.', 'La moitié d’Aya dans un projet à deux : un encodeur commun, un détecteur classique et trois détecteurs CNN, entraînés brièvement et comparés à différentes tailles de message.', 'Avec les plus petits messages, une formule de 2003 (AUC 0,953) a battu tous les détecteurs entraînés pour ce projet (meilleur : 0,788).'],
    raft: ['Un consensus Raft à casser soi-même : arrêtez des serveurs, coupez le réseau, l’accord se reforme.', 'Une vraie implémentation de Raft dans la page, avec ses cinq propriétés de sûreté vérifiées en direct. Une seconde simulation montre comment le hachage cohérent déplace moins de clés quand les serveurs changent.', 'Ses règles de sûreté ont tenu sur 150 exécutions aléatoires de pannes, redémarrages et coupures réseau.'],
    canvas: ['Un tableau blanc partagé qui fonctionne hors ligne et fusionne à la reconnexion.', 'La synchronisation repose sur un CRDT écrit de zéro, une fois pour le serveur et une fois pour le navigateur ; les deux versions sont vérifiées sur les mêmes cas de test.', 'Lors des tests, 200 historiques aléatoires, mélangés et dupliqués, ont toujours donné le même tableau.'],
    cognee: ['Un connecteur open source qui transforme les sujets d’un forum Discourse en mémoire interrogeable par une IA.', 'Il ajoute Discourse comme source pour Cognee, avec filtres par catégorie et étiquette, synchronisation incrémentale et gestion des sujets supprimés. Le lien ouvre la branche de développement.', null],
    sunflower: ['Des capteurs agricoles simulés, cinq façons de communiquer et un seul tableau de bord en direct.', 'Un projet de cours à deux. Les services d’humidité, de température, de pH et de météo utilisent REST, SOAP, RMI et des sockets TCP. Kafka transporte les alertes et MySQL garde l’historique.', null],
    ratelimiter: ['Quatre algorithmes de limitation de débit face au même trafic, côte à côte.', 'Chaque contrôle est un script Redis atomique. Une attaque au changement de fenêtre montre que la fenêtre fixe laisse passer le double de la limite, alors que le journal glissant tient.', 'Chaque test d’algorithme s’exécute sur les versions Python et Redis, pour 74 tests au total.'],
    snip: ['Un raccourcisseur d’URL qui compte chaque clic sans ralentir la redirection.', 'Une redirection en cache prend un aller-retour Redis. Les clics partent dans un flux et un worker les enregistre par lots.', 'En local, un lien en cache a répondu en 0,24 ms, contre 13,5 ms depuis la base.'],
    wolf: ['Un outil qui revérifie des constats d’achats quand des fichiers arrivent en retard.', 'Il intègre les fichiers tardifs, recalcule les constats, signale les validations périmées et montre que rejouer les mêmes données ne change rien. Construit après un hackathon à Casablanca, sur le kit de départ des organisateurs, avec Claude comme assistant de code.', null],
    chariot: ['Un chariot élévateur apprend à éviter un obstacle mobile avec Q-learning et SARSA.', 'Un projet de cours en apprentissage par renforcement. Tous les plus courts chemins croisent la trajectoire de l’obstacle, donc le chariot doit apprendre le bon moment. Projet en cours.', null],
    yemma: ['Un prototype d’assistant de santé maternelle en darija, arabe, français et anglais.', 'Le prototype analyse aussi des enregistrements de pleurs de bébé.', 'Troisième place à Moustaqbaly ISMAGI 2026.'],
    shinobi: ['J’ai contribué à une plateforme de recrutement où plusieurs agents IA aident à examiner les candidatures.', 'La plateforme combine des agents LangGraph avec des services FastAPI, Redis et Supabase.', null],
    votes: ['Une petite application de vote répartie sur cinq conteneurs.', 'Une page Flask place chaque vote dans Redis, un worker l’enregistre dans Postgres et une page Node affiche le résultat. La CI lance l’ensemble et envoie de vrais votes. L’architecture suit l’example-voting-app de Docker.', null],
  },
  ar: {
    'job-market': ['منظومة مكتملة قرأت مواقع التوظيف المغربية وتُظهر المهارات المطلوبة.', 'جمعت عروض موقعين، واستخرجت المهارات بواسطة spaCy، وتوقعت القطاعات الناقصة، وتغذي لوحة بيانات مع محلل للسير الذاتية وروبوت محادثة للتوجيه المهني. توقف جمع البيانات، وهي لقطة من أبريل 2026.', 'تضم اللقطة 600 عرض و109 مهارات مختلفة.'],
    dispatch: ['طابور مهام على Postgres: أوقِف worker أثناء عمله وشاهد كيف يُستأنف العمل.', 'يحجز كل worker المهمة لمدة محددة ولا يملكها. إذا توقف انتهت مهلته وأكمل worker آخر المهمة.', 'اكتملت المهام الـ140 كلها رغم إيقاف worker أثناء التشغيل.'],
    stego: ['كواشف تعثر على الرسائل المخفية داخل الصور، من معادلة بسيطة إلى شبكات عصبية.', 'نصيب آية من مشروع أنجزه شخصان: مُرمِّز مشترك، وكاشف كلاسيكي، وثلاثة كواشف CNN دُرّبت لمدة قصيرة وقورنت في ما بينها عند أحجام رسائل مختلفة.', 'مع أصغر الرسائل، تفوقت معادلة من سنة 2003 (AUC 0.953) على كل الكواشف المدربة في هذا المشروع (أفضلها 0.788).'],
    raft: ['إجماع Raft يمكنك كسره: أوقف الخوادم واقطع الشبكة وشاهدها تتفق من جديد.', 'تنفيذ حقيقي لخوارزمية Raft داخل الصفحة مع التحقق المباشر من خصائص الأمان الخمس. وتُظهر محاكاة ثانية كيف تنقل التجزئة المتسقة مفاتيح أقل عند تغيّر الخوادم.', 'صمدت قواعد الأمان في 150 تجربة عشوائية من الأعطال وإعادة التشغيل وانقطاع الشبكة.'],
    canvas: ['سبورة مشتركة تعمل دون اتصال وتدمج التغييرات عند عودته.', 'تعتمد المزامنة على CRDT مكتوب من الصفر، مرة للخادم ومرة للمتصفح، مع التحقق منهما بالاختبارات نفسها.', 'في الاختبارات انتهى 200 سجل تعديل عشوائي، مخلوط ومكرر، إلى السبورة نفسها دائمًا.'],
    cognee: ['موصل مفتوح المصدر يحول مواضيع منتديات Discourse إلى ذاكرة يبحث فيها الذكاء الاصطناعي.', 'يضيف Discourse مصدرًا لأداة Cognee، مع مرشحات للفئات والوسوم، ومزامنة تدريجية، ومعالجة المواضيع المحذوفة. يفتح الرابط فرع التطوير.', null],
    sunflower: ['مستشعرات زراعية محاكاة تتواصل بخمس طرق، مجموعة في لوحة واحدة مباشرة.', 'مشروع دراسي أنجزه طالبان. تستخدم خدمات الرطوبة والحرارة والحموضة والطقس بروتوكولات REST وSOAP وRMI ومقابس TCP. ينقل Kafka التنبيهات ويحفظ MySQL السجل.', null],
    ratelimiter: ['أربع خوارزميات لتحديد معدل الطلبات تواجه الحركة نفسها جنبًا إلى جنب.', 'كل فحص هو سكربت Redis ذري واحد. ويُظهر هجوم على حافة النافذة أن النافذة الثابتة تمرر ضعف الحد بينما يصمد السجل المنزلق.', 'يُنفَّذ كل اختبار للخوارزميات على نسختي Python وRedis، ومجموع الاختبارات 74.'],
    snip: ['أداة لتقصير الروابط تحسب كل نقرة دون إبطاء التحويل.', 'يحتاج التحويل المخزن مؤقتًا إلى رحلة واحدة إلى Redis. تذهب النقرات إلى مجرى ويحفظها worker في الخلفية على دفعات.', 'في تشغيل محلي استجاب الرابط المخزن خلال 0.24 ميلي ثانية مقابل 13.5 من قاعدة البيانات.'],
    wolf: ['يعيد التحقق من نتائج المشتريات عندما تصل الملفات متأخرة.', 'يستقبل الملفات المتأخرة، ويعيد حساب النتائج، وينبه إلى الموافقات التي لم تعد صالحة، ويُظهر أن تكرار المدخلات نفسها لا يغير شيئًا. أُنجز بعد هاكاثون في الدار البيضاء انطلاقًا من حزمة المنظمين، بمساعدة Claude في البرمجة.', null],
    chariot: ['رافعة شوكية تتعلم تفادي عائق متحرك بخوارزميتي Q-learning وSARSA.', 'مشروع دراسي في التعلم المعزز. كل أقصر الطرق تقطع مسار العائق، فعلى الرافعة أن تتعلم التوقيت. ما زال العمل جاريًا.', null],
    yemma: ['نموذج أولي لمساعد في صحة الأم بالدارجة والعربية والفرنسية والإنجليزية.', 'يحلل النموذج أيضًا تسجيلات بكاء الرضيع.', 'المرتبة الثالثة في مسابقة Moustaqbaly ISMAGI 2026.'],
    shinobi: ['ساهمتُ في منصة توظيف تستعين بعدة وكلاء ذكاء اصطناعي للمساعدة في مراجعة المرشحين.', 'تجمع المنصة بين وكلاء LangGraph وخدمات FastAPI وRedis وSupabase.', null],
    votes: ['تطبيق تصويت صغير موزع على خمس حاويات.', 'تضع صفحة Flask كل صوت في Redis، ويحفظه worker في Postgres، وتعرض صفحة Node النتيجة. يشغل CI المنظومة كاملة ويرسل أصواتًا حقيقية. يتبع التصميم مثال example-voting-app من Docker.', null],
  },
};
// French puts a space before ? ! ; : and inside « ». Keep it from starting a line alone.
export const nbsp = (s) => s.replace(/ (?=[?!;])/g, '\u202f').replace(/ (?=[:»])|(?<=«) /g, '\u00a0');
const tidy = (o) => { for (const k in o) if (typeof o[k] === 'string') o[k] = nbsp(o[k]); else if (o[k]) tidy(o[k]); }; tidy(TEXT.fr); tidy(WORK.fr);

export const told = (p, lang) => { const w = WORK[lang]?.[p.id]; return w ? { line: w[0], detail: w[1], proof: w[2] } : { line: p.mine || p.line, detail: p.mine ? p.detail : p.detail, proof: p.proof }; };
