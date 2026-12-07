export type FeatureContent = {
  sponsorLink: string;
  sponsor: {
    title: string;
    intro: string;
    documentationTitle: string;
    documentationIntro: string;
    sponsorshipPoints: string[];
    donateTitle: string;
    donateIntro: string;
    paymentTitle: string;
    quickAmountsLabel: string;
    customAmount: string;
    paypal: string;
    kofi: string;
    kofiDonate: string;
    stripe: string;
    contact: string;
    contactDescription: string;
  };
  documentation: {
    analyticsHeading: string;
    analytics: string[];
    sponsorHeading: string;
    sponsor: string[];
  };
  tutorial: {
    analyticsTitle: string;
    analyticsDescription: string;
    analyticsAction: string;
    analyticsSteps: [string, string][];
    sponsorTitle: string;
    sponsorDescription: string;
    sponsorAction: string;
    sponsorSteps: [string, string][];
  };
};

const en: FeatureContent = {
  sponsorLink: "Support / Sponsor",
  sponsor: {
    title: "Support or sponsor Tatik.space",
    intro: "Information on independent support and possible brand partnerships.",
    documentationTitle: "Sponsorship information",
    documentationIntro: "Terms are discussed individually and are not part of an automated checkout.",
    sponsorshipPoints: [
      "Placement, format and duration are agreed in writing before activation.",
      "Advertising availability is confirmed for the relevant page and language.",
      "No category exclusivity or native integration is guaranteed unless expressly agreed.",
      "Sponsored placements are clearly identified as advertising or partnerships.",
    ],
    donateTitle: "Support independent development",
    donateIntro: "A one-time donation helps cover infrastructure and development.",
    paymentTitle: "Donation channels",
    quickAmountsLabel: "Choose an amount",
    customAmount: "Enter another amount (€)",
    paypal: "Donate with PayPal",
    kofi: "Create Ko-fi profile",
    kofiDonate: "Support on Ko-fi",
    stripe: "Donate with card",
    contact: "Discuss a contribution or partnership",
    contactDescription: "Write to tatik.space@gmail.com for availability and payment terms.",
  },
  documentation: {
    analyticsHeading: "Data analysis and AI tools",
    analytics: [
      "Data analysis imports and compares official or local datasets.",
      "Remote sensing analyzes Sentinel-2 imagery and exports a GeoTIFF and report.",
      "ML Studio trains and compares models on tabular data.",
      "Data City 3D provides visual examples, not a production reporting system.",
    ],
    sponsorHeading: "Sponsorship and donations",
    sponsor: [
      "Sponsorship terms are reviewed individually.",
      "Stripe and PayPal accept one-time contributions.",
      "Ko-fi links to the public Tatik.space profile.",
      "Brand placements require an agreement before activation.",
    ],
  },
  tutorial: {
    analyticsTitle: "Use the analytics tools",
    analyticsDescription: "Explore data, remote sensing and ML Studio and verify their sources.",
    analyticsAction: "Open analytics",
    analyticsSteps: [
      ["Choose a tool", "Open Data analysis, Remote sensing or ML Studio from Analytics."],
      ["Prepare the data", "Upload or select supported data and verify units and sources."],
      ["Run and verify", "Check results and export only after source verification."],
    ],
    sponsorTitle: "Support Tatik.space",
    sponsorDescription: "Use the public sponsor page or discuss a partnership by email.",
    sponsorAction: "Open sponsorship",
    sponsorSteps: [
      ["Choose an amount", "Select a suggested amount or enter another euro amount."],
      ["Choose a provider", "Use Stripe or PayPal, or open the verified Ko-fi profile."],
      ["Discuss partnership", "Agree on placement and terms before public promotion."],
    ],
  },
};

