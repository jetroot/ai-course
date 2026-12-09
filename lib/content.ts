export type Language = 'en' | 'ar';

export interface ModuleItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  iconType: 'snake' | 'barchart' | 'linechart' | 'robot' | 'brain' | 'sparkles' | 'image' | 'video' | 'voice' | 'presentation' | 'excel' | 'word' | 'website' | 'agent';
  pastelColor: 'green' | 'purple' | 'yellow' | 'pink' | 'teal' | 'orange';
}

export interface PracticalInfoItem {
  label: string;
  value: string;
  icon: 'duration' | 'sessions' | 'format' | 'platform' | 'practice' | 'level';
}

export interface CourseBrochureData {
  id: 'ai-developer' | 'ai-tools';
  topBadge: string;
  formatBadge: string;
  title: string;
  subtitle: string;
  tagline?: string;
  topics?: string[];
  // Section 1: Briefly
  brieflyTitle: string;
  atAGlance: {
    duration: string;
    durationSub: string;
    sessions: string;
    sessionsSub: string;
    practice: string;
    practiceSub: string;
    pricing?: string;
    pricingSub?: string;
  };
  // Section 2: Who is it for?
  whoIsItFor: {
    title: string;
    audiences: string[];
    openToEveryone: {
      title: string;
      item1: string;
      item2: string;
    };
  };
  // Section 3: Course programme
  programme: {
    title: string;
    subtitle: string;
    modules: ModuleItem[];
  };
  // Section 4: How it works (AI Developer)
  howItWorks?: {
    title: string;
    text: string;
    openToEveryoneText: {
      item1: string;
      item2: string;
    };
    practicalInfoTitle: string;
    practicalInfo: PracticalInfoItem[];
    includedTitle: string;
    recordedSessions: {
      title: string;
      desc: string;
    };
    theGroup: {
      title: string;
      desc: string;
    };
  };
  // Section 5: Pricing and registration (AI Developer)
  pricingAndRegistration?: {
    title: string;
    pricingTitle: string;
    pricingType: string;
    pricingSub: string;
    howToPayTitle: string;
    howToPayText: string;
    howToRegisterTitle: string;
    flexibleTitle: string;
    flexibleDesc: string;
    paymentMethods: string[];
  };
  // AI Tools specific:
  remoteFormat?: {
    title: string;
    tag: string;
    desc: string;
  };
}

export interface SiteDictionary {
  brand: {
    name: string;
    subtitle: string;
  };
  nav: {
    courseDeveloper: string;
    courseTools: string;
    contact: string;
    reserveWhatsApp: string;
  };
  cta: {
    readyToStart: string;
    messageWhatsApp: string;
    questionPrompt: string;
    phone: string;
    whatsappNumber: string;
    signUpCourse: string;
    reserveButton: string;
  };
  tabs: {
    developerTab: string;
    toolsTab: string;
  };
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    openToEveryone: string;
    ctaReserve: string;
    ctaExplore: string;
    devCardTitle: string;
    devCardTag: string;
    devCardDesc: string;
    toolsCardTitle: string;
    toolsCardTag: string;
    toolsCardDesc: string;
  };
  howItWorksSection: {
    badge: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      desc: string;
    }[];
  };
  modal: {
    title: string;
    subtitle: string;
    selectCourse: string;
    plan: string;
    planHint: string;
    planIndividual: string;
    planGroup: string;
    payIndividual: string;
    payGroup: string;
    payTools: string;
    orContactWhatsApp: string;
    otherPaymentsTitle: string;
    otherPaymentsDesc: string;
    contactWhatsApp: string;
    cancel: string;
  };
}

