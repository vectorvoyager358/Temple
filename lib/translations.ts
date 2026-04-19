/**
 * Dictionary-based i18n (English + Telugu).
 * Add new copy by extending `Dictionary` and updating BOTH `en` and `te`.
 * TypeScript will flag missing keys if either locale is incomplete.
 */
export type Locale = "en" | "te";

export type Dictionary = {
  siteTitle: string;
  siteDescription: string;
  navBrand: string;
  skipToContent: string;
  navLabel: string;
  navAbout: string;
  navWhy: string;
  navDonate: string;
  navGallery: string;
  navContact: string;
  navDonateCta: string;
  navLanguageLabel: string;
  langEnglish: string;
  langTelugu: string;
  openMenu: string;
  closeMenu: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroMessage: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImageAlt: string;
  aboutTitle: string;
  aboutLead: string;
  aboutTemple1Title: string;
  aboutTemple1Body: string;
  aboutTemple2Title: string;
  aboutTemple2Body: string;
  whyTitle: string;
  whyLead: string;
  whyPoint1Title: string;
  whyPoint1Body: string;
  whyPoint2Title: string;
  whyPoint2Body: string;
  whyPoint3Title: string;
  whyPoint3Body: string;
  whyTransparencyTitle: string;
  whyTransparencyBody: string;
  donateTitle: string;
  donateLead: string;
  donatePresetsLegend: string;
  donatePresetHint: string;
  donateExternalCta: string;
  donateTrustLine: string;
  donatePresetNote: string;
  galleryTitle: string;
  galleryLead: string;
  galleryImageAlt1: string;
  galleryImageAlt2: string;
  galleryImageAlt3: string;
  galleryImageAlt4: string;
  galleryImageAlt5: string;
  galleryImageAlt6: string;
  contactTitle: string;
  contactLead: string;
  contactEmailLabel: string;
  contactPhoneLabel: string;
  contactAddressLabel: string;
  contactEmailAction: string;
  contactMessageLabel: string;
  contactMessagePlaceholder: string;
  contactFormNote: string;
  contactEmailValue: string;
  contactPhoneValue: string;
  contactAddressValue: string;
  footerTrust: string;
  footerNav: string;
  footerRights: string;
};