const italian: FeatureContent = {
  ...en,
  sponsorLink: "Sostieni / Sponsor",
  sponsor: {
    ...en.sponsor,
    title: "Sostieni o sponsorizza Tatik.space",
    intro: "Informazioni sul supporto indipendente e sulle collaborazioni con le aziende.",
    documentationTitle: "Informazioni sulla sponsorizzazione",
    documentationIntro: "Le condizioni vengono concordate singolarmente e non fanno parte di un checkout automatico.",
    sponsorshipPoints: [
      "Posizione, formato e durata vengono concordati per iscritto prima dell'attivazione.",
      "La disponibilità pubblicitaria viene verificata per pagina e lingua.",
      "Esclusività o integrazioni native sono garantite solo con accordo esplicito.",
      "Le posizioni sponsorizzate sono identificate come pubblicità o partnership.",
    ],
    donateTitle: "Sostieni lo sviluppo indipendente",
    donateIntro: "Una donazione unica può sostenere infrastruttura e sviluppo.",
    paymentTitle: "Canali per la donazione",
    quickAmountsLabel: "Scegli un importo",
    customAmount: "Inserisci importo (€)",
    paypal: "Dona con PayPal",
    kofi: "Crea profilo Ko-fi",
    kofiDonate: "Sostieni su Ko-fi",
    stripe: "Dona con carta",
    contact: "Parla di un contributo o partnership",
    contactDescription: "Scrivi a tatik.space@gmail.com per disponibilità e condizioni di pagamento.",
  },
  documentation: {
    analyticsHeading: "Analisi dati e strumenti AI",
    analytics: [
      "La sezione Analisi dati importa e confronta dataset ufficiali o locali.",
      "Il Telerilevamento analizza immagini Sentinel-2 ed esporta GeoTIFF e rapporto tecnico.",
      "ML Studio allena e confronta modelli su dati tabellari.",
      "Data City 3D offre esempi visivi, non un sistema produttivo di reportistica.",
    ],
    sponsorHeading: "Sponsorizzazioni e donazioni",
    sponsor: [
      "Le condizioni vengono valutate singolarmente.",
      "Stripe e PayPal accettano contributi una tantum.",
      "Ko-fi rimanda al profilo pubblico Tatik.space.",
      "Ogni inserimento richiede un accordo scritto prima dell'attivazione.",
    ],
  },
  tutorial: {
    analyticsTitle: "Usare gli strumenti di analisi",
    analyticsDescription: "Esplora dati, telerilevamento e ML Studio verificando fonti e limiti.",
    analyticsAction: "Apri Analitica",
    analyticsSteps: [
      ["Scegli uno strumento", "Apri Analisi dati, Telerilevamento o ML Studio dalla navigazione."],
      ["Prepara i dati", "Carica o seleziona dati supportati e controlla unità e fonti."],
      ["Esegui e verifica", "Controlla i risultati ed esporta solo dopo la verifica della fonte."],
    ],
    sponsorTitle: "Sostenere Tatik.space",
    sponsorDescription: "Usa la pagina pubblica per donare o richiedi una partnership via email.",
    sponsorAction: "Apri sponsorizzazione",
    sponsorSteps: [
      ["Scegli un importo", "Seleziona un importo suggerito o inserisci un valore in euro."],
      ["Scegli il fornitore", "Usa Stripe o PayPal oppure apri il profilo verificato Ko-fi."],
      ["Partnership", "Concorda posizione e termini prima della promozione pubblica."],
    ],
  },
};

const translateSponsor = (
  sponsorLink: string,
  title: string,
  intro: string,
  documentationTitle: string,
  donateTitle: string,
  paymentTitle: string,
  quickAmountsLabel: string,
  customAmount: string,
  paypal: string,
  kofi: string,
  kofiDonate: string,
  stripe: string,
  contact: string,
): FeatureContent => ({
  ...en,
  sponsorLink,
  sponsor: {
    ...en.sponsor,
    title,
    intro,
    documentationTitle,
    donateTitle,
    paymentTitle,
    quickAmountsLabel,
    customAmount,
    paypal,
    kofi,
    kofiDonate,
    stripe,
    contact,
  },
});