export const content: Record<Language, {
  dict: SiteDictionary;
  courses: Record<'ai-developer' | 'ai-tools', CourseBrochureData>;
}> = {
  en: {
    dict: {
      brand: {
        name: "AI Course",
        subtitle: "100% Live Remote Training",
      },
      nav: {
        courseDeveloper: "AI Developer",
        courseTools: "AI Tools",
        contact: "Contact & WhatsApp",
        reserveWhatsApp: "Sign Up on WhatsApp",
      },
      cta: {
        readyToStart: "Ready to get started?",
        messageWhatsApp: "If you have any question, reach us on WhatsApp.",
        questionPrompt: "If you have any question, reach us on WhatsApp",
        phone: "06 01 79 21 16",
        whatsappNumber: "06 01 79 21 16",
        signUpCourse: "Sign up in this course",
        reserveButton: "Reserve Your Spot",
      },
      tabs: {
        developerTab: "AI Developer (12 Weeks)",
        toolsTab: "AI Tools (5 Sessions)",
      },
      hero: {
        badge: "100% Live Remote Training • Accessible Worldwide",
        title: "Master Artificial Intelligence with",
        titleHighlight: "Hands-on Live Training",
        subtitle: "From your first Python script to building applications powered by generative AI, or mastering multimedia and office productivity tools in 5 intensive live sessions.",
        openToEveryone: "Open to everyone: No experience required · No maths level required",
        ctaReserve: "Sign up",
        ctaExplore: "Explore the 2 Courses",
        devCardTitle: "AI Developer",
        devCardTag: "12 WEEKS • 100% REMOTE LIVE",
        devCardDesc: "Python, Data Analysis, Machine Learning, Deep Learning & Generative AI.",
        toolsCardTitle: "AI Tools",
        toolsCardTag: "5 SESSIONS • 100% REMOTE LIVE",
        toolsCardDesc: "Images, Videos, Voice, PowerPoint, Excel, Word, Websites & Autonomous Agents.",
      },
      howItWorksSection: {
        badge: "SIMPLE ENROLLMENT",
        title: "How it works",
        subtitle: "Get started in 4 simple steps from choosing your course to joining live sessions.",
        steps: [
          {
            number: "1",
            title: "Choose your course",
            desc: "Select AI Developer or AI Tools according to your goals.",
          },
          {
            number: "2",
            title: "Sign up and pay course fees",
            desc: "Click Sign up and pay securely via PayPal (Individual or In Group for AI Developer).",
          },
          {
            number: "3",
            title: "Officially signed up",
            desc: "Your enrollment is confirmed and your spot in the live cohort is reserved.",
          },
          {
            number: "4",
            title: "Contact us on WhatsApp",
            desc: "Message us on WhatsApp at 06 01 79 21 16 to get your schedule and group access.",
          },
        ],
      },
      modal: {
        title: "Sign Up for This Course",
        subtitle: "Pay course fees via PayPal or contact us directly on WhatsApp.",
        selectCourse: "Select Course",
        plan: "Choose Your Plan (PayPal)",
        planHint: "You can choose the best one for you",
        planIndividual: "Individual",
        planGroup: "In Group",
        payIndividual: "Individual — Pay with PayPal",
        payGroup: "In Group — Pay with PayPal",
        payTools: "Pay with PayPal",
        orContactWhatsApp: "Want to pay another way?",
        otherPaymentsTitle: "Want to pay with another company?",
        otherPaymentsDesc: "Contact us on WhatsApp with your preferred payment option:",
        contactWhatsApp: "Contact on WhatsApp",
        cancel: "Close",
      },
    },
    courses: {
      'ai-developer': {
        id: 'ai-developer',
        topBadge: "REGISTRATION OPEN",
        formatBadge: "Remote training",
        title: "AI Developer",
        subtitle: "For the AI-curious: no experience, no maths",
        tagline: "From your first Python script to building applications powered by generative AI.",
        topics: ["Python", "Data Analysis", "Machine Learning", "Deep Learning", "Generative AI"],
        brieflyTitle: "Briefly",
        atAGlance: {
          duration: "3 months",
          durationSub: "12 weeks",
          sessions: "2 sessions",
          sessionsSub: "per week, 1 hour each",
          practice: "100%",
          practiceSub: "hands-on practice and projects",
          pricing: "€99 Individual · €50 Group",
          pricingSub: "You can choose the best one for you",
        },
        whoIsItFor: {
          title: "Who is it for?",
          audiences: ["Curious about AI", "Students", "Career changers"],
          openToEveryone: {
            title: "OPEN TO EVERYONE",
            item1: "No experience required",
            item2: "No maths level required",
          },
        },
        programme: {
          title: "Course programme",
          subtitle: "6 progressive modules over 12 weeks. You will code, experiment and build real projects at every stage.",
          modules: [
            {
              id: "p1",
              badge: "WEEKS 1–2",
              title: "Python Programming",
              description: "Python basics, data structures, first scripts.",
              iconType: "snake",
              pastelColor: "green",
            },
            {
              id: "p2",
              badge: "WEEKS 3–4",
              title: "Data Analysis",
              description: "Data manipulation and cleaning with Pandas and NumPy.",
              iconType: "barchart",
              pastelColor: "purple",
            },
            {
              id: "p3",
              badge: "WEEKS 5–6",
              title: "Data Visualisation",
              description: "Building charts and dashboards (Matplotlib, Seaborn).",
              iconType: "linechart",
              pastelColor: "yellow",
            },
            {
              id: "p4",
              badge: "WEEKS 7–8",
              title: "Machine Learning",
              description: "Regression, classification, scikit-learn, model evaluation.",
              iconType: "robot",
              pastelColor: "pink",
            },
            {
              id: "p5",
              badge: "WEEKS 9–10",
              title: "Deep Learning",
              description: "Neural networks, TensorFlow/PyTorch, deep learning fundamentals.",
              iconType: "brain",
              pastelColor: "purple",
            },
            {
              id: "p6",
              badge: "WEEKS 11–12",
              title: "Generative AI & LLMs",
              description: "LLMs, Hugging Face, Transformers.",
              iconType: "sparkles",
              pastelColor: "green",
            },
          ],
        },
        howItWorks: {
          title: "Training format & what's included",
          text: "This 100% remote training guides you step by step, from your first Python script to building applications powered by generative artificial intelligence. Designed for beginners, it is built around practice: you will code, experiment and build real projects at every stage.",
          openToEveryoneText: {
            item1: "No experience required",
            item2: "No maths level required",
          },
          practicalInfoTitle: "Practical information",
          practicalInfo: [
            { label: "TOTAL DURATION", value: "3 months (12 weeks)", icon: "duration" },
            { label: "SESSIONS", value: "2 sessions per week, 1 hour each", icon: "sessions" },
            { label: "FORMAT", value: "100% remote, live", icon: "format" },
            { label: "PLATFORM", value: "WhatsApp", icon: "platform" },
            { label: "PRACTICE", value: "100% hands-on practice and projects", icon: "practice" },
            { label: "LEVEL", value: "No experience, no maths level required", icon: "level" },
          ],
          includedTitle: "Included in the training",
          recordedSessions: {
            title: "Recorded sessions",
            desc: "Missed a session? It stays recorded so you can watch it again.",
          },
          theGroup: {
            title: "The group",
            desc: "You can also join the group.",
          },
        },
        pricingAndRegistration: {
          title: "Options and payment",
          pricingTitle: "Training Options & Payment",
          pricingType: "Individual €99 · Group €50",
          pricingSub: "You can choose the best one for you",
          howToPayTitle: "Accepted Payment Companies",
          howToPayText: "Pay directly with PayPal or contact us on WhatsApp to pay via bank transfer or cash agencies.",
          howToRegisterTitle: "Supported payment methods",
          flexibleTitle: "Choose the payment option that suits you",
          flexibleDesc: "Pay online or transfer through your preferred bank or payment company:",
          paymentMethods: ["PayPal", "Visa / Mastercard", "CIH Bank", "Attijariwafa", "Bank of Africa", "Cash Plus"],
        },
      },
      'ai-tools': {
        id: 'ai-tools',
        topBadge: "TRAINING COURSE",
        formatBadge: "5 SESSIONS",
        title: "AI Tools",
        subtitle: "Learn to create images, videos, voice, documents, websites and agents using artificial intelligence.",
        brieflyTitle: "Briefly",
        atAGlance: {
          duration: "5 sessions",
          durationSub: "1h30 per each",
          sessions: "100%",
          sessionsSub: "hands-on practice",
          practice: "100%",
          practiceSub: "hands-on practice",
          pricing: "€50",
          pricingSub: "Complete 5-session course",
        },
        whoIsItFor: {
          title: "Who is it for?",
          audiences: ["All levels", "Professionals & Students", "Creators & Entrepreneurs"],
          openToEveryone: {
            title: "OPEN TO EVERYONE",
            item1: "No experience required",
            item2: "No maths level required",
          },
        },
        programme: {
          title: "Course programme: 8 modules in 5 sessions",
          subtitle: "Master artificial intelligence tools for your daily content and productivity workflows.",
          modules: [
            {
              id: "t1",
              badge: "MODULE 01",
              title: "Image Creation with AI",
              description: "Learn to generate professional images using artificial intelligence.",
              iconType: "image",
              pastelColor: "pink",
            },
            {
              id: "t2",
              badge: "MODULE 02",
              title: "Video Creation with AI",
              description: "Creation and editing of dynamic videos with artificial intelligence.",
              iconType: "video",
              pastelColor: "purple",
            },
            {
              id: "t3",
              badge: "MODULE 03",
              title: "Voice Creation with AI",
              description: "Realistic voice synthesis and customized AI voiceovers.",
              iconType: "voice",
              pastelColor: "teal",
            },
            {
              id: "t4",
              badge: "MODULE 04",
              title: "PowerPoint Creation with AI",
              description: "Automatic design of impactful slides and presentations.",
              iconType: "presentation",
              pastelColor: "green",
            },
            {
              id: "t5",
              badge: "MODULE 05",
              title: "Excel Creation with AI",
              description: "Formulas, data analysis and spreadsheet automation.",
              iconType: "excel",
              pastelColor: "teal",
            },
            {
              id: "t6",
              badge: "MODULE 06",
              title: "Word Creation with AI",
              description: "AI-assisted writing for documents, letters and reports.",
              iconType: "word",
              pastelColor: "pink",
            },
            {
              id: "t7",
              badge: "MODULE 07",
              title: "Website Creation with AI",
              description: "Fast generation of modern web pages and websites.",
              iconType: "website",
              pastelColor: "orange",
            },
            {
              id: "t8",
              badge: "MODULE 08",
              title: "AI Agents Creation",
              description: "Building autonomous AI agents to automate your daily tasks.",
              iconType: "agent",
              pastelColor: "purple",
            },
          ],
        },
        remoteFormat: {
          title: "PLACE",
          tag: "Remote",
          desc: "100% live remote interactive sessions. Join from anywhere with guided practice and WhatsApp community.",
        },
      },
    },
  },
  ar: {
    dict: {
      brand: {
        name: "دورة الذكاء الاصطناعي",
        subtitle: "تكوين تفاعلي مباشر 100% عن بُعد",
      },
      nav: {
        courseDeveloper: "مطوّر الذكاء الاصطناعي",
        courseTools: "أدوات الذكاء الاصطناعي",
        contact: "التواصل والواتساب",
        reserveWhatsApp: "سجل عبر واتساب",
      },
      cta: {
        readyToStart: "هل أنت مستعد للبدء؟",
        messageWhatsApp: "إذا كان لديك أي سؤال، تواصل معنا عبر واتساب.",
        questionPrompt: "إذا كان لديك أي سؤال، تواصل معنا عبر واتساب",
        phone: "06 01 79 21 16",
        whatsappNumber: "06 01 79 21 16",
        signUpCourse: "سجل في هذه الدورة",
        reserveButton: "احجز مقعدك الآن",
      },
      tabs: {
        developerTab: "مطوّر الذكاء الاصطناعي (12 أسبوعاً)",
        toolsTab: "أدوات الذكاء الاصطناعي (5 جلسات)",
      },
      hero: {
        badge: "تكوين مباشر 100% عن بُعد • متاح من أي مكان",
        title: "احترف الذكاء الاصطناعي مع",
        titleHighlight: "تكوين تطبيقي ومباشر",
        subtitle: "من أول سطر كود بايثون إلى بناء تطبيقات الذكاء الاصطناعي التوليدي، أو إتقان أدوات إنتاج الصور والفيديوهات والمستندات والوكلاء في 5 جلسات مكثفة ومباشرة.",
        openToEveryone: "مفتوح للجميع: بدون خبرة سابقة مطلوبة · بدون مستوى رياضي مطلوب",
        ctaReserve: "سجّل الآن",
        ctaExplore: "استكشف الدورتين بالتفصيل",
        devCardTitle: "مطوّر الذكاء الاصطناعي",
        devCardTag: "12 أسبوعاً • عن بُعد مباشر 100%",
        devCardDesc: "بايثون، تحليل البيانات، تعلم الآلة، التعلم العميق، والذكاء الاصطناعي التوليدي.",
        toolsCardTitle: "أدوات الذكاء الاصطناعي",
        toolsCardTag: "5 جلسات • عن بُعد مباشر 100%",
        toolsCardDesc: "الصور، الفيديوهات، الأصوات، العروض، إكسيل، وورد، المواقع، والوكلاء الأذكياء.",
      },
      howItWorksSection: {
        badge: "خطوات التسجيل",
        title: "كيف يعمل التسجيل؟",
        subtitle: "ابدأ رحلتك في 4 خطوات بسيطة من اختيار الدورة حتى الانضمام إلى الحصص المباشرة.",
        steps: [
          {
            number: "1",
            title: "اختر دورتك",
            desc: "اختر دورة مطوّر الذكاء الاصطناعي أو دورة أدوات الذكاء الاصطناعي حسب أهدافك.",
          },
          {
            number: "2",
            title: "سجّل وأدِّ رسوم الدورة",
            desc: "اضغط على زر التسجيل وأدِّ الرسوم بأمان عبر باي بال (فردي أو في مجموعة لدورة مطوّر الذكاء الاصطناعي).",
          },
          {
            number: "3",
            title: "تم تسجيلك رسمياً",
            desc: "يتم تأكيد تسجيلك وحجز مقعدك في المجموعة المباشرة فوراً.",
          },
          {
            number: "4",
            title: "تواصل معنا عبر واتساب",
            desc: "راسلنا على واتساب على الرقم 06 01 79 21 16 لاستلام البرنامج والانضمام إلى المجموعة.",
          },
        ],
      },
      modal: {
        title: "التسجيل في هذه الدورة",
        subtitle: "أدِّ رسوم الدورة عبر باي بال أو تواصل معنا مباشرة على واتساب.",
        selectCourse: "اختر الدورة التدريبية",
        plan: "اختر خطتك للدفع عبر باي بال",
        planHint: "يمكنك اختيار الخطة الأنسب لك",
        planIndividual: "تكوين فردي",
        planGroup: "في مجموعة",
        payIndividual: "تكوين فردي — الدفع عبر باي بال",
        payGroup: "في مجموعة — الدفع عبر باي بال",
        payTools: "الدفع عبر باي بال",
        orContactWhatsApp: "هل تريد الدفع بطريقة أخرى؟",
        otherPaymentsTitle: "تريد الدفع عبر وسيلة أخرى؟",
        otherPaymentsDesc: "تواصل معنا عبر واتساب بوسيلة الدفع المفضلة لديك:",
        contactWhatsApp: "تواصل عبر واتساب",
        cancel: "إغلاق",
      },
    },
    courses: {
      'ai-developer': {
        id: 'ai-developer',
        topBadge: "التسجيل مفتوح",
        formatBadge: "تكوين عن بُعد",
        title: "مطوّر الذكاء الاصطناعي",
        subtitle: "للراغبين في تعلم الذكاء الاصطناعي: بدون خبرة وبدون رياضيات",
        tagline: "من أول سطر كود بايثون إلى بناء تطبيقات مدعومة بالذكاء الاصطناعي التوليدي.",
        topics: ["بايثون", "تحليل البيانات", "تعلم الآلة", "التعلم العميق", "الذكاء الاصطناعي التوليدي"],
        brieflyTitle: "باختصار",
        atAGlance: {
          duration: "3 أشهر",
          durationSub: "12 أسبوعاً",
          sessions: "جلستان",
          sessionsSub: "في الأسبوع، ساعة لكل جلسة",
          practice: "100%",
          practiceSub: "تطبيق عملي ومشاريع",
          pricing: "99€ فردي · 50€ مجموعة",
          pricingSub: "يمكنك اختيار الخطة الأنسب لك",
        },
        whoIsItFor: {
          title: "لمن هذه الدورة؟",
          audiences: ["المهتمون بالذكاء الاصطناعي", "الطلبة", "مغيرو المسار المهني"],
          openToEveryone: {
            title: "مفتوح للجميع",
            item1: "بدون خبرة سابقة مطلوبة",
            item2: "بدون مستوى رياضي مطلوب",
          },
        },
        programme: {
          title: "برنامج الدورة",
          subtitle: "6 وحدات تدريجية على مدار 12 أسبوعاً. ستقوم بالبرمجة والتجربة وبناء مشاريع حقيقية في كل مرحلة.",
          modules: [
            {
              id: "p1",
              badge: "الأسابيع 1–2",
              title: "برمجة بايثون",
              description: "أساسيات بايثون، هياكل البيانات، وكتابة أول نصوص برمجية.",
              iconType: "snake",
              pastelColor: "green",
            },
            {
              id: "p2",
              badge: "الأسابيع 3–4",
              title: "تحليل البيانات",
              description: "معالجة وتنظيف البيانات باستخدام مكتبتي Pandas و NumPy.",
              iconType: "barchart",
              pastelColor: "purple",
            },
            {
              id: "p3",
              badge: "الأسابيع 5–6",
              title: "عرض البيانات",
              description: "إنشاء الرسوم البيانية ولوحات التحكم باستخدام Matplotlib و Seaborn.",
              iconType: "linechart",
              pastelColor: "yellow",
            },
            {
              id: "p4",
              badge: "الأسابيع 7–8",
              title: "تعلم الآلة",
              description: "الانحدار، التصنيف، مكتبة scikit-learn، وتقييم النماذج.",
              iconType: "robot",
              pastelColor: "pink",
            },
            {
              id: "p5",
              badge: "الأسابيع 9–10",
              title: "التعلم العميق",
              description: "الشبكات العصبية، TensorFlow و PyTorch، وأساسيات التعلم العميق.",
              iconType: "brain",
              pastelColor: "purple",
            },
            {
              id: "p6",
              badge: "الأسابيع 11–12",
              title: "الذكاء الاصطناعي التوليدي والنماذج اللغوية",
              description: "النماذج اللغوية الكبيرة LLMs، Hugging Face، و Transformers.",
              iconType: "sparkles",
              pastelColor: "green",
            },
          ],
        },
        howItWorks: {
          title: "صيغة التكوين وما يشمله",
          text: "هذا التكوين عن بُعد 100% يرشدك خطوة بخطوة، من أول سطر كود بايثون حتى بناء تطبيقات مدعومة بالذكاء الاصطناعي التوليدي. صُمم للمبتدئين، ومبني حول الممارسة العملية: ستقوم بالبرمجة والتجربة وبناء مشاريع حقيقية في كل مرحلة.",
          openToEveryoneText: {
            item1: "بدون خبرة سابقة مطلوبة",
            item2: "بدون مستوى رياضي مطلوب",
          },
          practicalInfoTitle: "معلومات عملية",
          practicalInfo: [
            { label: "المدة الإجمالية", value: "3 أشهر (12 أسبوعاً)", icon: "duration" },
            { label: "الحصص", value: "جلستان في الأسبوع، ساعة لكل جلسة", icon: "sessions" },
            { label: "الصيغة", value: "عن بُعد 100%، مباشر", icon: "format" },
            { label: "المنصة", value: "واتساب", icon: "platform" },
            { label: "الجانب التطبيقي", value: "100% تطبيق عملي ومشاريع حقيقية", icon: "practice" },
            { label: "المستوى", value: "بدون خبرة، بدون مستوى رياضي مطلوب", icon: "level" },
          ],
          includedTitle: "مشمول في التكوين",
          recordedSessions: {
            title: "حصص مسجلة",
            desc: "هل فاتتك حصة؟ تظل مسجلة لتتمكن من مشاهدتها مرة أخرى.",
          },
          theGroup: {
            title: "المجموعة",
            desc: "يمكنك أيضاً الانضمام إلى المجموعة.",
          },
        },
        pricingAndRegistration: {
          title: "الخيارات وطرق الدفع",
          pricingTitle: "الخطط والأداء",
          pricingType: "فردي 99€ · في مجموعة 50€",
          pricingSub: "يمكنك اختيار الخطة الأنسب لك",
          howToPayTitle: "شركات ووسائل الدفع المقبولة",
          howToPayText: "ادفع مباشرة عبر باي بال أو تواصل معنا عبر واتساب للدفع عبر التحويل البنكي أو وكالات تحويل الأموال.",
          howToRegisterTitle: "وسائل الدفع المعتمدة",
          flexibleTitle: "اختر وسيلة الدفع المناسبة لك",
          flexibleDesc: "يمكنك الدفع عبر الإنترنت أو عبر البنك أو شركة الدفع المفضلة لديك:",
          paymentMethods: ["PayPal", "Visa / Mastercard", "CIH Bank", "Attijariwafa", "Bank of Africa", "Cash Plus"],
        },
      },
      'ai-tools': {
        id: 'ai-tools',
        topBadge: "دورة تدريبية",
        formatBadge: "5 جلسات",
        title: "أدوات الذكاء الاصطناعي",
        subtitle: "تعلّم إنشاء الصور، الفيديوهات، الأصوات، المستندات، المواقع والوكلاء الأذكياء بواسطة الذكاء الاصطناعي.",
        brieflyTitle: "باختصار",
        atAGlance: {
          duration: "5 جلسات",
          durationSub: "ساعة ونصف لكل جلسة",
          sessions: "100%",
          sessionsSub: "تطبيق عملي",
          practice: "100%",
          practiceSub: "تطبيق عملي",
          pricing: "50€",
          pricingSub: "الدورة الكاملة (5 جلسات)",
        },
        whoIsItFor: {
          title: "لمن هذه الدورة؟",
          audiences: ["كافة المستويات", "المهنيون والطلبة", "صناع المحتوى والمقاولون"],
          openToEveryone: {
            title: "مفتوح للجميع",
            item1: "بدون خبرة سابقة مطلوبة",
            item2: "بدون مستوى رياضي مطلوب",
          },
        },
        programme: {
          title: "البرنامج: 8 وحدات في 5 جلسات",
          subtitle: "تعلّم إتقان أدوات الذكاء الاصطناعي لإبداعاتك وإنتاجيتك اليومية.",
          modules: [
            {
              id: "t1",
              badge: "الوحدة 01",
              title: "إنشاء الصور بالذكاء الاصطناعي",
              description: "تعلّم توليد صور احترافية باستخدام الذكاء الاصطناعي.",
              iconType: "image",
              pastelColor: "pink",
            },
            {
              id: "t2",
              badge: "الوحدة 02",
              title: "إنشاء الفيديوهات بالذكاء الاصطناعي",
              description: "إنشاء وتحرير مقاطع فيديو ديناميكية بواسطة الذكاء الاصطناعي.",
              iconType: "video",
              pastelColor: "purple",
            },
            {
              id: "t3",
              badge: "الوحدة 03",
              title: "إنشاء الأصوات بالذكاء الاصطناعي",
              description: "توليد أصوات واقعية وتعليق صوتي مخصص.",
              iconType: "voice",
              pastelColor: "teal",
            },
            {
              id: "t4",
              badge: "الوحدة 04",
              title: "إنشاء عروض باوربوينت بالذكاء الاصطناعي",
              description: "تصميم تلقائي لعروض تقديمية مؤثرة واحترافية.",
              iconType: "presentation",
              pastelColor: "green",
            },
            {
              id: "t5",
              badge: "الوحدة 05",
              title: "إنشاء جداول إكسيل بالذكاء الاصطناعي",
              description: "المعادلات، تحليل البيانات، وأتمتة الجداول الحسابية.",
              iconType: "excel",
              pastelColor: "teal",
            },
            {
              id: "t6",
              badge: "الوحدة 06",
              title: "إنشاء مستندات وورد بالذكاء الاصطناعي",
              description: "الصياغة المساعدة للمستندات والمراسلات والتقارير.",
              iconType: "word",
              pastelColor: "pink",
            },
            {
              id: "t7",
              badge: "الوحدة 07",
              title: "إنشاء المواقع الإلكترونية بالذكاء الاصطناعي",
              description: "إنشاء سريع لصفحات الويب والمواقع الحديثة.",
              iconType: "website",
              pastelColor: "orange",
            },
            {
              id: "t8",
              badge: "الوحدة 08",
              title: "إنشاء الوكلاء الأذكياء بالذكاء الاصطناعي",
              description: "بناء وكلاء مستقلين لأتمتة مهامك اليومية.",
              iconType: "agent",
              pastelColor: "purple",
            },
          ],
        },
        remoteFormat: {
          title: "المكان",
          tag: "عن بُعد",
          desc: "تكوين تفاعلي مباشر 100% عن بُعد. انضم إلينا من أي مكان مع تطبيق عملي ومجموعة واتساب للمتابعة.",
        },
      },
    },
  },
};
