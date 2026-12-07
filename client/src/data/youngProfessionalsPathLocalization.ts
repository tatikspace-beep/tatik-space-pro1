import type { AgeGroupId } from "./youngProfessionalsCurriculum";

export const LEARNING_PATH_LANGUAGES = [
  "en",
  "it",
  "es",
  "fr",
  "de",
  "pt",
  "ru",
  "zh",
  "ja",
  "ko",
  "ar",
  "hi",
  "pl",
  "nl",
  "tr",
  "sv",
  "da",
  "no",
  "fi",
  "uk",
  "cs",
] as const;
export type LearningPathLanguage = (typeof LEARNING_PATH_LANGUAGES)[number];

type PathPageCopy = {
  back: string;
  eyebrow: string;
  title: string;
  intro: string;
  timer: string;
  chooseAge: string;
  ageCaption: string;
  ageDescription: string;
  tools: string;
  setPace: string;
  paceIntro: string;
  minutesPerSession: string;
  sessionsPerWeek: string;
  times: string;
  coding: string;
  dataAnalysis: string;
  fullPath: string;
  months: string;
  estimatedWeeks: string;
  estimatedMinutes: string;
  tracks: string;
  instructionsInItalian: string;
  progressLocal: string;
  progressSynced: string;
  privacy: string;
  syncFailed: string;
  localSaveFailed: string;
};

