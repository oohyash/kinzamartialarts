// ============================================================================
// KINZA MARTIAL ARTS — WEBSITE SETTINGS & TEXT (THE ONE FILE TO EDIT)
// ============================================================================
// How to edit this file safely:
// 1. Edit ONLY the text between quotes ("...").
// 2. Keep all commas (,) and brackets ({ } [ ]) in place.
// 3. Every text block has 3 languages:
//      en = English | hi = Hindi (हिंदी) | mr = Marathi (मराठी)
// 4. The order of items in lists (programs, reviews, gallery photos/videos)
//    is the exact order shown on the website.
// 5. To hide any gallery item without deleting it, add:  hidden: true
// 6. After editing, run:  node tools/check-config.mjs  to check for mistakes.
// ============================================================================

window.KINZA = {
  // --------------------------------------------------------------------------
  // 1. SITE & LANGUAGE SETTINGS
  // --------------------------------------------------------------------------
  defaultLanguage: "en",
  languages: [
    { code: "en", label: "EN" },
    { code: "hi", label: "हिं" },
    { code: "mr", label: "मरा" }
  ],
  site: {
    name: "Kinza Martial Arts",
    url: "https://kinzamartialarts.in"
  },

  // --------------------------------------------------------------------------
  // 2. CONTACT, SOCIAL, MAPS & UPI PAYMENT
  // --------------------------------------------------------------------------
  contact: {
    coachName: "Sensei Mohin Bagwan",
    phone: "9657254749",
    whatsapp: "919657254749", // Country code + number, no '+' sign
    email: "kinzamartialarts0101@gmail.com",
    instagramUrl: "https://www.instagram.com/k_fitness4749?utm_source=qr&cnvx=MmswYzBqaHl5bW92",
    instagramHandle: "@k_fitness4749",
    address: {
      en: "Talegaon, Pune, Maharashtra",
      hi: "तलेगांव, पुणे, महाराष्ट्र",
      mr: "तळेगाव, पुणे, महाराष्ट्र"
    },
    // Paste your Google Maps embed link (src="...") inside quotes below when ready:
    mapEmbedUrl: "",
    // Paste your Google Maps share/directions link below when ready:
    mapDirectionsUrl: "",
    // Paste your Google Review link below when ready (if empty, opens Google search):
    googleReviewUrl: ""
  },

  payment: {
    upiId: "9657254749@ptyes",
    payeeName: "Kinza Martial Arts",
    qrImage: "assets/img/brand/upi-qr.webp"
  },

  freeTrialDays: 2,

  // "en" = WhatsApp admission message in English | "auto" = selected language
  formMessageLanguage: "en",

  whatsappMessages: {
    general: "Hi Kinza Martial Arts! I want to know more about your classes.",
    trial: "Hi Kinza Martial Arts! I want to book my 2-Day FREE Trial class.",
    fee: "Hi Kinza Martial Arts! I want to know about {plan} fees and admission.",
    program: "Hi Kinza Martial Arts! I want to join {program} classes.",
    report: "Hi Sensei! Please share my child's progress report."
  },

  // --------------------------------------------------------------------------
  // 3. MAIN WEBSITE IMAGES
  // --------------------------------------------------------------------------
  images: {
    logo: "assets/img/brand/logo.webp",
    heroDesktop: "assets/img/home/hero-1600.webp",
    heroDesktopSmall: "assets/img/home/hero-1000.webp",
    heroMobile: "assets/img/home/hero-m.webp",
    coach: "assets/img/home/coach.webp",
    duoGirl: "assets/img/home/duo-girl.webp",
    duoBoy: "assets/img/home/duo-boy.webp",
    instaQr: "assets/img/brand/insta-qr.webp"
  },

  // --------------------------------------------------------------------------
  // 4. ALL PAGE TEXT & TRANSLATIONS (EN / HI / MR)
  // --------------------------------------------------------------------------
  text: {
    meta: {
      homeTitle: {
        en: "Kinza Martial Arts | Karate, Kickboxing, Boxing & MMA",
        hi: "Kinza Martial Arts | कराटे, किकबॉक्सिंग, बॉक्सिंग और MMA",
        mr: "Kinza Martial Arts | कराटे, किकबॉक्सिंग, बॉक्सिंग आणि MMA"
      },
      homeDesc: {
        en: "Train with Sensei Mohin Bagwan in Talegaon, Pune. Karate, Kickboxing, Boxing, MMA & Self-Defence for kids and adults. Book your 2-day free trial.",
        hi: "तलेगांव, पुणे में सेंसेई मोहीन बागवान के साथ कराटे, किकबॉक्सिंग, बॉक्सिंग, MMA और सेल्फ-डिफेन्स सीखें। 2 दिन का फ्री ट्रायल बुक करें।",
        mr: "तळेगाव, पुणे येथे सेन्सेई मोहीन बागवान यांच्यासोबत कराटे, किकबॉक्सिंग, बॉक्सिंग, MMA आणि स्वसंरक्षण शिका. 2 दिवसांचा मोफत ट्रायल बुक करा."
      },
      galleryTitle: {
        en: "Gallery — Photos & Videos | Kinza Martial Arts",
        hi: "गैलरी — फोटो और वीडियो | Kinza Martial Arts",
        mr: "गॅलरी — फोटो आणि व्हिडिओ | Kinza Martial Arts"
      },
      admissionTitle: {
        en: "Online Admission Form | Kinza Martial Arts",
        hi: "ऑनलाइन प्रवेश फॉर्म | Kinza Martial Arts",
        mr: "ऑनलाइन प्रवेश अर्ज | Kinza Martial Arts"
      },
      notFoundTitle: {
        en: "Page Not Found | Kinza Martial Arts",
        hi: "पेज नहीं मिला | Kinza Martial Arts",
        mr: "पेज सापडले नाही | Kinza Martial Arts"
      }
    },

    announcement: {
      en: "2-Day FREE Trial — Book Now →",
      hi: "2 दिन का मुफ्त ट्रायल — अभी बुक करें →",
      mr: "2 दिवसांचा मोफत ट्रायल — आत्ताच बुक करा →"
    },

    nav: {
      about: { en: "About", hi: "परिचय", mr: "माहिती" },
      classes: { en: "Classes", hi: "क्लासेस", mr: "क्लासेस" },
      batches: { en: "Batches", hi: "बैच", mr: "बॅचेस" },
      fees: { en: "Fees", hi: "फीस", mr: "फी" },
      gallery: { en: "Gallery", hi: "गैलरी", mr: "गॅलरी" },
      contact: { en: "Contact", hi: "संपर्क", mr: "संपर्क" },
      admission: { en: "Admission", hi: "प्रवेश", mr: "प्रवेश" },
      home: { en: "Home", hi: "होम", mr: "मुख्यपृष्ठ" },
      menuOpen: { en: "Open menu", hi: "मेनू खोलें", mr: "मेनू उघडा" },
      menuClose: { en: "Close menu", hi: "मेनू बंद करें", mr: "मेनू बंद करा" }
    },

    hero: {
      title: {
        en: "KINZA MARTIAL ARTS",
        hi: "KINZA MARTIAL ARTS",
        mr: "KINZA MARTIAL ARTS"
      },
      tagline: {
        en: "Discipline • Respect • Self-Defence",
        hi: "अनुशासन • सम्मान • आत्मरक्षा",
        mr: "शिस्त • आदर • स्वसंरक्षण"
      },
      sub: {
        en: "Classes for kids and adults with Sensei Mohin Bagwan.",
        hi: "सेंसेई मोहीन बागवान के साथ बच्चों और बड़ों के लिए क्लासेस।",
        mr: "सेन्सेई मोहीन बागवान यांच्यासोबत मुले आणि मोठ्यांसाठी क्लासेस."
      },
      ctaTrial: {
        en: "Book 2-Day FREE Trial",
        hi: "2 दिन का फ्री ट्रायल बुक करें",
        mr: "2 दिवसांचा मोफत ट्रायल बुक करा"
      },
      ctaWa: {
        en: "WhatsApp Us",
        hi: "WhatsApp करें",
        mr: "WhatsApp करा"
      },
      chips: [
        { en: "5 Martial Arts", hi: "5 मार्शल आर्ट्स", mr: "5 मार्शल आर्ट्स" },
        { en: "Kids & Adults", hi: "बच्चे और बड़े", mr: "मुले आणि मोठे" },
        { en: "4 Batches Daily", hi: "रोज़ 4 बैच", mr: "दररोज 4 बॅचेस" },
        { en: "2-Day Free Trial", hi: "2 दिन फ्री ट्रायल", mr: "2 दिवस मोफत ट्रायल" }
      ]
    },

    marquee: [
      { en: "DISCIPLINE", hi: "अनुशासन", mr: "शिस्त" },
      { en: "RESPECT", hi: "सम्मान", mr: "आदर" },
      { en: "SELF-DEFENCE", hi: "आत्मरक्षा", mr: "स्वसंरक्षण" },
      { en: "CONFIDENCE", hi: "आत्मविश्वास", mr: "आत्मविश्वास" },
      { en: "FITNESS", hi: "फिटनेस", mr: "फिटनेस" },
      { en: "FOCUS", hi: "एकाग्रता", mr: "एकाग्रता" }
    ],

    classes: {
      eyebrow: { en: "TRAINING PROGRAMS", hi: "प्रशिक्षण कार्यक्रम", mr: "प्रशिक्षण विभाग" },
      title: { en: "What You Will Learn", hi: "आप क्या सीखेंगे", mr: "तुम्ही काय शिकाल" },
      forLabel: { en: "Best for:", hi: "किसके लिए:", mr: "कोणासाठी:" },
      btnWa: { en: "Enquire on WhatsApp", hi: "WhatsApp पर पूछें", mr: "WhatsApp वर विचारा" },
      btnTrial: { en: "Book Free Trial", hi: "फ्री ट्रायल बुक करें", mr: "मोफत ट्रायल बुक करा" }
    },

    duo: {
      eyebrow: { en: "EQUAL TRAINING", hi: "सबके लिए प्रशिक्षण", mr: "सर्वांसाठी प्रशिक्षण" },
      title: { en: "Martial Arts is for Everyone", hi: "मार्शल आर्ट्स सबके लिए है", mr: "मार्शल आर्ट्स सर्वांसाठी आहे" },
      sub: {
        en: "Both girls and boys build strength, confidence, and safety skills.",
        hi: "लड़कियां और लड़के दोनों ताकत, आत्मविश्वास और आत्मरक्षा सीखते हैं।",
        mr: "मुली आणि मुले दोघेही ताकद, आत्मविश्वास आणि स्वसंरक्षण शिकतात."
      },
      girlLabel: { en: "Strong Girls", hi: "मज़बूत लड़कियां", mr: "सक्षम मुली" },
      boyLabel: { en: "Strong Boys", hi: "मज़बूत लड़के", mr: "सक्षम मुले" },
      hint: { en: "Drag the circle", hi: "सर्कल को घुमाएं", mr: "सर्कल फिरवा" },
      sliderAria: { en: "Compare girls and boys training", hi: "लड़कियों और लड़कों की ट्रेनिंग देखें", mr: "मुली आणि मुलांचे प्रशिक्षण पहा" }
    },

    about: {
      eyebrow: { en: "HEAD COACH", hi: "मुख्य कोच", mr: "मुख्य प्रशिक्षक" },
      title: { en: "Meet Sensei Mohin Bagwan", hi: "सेंसेई मोहीन बागवान से मिलें", mr: "सेन्सेई मोहीन बागवान यांना भेटा" },
      bio: {
        en: "Sensei Mohin Bagwan is the head coach of Kinza Martial Arts. He trains kids and adults in Karate, Kickboxing, Boxing, MMA and Self-Defence. His focus: discipline, respect, fitness and confidence — in a safe and friendly way.",
        hi: "सेंसेई मोहीन बागवान Kinza Martial Arts के मुख्य कोच हैं। वे बच्चों और बड़ों को कराटे, किकबॉक्सिंग, बॉक्सिंग, MMA और सेल्फ-डिफेन्स सिखाते हैं। उनका लक्ष्य सुरक्षित और दोस्ताना माहौल में अनुशासन, सम्मान, फिटनेस और आत्मविश्वास बढ़ाना है।",
        mr: "सेन्सेई मोहीन बागवान हे Kinza Martial Arts चे मुख्य प्रशिक्षक आहेत. ते मुले आणि मोठ्यांना कराटे, किकबॉक्सिंग, बॉक्सिंग, MMA आणि स्वसंरक्षण शिकवतात. सुरक्षित आणि मैत्रीपूर्ण वातावरणात शिस्त, आदर, फिटनेस आणि आत्मविश्वास घडवणे हे त्यांचे ध्येय आहे."
      },
      highlights: [
        { en: "Kids & adult coach", hi: "बच्चों और बड़ों के कोच", mr: "मुले व मोठ्यांचे प्रशिक्षक" },
        { en: "Safe, friendly training", hi: "सुरक्षित, दोस्ताना ट्रेनिंग", mr: "सुरक्षित, मैत्रीपूर्ण प्रशिक्षण" },
        { en: "Focus on discipline", hi: "अनुशासन पर पूरा ध्यान", mr: "शिस्तीवर विशेष भर" }
      ],
      btnCall: { en: "Call Coach", hi: "कोच को कॉल करें", mr: "सरांना कॉल करा" },
      btnWa: { en: "Message on WhatsApp", hi: "WhatsApp पर मैसेज करें", mr: "WhatsApp वर मेसेज करा" }
    },

    batches: {
      eyebrow: { en: "DAILY SCHEDULE", hi: "दैनिक समय-सारणी", mr: "दैनिक वेळापत्रक" },
      title: { en: "Class Batches", hi: "क्लास बैच", mr: "क्लास बॅचेस" },
      sub: {
        en: "Choose a morning or evening batch that fits your routine.",
        hi: "अपनी सुविधा अनुसार सुबह या शाम का बैच चुनें।",
        mr: "तुमच्या वेळेनुसार सकाळची किंवा संध्याकाळची बॅच निवडा."
      },
      morning: { en: "Morning", hi: "सुबह", mr: "सकाळ" },
      evening: { en: "Evening", hi: "शाम", mr: "संध्याकाळ" },
      liveNow: { en: "Live now", hi: "अभी चल रहा है", mr: "सध्या सुरू आहे" },
      today: { en: "Today", hi: "आज", mr: "आज" },
      joinBtn: { en: "Join this batch", hi: "इस बैच में जुड़ें", mr: "या बॅचमध्ये या" }
    },

    fees: {
      eyebrow: { en: "SIMPLE PRICING", hi: "सरल शुल्क", mr: "सोपी फी रचना" },
      title: { en: "Fee Structure", hi: "फीस विवरण", mr: "फी माहिती" },
      enquireBtn: { en: "Enquire on WhatsApp", hi: "WhatsApp पर पूछें", mr: "WhatsApp वर विचारा" },
      payBtn: { en: "Pay Fees (UPI)", hi: "फीस भरें (UPI)", mr: "फी भरा (UPI)" },
      popular: { en: "Most Popular", hi: "लोकप्रिय", mr: "लोकप्रिय" }
    },

    trialBanner: {
      badge: { en: "NO FEES • NO PRESSURE", hi: "बिना फीस • बिना दबाव", mr: "कोणतीही फी नाही" },
      title: {
        en: "Try 2 Days FREE Before You Join",
        hi: "जुड़ने से पहले 2 दिन मुफ्त आज़माएं",
        mr: "प्रवेशापूर्वी 2 दिवस मोफत अनुभव घ्या"
      },
      sub: {
        en: "Come to the dojo, meet Sensei, and see how your child enjoys the class.",
        hi: "क्लास में आएं, सेंसेई से मिलें और देखें कि आपको ट्रेनिंग कैसी लगती है।",
        mr: "क्लासला या, सेन्सेईंना भेटा आणि प्रशिक्षण कसे आहे ते प्रत्यक्ष अनुभवा."
      },
      btn: { en: "Book Free Trial", hi: "फ्री ट्रायल बुक करें", mr: "मोफत ट्रायल बुक करा" }
    },

    belts: {
      eyebrow: { en: "BELT GRADING", hi: "बेल्ट ग्रेडिंग", mr: "बेल्ट ग्रेडिंग" },
      title: { en: "Your Journey to Black Belt", hi: "ब्लैक बेल्ट तक का सफर", mr: "ब्लॅक बेल्टपर्यंतचा प्रवास" },
      sub: {
        en: "Tap any belt to see what students learn at each level.",
        hi: "हर स्तर पर क्या सिखाया जाता है देखने के लिए किसी भी बेल्ट पर टैप करें।",
        mr: "प्रत्येक टप्प्यावर काय शिकवले जाते हे पाहण्यासाठी बेल्टवर टॅप करा."
      },
      timeLabel: { en: "Typical time:", hi: "अनुमानित समय:", mr: "साधारण कालावधी:" },
      learnLabel: { en: "You learn:", hi: "आप सीखते हैं:", mr: "तुम्ही शिकता:" },
      examNote: {
        en: "Belt exam every 3–4 months with official certificate.",
        hi: "हर 3–4 महीने में बेल्ट परीक्षा और प्रमाणपत्र।",
        mr: "दर 3–4 महिन्यांनी बेल्ट परीक्षा आणि प्रमाणपत्र."
      }
    },

    journey: {
      eyebrow: { en: "OUR JOURNEY", hi: "हमारी उपलब्धियां", mr: "आमची वाटचाल" },
      title: { en: "Growth, Medals & Reports", hi: "प्रगति, पदक और रिपोर्ट", mr: "प्रगती, पदके आणि अहवाल" },
      tabAchievements: { en: "Achievements", hi: "उपलब्धियां", mr: "यश आणि बक्षिसे" },
      tabTournaments: { en: "Tournaments", hi: "टूर्नामेंट", mr: "स्पर्धा" },
      tabReport: { en: "Progress Report", hi: "प्रोग्रेस रिपोर्ट", mr: "प्रगती अहवाल" },
      seeAllTournaments: { en: "See all tournament photos & videos ↗", hi: "सभी टूर्नामेंट फोटो और वीडियो देखें ↗", mr: "सर्व स्पर्धा फोटो व व्हिडिओ पहा ↗" },
      reportSub: {
        en: "Every student gets a regular progress report so parents can track growth.",
        hi: "हर छात्र को नियमित प्रोग्रेस रिपोर्ट मिलती है ताकि माता-पिता प्रगति देख सकें।",
        mr: "प्रत्येक विद्यार्थ्याला नियमित प्रगती अहवाल दिला जातो जेणेकरून पालक प्रगती पाहू शकतील."
      },
      attendanceLabel: { en: "Attendance", hi: "उपस्थिति", mr: "उपस्थिती" },
      coachNoteLabel: { en: "Coach's Note", hi: "कोच की टिप्पणी", mr: "प्रशिक्षकांचा अभिप्राय" },
      reportBtn: { en: "Ask for my child's report", hi: "बच्चे की रिपोर्ट मांगें", mr: "मुलाचा अहवाल मागा" }
    },

    galleryTeaser: {
      eyebrow: { en: "PHOTOS & VIDEOS", hi: "फोटो और वीडियो", mr: "फोटो आणि व्हिडिओ" },
      title: { en: "Inside Kinza Dojo", hi: "Kinza Dojo की झलक", mr: "Kinza Dojo मधील क्षण" },
      sub: {
        en: "Trophies, cage fights, training clips, kids' fun days, and dojo photos — all organized in a separate gallery tab.",
        hi: "ट्रॉफी, केज फाइट्स, ट्रेनिंग क्लिप्स, बच्चों के फन डेज़ और डोजो की तस्वीरें अलग गैलरी टैब में देखें।",
        mr: "ट्रॉफी, स्पर्धा सामने, सराव व्हिडिओ, मुलांचे मजेदार दिवस आणि क्लासचे फोटो स्वतंत्र गॅलरी टॅबमध्ये पहा."
      },
      btn: { en: "Open Full Gallery ↗", hi: "पूरी गैलरी खोलें ↗", mr: "संपूर्ण गॅलरी उघडा ↗" }
    },

    reviews: {
      eyebrow: { en: "PARENTS & STUDENTS", hi: "माता-पिता और छात्र", mr: "पालक आणि विद्यार्थी" },
      title: { en: "What Families Say", hi: "अभिभावक क्या कहते हैं", mr: "पालक काय म्हणतात" },
      googleBtn: { en: "Rate us on Google", hi: "Google पर रेटिंग दें", mr: "Google वर रिव्ह्यू द्या" },
      prevAria: { en: "Previous review", hi: "पिछली समीक्षा", mr: "मागील अभिप्राय" },
      nextAria: { en: "Next review", hi: "अगली समीक्षा", mr: "पुढील अभिप्राय" }
    },

    info: {
      eyebrow: { en: "GOOD TO KNOW", hi: "जरूरी जानकारी", mr: "महत्त्वाची माहिती" },
      title: { en: "Questions & Rules", hi: "सवाल और नियम", mr: "प्रश्न आणि नियम" },
      tabFaq: { en: "Parents Often Ask", hi: "अक्सर पूछे जाने वाले सवाल", mr: "पालक विचारतात" },
      tabRules: { en: "Rules & Regulations", hi: "नियम और शर्तें", mr: "नियम आणि अटी" }
    },

    insta: {
      eyebrow: { en: "INSTAGRAM", hi: "इंस्टाग्राम", mr: "इंस्टाग्राम" },
      title: { en: "Watch Daily Training Clips", hi: "रोज़ की ट्रेनिंग वीडियो देखें", mr: "दररोजचे सराव व्हिडिओ पहा" },
      sub: {
        en: "Follow us for practice reels, belt exam moments, and fitness updates.",
        hi: "प्रैक्टिस रील्स, बेल्ट एग्जाम और फिटनेस अपडेट के लिए फॉलो करें।",
        mr: "सराव रील्स, बेल्ट परीक्षा आणि फिटनेस अपडेट्ससाठी फॉलो करा."
      },
      btn: { en: "Follow us on Instagram", hi: "Instagram पर फॉलो करें", mr: "Instagram वर फॉलो करा" },
      qrHint: { en: "Scan to open Instagram", hi: "स्कैन करके खोलें", mr: "स्कॅन करून उघडा" }
    },

    contactSec: {
      eyebrow: { en: "VISIT US", hi: "हमसे मिलें", mr: "भेट द्या" },
      title: { en: "Contact & Location", hi: "संपर्क और पता", mr: "संपर्क आणि पत्ता" },
      callLabel: { en: "Call", hi: "कॉल करें", mr: "कॉल करा" },
      waLabel: { en: "WhatsApp", hi: "WhatsApp", mr: "WhatsApp" },
      emailLabel: { en: "Email", hi: "ईमेल", mr: "ईमेल" },
      addressLabel: { en: "Address", hi: "पता", mr: "पत्ता" },
      mapSoonTitle: { en: "Google Maps Location", hi: "Google मैप्स लोकेशन", mr: "Google मॅप्स लोकेशन" },
      mapSoonText: {
        en: "Map link coming soon. Message us on WhatsApp for exact directions.",
        hi: "मैप लिंक जल्द जोड़ा जाएगा। सही पते के लिए WhatsApp पर मैसेज करें।",
        mr: "मॅप लिंक लवकरच जोडली जाईल. अचूक पत्त्यासाठी WhatsApp वर मेसेज करा."
      },
      directionsBtn: { en: "Get Directions", hi: "रास्ता देखें", mr: "दिशा पहा" },
      admissionCta: { en: "Fill Online Admission Form →", hi: "ऑनलाइन प्रवेश फॉर्म भरें →", mr: "ऑनलाइन प्रवेश अर्ज भरा →" }
    },

    footer: {
      tagline: {
        en: "Building confidence, discipline, and self-defence in Talegaon, Pune.",
        hi: "तलेगांव, पुणे में आत्मविश्वास, अनुशासन और आत्मरक्षा का प्रशिक्षण।",
        mr: "तळेगाव, पुणे येथे आत्मविश्वास, शिस्त आणि स्वसंरक्षणाचे प्रशिक्षण."
      },
      linksTitle: { en: "Quick Links", hi: "त्वरित लिंक", mr: "महत्त्वाच्या लिंक्स" },
      contactTitle: { en: "Reach Us", hi: "संपर्क", mr: "संपर्क" },
      rights: { en: "All rights reserved.", hi: "सर्वाधिकार सुरक्षित।", mr: "सर्व हक्क राखीव." }
    },

    mobileBar: {
      call: { en: "Call", hi: "कॉल", mr: "कॉल" },
      trial: { en: "Free Trial", hi: "फ्री ट्रायल", mr: "मोफत ट्रायल" },
      whatsapp: { en: "WhatsApp", hi: "WhatsApp", mr: "WhatsApp" }
    },

    trialModal: {
      title: { en: "Book Your 2-Day FREE Trial", hi: "2 दिन का मुफ्त ट्रायल बुक करें", mr: "2 दिवसांचा मोफत ट्रायल बुक करा" },
      sub: {
        en: "Fill in basic details. This opens WhatsApp so Sensei can confirm your slot.",
        hi: "नीचे जानकारी भरें। यह WhatsApp खोलेगा ताकि सेंसेई आपका समय तय कर सकें।",
        mr: "खालील माहिती भरा. यामुळे WhatsApp उघडेल आणि सेन्सेई तुमची वेळ पक्की करतील."
      },
      nameLabel: { en: "Student Name *", hi: "छात्र का नाम *", mr: "विद्यार्थ्याचे नाव *" },
      namePh: { en: "Enter full name", hi: "पूरा नाम लिखें", mr: "पूर्ण नाव लिहा" },
      ageLabel: { en: "Age *", hi: "उम्र *", mr: "वय *" },
      agePh: { en: "e.g. 10", hi: "जैसे 10", mr: "उदा. 10" },
      phoneLabel: { en: "Mobile Number *", hi: "मोबाइल नंबर *", mr: "मोबाईल नंबर *" },
      phonePh: { en: "10-digit mobile number", hi: "10 अंकों का नंबर", mr: "10 अंकी मोबाईल नंबर" },
      programLabel: { en: "Program", hi: "क्लास चुनें", mr: "कोर्स निवडा" },
      batchLabel: { en: "Preferred Batch", hi: "पसंदीदा बैच", mr: "आवडती बॅच" },
      submit: { en: "Send on WhatsApp", hi: "WhatsApp पर भेजें", mr: "WhatsApp वर पाठवा" }
    },

    payModal: {
      title: { en: "Pay Fees via UPI", hi: "UPI से फीस भरें", mr: "UPI द्वारे फी भरा" },
      sub: {
        en: "Select a plan, scan the QR or tap Pay with UPI App.",
        hi: "प्लान चुनें, QR स्कैन करें या UPI ऐप से भुगतान करें।",
        mr: "प्लॅन निवडा, QR स्कॅन करा किंवा UPI अ‍ॅपने पैसे भरा."
      },
      planKids: { en: "Kids — ₹1,000", hi: "बच्चे — ₹1,000", mr: "मुले — ₹1,000" },
      planAdults: { en: "Adults — ₹2,000", hi: "बड़े — ₹2,000", mr: "मोठे — ₹2,000" },
      planOther: { en: "Other Amount", hi: "अन्य राशि", mr: "इतर रक्कम" },
      upiLabel: { en: "UPI ID", hi: "UPI आईडी", mr: "UPI आयडी" },
      copyBtn: { en: "Copy", hi: "कॉपी", mr: "कॉपी करा" },
      copied: { en: "UPI ID copied!", hi: "UPI आईडी कॉपी हो गई!", mr: "UPI आयडी कॉपी झाला!" },
      payAppBtn: { en: "Pay with UPI App", hi: "UPI ऐप से भुगतान करें", mr: "UPI अ‍ॅपने फी भरा" },
      desktopNote: {
        en: "Scan this QR code with Paytm, PhonePe, Google Pay, or BHIM.",
        hi: "Paytm, PhonePe, Google Pay या BHIM से यह QR कोड स्कैन करें।",
        mr: "Paytm, PhonePe, Google Pay किंवा BHIM ने हा QR कोड स्कॅन करा."
      }
    },

    galleryPage: {
      title: { en: "Kinza Gallery", hi: "Kinza गैलरी", mr: "Kinza गॅलरी" },
      sub: {
        en: "Real photos and training videos from our classes, tournaments, trophy wins, and fun events.",
        hi: "हमारी क्लासेस, टूर्नामेंट, ट्रॉफी जीत और फन इवेंट्स के असली फोटो और वीडियो।",
        mr: "आमच्या क्लासेस, स्पर्धा, ट्रॉफी विजेतेपद आणि मजेदार उपक्रमांचे खरे फोटो आणि व्हिडिओ."
      },
      videoTag: { en: "Video", hi: "वीडियो", mr: "व्हिडिओ" },
      backHome: { en: "← Back to Home", hi: "← होम पर जाएं", mr: "← मुख्यपृष्ठावर जा" },
      empty: { en: "No items in this category yet.", hi: "इस श्रेणी में अभी कुछ नहीं है।", mr: "या विभागात सध्या काही नाही." }
    },

    admissionPage: {
      title: { en: "Online Admission Form", hi: "ऑनलाइन प्रवेश फॉर्म", mr: "ऑनलाइन प्रवेश अर्ज" },
      sub: {
        en: "Complete the 3 simple steps below. Clicking submit sends your form directly to Sensei on WhatsApp.",
        hi: "नीचे दिए गए 3 आसान चरण भरें। सबमिट करने पर फॉर्म सीधे सेंसेई को WhatsApp पर जाएगा।",
        mr: "खालील 3 सोप्या पायऱ्या भरा. सबमिट केल्यावर अर्ज थेट सेन्सेईंना WhatsApp वर जाईल."
      },
      steps: [
        { en: "1. Student", hi: "1. छात्र", mr: "1. विद्यार्थी" },
        { en: "2. Contact", hi: "2. संपर्क", mr: "2. संपर्क" },
        { en: "3. Health & Rules", hi: "3. स्वास्थ्य व नियम", mr: "3. आरोग्य व नियम" }
      ],
      nextBtn: { en: "Next Step →", hi: "अगला चरण →", mr: "पुढची पायरी →" },
      prevBtn: { en: "← Back", hi: "← पीछे", mr: "← मागे" },
      submitBtn: { en: "Submit via WhatsApp", hi: "WhatsApp पर भेजें", mr: "WhatsApp वर पाठवा" },
      sendAgain: { en: "Send Again / Edit", hi: "फिर से भेजें / बदलें", mr: "पुन्हा पाठवा / बदला" },
      successTitle: { en: "Form Ready on WhatsApp!", hi: "फॉर्म WhatsApp पर तैयार है!", mr: "अर्ज WhatsApp वर तयार आहे!" },
      successText: {
        en: "Please press Send inside WhatsApp to complete your admission request.",
        hi: "प्रवेश प्रक्रिया पूरी करने के लिए कृपया WhatsApp में Send बटन दबाएं।",
        mr: "प्रवेश प्रक्रिया पूर्ण करण्यासाठी कृपया WhatsApp मधील Send बटण दाबा."
      },
      fullName: { en: "Student Full Name *", hi: "छात्र का पूरा नाम *", mr: "विद्यार्थ्याचे पूर्ण नाव *" },
      fullNamePh: { en: "First, Middle & Last Name", hi: "पूरा नाम लिखें", mr: "पूर्ण नाव लिहा" },
      gender: { en: "Gender *", hi: "लिंग *", mr: "लिंग *" },
      dob: { en: "Date of Birth *", hi: "जन्म तिथि *", mr: "जन्मतारीख *" },
      ageAuto: { en: "Age:", hi: "उम्र:", mr: "वय:" },
      years: { en: "years", hi: "साल", mr: "वर्षे" },
      bloodGroup: { en: "Blood Group", hi: "ब्लड ग्रुप", mr: "रक्तगट" },
      schoolWork: { en: "School / College / Work", hi: "स्कूल / कॉलेज / काम", mr: "शाळा / कॉलेज / काम" },
      schoolWorkPh: { en: "Optional", hi: "वैकल्पिक", mr: "ऐच्छिक" },
      programsLabel: { en: "Select Martial Arts (choose 1 or more) *", hi: "मार्शल आर्ट्स चुनें (1 या अधिक) *", mr: "मार्शल आर्ट्स निवडा (1 किंवा अधिक) *" },
      batchLabel: { en: "Preferred Batch *", hi: "पसंदीदा बैच *", mr: "आवडती बॅच *" },
      selectOpt: { en: "Select...", hi: "चुनें...", mr: "निवडा..." },
      experience: { en: "Prior Martial Arts Experience", hi: "क्या पहले मार्शल आर्ट्स सीखा है?", mr: "पूर्वी मार्शल आर्ट्स शिकला आहात का?" },
      prevBelt: { en: "Previous Belt (if any)", hi: "पिछला बेल्ट (यदि कोई हो)", mr: "मागील बेल्ट (असल्यास)" },
      prevBeltPh: { en: "e.g. Yellow Belt / None", hi: "जैसे येलो बेल्ट / कोई नहीं", mr: "उदा. येलो बेल्ट / नाही" },
      guardianName: { en: "Parent / Guardian Name *", hi: "माता-पिता / अभिभावक का नाम *", mr: "पालकांचे नाव *" },
      guardianHint: { en: "(Required for students under 18. Adults can write their own name.)", hi: "(18 वर्ष से कम उम्र के लिए आवश्यक। बड़े अपना नाम लिख सकते हैं।)", mr: "(18 वर्षांखालील विद्यार्थ्यांसाठी आवश्यक. मोठे स्वतःचे नाव लिहू शकतात.)" },
      mobile: { en: "Mobile Number *", hi: "मोबाइल नंबर *", mr: "मोबाईल नंबर *" },
      waNumber: { en: "WhatsApp Number *", hi: "WhatsApp नंबर *", mr: "WhatsApp नंबर *" },
      sameAsMobile: { en: "Same as mobile number", hi: "मोबाइल नंबर जैसा ही", mr: "मोबाईल नंबर सारखाच" },
      email: { en: "Email Address (optional)", hi: "ईमेल (वैकल्पिक)", mr: "ईमेल (ऐच्छिक)" },
      address: { en: "Home Address *", hi: "घर का पता *", mr: "घरचा पत्ता *" },
      addressPh: { en: "Flat/House no, Area, City", hi: "मकान नंबर, इलाका, शहर", mr: "घर क्र., परिसर, शहर" },
      emgName: { en: "Emergency Contact Name *", hi: "आपातकालीन संपर्क का नाम *", mr: "आपत्कालीन संपर्काचे नाव *" },
      emgPhone: { en: "Emergency Contact Number *", hi: "आपातकालीन मोबाइल नंबर *", mr: "आपत्कालीन मोबाईल नंबर *" },
      medQuestion: { en: "Does the student have any medical condition or injury? *", hi: "क्या छात्र को कोई स्वास्थ्य समस्या या चोट है? *", mr: "विद्यार्थ्याला काही आरोग्य समस्या किंवा दुखापत आहे का? *" },
      no: { en: "No", hi: "नहीं", mr: "नाही" },
      yes: { en: "Yes", hi: "हाँ", mr: "होय" },
      medDetails: { en: "Please describe the medical condition *", hi: "कृपया स्वास्थ्य समस्या बताएं *", mr: "कृपया आरोग्य समस्येची माहिती लिहा *" },
      medNocNote: {
        en: "Note: Students with medical conditions must attach a doctor's NOC before starting.",
        hi: "नोट: स्वास्थ्य समस्या होने पर डॉक्टर का NOC लाना आवश्यक है।",
        mr: "टीप: आरोग्य समस्या असल्यास डॉक्टरांचे NOC प्रमाणपत्र आणणे आवश्यक आहे."
      },
      heardFrom: { en: "How did you hear about us?", hi: "हमारे बारे में कैसे पता चला?", mr: "आमच्याबद्दल माहिती कशी मिळाली?" },
      startDate: { en: "Preferred Start Date", hi: "क्लास शुरू करने की पसंदीदा तारीख", mr: "सुरू करण्याची आवडती तारीख" },
      viewRules: { en: "Read Rules & Regulations (10 points)", hi: "नियम और शर्तें पढ़ें (10 बिंदु)", mr: "नियम आणि अटी वाचा (10 मुद्दे)" }
    },

    errors: {
      required: { en: "Please fill in this field.", hi: "कृपया यह जानकारी भरें।", mr: "कृपया ही माहिती भरा." },
      phone: { en: "Enter a valid 10-digit Indian mobile number.", hi: "सही 10 अंकों का मोबाइल नंबर लिखें।", mr: "योग्य 10 अंकी मोबाईल नंबर लिहा." },
      email: { en: "Enter a valid email address.", hi: "सही ईमेल पता लिखें।", mr: "योग्य ईमेल पत्ता लिहा." },
      age: { en: "Enter an age between 4 and 80.", hi: "4 से 80 के बीच उम्र लिखें।", mr: "4 ते 80 मधील वय लिहा." },
      program: { en: "Select at least one martial art.", hi: "कम से कम एक मार्शल आर्ट चुनें।", mr: "किमान एक मार्शल आर्ट निवडा." },
      rules: { en: "Please accept the rules & regulations.", hi: "कृपया नियम और शर्तें स्वीकार करें।", mr: "कृपया नियम आणि अटी मान्य करा." }
    },

    notFound: {
      heading: { en: "404 — Page Not Found", hi: "404 — पेज नहीं मिला", mr: "404 — पेज सापडले नाही" },
      text: {
        en: "The page you are looking for does not exist or has moved.",
        hi: "आप जो पेज ढूंढ रहे हैं वह उपलब्ध नहीं है।",
        mr: "तुम्ही शोधत असलेले पेज उपलब्ध नाही."
      },
      btn: { en: "Go to Home Page", hi: "होम पेज पर जाएं", mr: "मुख्यपृष्ठावर जा" }
    }
  },

  // --------------------------------------------------------------------------
  // 5. TRAINING PROGRAMS (5 MARTIAL ARTS)
  // --------------------------------------------------------------------------
  programs: [
    {
      id: "karate",
      name: { en: "Karate", hi: "कराटे", mr: "कराटे" },
      image: "assets/img/programs/karate.webp",
      short: {
        en: "Strong basics, kata, kicks and discipline.",
        hi: "मज़बूत बुनियाद, काता, किक्स और अनुशासन।",
        mr: "भक्कम पाया, काता, किक्स आणि शिस्त."
      },
      forWho: { en: "Kids & Adults", hi: "बच्चे और बड़े", mr: "मुले आणि मोठे" }
    },
    {
      id: "kickboxing",
      name: { en: "Kickboxing", hi: "किकबॉक्सिंग", mr: "किकबॉक्सिंग" },
      image: "assets/img/programs/kickboxing.webp",
      short: {
        en: "Punches and kicks. Great for fitness and power.",
        hi: "पंच और किक्स। फिटनेस और ताकत के लिए बेहतरीन।",
        mr: "पंचेस आणि किक्स. फिटनेस आणि ताकदीसाठी उत्तम."
      },
      forWho: { en: "Kids & Adults", hi: "बच्चे और बड़े", mr: "मुले आणि मोठे" }
    },
    {
      id: "boxing",
      name: { en: "Boxing", hi: "बॉक्सिंग", mr: "बॉक्सिंग" },
      image: "assets/img/programs/boxing.webp",
      short: {
        en: "Fast hands, footwork and stamina.",
        hi: "तेज़ हाथ, फुटवर्क और स्टैमिना।",
        mr: "वेगवान हात, फुटवर्क आणि स्टॅमिना."
      },
      forWho: { en: "Kids & Adults", hi: "बच्चे और बड़े", mr: "मुले आणि मोठे" }
    },
    {
      id: "mma",
      name: { en: "MMA (Mixed Martial Arts)", hi: "MMA (मिक्स्ड मार्शल आर्ट्स)", mr: "MMA (मिक्स्ड मार्शल आर्ट्स)" },
      image: "assets/img/programs/mma.webp",
      short: {
        en: "Striking and grappling. Complete fighting skills.",
        hi: "स्ट्राइकिंग और ग्रैपलिंग। संपूर्ण फाइटिंग कौशल।",
        mr: "स्ट्रायकिंग आणि ग्रॅपलिंग. संपूर्ण लढाईचे कौशल्य."
      },
      forWho: { en: "Teens & Adults", hi: "किशोर और बड़े", mr: "किशोर आणि मोठे" }
    },
    {
      id: "selfdefence",
      name: { en: "Self-Defence", hi: "सेल्फ-डिफेन्स (आत्मरक्षा)", mr: "स्वसंरक्षण (सेल्फ-डिफेन्स)" },
      image: "assets/img/programs/selfdefence.webp",
      short: {
        en: "Simple moves to stay safe. Great for girls and women.",
        hi: "सुरक्षित रहने के आसान तरीके। लड़कियों और महिलाओं के लिए खास।",
        mr: "सुरक्षित राहण्यासाठी सोपी तंत्रे. मुली आणि महिलांसाठी उत्तम."
      },
      forWho: { en: "Everyone", hi: "सभी के लिए", mr: "सर्वांसाठी" }
    }
  ],

  // --------------------------------------------------------------------------
  // 6. CLASS BATCHES & FEE STRUCTURE
  // --------------------------------------------------------------------------
  batches: {
    days: [1, 2, 3, 4, 5, 6],
    daysLabel: {
      en: "Monday to Saturday",
      hi: "सोमवार से शनिवार",
      mr: "सोमवार ते शनिवार"
    },
    groups: [
      {
        id: "kids",
        name: { en: "Kids Batches", hi: "बच्चों के बैच", mr: "मुलांच्या बॅचेस" },
        slots: [
          { name: { en: "Batch 1", hi: "बैच 1", mr: "बॅच 1" }, start: "17:30", end: "18:30", period: "evening" },
          { name: { en: "Batch 2", hi: "बैच 2", mr: "बॅच 2" }, start: "19:00", end: "20:00", period: "evening" }
        ]
      },
      {
        id: "adults",
        name: { en: "Adults Batches", hi: "बड़ों के बैच", mr: "मोठ्यांच्या बॅचेस" },
        slots: [
          { name: { en: "Morning Batch", hi: "सुबह का बैच", mr: "सकाळची बॅच" }, start: "07:30", end: "08:30", period: "morning" },
          { name: { en: "Evening Batch", hi: "शाम का बैच", mr: "संध्याकाळची बॅच" }, start: "20:00", end: "21:00", period: "evening" }
        ]
      }
    ]
  },

  fees: {
    plans: [
      {
        id: "kids",
        name: { en: "Kids Batch", hi: "बच्चों का बैच", mr: "मुलांची बॅच" },
        amount: 1000,
        per: { en: "/ month", hi: "/ माह", mr: "/ महिना" },
        featured: false,
        points: [
          { en: "Evening batches (5:30 PM & 7:00 PM)", hi: "शाम के बैच (5:30 और 7:00 बजे)", mr: "संध्याकाळच्या बॅचेस (5:30 आणि 7:00)" },
          { en: "Karate, Kickboxing & Self-Defence", hi: "कराटे, किकबॉक्सिंग और आत्मरक्षा", mr: "कराटे, किकबॉक्सिंग व स्वसंरक्षण" },
          { en: "Belt grading & progress reports", hi: "बेल्ट ग्रेडिंग और प्रोग्रेस रिपोर्ट", mr: "बेल्ट ग्रेडिंग व प्रगती अहवाल" }
        ]
      },
      {
        id: "adults",
        name: { en: "Adults Batch", hi: "बड़ों का बैच", mr: "मोठ्यांची बॅच" },
        amount: 2000,
        per: { en: "/ month", hi: "/ माह", mr: "/ महिना" },
        featured: true,
        points: [
          { en: "Morning (7:30 AM) & Evening (8:00 PM)", hi: "सुबह (7:30) और शाम (8:00) बैच", mr: "सकाळ (7:30) आणि रात्री (8:00) बॅच" },
          { en: "Kickboxing, Boxing, MMA & Fitness", hi: "किकबॉक्सिंग, बॉक्सिंग, MMA और फिटनेस", mr: "किकबॉक्सिंग, बॉक्सिंग, MMA व फिटनेस" },
          { en: "Strength, stamina & self-defence", hi: "ताकत, स्टैमिना और आत्मरक्षा", mr: "ताकद, स्टॅमिना आणि स्वसंरक्षण" }
        ]
      }
    ],
    note: {
      en: "Fees may change. Please confirm on WhatsApp before joining.",
      hi: "फीस में बदलाव हो सकता है। जुड़ने से पहले कृपया WhatsApp पर पुष्टि करें।",
      mr: "फीमध्ये बदल होऊ शकतो. प्रवेशापूर्वी कृपया WhatsApp वर खात्री करा."
    }
  },

  // --------------------------------------------------------------------------
  // 7. BELTS, ACHIEVEMENTS & PROGRESS REPORT
  // --------------------------------------------------------------------------
  belts: [
    {
      color: "#f4f4f5",
      name: { en: "White Belt", hi: "सफेद बेल्ट", mr: "पांढरा बेल्ट" },
      time: { en: "Start (Day 1)", hi: "शुरुआत (पहला दिन)", mr: "सुरुवात (पहिला दिवस)" },
      learn: { en: "Basic stance, straight punch, simple blocks, dojo respect.", hi: "बेसिक स्टांस, सीधा पंच, ब्लॉक और अनुशासन।", mr: "बेसिक स्टान्स, सरळ पंच, ब्लॉक आणि शिस्त." }
    },
    {
      color: "#facc15",
      name: { en: "Yellow Belt", hi: "पीला बेल्ट", mr: "पिवळा बेल्ट" },
      time: { en: "3 Months", hi: "3 महीने", mr: "3 महिने" },
      learn: { en: "Basic front & roundhouse kicks, footwork, first kata.", hi: "बेसिक किक्स, फुटवर्क और पहला काता।", mr: "बेसिक किक्स, फुटवर्क आणि पहिला काता." }
    },
    {
      color: "#fb923c",
      name: { en: "Orange Belt", hi: "नारंगी बेल्ट", mr: "नारिंगी बेल्ट" },
      time: { en: "6 Months", hi: "6 महीने", mr: "6 महिने" },
      learn: { en: "Punch-kick combinations, body balance, faster blocks.", hi: "पंच-किक कॉम्बिनेशन, संतुलन और तेज़ ब्लॉक।", mr: "पंच-किक कॉम्बिनेशन, समतोल आणि वेगवान ब्लॉक." }
    },
    {
      color: "#22c55e",
      name: { en: "Green Belt", hi: "हरा बेल्ट", mr: "हिरवा बेल्ट" },
      time: { en: "9 Months", hi: "9 महीने", mr: "9 महिने" },
      learn: { en: "Speed, control, side kicks, defensive movement.", hi: "स्पीड, कंट्रोल, साइड किक और बचाव के तरीके।", mr: "वेग, नियंत्रण, साईड किक आणि बचावाची तंत्रे." }
    },
    {
      color: "#3b82f6",
      name: { en: "Blue Belt", hi: "नीला बेल्ट", mr: "निळा बेल्ट" },
      time: { en: "12 Months", hi: "12 महीने", mr: "12 महिने" },
      learn: { en: "Sparring basics, counter-attacks, ring awareness.", hi: "स्पारिंग बेसिक्स, काउंटर अटैक और रिंग समझ।", mr: "स्पारिंग बेसिक्स, प्रतिहल्ला आणि रिंगमधील भान." }
    },
    {
      color: "#a855f7",
      name: { en: "Purple Belt", hi: "बैंगनी बेल्ट", mr: "जांभळा बेल्ट" },
      time: { en: "18 Months", hi: "18 महीने", mr: "18 महिने" },
      learn: { en: "Advanced kata, spinning kicks, sharp reflexes.", hi: "एडवांस काता, स्पिनिंग किक्स और तेज़ रिफ्लेक्स।", mr: "अ‍ॅडव्हान्स्ड काता, स्पिनिंग किक्स आणि चपळता." }
    },
    {
      color: "#92400e",
      name: { en: "Brown Belt", hi: "भूरा बेल्ट", mr: "तपकिरी बेल्ट" },
      time: { en: "2 Years", hi: "2 साल", mr: "2 वर्षे" },
      learn: { en: "Strong technique, tournament sparring, helping juniors.", hi: "मज़बूत तकनीक, टूर्नामेंट स्पारिंग और जूनियर्स की मदद।", mr: "पक्के तंत्र, स्पर्धात्मक स्पारिंग आणि ज्युनिअर्सना मार्गदर्शन." }
    },
    {
      color: "#141416",
      isBlack: true,
      name: { en: "Black Belt", hi: "ब्लैक बेल्ट", mr: "ब्लॅक बेल्ट" },
      time: { en: "3+ Years", hi: "3+ साल", mr: "3+ वर्षे" },
      learn: { en: "Mastery begins. Leadership, discipline, and complete martial spirit.", hi: "सच्ची निपुणता की शुरुआत। नेतृत्व, अनुशासन और आत्मविश्वास।", mr: "खऱ्या कौशल्याची सुरुवात. नेतृत्व, शिस्त आणि आत्मविश्वास." }
    }
  ],

  achievements: {
    stats: [
      { value: 100, suffix: "+", label: { en: "Happy Students", hi: "खुश छात्र", mr: "आनंदी विद्यार्थी" } },
      { value: 50, suffix: "+", label: { en: "Belts Awarded", hi: "बेल्ट प्रदान", mr: "बेल्ट प्रदान" } },
      { value: 10, suffix: "+", label: { en: "Medals Won", hi: "जीते हुए पदक", mr: "जिंकलेली पदके" } },
      { value: 5, suffix: "", label: { en: "Martial Arts", hi: "मार्शल आर्ट्स", mr: "मार्शल आर्ट्स" } }
    ],
    cards: [
      {
        image: "media/photos/web/awards-championship-trophy-trio-sm.webp",
        title: { en: "Championship Trophies & Medals", hi: "चैंपियनशिप ट्रॉफी और पदक", mr: "चॅम्पियनशिप ट्रॉफी आणि पदके" },
        text: {
          en: "Kinza students win trophies and medals in district and state championships.",
          hi: "Kinza के छात्र जिला और राज्य स्तरीय प्रतियोगिताओं में ट्रॉफी और पदक जीतते हैं।",
          mr: "Kinza चे विद्यार्थी जिल्हा आणि राज्यस्तरीय स्पर्धांमध्ये ट्रॉफी व पदके जिंकतात."
        }
      },
      {
        image: "media/photos/web/awards-certificates-team-sm.webp",
        title: { en: "Official Certificates & Winners", hi: "आधिकारिक प्रमाणपत्र और विजेता", mr: "अधिकृत प्रमाणपत्रे आणि विजेते" },
        text: {
          en: "Students earn signed championship certificates and belt grading awards.",
          hi: "छात्रों को आधिकारिक चैंपियनशिप प्रमाणपत्र और बेल्ट ग्रेडिंग पुरस्कार मिलते हैं।",
          mr: "विद्यार्थ्यांना अधिकृत स्पर्धा प्रमाणपत्रे आणि बेल्ट पुरस्कार मिळतात."
        }
      },
      {
        image: "media/photos/web/awards-girls-medal-ceremony-sm.webp",
        title: { en: "Winning Spirit & Confidence", hi: "जीत का जज़्बा और आत्मविश्वास", mr: "जिंकण्याची जिद्द आणि आत्मविश्वास" },
        text: {
          en: "Both boys and girls compete with courage and personal guidance from Sensei.",
          hi: "लड़के और लड़कियां सेंसेई के मार्गदर्शन में पूरे साहस से मुकाबला करते हैं।",
          mr: "मुले आणि मुली सेन्सेईंच्या मार्गदर्शनाखाली धैर्याने स्पर्धेत उतरतात."
        }
      }
    ]
  },

  progressReport: {
    studentLabel: { en: "Sample Student Report", hi: "सैंपल प्रोग्रेस रिपोर्ट", mr: "नमुना प्रगती अहवाल" },
    belt: { en: "Yellow Belt • Kids Batch", hi: "पीला बेल्ट • बच्चों का बैच", mr: "पिवळा बेल्ट • मुलांची बॅच" },
    attendance: 92,
    skills: [
      { label: { en: "Discipline", hi: "अनुशासन", mr: "शिस्त" }, value: 90 },
      { label: { en: "Fitness", hi: "फिटनेस", mr: "फिटनेस" }, value: 82 },
      { label: { en: "Technique", hi: "तकनीक", mr: "तंत्र" }, value: 76 },
      { label: { en: "Confidence", hi: "आत्मविश्वास", mr: "आत्मविश्वास" }, value: 88 },
      { label: { en: "Focus", hi: "एकाग्रता", mr: "एकाग्रता" }, value: 85 }
    ],
    coachNote: {
      en: "Great effort this month! Keep working on kick height and guard position.",
      hi: "इस महीने बहुत अच्छी मेहनत! किक की ऊंचाई और गार्ड पर थोड़ा और ध्यान दें।",
      mr: "या महिन्यात खूप छान प्रयत्न! किकची उंची आणि गार्डवर आणखी सराव करा."
    }
  },

  // --------------------------------------------------------------------------
  // 8. TESTIMONIALS, QUOTES, FAQ & RULES
  // --------------------------------------------------------------------------
  testimonials: [
    {
      name: { en: "Sneha Kulkarni", hi: "स्नेहा कुलकर्णी", mr: "स्नेहा कुलकर्णी" },
      role: { en: "Mother of Aarav (9 yrs)", hi: "आरव की माँ (9 वर्ष)", mr: "आरवची आई (9 वर्षे)" },
      rating: 5,
      text: {
        en: "My son was very shy before. After 4 months here, he talks with confidence. Sensei is strict but very caring.",
        hi: "मेरा बेटा पहले बहुत शर्मीला था। यहां 4 महीने के बाद अब वह आत्मविश्वास से बात करता है। सेंसेई सख्त हैं लेकिन बहुत ध्यान रखते हैं।",
        mr: "माझा मुलगा आधी खूप लाजाळू होता. येथे 4 महिने सराव केल्यावर तो आता आत्मविश्वासाने बोलतो. सेन्सेई शिस्तप्रिय आहेत पण खूप काळजी घेतात."
      }
    },
    {
      name: { en: "Imran Shaikh", hi: "इमरान शेख", mr: "इम्रान शेख" },
      role: { en: "Father of Zoya (11 yrs)", hi: "ज़ोया के पिता (11 वर्ष)", mr: "झोयाचे वडील (11 वर्षे)" },
      rating: 5,
      text: {
        en: "I wanted my daughter to learn self-defence. Now she feels safe and loves going to class. The coach gives attention to every child.",
        hi: "मैं चाहता था कि मेरी बेटी आत्मरक्षा सीखे। अब वह सुरक्षित महसूस करती है और खुशी से क्लास जाती है। कोच हर बच्चे पर ध्यान देते हैं।",
        mr: "माझ्या मुलीने स्वसंरक्षण शिकावे अशी माझी इच्छा होती. आता तिला सुरक्षित वाटते आणि ती आनंदाने क्लासला जाते. सर प्रत्येक मुलाकडे लक्ष देतात."
      }
    },
    {
      name: { en: "Pooja Deshmukh", hi: "पूजा देशमुख", mr: "पूजा देशमुख" },
      role: { en: "Mother of twins (7 yrs)", hi: "जुड़वा बच्चों की माँ (7 वर्ष)", mr: "जुळ्या मुलांची आई (7 वर्षे)" },
      rating: 5,
      text: {
        en: "My twins had too much energy at home. Now they are more disciplined and sleep on time! Classes are fun and safe.",
        hi: "मेरे दोनों बच्चे घर में बहुत शरारती थे। अब वे ज़्यादा अनुशासित हैं और समय पर सोते हैं! क्लासेस मज़ेदार और सुरक्षित हैं।",
        mr: "माझी जुळी मुले घरी खूप मस्ती करायची. आता ती जास्त शिस्तबद्ध झाली आहेत आणि वेळेवर झोपतात! क्लास मजेदार आणि सुरक्षित आहे."
      }
    },
    {
      name: { en: "Rahul Jadhav", hi: "राहुल जाधव", mr: "राहुल जाधव" },
      role: { en: "Adult Student — Kickboxing", hi: "एडल्ट छात्र — किकबॉक्सिंग", mr: "प्रौढ विद्यार्थी — किकबॉक्सिंग" },
      rating: 5,
      text: {
        en: "I joined the morning batch for fitness. Lost 6 kg in 3 months and my stamina is much better.",
        hi: "मैंने फिटनेस के लिए सुबह का बैच ज्वाइन किया। 3 महीने में 6 किलो वजन कम हुआ और मेरा स्टैमिना काफी बढ़ गया है।",
        mr: "मी फिटनेससाठी सकाळची बॅच जॉईन केली. 3 महिन्यांत 6 किलो वजन कमी झाले आणि माझा स्टॅमिना खूप वाढला आहे."
      }
    },
    {
      name: { en: "Meena Patil", hi: "मीना पाटिल", mr: "मीना पाटील" },
      role: { en: "Mother of Siddhi (13 yrs)", hi: "सिद्धि की माँ (13 वर्ष)", mr: "सिद्धीची आई (13 वर्षे)" },
      rating: 4,
      text: {
        en: "Good training and a clean place. Belt exams are well organised. Parking is a little tight, but the classes are worth it.",
        hi: "अच्छी ट्रेनिंग और साफ जगह। बेल्ट परीक्षाएं बहुत अच्छे से होती हैं। पार्किंग थोड़ी तंग है, लेकिन क्लासेस बहुत बढ़िया हैं।",
        mr: "उत्तम प्रशिक्षण आणि स्वच्छ जागा. बेल्ट परीक्षा व्यवस्थित होतात. पार्किंगची जागा थोडी कमी आहे, पण क्लास नक्कीच उत्तम आहे."
      }
    },
    {
      name: { en: "Akash More", hi: "आकाश मोरे", mr: "आकाश मोरे" },
      role: { en: "Father of Om (6 yrs)", hi: "ओम के पिता (6 वर्ष)", mr: "ओमचे वडील (6 वर्षे)" },
      rating: 5,
      text: {
        en: "Om now listens better and greets everyone with respect. We can see the change at home and in school.",
        hi: "ओम अब बात ध्यान से सुनता है और सबसे सम्मान से मिलता है। घर और स्कूल दोनों जगह बदलाव दिखता है।",
        mr: "ओम आता लक्ष देऊन ऐकतो आणि सर्वांशी आदराने वागतो. घर आणि शाळा दोन्ही ठिकाणी चांगला बदल दिसतो."
      }
    }
  ],

  quotes: [
    {
      text: {
        en: "Your mind is your power.",
        hi: "आपका मन ही आपकी सबसे बड़ी ताकत है।",
        mr: "तुमचे मन हीच तुमची खरी ताकद आहे."
      },
      author: { en: "Kinza Martial Arts", hi: "Kinza Martial Arts", mr: "Kinza Martial Arts" }
    },
    {
      text: {
        en: "Karate begins with respect and ends with respect.",
        hi: "कराटे सम्मान से शुरू होता है और सम्मान पर ही खत्म होता है।",
        mr: "कराटे आदराने सुरू होतो आणि आदरावरच संपतो."
      },
      author: { en: "Gichin Funakoshi", hi: "गिचिन फुनाकोशी", mr: "गिचिन फुनाकोशी" }
    }
  ],

  faq: [
    {
      q: { en: "What is the right age to start?", hi: "शुरू करने की सही उम्र क्या है?", mr: "सुरुवात करण्यासाठी योग्य वय काय आहे?" },
      a: { en: "Kids can start from 5 years old. Adults of any age can join our fitness and martial arts batches.", hi: "बच्चे 5 साल की उम्र से शुरू कर सकते हैं। बड़े किसी भी उम्र में जुड़ सकते हैं।", mr: "मुले वयाच्या 5 व्या वर्षापासून सुरुवात करू शकतात. मोठे कोणत्याही वयात येऊ शकतात." }
    },
    {
      q: { en: "What if my child has never done martial arts before?", hi: "अगर बच्चे ने पहले कभी मार्शल आर्ट्स नहीं किया हो तो?", mr: "मुलाने यापूर्वी कधीही मार्शल आर्ट्स केले नसेल तर?" },
      a: { en: "No problem at all! Most students start as complete beginners. We teach everything step by step.", hi: "कोई बात नहीं! ज़्यादातर छात्र बिल्कुल शुरुआत से सीखते हैं। हम हर कदम आराम से सिखाते हैं।", mr: "काही हरकत नाही! बहुतेक मुले अगदी सुरुवातीपासून शिकतात. आम्ही सर्व काही टप्प्याटप्प्याने शिकवतो." }
    },
    {
      q: { en: "Is training safe for kids?", hi: "क्या बच्चों के लिए ट्रेनिंग सुरक्षित है?", mr: "मुलांसाठी हे प्रशिक्षण सुरक्षित आहे का?" },
      a: { en: "Yes. Every class starts with a proper warm-up, uses safety gear, and is watched closely by Sensei.", hi: "हाँ। हर क्लास सही वार्म-अप से शुरू होती है, सेफ्टी गियर का उपयोग होता है और सेंसेई पूरी निगरानी रखते हैं।", mr: "होय. प्रत्येक क्लास योग्य वॉर्म-अप ने सुरू होते, सेफ्टी गिअर वापरले जातात आणि सेन्सेईंचे पूर्ण लक्ष असते." }
    },
    {
      q: { en: "What should we wear or bring to class?", hi: "क्लास में क्या पहनकर और क्या लेकर आना चाहिए?", mr: "क्लासला येताना काय घालून आणि काय घेऊन यावे?" },
      a: { en: "For the 2-day free trial, wear comfortable track pants and a t-shirt, and bring a water bottle. After admission, students wear the proper uniform and training gear.", hi: "2 दिन के फ्री ट्रायल के लिए आरामदायक ट्रैक पैंट, टी-शर्ट और पानी की बोतल लाएं। एडमिशन के बाद यूनिफॉर्म और गियर पहनना होता है।", mr: "2 दिवसांच्या मोफत ट्रायलसाठी आरामदायी ट्रॅक पँट, टी-शर्ट आणि पाण्याची बाटली आणा. प्रवेशानंतर युनिफॉर्म व साहित्य आवश्यक असते." }
    },
    {
      q: { en: "How does the 2-day free trial work?", hi: "2 दिन का फ्री ट्रायल कैसे बुक करें?", mr: "2 दिवसांचा मोफत ट्रायल कसा बुक करायचा?" },
      a: { en: "Click 'Book Free Trial', enter your name and mobile number, and send the message on WhatsApp. Come try 2 classes with zero fees.", hi: "'फ्री ट्रायल बुक करें' पर क्लिक करें, नाम और नंबर डालें और WhatsApp पर भेजें। बिना किसी फीस के 2 दिन क्लास आज़माएं।", mr: "'मोफत ट्रायल बुक करा' वर क्लिक करा, नाव व नंबर भरा आणि WhatsApp वर पाठवा. कोणतीही फी न देता 2 दिवस क्लास अनुभवा." }
    },
    {
      q: { en: "When do belt exams happen?", hi: "बेल्ट परीक्षाएं कब होती हैं?", mr: "बेल्ट परीक्षा कधी होतात?" },
      a: { en: "Belt grading exams are held every 3 to 4 months. Students receive a new belt and an official certificate.", hi: "बेल्ट ग्रेडिंग परीक्षा हर 3 से 4 महीने में होती है। पास होने पर नया बेल्ट और प्रमाणपत्र मिलता है।", mr: "बेल्ट परीक्षा दर 3 ते 4 महिन्यांनी होतात. उत्तीर्ण विद्यार्थ्यांना नवीन बेल्ट आणि प्रमाणपत्र मिळते." }
    },
    {
      q: { en: "How can I pay the monthly fees?", hi: "मासिक फीस कैसे जमा करें?", mr: "मासिक फी कशी भरावी?" },
      a: { en: "You can pay monthly via UPI (Paytm, PhonePe, Google Pay, BHIM) using the 'Pay Fees (UPI)' button, or pay in cash at the dojo.", hi: "आप 'फीस भरें (UPI)' बटन से Paytm, PhonePe, Google Pay द्वारा या क्लास में नकद फीस भर सकते हैं।", mr: "तुम्ही 'फी भरा (UPI)' बटणाद्वारे Paytm, PhonePe, Google Pay ने किंवा क्लासमध्ये रोख फी भरू शकता." }
    },
    {
      q: { en: "How will I know my child's progress?", hi: "मुझे अपने बच्चे की प्रगति कैसे पता चलेगी?", mr: "माझ्या मुलाची प्रगती मला कशी कळेल?" },
      a: { en: "We share regular progress reports covering discipline, fitness, technique, and attendance, and you can message Sensei anytime.", hi: "हम नियमित प्रोग्रेस रिपोर्ट देते हैं जिसमें अनुशासन, फिटनेस और उपस्थिति शामिल होती है। आप कभी भी सेंसेई से बात कर सकते हैं।", mr: "आम्ही शिस्त, फिटनेस आणि उपस्थितीचा नियमित प्रगती अहवाल देतो. तुम्ही कधीही सेन्सेईंशी बोलू शकता." }
    }
  ],

  rules: [
    {
      en: "1. Students with any health problem or medical condition must attach a doctor's NOC.",
      hi: "1. यदि छात्र को कोई बीमारी या स्वास्थ्य समस्या है, तो डॉक्टर का NOC प्रमाणपत्र जमा करना अनिवार्य है।",
      mr: "1. विद्यार्थ्याला कोणताही आजार किंवा आरोग्य समस्या असल्यास डॉक्टरांचे NOC प्रमाणपत्र देणे आवश्यक आहे."
    },
    {
      en: "2. The institute or organization is not responsible for any harm or injury during training.",
      hi: "2. ट्रेनिंग के दौरान किसी भी चोट या नुकसान के लिए संस्थान जिम्मेदार नहीं होगा।",
      mr: "2. प्रशिक्षणादरम्यान झालेल्या कोणत्याही दुखापतीस संस्था जबाबदार राहणार नाही."
    },
    {
      en: "3. Belt exams are compulsory for all students.",
      hi: "3. सभी छात्रों के लिए बेल्ट परीक्षा देना अनिवार्य है।",
      mr: "3. सर्व विद्यार्थ्यांसाठी बेल्ट परीक्षा अनिवार्य आहेत."
    },
    {
      en: "4. Every student must follow class instructions. The class has full right to cancel admission if rules are broken.",
      hi: "4. हर छात्र को क्लास के निर्देशों का पालन करना होगा। नियम तोड़ने पर एडमिशन रद्द किया जा सकता है।",
      mr: "4. प्रत्येक विद्यार्थ्याने क्लासच्या सूचनांचे पालन करणे बंधनकारक आहे. नियम मोडल्यास प्रवेश रद्द करण्याचा अधिकार क्लासकडे राहील."
    },
    {
      en: "5. Fees are not refundable at any cost after admission.",
      hi: "5. एडमिशन के बाद फीस किसी भी स्थिति में वापस नहीं की जाएगी।",
      mr: "5. प्रवेश घेतल्यानंतर फी कोणत्याही कारणास्तव परत केली जाणार नाही."
    },
    {
      en: "6. Fees of one student cannot be transferred to another student.",
      hi: "6. एक छात्र की फीस किसी दूसरे छात्र के नाम पर ट्रांसफर नहीं की जा सकती।",
      mr: "6. एका विद्यार्थ्याची फी दुसऱ्या विद्यार्थ्याकडे हस्तांतरित केली जाणार नाही."
    },
    {
      en: "7. Come in proper uniform with required gear: gloves, bandage, teeth guard, water bottle, skipping rope, napkin, and shin guard.",
      hi: "7. सही यूनिफॉर्म और उपकरण (ग्लव्स, बैंडेज, टीथ गार्ड, पानी की बोतल, स्किपिंग रोप, नैपकिन, शिन गार्ड) के साथ आएं।",
      mr: "7. योग्य युनिफॉर्म आणि साहित्यासह (ग्लोव्हज, बँडेज, टीथ गार्ड, पाण्याची बाटली, दोरी, नॅपकिन, शिन गार्ड) यावे."
    },
    {
      en: "8. All training must be done under experienced trainers only. Do not practice risky moves at home.",
      hi: "8. सभी ट्रेनिंग केवल अनुभवी कोच की देखरेख में करें। घर पर बिना निगरानी के अभ्यास न करें।",
      mr: "8. सर्व सराव फक्त अनुभवी प्रशिक्षकांच्या देखरेखीखालीच करावा. घरी धोकादायक हालचाली करू नयेत."
    },
    {
      en: "9. Please do not bring expensive items (mobile phones, cash, watches). The class is not responsible if lost.",
      hi: "9. कृपया कीमती सामान (मोबाइल, नकद, घड़ी) न लाएं। खो जाने पर क्लास जिम्मेदार नहीं होगी।",
      mr: "9. कृपया मौल्यवान वस्तू (मोबाईल, रोख रक्कम, घड्याळ) आणू नयेत. हरवल्यास क्लास जबाबदार नाही."
    },
    {
      en: "10. Girls should not wear jewellery (bangles, earrings, nose rings, anklets, etc.) while practicing.",
      hi: "10. लड़कियां अभ्यास के समय कोई भी गहने (चूड़ियां, झुमके, नथ, पायल आदि) न पहनें।",
      mr: "10. मुलींनी सरावाच्या वेळी कोणतेही दागिने (बांगड्या, कानातले, नथ, पैंजण इ.) घालू नयेत."
    }
  ],

  rulesDeclaration: {
    en: "I, the Parent / Guardian / Student, have read all the rules & regulations above and have no objection to admission.",
    hi: "मैंने ऊपर दिए गए सभी नियम और शर्तें पढ़ ली हैं और मुझे प्रवेश से कोई आपत्ति नहीं है।",
    mr: "मी वरील सर्व नियम आणि अटी वाचल्या आहेत आणि मला प्रवेशास कोणतीही हरकत नाही."
  },

  formOptions: {
    genders: [
      { value: "Male", label: { en: "Male", hi: "पुरुष / लड़का", mr: "पुरुष / मुलगा" } },
      { value: "Female", label: { en: "Female", hi: "महिला / लड़की", mr: "स्त्री / मुलगी" } },
      { value: "Other", label: { en: "Other", hi: "अन्य", mr: "इतर" } }
    ],
    bloodGroups: [
      { value: "A+", label: "A+" },
      { value: "A-", label: "A-" },
      { value: "B+", label: "B+" },
      { value: "B-", label: "B-" },
      { value: "AB+", label: "AB+" },
      { value: "AB-", label: "AB-" },
      { value: "O+", label: "O+" },
      { value: "O-", label: "O-" },
      { value: "Don't know", label: { en: "Don't know", hi: "पता नहीं", mr: "माहित नाही" } }
    ],
    experience: [
      { value: "Beginner (No experience)", label: { en: "Beginner (No experience)", hi: "नया छात्र (कोई अनुभव नहीं)", mr: "नवीन (काहीही अनुभव नाही)" } },
      { value: "Less than 1 year", label: { en: "Less than 1 year", hi: "1 साल से कम", mr: "1 वर्षापेक्षा कमी" } },
      { value: "1+ year", label: { en: "1+ year", hi: "1 साल से अधिक", mr: "1 वर्षापेक्षा जास्त" } }
    ],
    heardFrom: [
      { value: "Friends / Family", label: { en: "Friends / Family", hi: "दोस्त / परिवार", mr: "मित्र / कुटुंब" } },
      { value: "Instagram", label: { en: "Instagram", hi: "इंस्टाग्राम", mr: "इंस्टाग्राम" } },
      { value: "Google / Maps", label: { en: "Google / Maps", hi: "गूगल / मैप्स", mr: "गुगल / मॅप्स" } },
      { value: "Passed by Dojo", label: { en: "Saw the Dojo Board", hi: "क्लास का बोर्ड देखा", mr: "क्लासचा बोर्ड पाहिला" } },
      { value: "Other", label: { en: "Other", hi: "अन्य", mr: "इतर" } }
    ]
  },

  // --------------------------------------------------------------------------
  // 9. HOME GALLERY TEASER (3 FOREFRONT IMAGES)
  // --------------------------------------------------------------------------
  homeGallery: [
    "media/photos/web/tournament-coach-cage-corner-sm.webp",
    "media/photos/web/awards-championship-trophy-trio-sm.webp",
    "media/photos/web/dojo-training-arena-gear-sm.webp"
  ],

  // --------------------------------------------------------------------------
  // 10. FULL GALLERY PAGE (26 PHOTOS + 37 VIDEOS = 63 ITEMS)
  // --------------------------------------------------------------------------
  gallery: {
    categories: [
      { id: "all", label: { en: "All", hi: "सभी", mr: "सर्व" } },
      { id: "awards", label: { en: "Trophies & Medals", hi: "ट्रॉफी और पदक", mr: "ट्रॉफी आणि पदके" } },
      { id: "tournament", label: { en: "Events & Tournaments", hi: "इवेंट्स और टूर्नामेंट", mr: "स्पर्धा आणि उपक्रम" } },
      { id: "photos", label: { en: "Photos", hi: "फोटो", mr: "फोटो" } },
      { id: "videos", label: { en: "Videos", hi: "वीडियो", mr: "व्हिडिओ" } },
      { id: "kids", label: { en: "Kids", hi: "बच्चे", mr: "मुले" } },
      { id: "adults", label: { en: "Adults", hi: "बड़े", mr: "मोठे" } },
      { id: "training", label: { en: "Training", hi: "ट्रेनिंग", mr: "सराव" } },
      { id: "fun", label: { en: "Fun Days", hi: "फन डेज़", mr: "मजेदार दिवस" } },
      { id: "dojo", label: { en: "Our Dojo", hi: "हमारा डोजो", mr: "आमचा डोजो" } }
    ],

    // Order here = exact display order in gallery.html (Best forefront items first)
    items: [
      // --- FOREFRONT SHOWCASE (TOP 12) ---
      {
        type: "image",
        src: "media/photos/web/tournament-coach-cage-corner.webp",
        thumb: "media/photos/web/tournament-coach-cage-corner-sm.webp",
        title: { en: "Sensei Guiding Fighter in Cage Corner", hi: "केज कॉर्नर में फाइटर का मार्गदर्शन करते सेंसेई", mr: "केज कॉर्नरमध्ये खेळाडूला मार्गदर्शन करताना सेन्सेई" },
        cats: ["tournament", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-championship-trophy-trio.webp",
        thumb: "media/photos/web/awards-championship-trophy-trio-sm.webp",
        title: { en: "5th Championship Trophy & Certificates", hi: "5वीं चैंपियनशिप ट्रॉफी और प्रमाणपत्र", mr: "5 वी चॅम्पियनशिप ट्रॉफी आणि प्रमाणपत्रे" },
        cats: ["awards", "kids", "tournament"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-certificates-team.webp",
        thumb: "media/photos/web/awards-certificates-team-sm.webp",
        title: { en: "Phoenix Fight Championship Winners with Sensei", hi: "फीनिक्स फाइट चैंपियनशिप विजेता और सेंसेई", mr: "फिनिक्स फाईट चॅम्पियनशिप विजेते आणि सेन्सेई" },
        cats: ["awards", "kids", "dojo"]
      },
      {
        type: "image",
        src: "media/photos/web/tournament-referee-winner-mat.webp",
        thumb: "media/photos/web/tournament-referee-winner-mat-sm.webp",
        title: { en: "Victory Hand Raised on Tournament Mat", hi: "टूर्नामेंट मैट पर जीत का ऐलान", mr: "स्पर्धा मॅटवर विजयाची घोषणा" },
        cats: ["tournament", "awards", "kids"]
      },
      {
        type: "video",
        src: "media/videos/tournaments/cage-kickboxing-bout.mp4",
        poster: "media/videos/posters/cage-kickboxing-bout.webp",
        title: { en: "Cage Kickboxing Tournament Fight", hi: "केज किकबॉक्सिंग टूर्नामेंट फाइट", mr: "केज किकबॉक्सिंग स्पर्धा सामना" },
        cats: ["tournament", "kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/tournaments/cage-fighter-walkout-warmup.mp4",
        poster: "media/videos/posters/cage-fighter-walkout-warmup.webp",
        title: { en: "Fighter Cage Walkout & Warm-Up", hi: "केज फाइट से पहले वार्म-अप", mr: "केज सामन्यापूर्वी वॉर्म-अप" },
        cats: ["tournament", "adults", "training"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-girls-medal-ceremony.webp",
        thumb: "media/photos/web/awards-girls-medal-ceremony-sm.webp",
        title: { en: "Girls Receiving Championship Medals", hi: "चैंपियनशिप मेडल प्राप्त करती छात्राएं", mr: "स्पर्धा पदक स्वीकारताना विद्यार्थिनी" },
        cats: ["awards", "kids", "tournament"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-phoenix-cage-medalists.webp",
        thumb: "media/photos/web/awards-phoenix-cage-medalists-sm.webp",
        title: { en: "Medalists & Sensei Inside Fighting Cage", hi: "फाइटिंग केज में मेडल विजेता और सेंसेई", mr: "फायटिंग केजमध्ये पदक विजेते व सेन्सेई" },
        cats: ["awards", "tournament", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/tournament-girl-karate-stance.webp",
        thumb: "media/photos/web/tournament-girl-karate-stance-sm.webp",
        title: { en: "Focused Karate Stance — Outdoor Event", hi: "कराटे स्टांस — आउटडोर इवेंट", mr: "कराटे स्टान्स — बाहेरील उपक्रम" },
        cats: ["kids", "tournament", "training"]
      },
      {
        type: "video",
        src: "media/videos/tournaments/championship-mat-kickboxing-bout.mp4",
        poster: "media/videos/posters/championship-mat-kickboxing-bout.webp",
        title: { en: "Championship Mat Kickboxing Bout", hi: "चैंपियनशिप मैट किकबॉक्सिंग मुकाबला", mr: "चॅम्पियनशिप मॅट किकबॉक्सिंग लढत" },
        cats: ["tournament", "kids", "training"]
      },
      {
        type: "image",
        src: "media/photos/web/dojo-coach-and-kids-team.webp",
        thumb: "media/photos/web/dojo-coach-and-kids-team-sm.webp",
        title: { en: "Sensei Mohin Bagwan with Young Martial Artists", hi: "सेंसेई मोहीन बागवान और युवा छात्र", mr: "सेन्सेई मोहीन बागवान आणि विद्यार्थी" },
        cats: ["kids", "dojo"]
      },
      {
        type: "image",
        src: "media/photos/web/dojo-training-arena-gear.webp",
        thumb: "media/photos/web/dojo-training-arena-gear-sm.webp",
        title: { en: "Kinza Dojo Training Arena & Gear", hi: "Kinza डोजो और ट्रेनिंग उपकरण", mr: "Kinza डोजो आणि सराव साहित्य" },
        cats: ["dojo", "training"]
      },

      // --- MORE TROPHIES & MEDAL WINNERS ---
      {
        type: "image",
        src: "media/photos/web/awards-yellow-belt-trophy-winner.webp",
        thumb: "media/photos/web/awards-yellow-belt-trophy-winner-sm.webp",
        title: { en: "Yellow Belt Champion with Gold Medal & Trophy", hi: "गोल्ड मेडल और ट्रॉफी के साथ येलो बेल्ट चैंपियन", mr: "सुवर्णपदक आणि ट्रॉफीसह येलो बेल्ट चॅम्पियन" },
        cats: ["awards", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-siblings-with-trophy.webp",
        thumb: "media/photos/web/awards-siblings-with-trophy-sm.webp",
        title: { en: "Proud Trophy Moment at Kinza Dojo", hi: "डोजो में ट्रॉफी के साथ गर्व का पल", mr: "डोजोमध्ये ट्रॉफीसह अभिमानाचा क्षण" },
        cats: ["awards", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-young-boy-trophy.webp",
        thumb: "media/photos/web/awards-young-boy-trophy-sm.webp",
        title: { en: "Medal & Championship Trophy Winner", hi: "मेडल और चैंपियनशिप ट्रॉफी विजेता", mr: "पदक आणि चॅम्पियनशिप ट्रॉफी विजेता" },
        cats: ["awards", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-teen-fighter-medal.webp",
        thumb: "media/photos/web/awards-teen-fighter-medal-sm.webp",
        title: { en: "Silver Medalist at State Championship", hi: "राज्य चैंपियनशिप में रजत पदक विजेता", mr: "राज्य स्पर्धेत रौप्य पदक विजेता" },
        cats: ["awards", "tournament", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-young-karate-medalist.webp",
        thumb: "media/photos/web/awards-young-karate-medalist-sm.webp",
        title: { en: "Young Karateka Showing Gold Medal", hi: "गोल्ड मेडल दिखाता युवा कराटे छात्र", mr: "सुवर्णपदक दाखवणारा युवा कराटे खेळाडू" },
        cats: ["awards", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-state-championship-cup.webp",
        thumb: "media/photos/web/awards-state-championship-cup-sm.webp",
        title: { en: "Matoshree Chashak Championship Trophy", hi: "मातोश्री चषक चैंपियनशिप ट्रॉफी", mr: "मातोश्री चषक चॅम्पियनशिप ट्रॉफी" },
        cats: ["awards", "dojo"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-toddler-holding-trophy.webp",
        thumb: "media/photos/web/awards-toddler-holding-trophy-sm.webp",
        title: { en: "Little Champ Holding Big Trophy", hi: "बड़ी ट्रॉफी थामे नन्हा चैंपियन", mr: "मोठी ट्रॉफी घेतलेला छोटा चॅम्पियन" },
        cats: ["awards", "kids", "fun"]
      },
      {
        type: "image",
        src: "media/photos/web/awards-coach-athlete-felicitation.webp",
        thumb: "media/photos/web/awards-coach-athlete-felicitation-sm.webp",
        title: { en: "Sensei Honouring Fighter at Dojo", hi: "डोजो में फाइटर का सम्मान करते सेंसेई", mr: "डोजोमध्ये खेळाडूचा सत्कार करताना सेन्सेई" },
        cats: ["awards", "adults", "dojo"]
      },

      // --- TOURNAMENT ACTION & BOUTS ---
      {
        type: "image",
        src: "media/photos/web/tournament-cage-bout-winner.webp",
        thumb: "media/photos/web/tournament-cage-bout-winner-sm.webp",
        title: { en: "Cage Bout Winner Under Indian Flag", hi: "तिरंगे के नीचे केज फाइट विजेता", mr: "तिरंग्याखाली केज फाईट विजेता" },
        cats: ["tournament", "awards", "kids"]
      },
      {
        type: "image",
        src: "media/photos/web/tournament-state-team-lineup.webp",
        thumb: "media/photos/web/tournament-state-team-lineup-sm.webp",
        title: { en: "Kinza Team Lineup at State Championship", hi: "राज्य चैंपियनशिप में Kinza टीम", mr: "राज्य स्पर्धेत Kinza संघ" },
        cats: ["tournament", "kids"]
      },
      {
        type: "video",
        src: "media/videos/tournaments/interclub-sparring-match-01.mp4",
        poster: "media/videos/posters/interclub-sparring-match-01.webp",
        title: { en: "Kids Tournament Sparring Match", hi: "बच्चों का टूर्नामेंट स्पारिंग मैच", mr: "मुलांचा स्पर्धात्मक स्पारिंग सामना" },
        cats: ["tournament", "kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/tournaments/interclub-sparring-match-02.mp4",
        poster: "media/videos/posters/interclub-sparring-match-02.webp",
        title: { en: "Inter-Club Sparring Bout", hi: "इंटर-क्लब स्पारिंग मुकाबला", mr: "इंटर-क्लब स्पारिंग लढत" },
        cats: ["tournament", "kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/tournaments/girls-championship-sparring.mp4",
        poster: "media/videos/posters/girls-championship-sparring.webp",
        title: { en: "Girls Championship Sparring Bout", hi: "लड़कियों का चैंपियनशिप मुकाबला", mr: "मुलींचा चॅम्पियनशिप सामना" },
        cats: ["tournament", "kids", "training"]
      },
      {
        type: "image",
        src: "media/photos/web/tournament-young-girl-block.webp",
        thumb: "media/photos/web/tournament-young-girl-block-sm.webp",
        title: { en: "Young Karate Student Practicing Blocks", hi: "नन्हीं छात्रा का ब्लॉक अभ्यास", mr: "छोट्या विद्यार्थिनीचा ब्लॉक सराव" },
        cats: ["kids", "tournament", "training"]
      },
      {
        type: "image",
        src: "media/photos/web/tournament-outdoor-group-drill.webp",
        thumb: "media/photos/web/tournament-outdoor-group-drill-sm.webp",
        title: { en: "Outdoor Group Karate Session", hi: "आउटडोर समूह प्रशिक्षण सत्र", mr: "बाहेरील सामूहिक सराव सत्र" },
        cats: ["kids", "tournament", "training"]
      },

      // --- ADULTS FITNESS, BOXING & MMA ---
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-heavy-tire-flip.mp4",
        poster: "media/videos/posters/adult-heavy-tire-flip.webp",
        title: { en: "Adult Heavy Tire Strength Drill", hi: "एडल्ट हैवी टायर स्ट्रेंथ अभ्यास", mr: "प्रौढ हेवी टायर ताकद सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-battle-ropes-power.mp4",
        poster: "media/videos/posters/adult-battle-ropes-power.webp",
        title: { en: "Battle Ropes Power Conditioning", hi: "बैटल रोप्स पावर वर्कआउट", mr: "बॅटल रोप्स पॉवर सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-battle-ropes-endurance.mp4",
        poster: "media/videos/posters/adult-battle-ropes-endurance.webp",
        title: { en: "Battle Ropes Stamina & Cardio", hi: "बैटल रोप्स स्टैमिना और कार्डियो", mr: "बॅटल रोप्स स्टॅमिना व कार्डिओ" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-shadow-boxing-combos.mp4",
        poster: "media/videos/posters/adult-shadow-boxing-combos.webp",
        title: { en: "Shadow Boxing & Fast Combinations", hi: "शैडो बॉक्सिंग अभ्यास", mr: "शॅडो बॉक्सिंग सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-mma-guard-sparring.mp4",
        poster: "media/videos/posters/adult-mma-guard-sparring.webp",
        title: { en: "MMA Guard & Sparring Practice", hi: "MMA गार्ड और स्पारिंग अभ्यास", mr: "MMA गार्ड आणि स्पारिंग सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/womens-kickboxing-sparring.mp4",
        poster: "media/videos/posters/womens-kickboxing-sparring.webp",
        title: { en: "Women's Kickboxing & Pad Sparring", hi: "महिला किकबॉक्सिंग और स्पारिंग", mr: "महिला किकबॉक्सिंग व स्पारिंग" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-heavy-bag-boxing.mp4",
        poster: "media/videos/posters/adult-heavy-bag-boxing.webp",
        title: { en: "Heavy Bag Boxing Workout", hi: "हैवी बैग बॉक्सिंग वर्कआउट", mr: "हेवी बॅग बॉक्सिंग सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-self-defence-counters.mp4",
        poster: "media/videos/posters/adult-self-defence-counters.webp",
        title: { en: "Self-Defence Counter Drill", hi: "आत्मरक्षा काउंटर ड्रिल", mr: "स्वसंरक्षण प्रतिहल्ला सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-footwork-stance-drill.mp4",
        poster: "media/videos/posters/adult-footwork-stance-drill.webp",
        title: { en: "Footwork & Stance Mobility", hi: "फुटवर्क और स्टांस अभ्यास", mr: "फुटवर्क आणि स्टान्स सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-core-pushup-conditioning.mp4",
        poster: "media/videos/posters/adult-core-pushup-conditioning.webp",
        title: { en: "Core & Push-Up Conditioning", hi: "कोर और पुश-अप कंडीशनिंग", mr: "कोअर आणि पुश-अप फिटनेस" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/adult-monkey-bar-strength.mp4",
        poster: "media/videos/posters/adult-monkey-bar-strength.webp",
        title: { en: "Monkey Bar Grip & Upper Body Strength", hi: "मंकी बार ग्रिप और स्ट्रेंथ", mr: "मंकी बार ग्रिप व ताकद सराव" },
        cats: ["adults", "training"]
      },
      {
        type: "video",
        src: "media/videos/adults-fitness/traditional-mudgar-workout.mp4",
        poster: "media/videos/posters/traditional-mudgar-workout.webp",
        title: { en: "Traditional Mudgar Strength Training", hi: "पारंपरिक मुदगर स्ट्रेंथ ट्रेनिंग", mr: "पारंपरिक मुदगल ताकद सराव" },
        cats: ["adults", "training"]
      },

      // --- KIDS PAD WORK, SPARRING & CONDITIONING ---
      {
        type: "video",
        src: "media/videos/kids-training/kids-boxing-sparring-sensei.mp4",
        poster: "media/videos/posters/kids-boxing-sparring-sensei.webp",
        title: { en: "Kids Boxing Sparring Under Sensei", hi: "सेंसेई की निगरानी में बच्चों की बॉक्सिंग स्पारिंग", mr: "सेन्सेईंच्या मार्गदर्शनाखाली मुलांचे बॉक्सिंग स्पारिंग" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-gloves-sparring-drill-01.mp4",
        poster: "media/videos/posters/kids-gloves-sparring-drill-01.webp",
        title: { en: "Boxing Gloves Sparring Practice", hi: "बॉक्सिंग ग्लव्स स्पारिंग अभ्यास", mr: "बॉक्सिंग ग्लोव्हज स्पारिंग सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-gloves-sparring-drill-02.mp4",
        poster: "media/videos/posters/kids-gloves-sparring-drill-02.webp",
        title: { en: "Partner Sparring Drill with Sensei", hi: "सेंसेई के साथ पार्टनर स्पारिंग ड्रिल", mr: "सेन्सेईंसोबत पार्टनर स्पारिंग सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-focus-pad-punching.mp4",
        poster: "media/videos/posters/kids-focus-pad-punching.webp",
        title: { en: "Focus Pad Punching Drill", hi: "फोकस पैड पंचिंग अभ्यास", mr: "फोकस पॅड पंचिंग सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/girls-focus-pad-striking.mp4",
        poster: "media/videos/posters/girls-focus-pad-striking.webp",
        title: { en: "Girls Self-Defence Pad Training", hi: "लड़कियों का पैड प्रशिक्षण", mr: "मुलींचा पॅड सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/junior-pad-combinations.mp4",
        poster: "media/videos/posters/junior-pad-combinations.webp",
        title: { en: "Little Champ Pad Work", hi: "नन्हे चैंपियन का पैड वर्क", mr: "छोट्या चॅम्पियनचा पॅड सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-speed-reflex-pads.mp4",
        poster: "media/videos/posters/kids-speed-reflex-pads.webp",
        title: { en: "Speed & Reflex Pad Drill", hi: "स्पीड और रिफ्लेक्स अभ्यास", mr: "वेग आणि चपळता सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-kettlebell-strength.mp4",
        poster: "media/videos/posters/kids-kettlebell-strength.webp",
        title: { en: "Kids Kettlebell & Strength Drill", hi: "बच्चों का स्ट्रेंथ अभ्यास", mr: "मुलांचा ताकद वाढवणारा सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-balance-warmup-drill.mp4",
        poster: "media/videos/posters/kids-balance-warmup-drill.webp",
        title: { en: "Kids Balance & Agility Warm-Up", hi: "बच्चों का बैलेंस और एजिलिटी वार्म-अप", mr: "मुलांचा समतोल आणि चपळता सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/kids-tire-agility-drill.mp4",
        poster: "media/videos/posters/kids-tire-agility-drill.webp",
        title: { en: "Tire Conditioning & Kickup Drill", hi: "टायर कंडीशनिंग अभ्यास", mr: "टायर कंडिशनिंग सराव" },
        cats: ["kids", "training"]
      },
      {
        type: "video",
        src: "media/videos/kids-training/sensei-discipline-briefing.mp4",
        poster: "media/videos/posters/sensei-discipline-briefing.webp",
        title: { en: "Sensei Talking to Young Students", hi: "बच्चों से बात करते सेंसेई", mr: "विद्यार्थ्यांशी संवाद साधताना सेन्सेई" },
        cats: ["kids", "dojo"]
      },

      // --- DOJO & FUN ACTIVITIES ---
      {
        type: "image",
        src: "media/photos/web/dojo-academy-entrance.webp",
        thumb: "media/photos/web/dojo-academy-entrance-sm.webp",
        title: { en: "Kinza Martial Arts Academy Entrance", hi: "Kinza Martial Arts अकादमी प्रवेश", mr: "Kinza Martial Arts अ‍ॅकॅडमी प्रवेशद्वार" },
        cats: ["dojo"]
      },
      {
        type: "image",
        src: "media/photos/web/dojo-opening-ceremony.webp",
        thumb: "media/photos/web/dojo-opening-ceremony-sm.webp",
        title: { en: "Academy Ribbon-Cutting Opening Day", hi: "अकादमी उद्घाटन दिवस", mr: "अ‍ॅकॅडमी उद्घाटन सोहळा" },
        cats: ["dojo"]
      },
      {
        type: "image",
        src: "media/photos/web/fun-dojo-balloon-celebration.webp",
        thumb: "media/photos/web/fun-dojo-balloon-celebration-sm.webp",
        title: { en: "Celebration Day with Sensei", hi: "सेंसेई के साथ सेलिब्रेशन डे", mr: "सेन्सेईंसोबत आनंदोत्सव दिवस" },
        cats: ["kids", "fun", "dojo"]
      },
      {
        type: "image",
        src: "media/photos/web/fun-little-champ-flex.webp",
        thumb: "media/photos/web/fun-little-champ-flex-sm.webp",
        title: { en: "Future Champion Smile", hi: "नन्हा चैंपियन", mr: "भविष्यातील चॅम्पियन" },
        cats: ["kids", "fun"]
      },
      {
        type: "image",
        src: "media/photos/web/fun-tournament-team-lunch.webp",
        thumb: "media/photos/web/fun-tournament-team-lunch-sm.webp",
        title: { en: "Team Lunch Break at Event", hi: "इवेंट के दौरान टीम लंच ब्रेक", mr: "स्पर्धेदरम्यान टीम जेवणाची सुट्टी" },
        cats: ["kids", "tournament", "fun"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/kids-partner-pull-challenge.mp4",
        poster: "media/videos/posters/kids-partner-pull-challenge.webp",
        title: { en: "Kids Partner Strength & Fun Game", hi: "बच्चों का पार्टनर स्ट्रेंथ फन गेम", mr: "मुलांचा जोडीने ताकदीचा मजेदार खेळ" },
        cats: ["kids", "fun"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/dojo-tug-of-war-game.mp4",
        poster: "media/videos/posters/dojo-tug-of-war-game.webp",
        title: { en: "Team Tug-of-War Challenge", hi: "टीम रस्साकशी चैलेंज", mr: "रस्सीखेच स्पर्धा" },
        cats: ["kids", "fun", "dojo"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/kids-teamwork-passing-game.mp4",
        poster: "media/videos/posters/kids-teamwork-passing-game.webp",
        title: { en: "Teamwork & Passing Game", hi: "टीमवर्क और बॉल गेम", mr: "संघभावना आणि खेळ" },
        cats: ["kids", "fun"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/kids-hurdle-relay-race.mp4",
        poster: "media/videos/posters/kids-hurdle-relay-race.webp",
        title: { en: "Fun Hurdle Relay Activity", hi: "हर्डल रिले फन गेम", mr: "हर्डल रिले मजेदार खेळ" },
        cats: ["kids", "fun"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/kids-stepper-jump-fun.mp4",
        poster: "media/videos/posters/kids-stepper-jump-fun.webp",
        title: { en: "Stepper Jump & Smiles", hi: "स्टेपर जंप और मस्ती", mr: "स्टेपर जंप आणि आनंद" },
        cats: ["kids", "fun"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/dojo-blindfold-obstacle-game.mp4",
        poster: "media/videos/posters/dojo-blindfold-obstacle-game.webp",
        title: { en: "Blindfold Obstacle Fun Challenge", hi: "ब्लाइंडफोल्ड फन चैलेंज", mr: "डोळ्यांवर पट्टी बांधून खेळ" },
        cats: ["kids", "fun", "dojo"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/weekend-fun-relay-activity.mp4",
        poster: "media/videos/posters/weekend-fun-relay-activity.webp",
        title: { en: "Weekend Fun Activity at Dojo", hi: "वीकेंड फन एक्टिविटी", mr: "शनिवार-रविवार मजेदार उपक्रम" },
        cats: ["fun", "dojo"]
      },
      {
        type: "video",
        src: "media/videos/fun-events/dojo-community-guest-talk.mp4",
        poster: "media/videos/posters/dojo-community-guest-talk.webp",
        title: { en: "Dojo Community Talk", hi: "डोजो कम्युनिटी चर्चा", mr: "डोजो संवाद सत्र" },
        cats: ["dojo", "fun"]
      }
    ]
  }
};