export const featureContentCopy: Record<string, FeatureContent> = {
  en,
  it: italian,
  es: translateSponsor("Apoyar / Patrocinador", "Apoya o patrocina Tatik.space", "Información sobre apoyo independiente y posibles colaboraciones.", "Información sobre patrocinios", "Apoya el desarrollo independiente", "Canales de donación", "Elige un importe", "Introduce otro importe (€)", "Donar con PayPal", "Crear perfil Ko-fi", "Apoyar en Ko-fi", "Donar con tarjeta", "Hablar de una contribución o colaboración"),
  fr: translateSponsor("Soutenir / Sponsor", "Soutenir ou parrainer Tatik.space", "Informations sur le soutien indépendant et les partenariats.", "Informations sur le parrainage", "Soutenir le développement indépendant", "Moyens de soutien", "Choisir un montant", "Saisir un autre montant (€)", "Faire un don PayPal", "Créer un profil Ko-fi", "Soutenir sur Ko-fi", "Faire un don par carte", "Proposer un soutien ou partenariat"),
  de: translateSponsor("Unterstützen / Sponsor", "Tatik.space unterstützen oder sponsorn", "Informationen zur unabhängigen Unterstützung und zu Partnerschaften.", "Sponsorinformationen", "Unabhängige Entwicklung unterstützen", "Spendekanäle", "Betrag wählen", "Anderen Betrag eingeben (€)", "Mit PayPal spenden", "Ko-fi-Profil erstellen", "Auf Ko-fi unterstützen", "Mit Karte spenden", "Über Beitrag oder Partnerschaft sprechen"),
  pt: translateSponsor("Apoiar / Sponsor", "Apoiar ou patrocinar Tatik.space", "Informações sobre apoio independente e possíveis parcerias.", "Informações sobre patrocínio", "Apoiar o desenvolvimento independente", "Canais de doação", "Escolher um valor", "Introduzir outro valor (€)", "Doar com PayPal", "Criar perfil Ko-fi", "Apoiar no Ko-fi", "Doar com cartão", "Falar sobre contribuição ou parceria"),
  ru: translateSponsor("Поддержать / Спонсор", "Поддержать или спонсировать Tatik.space", "Информация о независимой поддержке и партнёрстве.", "Информация о спонсорстве", "Поддержать независимую разработку", "Способы пожертвования", "Выбрать сумму", "Указать другую сумму (€)", "Пожертвовать через PayPal", "Создать профиль Ko-fi", "Поддержать на Ko-fi", "Пожертвовать картой", "Обсудить поддержку или партнёрство"),
  zh: translateSponsor("支持 / 赞助", "支持或赞助 Tatik.space", "独立支持和品牌合作信息。", "赞助信息", "支持独立开发", "捐赠方式", "选择金额", "输入其他金额 (€)", "通过 PayPal 捐赠", "创建 Ko-fi 页面", "在 Ko-fi 上支持", "使用银行卡捐赠", "咨询捐赠或合作"),
  ja: translateSponsor("支援 / スポンサー", "Tatik.space を支援・スポンサーする", "独立開発の支援と提携について。", "スポンサー情報", "独立開発を支援", "寄付方法", "金額を選択", "別の金額を入力 (€)", "PayPalで寄付", "Ko-fiプロフィール作成", "Ko-fiで支援", "カードで寄付", "寄付・提携を相談"),
  ko: translateSponsor("후원 / 스폰서", "Tatik.space 후원 또는 스폰서십", "독립 개발 지원과 브랜드 파트너십 정보.", "스폰서십 정보", "독립 개발 지원", "기부 방법", "금액 선택", "다른 금액 입력 (€)", "PayPal로 기부", "Ko-fi 프로필 만들기", "Ko-fi에서 후원", "카드로 기부", "기부 또는 파트너십 문의"),
  ar: translateSponsor("دعم / رعاية", "ادعم Tatik.space أو رَاعِه", "معلومات عن الدعم المستقل والشراكات.", "معلومات الرعاية", "دعم التطوير المستقل", "قنوات التبرع", "اختر مبلغًا", "أدخل مبلغًا آخر (€)", "التبرع عبر PayPal", "إنشاء صفحة Ko-fi", "الدعم عبر Ko-fi", "التبرع بالبطاقة", "مناقشة مساهمة أو شراكة"),
  hi: translateSponsor("समर्थन / प्रायोजन", "Tatik.space का समर्थन या प्रायोजन करें", "स्वतंत्र विकास समर्थन और साझेदारी की जानकारी।", "प्रायोजन जानकारी", "स्वतंत्र विकास का समर्थन करें", "दान के विकल्प", "राशि चुनें", "दूसरी राशि दर्ज करें (€)", "PayPal से दान", "Ko-fi प्रोफ़ाइल बनाएं", "Ko-fi पर समर्थन", "कार्ड से दान", "योगदान या साझेदारी पर चर्चा करें"),
  pl: translateSponsor("Wsparcie / Sponsor", "Wspieraj lub sponsoruj Tatik.space", "Informacje o wsparciu projektu i partnerstwie.", "Informacje o sponsoringu", "Wspieraj niezależny rozwój", "Kanały wsparcia", "Wybierz kwotę", "Wpisz inną kwotę (€)", "Darowizna przez PayPal", "Utwórz profil Ko-fi", "Wspieraj na Ko-fi", "Darowizna kartą", "Omów darowiznę lub partnerstwo"),
  nl: translateSponsor("Ondersteunen / Sponsor", "Steun of sponsor Tatik.space", "Informatie over onafhankelijke steun en partnerschappen.", "Sponsorinformatie", "Steun onafhankelijke ontwikkeling", "Donatiekanalen", "Kies een bedrag", "Voer een ander bedrag in (€)", "Doneren via PayPal", "Ko-fi-profiel maken", "Steun via Ko-fi", "Doneren met kaart", "Bespreek een bijdrage of partnerschap"),
  tr: translateSponsor("Destek / Sponsor", "Tatik.space’i destekleyin veya sponsor olun", "Bağımsız geliştirme desteği ve iş birlikleri hakkında bilgiler.", "Sponsorluk bilgileri", "Bağımsız geliştirmeyi destekleyin", "Bağış kanalları", "Tutar seçin", "Başka tutar girin (€)", "PayPal ile bağış yap", "Ko-fi profili oluştur", "Ko-fi'den destekle", "Kartla bağış yap", "Bağış veya iş birliği görüşün"),
  sv: translateSponsor("Stöd / Sponsor", "Stöd eller sponsra Tatik.space", "Information om oberoende stöd och samarbeten.", "Sponsorinformation", "Stöd den oberoende utvecklingen", "Donationskanaler", "Välj belopp", "Ange annat belopp (€)", "Donera via PayPal", "Skapa Ko-fi-profil", "Stöd via Ko-fi", "Donera med kort", "Diskutera bidrag eller samarbete"),
  da: translateSponsor("Støt / Sponsor", "Støt eller sponsorer Tatik.space", "Information om uafhængig støtte og samarbejde.", "Sponsorinformation", "Støt den uafhængige udvikling", "Donationskanaler", "Vælg beløb", "Indtast andet beløb (€)", "Donér med PayPal", "Opret Ko-fi-profil", "Støt via Ko-fi", "Donér med kort", "Tal om bidrag eller partnerskab"),
  no: translateSponsor("Støtt / Sponsor", "Støtt eller spons Tatik.space", "Informasjon om uavhengig støtte og samarbeid.", "Sponsorinformasjon", "Støtt uavhengig utvikling", "Donasjonskanaler", "Velg beløp", "Skriv inn annet beløp (€)", "Doner med PayPal", "Opprett Ko-fi-profil", "Støtt på Ko-fi", "Doner med kort", "Diskuter bidrag eller samarbeid"),
  fi: translateSponsor("Tue / Sponsori", "Tue tai sponsroi Tatik.spacea", "Tietoa riippumattomasta tuesta ja kumppanuuksista.", "Sponsoritiedot", "Tue riippumatonta kehitystä", "Lahjoitustavat", "Valitse summa", "Syötä toinen summa (€)", " Lahjoita PayPalilla", "Luo Ko-fi-profiili", "Tue Ko-fissa", " Lahjoita kortilla", "Keskustele lahjoituksesta tai kumppanuudesta"),
  uk: translateSponsor("Підтримати / Спонсор", "Підтримати або спонсорувати Tatik.space", "Інформація про незалежну підтримку та партнерство.", "Інформація про спонсорство", "Підтримати незалежну розробку", "Способи пожертви", "Обрати суму", "Вказати іншу суму (€)", "Пожертвувати через PayPal", "Створити профіль Ko-fi", "Підтримати на Ko-fi", "Пожертвувати карткою", "Обговорити внесок або партнерство"),
  cs: translateSponsor("Podpora / Sponzor", "Podpořte nebo sponzorujte Tatik.space", "Informace o nezávislé podporu a partnerství.", "Informace o sponzorství", "Podpořte nezávislý vývoj", "Způsoby příspěvku", "Zvolte částku", "Zadat jinou částku (€)", "Přispět přes PayPal", "Vytvořit profil Ko-fi", "Podpořit přes Ko-fi", "Přispět kartou", "Domluvit příspěvek nebo partnerství"),
};