const PATH_PAGE_COPY: Record<LearningPathLanguage, PathPageCopy> = {
  en: {
    back: "Back to Mind break",
    eyebrow: "Mind break · learning path",
    title: "Young minds, big ideas",
    intro: "128 hands-on coding and data activities, paced to fit your week.",
    timer: "Session timer",
    chooseAge: "Choose an age range",
    ageCaption: "Ages {age}",
    ageDescription: "Coding and data activities designed for this age range.",
    tools: "Tools:",
    setPace: "Set your pace",
    paceIntro:
      "Start with 10 minutes. Path length estimates learning time; it is not a deadline.",
    minutesPerSession: "Minutes per session",
    sessionsPerWeek: "Sessions per week",
    times: "times",
    coding: "Coding",
    dataAnalysis: "Data Analysis",
    fullPath: "Full path",
    months: "months",
    estimatedWeeks: "estimated weeks",
    estimatedMinutes: "estimated minutes",
    tracks: "Tracks",
    instructionsInItalian:
      "Coding exercise instructions are currently available in Italian.",
    progressLocal: "Progress is saved on this device.",
    progressSynced: "Progress is synced to your account.",
    privacy:
      "Minors should use this experience with adult supervision. Do not enter names, contact details, or other personal data. Signed-in users can sync progress; no birth date is requested.",
    syncFailed: "Sync failed; progress remains saved on this device.",
    localSaveFailed: "The browser did not allow local storage.",
  },
  it: {
    back: "Torna alla Pausa mentale",
    eyebrow: "Pausa mentale · percorso di crescita",
    title: "Piccoli professionisti, grandi idee",
    intro:
      "128 attività concrete di programmazione e analisi dei dati, con un ritmo che si adatta alla tua settimana.",
    timer: "Timer della sessione",
    chooseAge: "Scegli la fascia d'età",
    ageCaption: "Età {age}",
    ageDescription:
      "Attività di programmazione e analisi dei dati pensate per questa fascia d'età.",
    tools: "Strumenti:",
    setPace: "Imposta il tuo ritmo",
    paceIntro:
      "Puoi iniziare da 10 minuti. La durata del percorso è una stima del tempo di esercizio, non una scadenza.",
    minutesPerSession: "Minuti per sessione",
    sessionsPerWeek: "Sessioni a settimana",
    times: "volte",
    coding: "Programmazione",
    dataAnalysis: "Analisi dei dati",
    fullPath: "Percorso completo",
    months: "mesi",
    estimatedWeeks: "settimane stimate",
    estimatedMinutes: "minuti stimati",
    tracks: "Moduli",
    instructionsInItalian:
      "Le consegne degli esercizi di programmazione sono attualmente disponibili in italiano.",
    progressLocal: "Progressi salvati su questo dispositivo.",
    progressSynced: "Progressi sincronizzati con il tuo account.",
    privacy:
      "Per i minori, usa l'esperienza con la supervisione di un adulto. Non inserire nomi, contatti o altri dati personali nelle attività. Gli utenti autenticati possono sincronizzare i progressi; non viene richiesta la data di nascita.",
    syncFailed:
      "Sincronizzazione non riuscita: i progressi restano salvati su questo dispositivo.",
    localSaveFailed: "Il browser non ha consentito il salvataggio locale.",
  },
  es: {
    back: "Volver a Pausa mental",
    eyebrow: "Pausa mental · itinerario de aprendizaje",
    title: "Jóvenes mentes, grandes ideas",
    intro:
      "128 actividades prácticas de programación y análisis de datos, adaptadas a tu semana.",
    timer: "Temporizador de sesión",
    chooseAge: "Elige un grupo de edad",
    ageCaption: "Edades {age}",
    ageDescription:
      "Actividades de programación y análisis de datos adaptadas a esta edad.",
    tools: "Herramientas:",
    setPace: "Adapta tu ritmo",
    paceIntro:
      "Empieza con 10 minutos. La duración es una estimación del tiempo de aprendizaje, no una fecha límite.",
    minutesPerSession: "Minutos por sesión",
    sessionsPerWeek: "Sesiones por semana",
    times: "veces",
    coding: "Programación",
    dataAnalysis: "Análisis de datos",
    fullPath: "Itinerario completo",
    months: "meses",
    estimatedWeeks: "semanas estimadas",
    estimatedMinutes: "minutos estimados",
    tracks: "Módulos",
    instructionsInItalian:
      "Las instrucciones de programación están disponibles actualmente en italiano.",
    progressLocal: "El progreso se guarda en este dispositivo.",
    progressSynced: "El progreso está sincronizado con tu cuenta.",
    privacy:
      "Los menores deben usar esta experiencia con la supervisión de una persona adulta. No introduzcas nombres, contactos ni otros datos personales. Las cuentas iniciadas pueden sincronizar el progreso; no se solicita la fecha de nacimiento.",
    syncFailed:
      "No se pudo sincronizar; el progreso sigue guardado en este dispositivo.",
    localSaveFailed: "El navegador no permitió guardar los datos localmente.",
  },
  fr: {
    back: "Retour à la pause mentale",
    eyebrow: "Pause mentale · parcours d'apprentissage",
    title: "Jeunes esprits, grandes idées",
    intro:
      "128 activités pratiques de programmation et d'analyse de données, adaptées à votre semaine.",
    timer: "Minuteur de séance",
    chooseAge: "Choisir une tranche d'âge",
    ageCaption: "Âges {age}",
    ageDescription:
      "Activités de programmation et d'analyse de données adaptées à cette tranche d'âge.",
    tools: "Outils :",
    setPace: "Choisir votre rythme",
    paceIntro:
      "Commencez par 10 minutes. La durée du parcours estime le temps d'apprentissage ; ce n'est pas une échéance.",
    minutesPerSession: "Minutes par séance",
    sessionsPerWeek: "Séances par semaine",
    times: "fois",
    coding: "Programmation",
    dataAnalysis: "Analyse de données",
    fullPath: "Parcours complet",
    months: "mois",
    estimatedWeeks: "semaines estimées",
    estimatedMinutes: "minutes estimées",
    tracks: "Modules",
    instructionsInItalian:
      "Les consignes de programmation sont actuellement disponibles en italien.",
    progressLocal: "La progression est enregistrée sur cet appareil.",
    progressSynced: "La progression est synchronisée avec votre compte.",
    privacy:
      "Les mineurs doivent utiliser cette expérience sous la supervision d'un adulte. Ne saisissez aucun nom, contact ou autre donnée personnelle. Les utilisateurs connectés peuvent synchroniser leur progression ; aucune date de naissance n'est demandée.",
    syncFailed:
      "Échec de la synchronisation ; la progression reste enregistrée sur cet appareil.",
    localSaveFailed: "Le navigateur n'a pas autorisé l'enregistrement local.",
  },
  de: {
    back: "Zurück zur mentalen Pause",
    eyebrow: "Mentale Pause · Lernpfad",
    title: "Junge Köpfe, große Ideen",
    intro:
      "128 praktische Programmier- und Datenanalyseaktivitäten, passend zu deiner Woche.",
    timer: "Sitzungstimer",
    chooseAge: "Altersgruppe auswählen",
    ageCaption: "Alter {age}",
    ageDescription:
      "Programmier- und Datenanalyseaktivitäten für diese Altersgruppe.",
    tools: "Werkzeuge:",
    setPace: "Eigenes Tempo festlegen",
    paceIntro:
      "Beginne mit 10 Minuten. Die Pfadlänge schätzt die Lernzeit und ist keine Frist.",
    minutesPerSession: "Minuten pro Sitzung",
    sessionsPerWeek: "Sitzungen pro Woche",
    times: "Mal",
    coding: "Programmierung",
    dataAnalysis: "Datenanalyse",
    fullPath: "Gesamter Lernpfad",
    months: "Monate",
    estimatedWeeks: "geschätzte Wochen",
    estimatedMinutes: "geschätzte Minuten",
    tracks: "Module",
    instructionsInItalian:
      "Anleitungen für Programmierübungen sind derzeit auf Italienisch verfügbar.",
    progressLocal: "Der Fortschritt wird auf diesem Gerät gespeichert.",
    progressSynced: "Der Fortschritt wird mit deinem Konto synchronisiert.",
    privacy:
      "Minderjährige sollten dieses Angebot unter Aufsicht eines Erwachsenen nutzen. Gib keine Namen, Kontaktdaten oder andere personenbezogene Daten ein. Angemeldete Nutzer können den Fortschritt synchronisieren; ein Geburtsdatum wird nicht abgefragt.",
    syncFailed:
      "Synchronisierung fehlgeschlagen; der Fortschritt bleibt auf diesem Gerät gespeichert.",
    localSaveFailed: "Der Browser hat die lokale Speicherung nicht zugelassen.",
  },
  pt: {
    back: "Voltar à pausa mental",
    eyebrow: "Pausa mental · percurso de aprendizagem",
    title: "Mentes jovens, grandes ideias",
    intro:
      "128 atividades práticas de programação e análise de dados, ao ritmo da tua semana.",
    timer: "Temporizador da sessão",
    chooseAge: "Escolhe uma faixa etária",
    ageCaption: "Idades {age}",
    ageDescription:
      "Atividades de programação e análise de dados adequadas a esta faixa etária.",
    tools: "Ferramentas:",
    setPace: "Define o teu ritmo",
    paceIntro:
      "Começa com 10 minutos. A duração estima o tempo de aprendizagem; não é um prazo.",
    minutesPerSession: "Minutos por sessão",
    sessionsPerWeek: "Sessões por semana",
    times: "vezes",
    coding: "Programação",
    dataAnalysis: "Análise de dados",
    fullPath: "Percurso completo",
    months: "meses",
    estimatedWeeks: "semanas estimadas",
    estimatedMinutes: "minutos estimados",
    tracks: "Módulos",
    instructionsInItalian:
      "As instruções de programação estão atualmente disponíveis em italiano.",
    progressLocal: "O progresso é guardado neste dispositivo.",
    progressSynced: "O progresso está sincronizado com a tua conta.",
    privacy:
      "Os menores devem usar esta experiência com a supervisão de um adulto. Não introduzas nomes, contactos ou outros dados pessoais. Os utilizadores autenticados podem sincronizar o progresso; não é pedida a data de nascimento.",
    syncFailed:
      "A sincronização falhou; o progresso continua guardado neste dispositivo.",
    localSaveFailed: "O navegador não permitiu o armazenamento local.",
  },
  ru: {
    back: "Назад к перерыву",
    eyebrow: "Перерыв · учебный маршрут",
    title: "Юные умы — большие идеи",
    intro:
      "128 практических занятий по программированию и анализу данных в удобном недельном ритме.",
    timer: "Таймер занятия",
    chooseAge: "Выбери возрастную группу",
    ageCaption: "Возраст {age}",
    ageDescription:
      "Занятия по программированию и анализу данных для этой возрастной группы.",
    tools: "Инструменты:",
    setPace: "Выбери свой темп",
    paceIntro:
      "Начни с 10 минут. Продолжительность маршрута — оценка времени обучения, а не срок.",
    minutesPerSession: "Минут за занятие",
    sessionsPerWeek: "Занятий в неделю",
    times: "раз",
    coding: "Программирование",
    dataAnalysis: "Анализ данных",
    fullPath: "Весь маршрут",
    months: "месяцев",
    estimatedWeeks: "недель примерно",
    estimatedMinutes: "минут примерно",
    tracks: "Разделы",
    instructionsInItalian:
      "Инструкции к заданиям по программированию пока доступны на итальянском.",
    progressLocal: "Прогресс сохранён на этом устройстве.",
    progressSynced: "Прогресс синхронизирован с аккаунтом.",
    privacy:
      "Несовершеннолетним следует пользоваться сервисом под присмотром взрослого. Не вводи имена, контакты и другие личные данные. Вошедшие пользователи могут синхронизировать прогресс; дата рождения не запрашивается.",
    syncFailed:
      "Не удалось синхронизировать данные; прогресс сохранён на устройстве.",
    localSaveFailed: "Браузер не разрешил локальное сохранение.",
  },
  zh: {
    back: "返回心理休息",
    eyebrow: "心理休息 · 学习路径",
    title: "年轻的头脑，精彩的创意",
    intro: "128 项编程与数据分析实践活动，可按每周时间灵活安排。",
    timer: "学习计时器",
    chooseAge: "选择年龄段",
    ageCaption: "{age} 岁",
    ageDescription: "为该年龄段设计的编程与数据分析活动。",
    tools: "工具：",
    setPace: "设置学习节奏",
    paceIntro: "从 10 分钟开始。路径时长是学习时间估算，不是截止日期。",
    minutesPerSession: "每次学习分钟数",
    sessionsPerWeek: "每周学习次数",
    times: "次",
    coding: "编程",
    dataAnalysis: "数据分析",
    fullPath: "完整路径",
    months: "个月",
    estimatedWeeks: "预计周数",
    estimatedMinutes: "预计分钟数",
    tracks: "模块",
    instructionsInItalian: "编程练习说明目前提供意大利语版本。",
    progressLocal: "进度已保存在此设备上。",
    progressSynced: "进度已与账户同步。",
    privacy:
      "未成年人应在成人监督下使用本体验。请勿输入姓名、联系方式或其他个人信息。登录用户可以同步进度；无需提供出生日期。",
    syncFailed: "同步失败；进度仍保存在此设备上。",
    localSaveFailed: "浏览器不允许本地保存。",
  },
  ja: {
    back: "マインドブレイクに戻る",
    eyebrow: "マインドブレイク · 学習パス",
    title: "若い心に、大きなアイデアを",
    intro:
      "週の予定に合わせて取り組める、プログラミングとデータ分析の実践課題128件。",
    timer: "セッションタイマー",
    chooseAge: "年齢を選択",
    ageCaption: "{age} 歳",
    ageDescription:
      "この年齢層に合わせたプログラミングとデータ分析の課題です。",
    tools: "ツール：",
    setPace: "自分のペースを設定",
    paceIntro:
      "まずは10分から。所要期間は学習時間の目安であり、期限ではありません。",
    minutesPerSession: "1回のセッション（分）",
    sessionsPerWeek: "週あたりのセッション数",
    times: "回",
    coding: "プログラミング",
    dataAnalysis: "データ分析",
    fullPath: "全学習パス",
    months: "か月",
    estimatedWeeks: "週（目安）",
    estimatedMinutes: "分（目安）",
    tracks: "コース",
    instructionsInItalian:
      "プログラミング課題の説明は現在イタリア語で提供されています。",
    progressLocal: "進捗はこのデバイスに保存されます。",
    progressSynced: "進捗はアカウントと同期されています。",
    privacy:
      "未成年者は大人の監督のもとで利用してください。氏名、連絡先などの個人情報を入力しないでください。ログイン中のユーザーは進捗を同期できます。生年月日は不要です。",
    syncFailed: "同期に失敗しました。進捗はこのデバイスに保存されています。",
    localSaveFailed: "ブラウザーがローカル保存を許可しませんでした。",
  },
  ko: {
    back: "마음 휴식으로 돌아가기",
    eyebrow: "마음 휴식 · 학습 경로",
    title: "젊은 생각, 큰 아이디어",
    intro:
      "주간 일정에 맞춰 진행할 수 있는 코딩 및 데이터 분석 실습 128개입니다.",
    timer: "세션 타이머",
    chooseAge: "연령대 선택",
    ageCaption: "{age}세",
    ageDescription: "이 연령대에 맞춘 코딩 및 데이터 분석 활동입니다.",
    tools: "도구:",
    setPace: "학습 속도 설정",
    paceIntro:
      "10분부터 시작하세요. 경로 기간은 학습 시간의 예상치이며 마감일이 아닙니다.",
    minutesPerSession: "세션당 시간(분)",
    sessionsPerWeek: "주당 세션 수",
    times: "회",
    coding: "코딩",
    dataAnalysis: "데이터 분석",
    fullPath: "전체 경로",
    months: "개월",
    estimatedWeeks: "예상 주",
    estimatedMinutes: "예상 분",
    tracks: "모듈",
    instructionsInItalian: "코딩 활동 안내는 현재 이탈리아어로 제공됩니다.",
    progressLocal: "진행 상황이 이 기기에 저장됩니다.",
    progressSynced: "진행 상황이 계정과 동기화되었습니다.",
    privacy:
      "미성년자는 성인의 감독 아래 이 서비스를 이용해야 합니다. 이름, 연락처 또는 기타 개인정보를 입력하지 마세요. 로그인한 사용자는 진행 상황을 동기화할 수 있으며 생년월일은 요청하지 않습니다.",
    syncFailed:
      "동기화에 실패했습니다. 진행 상황은 이 기기에 저장되어 있습니다.",
    localSaveFailed: "브라우저가 로컬 저장을 허용하지 않았습니다.",
  },
  ar: {
    back: "العودة إلى الاستراحة الذهنية",
    eyebrow: "استراحة ذهنية · مسار تعلّم",
    title: "عقول شابة وأفكار كبيرة",
    intro: "128 نشاطًا عمليًا في البرمجة وتحليل البيانات، بجدول يناسب أسبوعك.",
    timer: "مؤقت الجلسة",
    chooseAge: "اختر الفئة العمرية",
    ageCaption: "الأعمار {age}",
    ageDescription: "أنشطة برمجة وتحليل بيانات مصممة لهذه الفئة العمرية.",
    tools: "الأدوات:",
    setPace: "اختر وتيرتك",
    paceIntro:
      "ابدأ بعشر دقائق. مدة المسار تقدير لوقت التعلّم وليست موعدًا نهائيًا.",
    minutesPerSession: "الدقائق لكل جلسة",
    sessionsPerWeek: "الجلسات أسبوعيًا",
    times: "مرات",
    coding: "البرمجة",
    dataAnalysis: "تحليل البيانات",
    fullPath: "المسار الكامل",
    months: "أشهر",
    estimatedWeeks: "أسابيع تقديريًا",
    estimatedMinutes: "دقائق تقديريًا",
    tracks: "الوحدات",
    instructionsInItalian:
      "تعليمات تمارين البرمجة متاحة حاليًا باللغة الإيطالية.",
    progressLocal: "يُحفظ التقدم على هذا الجهاز.",
    progressSynced: "تمت مزامنة التقدم مع حسابك.",
    privacy:
      "ينبغي للقاصرين استخدام هذه التجربة تحت إشراف شخص بالغ. لا تُدخل أسماء أو معلومات اتصال أو بيانات شخصية أخرى. يمكن للمستخدمين المسجلين مزامنة التقدم؛ ولا يُطلب تاريخ الميلاد.",
    syncFailed: "تعذرت المزامنة؛ ما زال التقدم محفوظًا على هذا الجهاز.",
    localSaveFailed: "لم يسمح المتصفح بالحفظ المحلي.",
  },
  hi: {
    back: "माइंड ब्रेक पर लौटें",
    eyebrow: "माइंड ब्रेक · सीखने का रास्ता",
    title: "युवा सोच, बड़े विचार",
    intro:
      "सप्ताह के अनुसार तय की गई कोडिंग और डेटा विश्लेषण की 128 व्यावहारिक गतिविधियाँ।",
    timer: "सत्र टाइमर",
    chooseAge: "आयु समूह चुनें",
    ageCaption: "आयु {age}",
    ageDescription:
      "इस आयु समूह के लिए बनाई गई कोडिंग और डेटा विश्लेषण गतिविधियाँ।",
    tools: "उपकरण:",
    setPace: "अपनी गति तय करें",
    paceIntro:
      "10 मिनट से शुरू करें। अवधि सीखने के समय का अनुमान है, समय-सीमा नहीं।",
    minutesPerSession: "प्रति सत्र मिनट",
    sessionsPerWeek: "प्रति सप्ताह सत्र",
    times: "बार",
    coding: "कोडिंग",
    dataAnalysis: "डेटा विश्लेषण",
    fullPath: "पूरा रास्ता",
    months: "महीने",
    estimatedWeeks: "अनुमानित सप्ताह",
    estimatedMinutes: "अनुमानित मिनट",
    tracks: "मॉड्यूल",
    instructionsInItalian:
      "कोडिंग अभ्यास के निर्देश अभी इतालवी में उपलब्ध हैं।",
    progressLocal: "प्रगति इस डिवाइस पर सहेजी जाती है।",
    progressSynced: "प्रगति आपके खाते से सिंक की गई है।",
    privacy:
      "नाबालिग इस अनुभव का उपयोग किसी वयस्क की देखरेख में करें। नाम, संपर्क या अन्य निजी जानकारी दर्ज न करें। साइन-इन किए उपयोगकर्ता प्रगति सिंक कर सकते हैं; जन्मतिथि नहीं माँगी जाती।",
    syncFailed: "सिंक विफल हुआ; प्रगति इस डिवाइस पर सुरक्षित है।",
    localSaveFailed: "ब्राउज़र ने स्थानीय संग्रहण की अनुमति नहीं दी।",
  },
  pl: {
    back: "Wróć do przerwy",
    eyebrow: "Przerwa · ścieżka nauki",
    title: "Młode umysły, wielkie pomysły",
    intro:
      "128 praktycznych zadań z programowania i analizy danych, dopasowanych do Twojego tygodnia.",
    timer: "Minutnik sesji",
    chooseAge: "Wybierz przedział wiekowy",
    ageCaption: "Wiek {age}",
    ageDescription:
      "Zadania z programowania i analizy danych dostosowane do tego wieku.",
    tools: "Narzędzia:",
    setPace: "Ustal własne tempo",
    paceIntro:
      "Zacznij od 10 minut. Czas trwania ścieżki to szacowany czas nauki, a nie termin.",
    minutesPerSession: "Minuty na sesję",
    sessionsPerWeek: "Sesje w tygodniu",
    times: "razy",
    coding: "Programowanie",
    dataAnalysis: "Analiza danych",
    fullPath: "Cała ścieżka",
    months: "miesięcy",
    estimatedWeeks: "szacowane tygodnie",
    estimatedMinutes: "szacowane minuty",
    tracks: "Moduły",
    instructionsInItalian:
      "Instrukcje do zadań programistycznych są obecnie dostępne po włosku.",
    progressLocal: "Postępy są zapisywane na tym urządzeniu.",
    progressSynced: "Postępy są synchronizowane z Twoim kontem.",
    privacy:
      "Osoby niepełnoletnie powinny korzystać z tej funkcji pod nadzorem dorosłego. Nie wpisuj imion, danych kontaktowych ani innych danych osobowych. Zalogowani użytkownicy mogą synchronizować postępy; data urodzenia nie jest wymagana.",
    syncFailed:
      "Synchronizacja nie powiodła się; postępy pozostały zapisane na tym urządzeniu.",
    localSaveFailed: "Przeglądarka nie zezwoliła na zapis lokalny.",
  },
  nl: {
    back: "Terug naar de mentale pauze",
    eyebrow: "Mentale pauze · leerroute",
    title: "Jonge geesten, grote ideeën",
    intro:
      "128 praktische programmeer- en data-analyseactiviteiten, passend bij je week.",
    timer: "Sessietimer",
    chooseAge: "Kies een leeftijdsgroep",
    ageCaption: "Leeftijd {age}",
    ageDescription:
      "Programmeer- en data-analyseactiviteiten voor deze leeftijdsgroep.",
    tools: "Hulpmiddelen:",
    setPace: "Bepaal je tempo",
    paceIntro:
      "Begin met 10 minuten. De duur is een schatting van de leertijd, geen deadline.",
    minutesPerSession: "Minuten per sessie",
    sessionsPerWeek: "Sessies per week",
    times: "keer",
    coding: "Programmeren",
    dataAnalysis: "Data-analyse",
    fullPath: "Volledige leerroute",
    months: "maanden",
    estimatedWeeks: "geschatte weken",
    estimatedMinutes: "geschatte minuten",
    tracks: "Modules",
    instructionsInItalian:
      "Instructies voor programmeeroefeningen zijn momenteel beschikbaar in het Italiaans.",
    progressLocal: "Voortgang wordt op dit apparaat opgeslagen.",
    progressSynced: "Voortgang wordt met je account gesynchroniseerd.",
    privacy:
      "Minderjarigen moeten deze ervaring onder toezicht van een volwassene gebruiken. Vul geen namen, contactgegevens of andere persoonsgegevens in. Aangemelde gebruikers kunnen voortgang synchroniseren; een geboortedatum is niet nodig.",
    syncFailed:
      "Synchronisatie mislukt; de voortgang blijft op dit apparaat opgeslagen.",
    localSaveFailed: "De browser stond lokale opslag niet toe.",
  },
  tr: {
    back: "Zihinsel molaya dön",
    eyebrow: "Zihinsel mola · öğrenme yolu",
    title: "Genç zihinler, büyük fikirler",
    intro:
      "Haftana uyacak şekilde planlanmış 128 uygulamalı kodlama ve veri analizi etkinliği.",
    timer: "Oturum zamanlayıcısı",
    chooseAge: "Yaş aralığı seç",
    ageCaption: "{age} yaş",
    ageDescription:
      "Bu yaş aralığı için tasarlanmış kodlama ve veri analizi etkinlikleri.",
    tools: "Araçlar:",
    setPace: "Kendi hızını belirle",
    paceIntro:
      "10 dakika ile başla. Yolun süresi öğrenme zamanı tahminidir, son tarih değildir.",
    minutesPerSession: "Oturum başına dakika",
    sessionsPerWeek: "Haftalık oturum",
    times: "kez",
    coding: "Kodlama",
    dataAnalysis: "Veri analizi",
    fullPath: "Tüm öğrenme yolu",
    months: "ay",
    estimatedWeeks: "tahmini hafta",
    estimatedMinutes: "tahmini dakika",
    tracks: "Modüller",
    instructionsInItalian:
      "Kodlama etkinliği yönergeleri şu anda İtalyanca sunuluyor.",
    progressLocal: "İlerleme bu cihaza kaydedilir.",
    progressSynced: "İlerleme hesabınla eşitlendi.",
    privacy:
      "Reşit olmayanlar bu deneyimi bir yetişkin gözetiminde kullanmalıdır. Ad, iletişim bilgisi veya başka kişisel veriler girmeyin. Oturum açan kullanıcılar ilerlemeyi eşitleyebilir; doğum tarihi istenmez.",
    syncFailed: "Eşitleme başarısız oldu; ilerleme bu cihaza kaydedildi.",
    localSaveFailed: "Tarayıcı yerel depolamaya izin vermedi.",
  },
  sv: {
    back: "Tillbaka till pausen",
    eyebrow: "Mental paus · lärstig",
    title: "Unga sinnen, stora idéer",
    intro:
      "128 praktiska aktiviteter inom programmering och dataanalys, anpassade efter din vecka.",
    timer: "Pass-timer",
    chooseAge: "Välj åldersgrupp",
    ageCaption: "Ålder {age}",
    ageDescription:
      "Programmerings- och dataanalysaktiviteter för den här åldersgruppen.",
    tools: "Verktyg:",
    setPace: "Välj din takt",
    paceIntro:
      "Börja med 10 minuter. Längden uppskattar inlärningstiden och är ingen deadline.",
    minutesPerSession: "Minuter per pass",
    sessionsPerWeek: "Pass per vecka",
    times: "gånger",
    coding: "Programmering",
    dataAnalysis: "Dataanalys",
    fullPath: "Hela lärstigen",
    months: "månader",
    estimatedWeeks: "veckor (uppskattat)",
    estimatedMinutes: "minuter (uppskattat)",
    tracks: "Moduler",
    instructionsInItalian:
      "Instruktioner för programmeringsövningar finns för närvarande på italienska.",
    progressLocal: "Framsteg sparas på den här enheten.",
    progressSynced: "Framsteg synkroniseras med ditt konto.",
    privacy:
      "Minderåriga bör använda upplevelsen under uppsikt av en vuxen. Ange inte namn, kontaktuppgifter eller andra personuppgifter. Inloggade användare kan synkronisera framsteg; födelsedatum efterfrågas inte.",
    syncFailed:
      "Synkroniseringen misslyckades; framstegen finns kvar på den här enheten.",
    localSaveFailed: "Webbläsaren tillät inte lokal lagring.",
  },
  da: {
    back: "Tilbage til pausen",
    eyebrow: "Mental pause · læringsforløb",
    title: "Unge sind, store idéer",
    intro:
      "128 praktiske aktiviteter i programmering og dataanalyse, tilpasset din uge.",
    timer: "Sessionsur",
    chooseAge: "Vælg aldersgruppe",
    ageCaption: "Alder {age}",
    ageDescription:
      "Programmerings- og dataanalyseaktiviteter til denne aldersgruppe.",
    tools: "Værktøjer:",
    setPace: "Vælg dit tempo",
    paceIntro:
      "Start med 10 minutter. Forløbets længde er et skøn over læringstiden, ikke en deadline.",
    minutesPerSession: "Minutter pr. session",
    sessionsPerWeek: "Sessioner om ugen",
    times: "gange",
    coding: "Programmering",
    dataAnalysis: "Dataanalyse",
    fullPath: "Hele forløbet",
    months: "måneder",
    estimatedWeeks: "uger (anslået)",
    estimatedMinutes: "minutter (anslået)",
    tracks: "Moduler",
    instructionsInItalian:
      "Vejledninger til programmeringsøvelser findes i øjeblikket på italiensk.",
    progressLocal: "Fremskridt gemmes på denne enhed.",
    progressSynced: "Fremskridt synkroniseres med din konto.",
    privacy:
      "Mindreårige bør bruge oplevelsen under opsyn af en voksen. Indtast ikke navne, kontaktoplysninger eller andre persondata. Brugere, der er logget ind, kan synkronisere fremskridt; fødselsdato efterspørges ikke.",
    syncFailed:
      "Synkronisering mislykkedes; fremskridtene er stadig gemt på denne enhed.",
    localSaveFailed: "Browseren tillod ikke lokal lagring.",
  },
  no: {
    back: "Tilbake til pausen",
    eyebrow: "Mental pause · læringsløp",
    title: "Unge sinn, store ideer",
    intro:
      "128 praktiske aktiviteter i programmering og dataanalyse, tilpasset uken din.",
    timer: "Økttimer",
    chooseAge: "Velg aldersgruppe",
    ageCaption: "Alder {age}",
    ageDescription:
      "Programmerings- og dataanalyseaktiviteter tilpasset denne aldersgruppen.",
    tools: "Verktøy:",
    setPace: "Velg ditt tempo",
    paceIntro:
      "Begynn med 10 minutter. Løpets varighet er et anslag på læringstid, ikke en frist.",
    minutesPerSession: "Minutter per økt",
    sessionsPerWeek: "Økter per uke",
    times: "ganger",
    coding: "Programmering",
    dataAnalysis: "Dataanalyse",
    fullPath: "Hele læringsløpet",
    months: "måneder",
    estimatedWeeks: "uker (anslått)",
    estimatedMinutes: "minutter (anslått)",
    tracks: "Moduler",
    instructionsInItalian:
      "Instruksjoner for programmeringsoppgaver er foreløpig tilgjengelige på italiensk.",
    progressLocal: "Fremdriften lagres på denne enheten.",
    progressSynced: "Fremdriften synkroniseres med kontoen din.",
    privacy:
      "Mindreårige bør bruke opplevelsen under tilsyn av en voksen. Ikke oppgi navn, kontaktinformasjon eller andre personopplysninger. Innloggede brukere kan synkronisere fremdriften; fødselsdato blir ikke etterspurt.",
    syncFailed:
      "Synkronisering mislyktes; fremdriften er fortsatt lagret på denne enheten.",
    localSaveFailed: "Nettleseren tillot ikke lokal lagring.",
  },
  fi: {
    back: "Takaisin tauolle",
    eyebrow: "Mielen tauko · oppimispolku",
    title: "Nuoria mieliä, suuria ideoita",
    intro:
      "128 käytännön ohjelmointi- ja data-analyysitehtävää, jotka sopivat viikkoosi.",
    timer: "Harjoituskerran ajastin",
    chooseAge: "Valitse ikäryhmä",
    ageCaption: "Ikä {age}",
    ageDescription: "Ohjelmointi- ja data-analyysitehtäviä tälle ikäryhmälle.",
    tools: "Työkalut:",
    setPace: "Valitse oma tahti",
    paceIntro:
      "Aloita 10 minuutista. Polun kesto on arvio oppimisajasta, ei määräaika.",
    minutesPerSession: "Minuuttia harjoituskerralla",
    sessionsPerWeek: "Harjoituskertoja viikossa",
    times: "kertaa",
    coding: "Ohjelmointi",
    dataAnalysis: "Data-analyysi",
    fullPath: "Koko oppimispolku",
    months: "kuukautta",
    estimatedWeeks: "viikkoa (arvio)",
    estimatedMinutes: "minuuttia (arvio)",
    tracks: "Moduulit",
    instructionsInItalian:
      "Ohjelmointitehtävien ohjeet ovat tällä hetkellä saatavilla italiaksi.",
    progressLocal: "Edistyminen tallennetaan tälle laitteelle.",
    progressSynced: "Edistyminen synkronoidaan tilillesi.",
    privacy:
      "Alaikäisten tulee käyttää tätä palvelua aikuisen valvonnassa. Älä anna nimiä, yhteystietoja tai muita henkilötietoja. Kirjautuneet käyttäjät voivat synkronoida edistymisen; syntymäaikaa ei kysytä.",
    syncFailed:
      "Synkronointi epäonnistui; edistyminen on edelleen tallessa tällä laitteella.",
    localSaveFailed: "Selain ei sallinut paikallista tallennusta.",
  },
  uk: {
    back: "Назад до перерви",
    eyebrow: "Перерва · навчальний маршрут",
    title: "Молоді розуми — великі ідеї",
    intro:
      "128 практичних занять із програмування та аналізу даних у зручному для тебе темпі.",
    timer: "Таймер сесії",
    chooseAge: "Вибери вікову групу",
    ageCaption: "Вік {age}",
    ageDescription:
      "Заняття з програмування й аналізу даних для цієї вікової групи.",
    tools: "Інструменти:",
    setPace: "Обери власний темп",
    paceIntro:
      "Почни з 10 хвилин. Тривалість маршруту — це оцінка часу навчання, а не дедлайн.",
    minutesPerSession: "Хвилин за сесію",
    sessionsPerWeek: "Сесій на тиждень",
    times: "разів",
    coding: "Програмування",
    dataAnalysis: "Аналіз даних",
    fullPath: "Повний маршрут",
    months: "місяців",
    estimatedWeeks: "тижнів (приблизно)",
    estimatedMinutes: "хвилин (приблизно)",
    tracks: "Модулі",
    instructionsInItalian:
      "Інструкції до вправ із програмування наразі доступні італійською.",
    progressLocal: "Прогрес зберігається на цьому пристрої.",
    progressSynced: "Прогрес синхронізовано з обліковим записом.",
    privacy:
      "Неповнолітні мають користуватися сервісом під наглядом дорослого. Не вводь імена, контакти чи інші особисті дані. Користувачі, які ввійшли, можуть синхронізувати прогрес; дата народження не запитується.",
    syncFailed:
      "Не вдалося синхронізувати дані; прогрес збережено на пристрої.",
    localSaveFailed: "Браузер не дозволив локальне збереження.",
  },
  cs: {
    back: "Zpět k mentální pauze",
    eyebrow: "Mentální pauza · vzdělávací cesta",
    title: "Mladé mysli, velké nápady",
    intro:
      "128 praktických aktivit z programování a analýzy dat, které se přizpůsobí tvému týdnu.",
    timer: "Časovač lekce",
    chooseAge: "Vyber věkovou skupinu",
    ageCaption: "Věk {age}",
    ageDescription:
      "Aktivity z programování a analýzy dat navržené pro tuto věkovou skupinu.",
    tools: "Nástroje:",
    setPace: "Nastav si tempo",
    paceIntro:
      "Začni s 10 minutami. Délka cesty je odhad času na učení, nikoli termín.",
    minutesPerSession: "Minut na lekci",
    sessionsPerWeek: "Lekcí týdně",
    times: "krát",
    coding: "Programování",
    dataAnalysis: "Analýza dat",
    fullPath: "Celá vzdělávací cesta",
    months: "měsíců",
    estimatedWeeks: "týdnů (odhad)",
    estimatedMinutes: "minut (odhad)",
    tracks: "Moduly",
    instructionsInItalian:
      "Pokyny k programovacím úlohám jsou momentálně dostupné v italštině.",
    progressLocal: "Průběh se ukládá do tohoto zařízení.",
    progressSynced: "Průběh je synchronizován s tvým účtem.",
    privacy:
      "Nezletilí by měli tuto zkušenost používat pod dohledem dospělé osoby. Nezadávej jména, kontaktní údaje ani jiné osobní informace. Přihlášení uživatelé mohou synchronizovat průběh; datum narození se nevyžaduje.",
    syncFailed:
      "Synchronizace se nezdařila; průběh zůstává uložen v tomto zařízení.",
    localSaveFailed: "Prohlížeč nepovolil místní ukládání.",
  },
};

export function getPathPageCopy(language: string): PathPageCopy {
  return PATH_PAGE_COPY[language as LearningPathLanguage] ?? PATH_PAGE_COPY.en;
}

export function formatAgeCaption(language: string, ageGroup: AgeGroupId) {
  return getPathPageCopy(language).ageCaption.replace(
    "{age}",
    ageGroup.replace("-", "–")
  );
}
