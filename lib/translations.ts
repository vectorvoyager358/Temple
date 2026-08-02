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
  eventLabel: string;
  eventAnnouncement: string;
  heroEyebrow: string;
  heroTitle: string;
  heroMessage: string;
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
  donateEyebrow: string;
  donateTitle: string;
  donateLead: string;
  donateUpiTitle: string;
  donateUpiHint: string;
  donateBankTitle: string;
  donateBankHint: string;
  donateAccountName: string;
  donateBankName: string;
  donateAccountNumber: string;
  donateIfsc: string;
  donateComingSoon: string;
  donateCopy: string;
  donateCopied: string;
  galleryTitle: string;
  galleryCarouselLabel: string;
  galleryPrevious: string;
  galleryNext: string;
  galleryGoToImage: string;
  galleryImageAlt1: string;
  galleryImageAlt2: string;
  galleryImageAlt3: string;
  galleryImageAlt4: string;
  galleryImageAlt5: string;
  contactTitle: string;
  contactLead: string;
  contactEmailLabel: string;
  contactPhoneLabel: string;
  contactAddressesLabel: string;
  contactPochammaAddressLabel: string;
  contactShivalayamAddressLabel: string;
  contactMapLabel: string;
  contactOpenMap: string;
  contactEmailValue: string;
  contactPhoneValue: string;
  contactPochammaAddressValue: string;
  contactShivalayamAddressValue: string;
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
    eventLabel: "Upcoming event",
    eventAnnouncement:
      "Pochamma Temple • August 15: Vigraha Prathistha • August 16: Bonalu celebrations",
    heroEyebrow: "Building two community temples",
    heroTitle: "Help build Bharath Nagar’s temples",
    heroMessage: "Your donation supports Shivalayam and Pochamma Temple construction.",
    heroImageAlt:
      "Adiyogi Shiva statue at twilight with golden pavilion lights below",
    aboutTitle: "Two temples, one purpose",
    aboutLead: "Sacred spaces for worship, festivals, and community.",
    aboutTemple1Title: "Shivalayam",
    aboutTemple1Body: "A home for daily worship, festivals, and annadanam.",
    aboutTemple2Title: "Pochamma Temple",
    aboutTemple2Body: "A welcoming place for families, traditions, and gatherings.",
    whyTitle: "Your support builds",
    whyLead: "Every donation helps move construction forward.",
    whyPoint1Title: "Construction",
    whyPoint1Body: "Supports foundations, roofing, finishes, and utilities.",
    whyPoint2Title: "Community",
    whyPoint2Body: "Creates lasting spaces for worship and gatherings.",
    whyPoint3Title: "Receipts",
    whyPoint3Body: "Email your transaction reference if you need a receipt.",
    whyTransparencyTitle: "Project updates",
    whyTransparencyBody: "We share photos and milestone updates.",
    donateEyebrow: "Donation details",
    donateTitle: "Make your offering",
    donateLead: "Donate with PhonePe or Google Pay. Bank details are coming soon.",
    donateUpiTitle: "Pay with a UPI app",
    donateUpiHint: "Use this mobile number in either app.",
    donateBankTitle: "Bank transfer",
    donateBankHint: "Details will be published soon.",
    donateAccountName: "Account holder",
    donateBankName: "Bank name",
    donateAccountNumber: "Account number",
    donateIfsc: "IFSC code",
    donateComingSoon: "Coming soon",
    donateCopy: "Copy number for",
    donateCopied: "Number copied",
    galleryTitle: "Sacred glimpses",
    galleryCarouselLabel: "Sacred glimpses image carousel",
    galleryPrevious: "Previous image",
    galleryNext: "Next image",
    galleryGoToImage: "Go to image",
    galleryImageAlt1:
      "Arch",
    galleryImageAlt2:
      "Ammavaru",
    galleryImageAlt3: "Temple progress",
    galleryImageAlt4: "Temple progress",
    galleryImageAlt5: "Old temple",
    contactTitle: "Contact the seva team",
    contactLead: "For receipts or questions, contact us directly.",
    contactEmailLabel: "Email",
    contactPhoneLabel: "Phone",
    contactAddressesLabel: "Temple addresses",
    contactPochammaAddressLabel: "Pochamma Temple",
    contactShivalayamAddressLabel: "Shivalayam",
    contactMapLabel: "Map",
    contactOpenMap: "Open in Google Maps",
    contactEmailValue: "bharathnagarshivalayam.org",
    contactPhoneValue: "+91 8688331892",
    contactPochammaAddressValue:
      "Road No. 1, Bharath Nagar, LB Nagar\nHyderabad, Telangana — 500074",
    contactShivalayamAddressValue:
      "Road No. 5, Bharath Nagar, LB Nagar\nHyderabad, Telangana — 500074",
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
    eventLabel: "రాబోయే వేడుకలు",
    eventAnnouncement:
      "పోచమ్మ ఆలయం • ఆగస్టు 15: విగ్రహ ప్రతిష్ఠ • ఆగస్టు 16: బోనాల వేడుకలు",
    heroEyebrow: "రెండు సామూహిక ఆలయాల నిర్మాణం",
    heroTitle: "భారత్ నగర్ ఆలయాల నిర్మాణానికి తోడ్పడండి",
    heroMessage: "మీ విరాళం శివాలయం, పోచమ్మ ఆలయ నిర్మాణానికి సహాయపడుతుంది.",
    heroImageAlt:
      "సాయంకాలపు నీలి ఆకాశంలో అదియోగి శివ విగ్రహం; కింద వెలుగుతున్న మండపం",
    aboutTitle: "రెండు ఆలయాలు — ఒకే లక్ష్యం",
    aboutLead: "పూజలు, పండుగలు, సమాజ సేవకు పవిత్ర స్థలాలు.",
    aboutTemple1Title: "శివాలయం",
    aboutTemple1Body: "నిత్య పూజలు, పండుగలు, అన్నదానానికి ఒక పవిత్ర స్థలం.",
    aboutTemple2Title: "శ్రీ పోచమ్మ తల్లి ఆలయం",
    aboutTemple2Body: "కుటుంబాలు, సంప్రదాయాలు, సమావేశాలకు ఆహ్వానించే స్థలం.",
    whyTitle: "మీ సహాయం నిర్మిస్తుంది",
    whyLead: "ప్రతి విరాళం నిర్మాణాన్ని ముందుకు తీసుకెళ్తుంది.",
    whyPoint1Title: "నిర్మాణం",
    whyPoint1Body: "పునాదులు, పైకప్పు, అలంకరణ, మౌలిక సదుపాయాలకు సహాయం.",
    whyPoint2Title: "సమాజం",
    whyPoint2Body: "పూజలు, సమావేశాలకు శాశ్వత స్థలాలను నిర్మిస్తుంది.",
    whyPoint3Title: "రసీదులు",
    whyPoint3Body: "రసీదు కోసం లావాదేవీ సంఖ్యను ఇమెయిల్ చేయండి.",
    whyTransparencyTitle: "నిర్మాణ సమాచారం",
    whyTransparencyBody: "ఫోటోలు, ముఖ్యమైన పురోగతి వివరాలను పంచుకుంటాము.",
    donateEyebrow: "విరాళం వివరాలు",
    donateTitle: "మీ విరాళం సమర్పించండి",
    donateLead: "PhonePe లేదా Google Pay ద్వారా విరాళం ఇవ్వండి. బ్యాంక్ వివరాలు త్వరలో.",
    donateUpiTitle: "UPI యాప్‌తో చెల్లించండి",
    donateUpiHint: "ఈ నంబరును ఏ యాప్‌లోనైనా ఉపయోగించండి.",
    donateBankTitle: "బ్యాంక్ బదిలీ",
    donateBankHint: "వివరాలు త్వరలో ప్రచురిస్తాము.",
    donateAccountName: "ఖాతాదారుని పేరు",
    donateBankName: "బ్యాంక్ పేరు",
    donateAccountNumber: "ఖాతా నంబరు",
    donateIfsc: "IFSC కోడ్",
    donateComingSoon: "త్వరలో",
    donateCopy: "నంబరును కాపీ చేయండి:",
    donateCopied: "నంబరు కాపీ అయింది",
    galleryTitle: "పవిత్ర దృశ్యాలు",
    galleryCarouselLabel: "పవిత్ర దృశ్యాల చిత్రమాలిక",
    galleryPrevious: "మునుపటి చిత్రం",
    galleryNext: "తదుపరి చిత్రం",
    galleryGoToImage: "ఈ చిత్రానికి వెళ్లండి",
    galleryImageAlt1:
      "కమాన్",
    galleryImageAlt2:
      "అమ్మవరు",
    galleryImageAlt3:
      "ఆలయ నిర్మాణం 01",
    galleryImageAlt4:
      "ఆలయ నిర్మాణం 02",
    galleryImageAlt5:
      "పురాతన ఆలయం",
    contactTitle: "సేవా బృందాన్ని అడగండి",
    contactLead: "రసీదులు లేదా ప్రశ్నల కోసం నేరుగా సంప్రదించండి.",
    contactEmailLabel: "ఇమెయిల్",
    contactPhoneLabel: "ఫోన్ నంబరు",
    contactAddressesLabel: "ఆలయాల చిరునామాలు",
    contactPochammaAddressLabel: "పోచమ్మ ఆలయం",
    contactShivalayamAddressLabel: "శివాలయం",
    contactMapLabel: "మ్యాప్",
    contactOpenMap: "Google Mapsలో తెరవండి",
    contactEmailValue: "bharathnagarshivalayam.org",
    contactPhoneValue: "+91 8688331892",
    contactPochammaAddressValue:
      "రోడ్ నం. 1, భారత్ నగర్, ఎల్‌బీ నగర్\nహైదరాబాద్, తెలంగాణ — 500074",
    contactShivalayamAddressValue:
      "రోడ్ నం. 5, భారత్ నగర్, ఎల్‌బీ నగర్\nహైదరాబాద్, తెలంగాణ — 500074",
    footerNav: "ఈ పేజీలోని లింకులు",
    footerRights: "అన్ని హక్కులూ యథావత్తు.",
  },
};