export const translations: Record<Locale, Dictionary> = {
  en: {
    siteTitle: "Bharath Nagar Shivalayam | Temple Construction Support",
    siteDescription:
      "Support the construction of two community temples in India through a simple, transparent donation.",
    navBrand: "Bharath Nagar Shivalayam",
    skipToContent: "Skip to main content",
    navLabel: "Primary",
    navAbout: "About",
    navWhy: "Why donate",
    navDonate: "Donate",
    navGallery: "Gallery",
    navContact: "Contact",
    navDonateCta: "Donate now",
    navLanguageLabel: "Language",
    langEnglish: "EN",
    langTelugu: "తెలుగు",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    heroEyebrow: "A humble seva for two sacred spaces",
    heroTitle: "Help build two temples that will serve generations",
    heroSubtitle: "One donation flow. Clear intent. Calm, careful stewardship.",
    heroMessage:
      "Your offering supports stone, craft, daily worship, and community gathering—so devotion has a steady home in two villages we serve with love.",
    heroPrimaryCta: "Donate now",
    heroSecondaryCta: "Learn about the project",
    heroImageAlt:
      "Adiyogi Shiva statue at twilight with golden pavilion lights below",
    aboutTitle: "Two temples, one heartfelt purpose",
    aboutLead:
      "We are raising resources together for two temple sites—each rooted in local tradition, each meant to be a refuge for prayer, learning, and seva.",
    aboutTemple1Title: "Shivalayam",
    aboutTemple1Body:
      "Planned as the village’s primary shrine for daily arati, festivals, and annadanam. The design favors simple stone courts, shaded mandapams, and quiet corners for personal prayer.",
    aboutTemple2Title: "Pochamma Temple",
    aboutTemple2Body:
      "Focused on youth and families: weekly pravachanam, cultural classes, and a small library. The goal is a warm hall where elders teach and children learn with respect.",
    whyTitle: "Why your donation matters",
    whyLead:
      "Temple construction is slow, careful work—materials, skilled artisans, safety, and blessings move together. Your support keeps the work dignified and uninterrupted.",
    whyPoint1Title: "Direct impact on sacred infrastructure",
    whyPoint1Body:
      "Funds help foundations, roofing, sanctum finishes, drainage, and basic utilities—so the temples remain safe and serene for decades.",
    whyPoint2Title: "Community rhythm",
    whyPoint2Body:
      "A finished temple anchors weekly gatherings, pilgrim hospitality, and service during difficult times—especially for elders and children.",
    whyPoint3Title: "No donor tracking in this phase",
    whyPoint3Body:
      "This MVP does not collect donor profiles. If you need a receipt, please email us after payment with your transaction reference.",
    whyTransparencyTitle: "Transparency, plainly stated",
    whyTransparencyBody:
      "We publish periodic updates (photos and short notes) as milestones are completed. For questions, reach out—human answers, not automated scripts.",
    donateTitle: "Make your offering",
    donateLead:
      "Choose a suggested amount as a gentle guide, then continue to our secure Razorpay page. You can change the amount on the payment screen.",
    donatePresetsLegend: "Suggested amounts (optional)",
    donatePresetHint: "Selecting an amount is optional and does not process payment by itself.",
    donateExternalCta: "Continue to secure payment",
    donateTrustLine: "You will leave this site to complete payment on Razorpay.",
    donatePresetNote: "UI only — adjust the final amount on Razorpay.",
    galleryTitle: "Sacred glimpses",
    galleryLead:
      "Moments of devotion, temple beauty, and the spirit behind Bharath Nagar Shivalayam.",
    galleryImageAlt1:
      "Illustration of Lord Shiva seated in meditation with trishula and soft blue light",
    galleryImageAlt2:
      "Brightly painted South Indian temple mandapa at dusk with ornate roof sculptures",
    galleryImageAlt3:
      "Goddess Annapurna adorned with garlands, holding a ladle of rice and a bowl",
    galleryImageAlt4:
      "Ornately decorated Devi idol with lime and flower garlands in the sanctum",
    galleryImageAlt5:
      "Adiyogi Shiva statue at twilight with a warmly lit pavilion at the base",
    galleryImageAlt6:
      "Large seated Shiva statue with trishula before a dramatic rock façade",
    contactTitle: "Contact the seva team",
    contactLead:
      "Write to us for receipts, volunteer days, or clarifications. We respond as quickly as we can.",
    contactEmailLabel: "Email",
    contactPhoneLabel: "Phone",
    contactAddressLabel: "Address",
    contactEmailAction: "Send email",
    contactMessageLabel: "Message",
    contactMessagePlaceholder:
      "Write a short note (not sent yet—this MVP has no backend).",
    contactFormNote:
      "Fields are read-only for now; use your email app with the button above.",
    contactEmailValue: "bharathnagarshivalayam.org",
    contactPhoneValue: "+91 8688331892",
    contactAddressValue:
      "Bharath Nagar, LB Nagar\n Telangana — 500074",
    footerTrust: "Built with care. Updated with honesty.",
    footerNav: "On this page",
    footerRights: "All rights reserved.",
  },
  te: {
    siteTitle: "భారత్ నగర్ శివాలయం | ఆలయ నిర్మాణానికి మీ చేయూత",
    siteDescription:
      "రెండు సామూహిక ఆలయాల నిర్మాణానికి మీ విరాళం—సరళమైన మార్గం, మనసుకు నచ్చే పారదర్శకత.",
    navBrand: "భారత్ నగర్ శివాలయం",
    skipToContent: "ప్రధాన భాగానికి వెళ్లండి",
    navLabel: "ముఖ్యమైన నావిగేషన్",
    navAbout: "పరిచయం",
    navWhy: "దానం ఎందుకు?",
    navDonate: "విరాళం",
    navGallery: "చిత్రమాలిక",
    navContact: "సంప్రదింపులు",
    navDonateCta: "ఇప్పుడే విరాళం ఇవ్వండి",
    navLanguageLabel: "భాష",
    langEnglish: "EN",
    langTelugu: "తెలుగు",
    openMenu: "మెనూ తెరవండి",
    closeMenu: "మెనూ మూసివేయండి",
    heroEyebrow: "రెండు పవిత్ర స్థలాలకు మా నమ్ర సేవ",
    heroTitle:
      "తరతరాల పాటు నిలిచే రెండు ఆలయాల నిర్మాణానికి మీ చేయూత అవసరం",
    heroSubtitle:
      "ఒకే చెల్లింపు మార్గం. స్పష్టమైన ఉద్దేశం. జాగ్రత్తగా, భద్రతగా నిర్వహణ.",
    heroMessage:
      "మీ విరాళం రాతి శిల్పం, శిల్పుల కష్టం, నిత్య పూజాక్రమాలు, గ్రామ సముదాయ సమావేశాలకు తోడ్పడుతుంది—మనం సేవిస్తున్న రెండు ప్రాంతాల్లో భక్తికి శాశ్వత ఆశ్రయం ఏర్పడేందుకు.",
    heroPrimaryCta: "విరాళం ఇవ్వండి",
    heroSecondaryCta: "ఆలయాల గురించి తెలుసుకోండి",
    heroImageAlt:
      "సాయంకాలపు నీలి ఆకాశంలో అదియోగి శివ విగ్రహం; కింద వెలుగుతున్న మండపం",
    aboutTitle: "రెండు ఆలయాలు — ఒకే భక్తి, ఒకే లక్ష్యం",
    aboutLead:
      "స్థానిక ఆచారాలకు, సంప్రదాయానికి కట్టుబడి ఉన్న రెండు ఆలయ ప్రాంగణాల కోసం కలిసి వనరులు సమకూరుస్తున్నాం. ప్రార్థనకు, ధర్మబోధనకు, సేవకు ఇవి శాశ్వత ఆశ్రయాలుగా నిలవాలన్నదే మా కోరిక.",
    aboutTemple1Title: "శివాలయం",
    aboutTemple1Body:
      "నిత్య ఆరతి, పండుగలు, అన్నదానం వంటి కార్యక్రమాలకు గ్రామానికి ప్రధాన ఆధ్యాత్మిక కేంద్రంగా ఈ శివాలయం రూపొందుతోంది. రాతి ప్రాంగణాలు, నీడనిచ్చే మండపాలు, వ్యక్తిగత ధ్యానానికి ప్రశాంత మూలలు—ఇవి ప్రణాళికలోని ముఖ్యాంశాలు.",
    aboutTemple2Title: "శ్రీ పోచమ్మ తల్లి ఆలయం",
    aboutTemple2Body:
      "యువత, కుటుంబాల కోసం ప్రత్యేక దృష్టి: వారంవారం ప్రవచనాలు, సాంస్కృతిక తరగతులు, చిన్న గ్రంథాలయం. పెద్దల బోధన, పిల్లల గౌరవభావం—ఈ వాతావరణంలో పెరిగే ఒక వెచ్చని సభామండపం ఇది.",
    whyTitle: "మీ విరాళం ఎందుకు అమూల్యం?",
    whyLead:
      "ఆలయ నిర్మాణం నెమ్మదిగా, జాగ్రత్తగా సాగాల్సిన పని. రాళ్లు, శిల్పుల నైపుణ్యం, భద్రత, దైవానుగ్రహం—వన్నీ కలిసి ముందుకు సాగాలి. మీ మద్దతు ఈ పనికి గౌరవం, నిరంతరతను ఇస్తుంది.",
    whyPoint1Title: "పవిత్ర నిర్మాణానికి నేరుగా తోడ్పాటు",
    whyPoint1Body:
      "మీ విరాళాలు పునాదులు, పైకప్పు, గర్భాలయ అలంకరణ, డ్రైనేజీ, విద్యుత్తు వంటి మౌలిక అంశాలకు ఉపయోగపడతాయి—దశాబ్దాల తరబడి ఆలయాలు సురక్షితంగా, ప్రశాంతంగా నిలవడానికి.",
    whyPoint2Title: "గ్రామ జీవనానికి ఒక నడుము",
    whyPoint2Body:
      "పూర్తయిన ఆలయం వారపు కార్యక్రమాలకు, యాత్రికుల అతిథ్యానికి, కష్టకాలంలో అండగా నిలుస్తుంది—ముఖ్యంగా వృద్ధులకు, చిన్నారులకు.",
    whyPoint3Title: "ఈ దశలో దాతల వివరాల నమోదు లేదు",
    whyPoint3Body:
      "ప్రస్తుతం మేము దాతల వ్యక్తిగత వివరాలను నమోదు చేయము. రసీదు కావాలంటే చెల్లింపు తర్వాత లావాదేవీ సంఖ్యతో మాకు ఇమెయిల్ చేయండి.",
    whyTransparencyTitle: "పారదర్శకత — స్పష్టంగా చెప్పడం",
    whyTransparencyBody:
      "ప్రతి ముఖ్యమైన మలుపులో ఫోటోలు, చిన్న గమనికలతో మీకు తెలియజేస్తాము. సందేహాలుంటే సంప్రదించండి—యంత్ర స్పందన కాదు, మనుషుల స్పందన.",
    donateTitle: "మీ అంగీకారం",
    donateLead:
      "సూచిత మొత్తాన్ని సూచనగా ఎంచుకోండి, తర్వాత సురక్షిత Razorpay పేజీకి వెళ్లండి. చెల్లింపు తెరపై మొత్తాన్ని మార్చుకోవచ్చు.",
    donatePresetsLegend: "సూచిత మొత్తాలు (ఐచ్ఛికం)",
    donatePresetHint:
      "మొత్తం ఎంచుకోవడం ఐచ్ఛికం; అదే చెల్లింపును ప్రారంభించదు.",
    donateExternalCta: "సురక్షిత చెల్లింపుకు కొనసాగించండి",
    donateTrustLine: "Razorpayలో చెల్లింపు పూర్తి చేయడానికి ఈ సైటు నుండి బయటకు వెళ్తారు.",
    donatePresetNote: "ఇది UI మాత్రమే—చివరి మొత్తాన్ని Razorpayలో సరిచేయండి.",
    galleryTitle: "పవిత్ర దృశ్యాలు",
    galleryLead:
      "భారత్ నగర్ శివాలయం వెనుక ఉన్న భక్తి, ఆలయ అందం, ఆధ్యాత్మికతకు చిహ్నాలు.",
    galleryImageAlt1:
      "నీలిమి వెలుగులో ధ్యానంలో కూరున్న శివుడు, త్రిశూలంతో చిత్రణ",
    galleryImageAlt2:
      "సాయంకాలంలో అలంకారమైన దక్షిణ భారతీయ ఆలయ మండపం, రంగురంగుల కప్పు శిల్పాలు",
    galleryImageAlt3:
      "అన్నపూర్ణ దేవి విగ్రహం—పూల మాలలు, అన్నం గరిటె మరియు గిన్నె",
    galleryImageAlt4:
      "గర్భగుడిలో నిమ్మకాయ, పూల మాలలతో అలంకరించిన దేవి విగ్రహం",
    galleryImageAlt5:
      "సాయంకాలంలో అదియోగి శివ విగ్రహం, కింద వెలుగుతున్న మండపం",
    galleryImageAlt6:
      "రాతి నేపథ్యంలో త్రిశూలంతో కూరున్న పెద్ద శివ విగ్రహం",
    contactTitle: "సేవా బృందాన్ని అడగండి",
    contactLead:
      "రసీదులు, స్వయంసేవా రోజులు, సందేహాల కోసం రాయండి. మేము వీలైనంత త్వరగా స్పందిస్తాం.",
    contactEmailLabel: "ఇమెయిల్",
    contactPhoneLabel: "ఫోన్ నంబరు",
    contactAddressLabel: "చిరునామా",
    contactEmailAction: "ఇమెయిల్ పంపండి",
    contactMessageLabel: "మీ సందేశం",
    contactMessagePlaceholder:
      "చిన్న సందేశం వ్రాయండి (ఇంకా పంపబడదు—ఈ పేజీకి సేవర్ జోడింపు లేదు).",
    contactFormNote:
      "ఇక్కడి పొలాలు ఇంకా పనిచేయవు; పైనున్న బటన్ ద్వారా మీ ఇమెయిల్ ద్వారా మాకు రాయండి.",
    contactEmailValue: "bharathnagarshivalayam.org",
    contactPhoneValue: "+91 8688331892",
    contactAddressValue:
      "సముదాయ సేవా కార్యాలయం\nPlaceholder వీధి, Sample Town\nఆంధ్రప్రదేశ్ / తెలంగాణ, భారతదేశం — 000000",
    footerTrust: "జాగ్రత్తగా నిర్మిస్తాం. నిజాయితీగా నవీకరిస్తాం.",
    footerNav: "ఈ పేజీలోని లింకులు",
    footerRights: "అన్ని హక్కులూ యథావత్తు.",
  },
};
