// Nursing Informatics — Complete Verified 100-Question Bank Dataset
// 50 MCQs (Q1–Q50) + 50 True/False (Q51–Q100) across all 8 lectures

const LECTURES = [
  {
    "id": 1,
    "en": "Introduction to Nursing Informatics",
    "ar": "مقدمة في المعلوماتية التمريضية",
    "accent": "#0f766e",
    "summary": [
      {
        "en": "1970s \"medical computer science\" → late 1980s Medical informatics",
        "ar": "في السبعينات كان اسمها medical computer science وبقت Medical informatics أواخر الثمانينات (أوسع وتركّز على المعلومة)"
      },
      {
        "en": "Health informatics = umbrella (medical, nursing, dental, pharmacy)",
        "ar": "المظلة الكبيرة اللي تحتها medical وnursing وdental وpharmacy informatics"
      },
      {
        "en": "French \"informatique\" = computer science (information + automatic)",
        "ar": "كلمة informatique الفرنساوي معناها computer science (معلومات + أوتوماتيك)"
      },
      {
        "en": "Informatics = computer science + information science",
        "ar": "المعلوماتية = علوم كمبيوتر + علوم معلومات"
      },
      {
        "en": "ANA (2008): nursing + computer + information science → manage & communicate data, information, knowledge, wisdom",
        "ar": "تعريف ANA 2008: دمج 3 علوم لإدارة وتوصيل الداتا والمعلومة والمعرفة والحكمة"
      },
      {
        "en": "NI Model (4 disciplines): nursing, computer, information, cognitive science",
        "ar": "الـ 4 علوم حوالين المعلوماتية التمريضية — مفيش Political science"
      },
      {
        "en": "Goal: right information · right people · right time · right job · right cost",
        "ar": "الهدف: المعلومة الصح للناس الصح في الوقت الصح للشغلانة الصح بالتكلفة الصح"
      },
      {
        "en": "Five rights of information: information, person, time, place, amount (NOT price)",
        "ar": "حقوق المعلومة الخمسة آخرها amount مش price"
      },
      {
        "en": "Data (no interpretation) → Information (interpreted) → Knowledge → Wisdom",
        "ar": "داتا خام (بدون تفسير) ← معلومة متفسّرة ومنظمة ← معرفة ← حكمة"
      },
      {
        "en": "ANA specialty recognition: 1992 (NOT 1982) · 1990s: bioinformatics",
        "ar": "اعتراف ANA كتخصص سنة 1992 (مش 1982) · والتسعينات اتعرفت بـ bioinformatics"
      }
    ]
  },
  {
    "id": 2,
    "en": "Health Care Information Technology",
    "ar": "تكنولوجيا معلومات الرعاية الصحية",
    "accent": "#0369a1",
    "summary": [
      {
        "en": "HIT = hardware + software for storage, retrieval, sharing & use of health info",
        "ar": "معالجة المعلومات بالأجهزة والبرامج لتخزين واسترجاع ومشاركة واستخدام المعلومات الصحية"
      },
      {
        "en": "Technology systems = hardware, software, help desk · HIT = info flow & system design",
        "ar": "نظم التكنولوجيا = أجهزة وبرامج وhelp desk · أما تكنولوجيا المعلومات = تدفق المعلومات وتصميم النظام"
      },
      {
        "en": "Document imaging technician: paper → electronic + check quality",
        "ar": "فني التصوير: يحوّل الورق لإلكتروني ويراجع جودة التحويل"
      },
      {
        "en": "RHIT certification ← AHIMA · MPM software = clerical (appointments, insurance)",
        "ar": "شهادة RHIT من AHIMA · وبرنامج MPM للشغل الإداري (مواعيد وتأمين)"
      },
      {
        "en": "HIE (Health Information Exchange) = allows facilities to access common records",
        "ar": "تبادل المعلومات الصحية بيسمح للمنشآت توصل لسجلات مشتركة"
      },
      {
        "en": "Barriers: Infrastructure (poor internet) · Social/Cultural (digital gap, e-readiness) · Organizational (resistance of higher positions)",
        "ar": "العوائق: بنية تحتية (ضعف النت) · اجتماعية/ثقافية (فجوة رقمية وجاهزية) · تنظيمية (مقاومة القيادات العليا)"
      },
      {
        "en": "Standards: Standard 1 = Assessment (1–6 = nursing process) · Standard 7 = Ethics",
        "ar": "المعيار 1 = التقييم (من 1 لـ 6 خطوات العملية التمريضية) · المعيار 7 = الأخلاقيات"
      },
      {
        "en": "Beginning nurse = basic computer skills + use tech for care, communication & decision support",
        "ar": "الممرض المبتدئ: مهارات كمبيوتر أساسية واستخدام التكنولوجيا في الرعاية والتواصل ودعم القرار"
      }
    ]
  },
  {
    "id": 3,
    "en": "Electronic Patient Record",
    "ar": "السجل الإلكتروني للمريض",
    "accent": "#1d4ed8",
    "summary": [
      {
        "en": "Patient record = amalgam of all data during a patient's course in healthcare",
        "ar": "خليط كل البيانات اللي اتجمعت واتعملت طول رحلة المريض في النظام الصحي"
      },
      {
        "en": "Paper record: easy, simple, no training, no downtime — BUT no simultaneous use",
        "ar": "السجل الورقي سهل ومفيش downtime ولا تدريب، لكن مينفعش أكتر من حد يستخدمه في نفس الوقت"
      },
      {
        "en": "Paper is organized chronologically (NOT by problem) · unavailable 10–30% of the time",
        "ar": "الورقي متنظم بالترتيب الزمني (مش بالمشكلة) · ومش متاح 10–30% من الوقت بسبب نقله"
      },
      {
        "en": "Hybrid record = electronic + paper → needs EXTRA staff (does NOT remove extra staff)",
        "ar": "الهجين = إلكتروني + ورقي ← محتاج طاقم زيادة يمسك الاتنين"
      },
      {
        "en": "1991 IOM report: \"The Computer-Based Patient Record: An Essential Technology for Health Care\"",
        "ar": "أول اعتماد حقيقي للسجلات الإلكترونية كان تقرير IOM سنة 1991"
      },
      {
        "en": "EMR = single facility (clinic/office) · EHR = digital & shareable across settings",
        "ar": "EMR داخل منشأة واحدة فقط · أما EHR رقمي وقابل للمشاركة بين أماكن مختلفة"
      },
      {
        "en": "NHSE 1998 Level 4 = knowledge bases, guidelines, alerts, expert system support",
        "ar": "المستوى الرابع = دعم القرار (قواعد معرفة، إرشادات، تنبيهات، نظم خبيرة)"
      },
      {
        "en": "Failure to update EMR immediately → other providers rely on inaccurate data",
        "ar": "عدم التحديث الفوري للسجل الإلكتروني بيخلي غيرك يعتمد على بيانات غير دقيقة"
      }
    ]
  },
  {
    "id": 4,
    "en": "Informatics Security & Confidentiality",
    "ar": "أمن وسرية المعلومات",
    "accent": "#b45309",
    "summary": [
      {
        "en": "Confidentiality = protecting info so unauthorized persons cannot access it",
        "ar": "السرية: حماية المعلومات بحيث الشخص غير المصرّح له ميوصلهاش"
      },
      {
        "en": "Bell-LaPadula = most common confidentiality model",
        "ar": "أشهر نموذج لوصف تطبيق السرية هو Bell-LaPadula"
      },
      {
        "en": "Objects = files, records, programs, equipment · Subjects = persons, processes, devices",
        "ar": "الملفات والسجلات والبرامج والأجهزة = Objects · أما الأشخاص والعمليات = Subjects"
      },
      {
        "en": "Access control rules: which operation, on which object, by which subject",
        "ar": "قواعد التحكم في الوصول تحدد: أنهي عملية، على أنهي Object، بواسطة أنهي Subject"
      },
      {
        "en": "CIA Triad = Confidentiality, Integrity, Availability (primary focus of info security)",
        "ar": "مثلث أمن المعلومات CIA: السرية والسلامة والإتاحة"
      },
      {
        "en": "Residual risk = remaining risk after countermeasures (cannot eliminate ALL risk)",
        "ar": "الخطر المتبقي بعد تطبيق إجراءات الحماية — ومستحيل نلغي كل المخاطر تماماً"
      },
      {
        "en": "Gordon-Loeb model = mathematical economic model balancing security vs. cost",
        "ar": "نموذج اقتصادي رياضي بيوازن بين مستوى أمن المعلومات وتكلفته"
      },
      {
        "en": "Most vulnerable point = the human (user, operator, designer) · Public responsibility may justify breaching confidentiality",
        "ar": "أضعف نقطة هي الإنسان · والمسؤولية العامة ممكن تبرر كسر السرية للصحة العامة والأبحاث ومحاربة الاحتيال"
      }
    ]
  },
  {
    "id": 5,
    "en": "Telehealth & Telenursing",
    "ar": "الرعاية والتمريض عن بُعد",
    "accent": "#0e7490",
    "summary": [
      {
        "en": "Telehealth (CCHP) = broad variety of technologies & tactics (NOT one specific service)",
        "ar": "التيلي هيلث مجموعة واسعة من التقنيات والأساليب (مش خدمة واحدة محددة)"
      },
      {
        "en": "Video conferencing → consulting, mental health evaluations, basic ailments",
        "ar": "مكالمات الفيديو أنسب للاستشارات والتقييم النفسي وتشخيص الأمراض البسيطة"
      },
      {
        "en": "Remote patient monitoring → BP, blood sugar, heart rate (reduces appointments)",
        "ar": "المتابعة عن بُعد بتراقب الضغط والسكر والنبض وتقلل الزيارات"
      },
      {
        "en": "Mobile health (mHealth) → smartphone/tablet apps tracking calories & exercise",
        "ar": "تطبيقات الموبايل والتابلت لمتابعة السعرات والرياضة = Mobile health"
      },
      {
        "en": "Digital transmission → read radiology scans from anywhere (no physical presence)",
        "ar": "النقل الرقمي يخلّي الطبيب يقرأ الأشعة من أي مكان بدون وجوده في القسم"
      },
      {
        "en": "Disadvantage of telehealth → reduced continuity of care (different provider each time)",
        "ar": "من عيوب التيلي هيلث ضعف استمرارية الرعاية لأن المريض ممكن يكلم مقدم خدمة مختلف كل مرة"
      },
      {
        "en": "Telenursing = IT in nursing whenever physical distance exists · helps nurse shortages",
        "ar": "استخدام التكنولوجيا في التمريض عند وجود مسافة فعلية · ويساعد في حل نقص الممرضين"
      },
      {
        "en": "Licence needed in BOTH nurse's AND patient's country · raises legal, ethical & regulatory issues",
        "ar": "يحتاج ترخيص في بلد الممرض وبلد المريض معاً · ويثير قضايا قانونية وأخلاقية وتنظيمية"
      }
    ]
  },
  {
    "id": 6,
    "en": "Artificial Intelligence",
    "ar": "الذكاء الاصطناعي في الرعاية الصحية",
    "accent": "#047857",
    "summary": [
      {
        "en": "AI = simulation of human intelligence in machines programmed to think & mimic humans",
        "ar": "محاكاة الذكاء البشري في آلات مبرمجة تفكر وتقلّد أفعال الإنسان"
      },
      {
        "en": "Term \"AI\" coined in 1956 by John McCarthy · Deep Blue beat chess champion in 1997",
        "ar": "صاغ المصطلح John McCarthy سنة 1956 · وDeep Blue غلب بطل الشطرنج سنة 1997"
      },
      {
        "en": "Weak AI = one particular job (chess, Siri/Alexa) · Strong AI = human-like tasks without intervention",
        "ar": "الضعيف لمهمة واحدة فقط (الشطرنج) · القوي لمهام بشرية معقدة بدون تدخل"
      },
      {
        "en": "AiCure (NIH) = smartphone webcam + AI to confirm patients take prescriptions",
        "ar": "تطبيق AiCure يستخدم كاميرا الموبايل والذكاء الاصطناعي للتأكد إن المريض بياخد علاجه"
      },
      {
        "en": "Baidu's LinearFold = predicted SARS-CoV-2 RNA sequence in 27 SECONDS (NOT minutes)",
        "ar": "خوارزمية LinearFold توقّعت تسلسل RNA لفيروس كورونا في 27 ثانية (مش دقيقة)"
      },
      {
        "en": "Robots can collect vital signs, provide ambulation support & administer medications",
        "ar": "الروبوتات تقدر تقيس العلامات الحيوية وتساعد في الحركة وتدّي الأدوية"
      },
      {
        "en": "8–16% of nurses' time = non-nursing duties · AI is still at an infant level & raises ethical issues",
        "ar": "8–16% من وقت الممرض مهام غير تمريضية · والذكاء الاصطناعي لسه في مرحلة الرضيع وله قضايا أخلاقية"
      }
    ]
  },
  {
    "id": 7,
    "en": "Network (Clinical) Integration",
    "ar": "التكامل الإكلينيكي للشبكات",
    "accent": "#4338ca",
    "summary": [
      {
        "en": "Clinical integration = health network using proven protocols → improve care, decrease cost, show value",
        "ar": "شبكة صحية بتشتغل مع بعض ببروتوكولات مثبتة لتحسين الرعاية وتقليل التكلفة وإثبات القيمة"
      },
      {
        "en": "NOT solely to negotiate better rates · Incentives paid AFTER performance is achieved",
        "ar": "مش هدفه التفاوض على أسعار أعلى بس · والحوافز بتتحسب وتتوزع بعد تحقق الأداء (مش قبله)"
      },
      {
        "en": "IPA = owned & operated ONLY by physician partners · PHO = joint venture (health system + medical staffs)",
        "ar": "IPA مملوكة ومُدارة بأطباء شركاء فقط · أما PHO مشروع مشترك بين النظام الصحي والطاقم الطبي"
      },
      {
        "en": "Patient registry = clinical repository specific to a disease, implant, or drug",
        "ar": "مخزن معلومات إكلينيكية خاصة بمرض معيّن أو جهاز مزروع أو دواء"
      },
      {
        "en": "Nurse role = identifying and defining data elements that an interface can supply",
        "ar": "الممرض له دور في تحديد وتعريف عناصر البيانات اللي بيوفّرها الـ interface"
      }
    ]
  },
  {
    "id": 8,
    "en": "Smart Hospital",
    "ar": "المستشفى الذكي",
    "accent": "#0f766e",
    "summary": [
      {
        "en": "Smart hospital = optimized, automated ICT assets based on Internet of Things (IoT)",
        "ar": "قائم على الأتمتة وبيئة ICT مترابطة خصوصاً إنترنت الأشياء IoT (مش الورق والمراجعة اليدوية)"
      },
      {
        "en": "GREEN + SAFE = SMART → structural & operational safety + green interventions at reasonable cost-benefit",
        "ar": "أخضر + آمن = ذكي: يربط الأمان الإنشائي والتشغيلي بالتدخلات الخضراء بتكلفة معقولة"
      },
      {
        "en": "Reduces greenhouse gas emissions, electricity & water bills",
        "ar": "بيقلل انبعاثات الغازات وفواتير الكهرباء والمياه"
      },
      {
        "en": "RTLS in ICU → monitors hand-washing compliance via tagged staff & dispenser sensors",
        "ar": "نظام التتبع الفوري RTLS في العناية لمتابعة غسيل الأيدي ببادج الطاقم وسنسور المطهّر"
      },
      {
        "en": "SCOT (Smart Cyber Operating Theater) = cutting-edge OR with high-performance computing & networking",
        "ar": "غرفة عمليات ذكية متطورة بحوسبة عالية الأداء وشبكات لتحسين الأمان والكفاءة"
      },
      {
        "en": "One device per caregiver (NOT several) · Badge sensors show caregiver name & title on patient TV · Patient-centred room",
        "ar": "جهاز واحد بدل عدة أجهزة · سنسور البادج يظهر الاسم والوظيفة على شاشة المريض · الغرفة متمركزة حول المريض"
      }
    ]
  }
];

const QUESTIONS = [
  {
    "id": 1,
    "lecture": 1,
    "type": "mcq",
    "q": "In the 1970s, the phrase \"medical computer science\" was used to refer to:",
    "ans": "B",
    "trigger": "\"medical computer science\"",
    "cueLeft": "1970s \"medical computer science\"",
    "cueRight": "subdivision of CS applied to medical topics",
    "ar": "في السبعينات كان مصطلح \"medical computer science\" معناه فرع من علوم الكمبيوتر بيطبّق أساليبه على المواضيع الطبية.",
    "options": {
      "A": "the use of computers to manage hospital budgets",
      "B": "the subdivision of computer science that applies the methods of the larger field to medical topics",
      "C": "the training of nurses in keyboard skills",
      "D": "the design of hospital buildings"
    }
  },
  {
    "id": 2,
    "lecture": 1,
    "type": "mcq",
    "q": "Which term became the preferred name by the late 1980s because it is broader than \"medical computing\" and focuses on the nature of medical information itself?",
    "ans": "A",
    "trigger": "late 1980s",
    "cueLeft": "Late 1980s preferred broader term",
    "cueRight": "Medical informatics",
    "ar": "أواخر الثمانينات بقى Medical informatics هو الاسم المفضّل لأنه أوسع من \"medical computing\" وبيركّز على طبيعة المعلومة الطبية.",
    "options": {
      "A": "Medical informatics",
      "B": "Bioinformatics",
      "C": "Bio-computation",
      "D": "Biomedical computing"
    }
  },
  {
    "id": 3,
    "lecture": 1,
    "type": "mcq",
    "q": "Health informatics is best described as:",
    "ans": "D",
    "trigger": "Health informatics",
    "cueLeft": "Health informatics (umbrella term)",
    "cueRight": "medical, nursing, dental & pharmacy informatics",
    "ar": "Health informatics هي المظلة الكبيرة اللي تحتها التخصصات الأربعة: medical وnursing وdental وpharmacy.",
    "options": {
      "A": "a synonym for hospital administration",
      "B": "the study of computer hardware",
      "C": "a branch of bioengineering",
      "D": "the umbrella term that includes medical, nursing, dental and pharmacy informatics"
    }
  },
  {
    "id": 4,
    "lecture": 1,
    "type": "mcq",
    "q": "The word \"informatics\" is derived from the French word \"informatique\", which means:",
    "ans": "C",
    "trigger": "\"informatique\"",
    "cueLeft": "French word \"informatique\" means",
    "cueRight": "computer science",
    "ar": "كلمة \"informatique\" بالفرنساوي معناها computer science — خد بالك \"automatic information\" ده فخ في الاختيارات!",
    "options": {
      "A": "data security",
      "B": "information management",
      "C": "computer science",
      "D": "automatic information"
    }
  },
  {
    "id": 5,
    "lecture": 1,
    "type": "mcq",
    "q": "Informatics is defined in the book as:",
    "ans": "B",
    "trigger": "Informatics is defined",
    "cueLeft": "Informatics = (in the book)",
    "cueRight": "computer science + information science",
    "ar": "المعلوماتية في الكتاب = علوم الكمبيوتر (computer science) + علوم المعلومات (information science).",
    "options": {
      "A": "nursing science plus medical science",
      "B": "computer science plus information science",
      "C": "information science plus statistics",
      "D": "computer science plus biology"
    }
  },
  {
    "id": 6,
    "lecture": 1,
    "type": "mcq",
    "q": "According to the ANA (2008) definition, nursing informatics integrates nursing science, computer science and information science in order to:",
    "ans": "A",
    "trigger": "ANA (2008)",
    "cueLeft": "ANA (2008) integrates 3 sciences to",
    "cueRight": "manage & communicate data, info, knowledge, wisdom",
    "ar": "تعريف ANA 2008: دمج 3 علوم (تمريض + كمبيوتر + معلومات) عشان ندير ونوصّل الـ 4 درجات: data ← information ← knowledge ← wisdom.",
    "options": {
      "A": "manage and communicate data, information, knowledge and wisdom in nursing practice",
      "B": "reduce the number of nurses required in hospitals",
      "C": "standardize nursing documentation forms",
      "D": "replace clinical judgement with automated systems"
    }
  },
  {
    "id": 7,
    "lecture": 1,
    "type": "mcq",
    "q": "Which of the following is NOT one of the four disciplines that surround nursing informatics in the nursing informatics model?",
    "ans": "D",
    "trigger": "NOT one of the four disciplines",
    "cueLeft": "NOT one of the 4 NI model disciplines",
    "cueRight": "Political science",
    "ar": "الـ 4 علوم حوالين المعلوماتية التمريضية: nursing وcomputer وinformation وcognitive — السياسة (Political science) مش منهم!",
    "options": {
      "A": "Cognitive science",
      "B": "Computer science",
      "C": "Nursing science",
      "D": "Political science"
    }
  },
  {
    "id": 8,
    "lecture": 1,
    "type": "mcq",
    "q": "The stated goal of nursing informatics is to deliver:",
    "ans": "C",
    "trigger": "stated goal of nursing informatics",
    "cueLeft": "Goal of nursing informatics",
    "cueRight": "right info · people · time · job · cost",
    "ar": "الهدف: توصيل المعلومة الصح للناس الصح في الوقت الصح عشان يعملوا الشغلانة الصح بالتكلفة الصح.",
    "options": {
      "A": "the lowest cost software to nursing schools",
      "B": "the most advanced technology to the largest hospital",
      "C": "the right information to the right people at the right time to do the right job at the right cost",
      "D": "the largest possible electronic record for every patient"
    }
  },
  {
    "id": 9,
    "lecture": 1,
    "type": "mcq",
    "q": "\"Data\" in nursing informatics is defined as:",
    "ans": "B",
    "trigger": "\"Data\"",
    "cueLeft": "\"Data\" definition",
    "cueRight": "objective entry without interpretation",
    "ar": "الداتا (Data) = إدخال خام موضوعي من غير أي تفسير (without interpretation).",
    "options": {
      "A": "information that has already been interpreted",
      "B": "an objective entry without interpretation",
      "C": "knowledge that has been formalized",
      "D": "a set of clinical guidelines"
    }
  },
  {
    "id": 10,
    "lecture": 1,
    "type": "mcq",
    "q": "When data are interpreted, organized or structured, they become:",
    "ans": "A",
    "trigger": "interpreted, organized or structured",
    "cueLeft": "Data interpreted, organized or structured",
    "cueRight": "information",
    "ar": "أول ما الداتا تتفسّر وتتنظم بتتحوّل لـ information، وبعدها knowledge، وبعدها wisdom.",
    "options": {
      "A": "information",
      "B": "knowledge",
      "C": "evidence",
      "D": "wisdom"
    }
  },
  {
    "id": 51,
    "lecture": 1,
    "type": "tf",
    "q": "Informatics was coined as a combination of \"information\" and \"automatic\" to describe the science of automating information interactions.",
    "ans": "True",
    "trigger": "\"information\" and \"automatic\"",
    "cueLeft": "Informatics = \"information\" + \"automatic\"",
    "cueRight": "TRUE ✔ (automating information interactions)",
    "ar": "صح — كلمة informatics اتكوّنت من information + automatic لوصف علم أتمتة التعامل مع المعلومات."
  },
  {
    "id": 52,
    "lecture": 1,
    "type": "tf",
    "q": "Nursing informatics was recognized as a specialty for registered nurses by the American Nurses Association in 1982.",
    "ans": "False",
    "trigger": "in 1982",
    "cueLeft": "ANA recognized NI specialty in 1982?",
    "cueRight": "FALSE ✘ (1992, not 1982)",
    "ar": "غلط — جمعية التمريض الأمريكية (ANA) اعترفت بيها كتخصص سنة 1992 مش 1982.",
    "wrongPart": "1982",
    "rightPart": "1992"
  },
  {
    "id": 53,
    "lecture": 1,
    "type": "tf",
    "q": "Information has five rights: right information, right person, right time, right place and right price.",
    "ans": "False",
    "trigger": "right price",
    "cueLeft": "Five rights include right price?",
    "cueRight": "FALSE ✘ (right amount, not right price)",
    "ar": "غلط — الخمسة هما: information, person, time, place, amount (مفيش price!).",
    "wrongPart": "right price",
    "rightPart": "right amount"
  },
  {
    "id": 54,
    "lecture": 1,
    "type": "tf",
    "q": "Knowledge is defined as an objective entry without interpretation.",
    "ans": "False",
    "trigger": "Knowledge",
    "cueLeft": "Knowledge = objective entry without interpretation?",
    "cueRight": "FALSE ✘ (that is Data, not Knowledge)",
    "ar": "غلط — الإدخال الموضوعي بدون تفسير ده تعريف الداتا (Data) مش المعرفة (Knowledge).",
    "wrongPart": "Knowledge",
    "rightPart": "Data"
  },
  {
    "id": 55,
    "lecture": 1,
    "type": "tf",
    "q": "By the 1990s, the use of informatics methods in biological work had become widely known as bioinformatics.",
    "ans": "True",
    "trigger": "1990s",
    "cueLeft": "1990s informatics in biological work",
    "cueRight": "TRUE ✔ (called bioinformatics)",
    "ar": "صح — في التسعينات استخدام طرق المعلوماتية في البيولوجي اتعرف على نطاق واسع بـ bioinformatics."
  },
  {
    "id": 56,
    "lecture": 1,
    "type": "tf",
    "q": "The elements of health care information are limited to the patient and the provider.",
    "ans": "False",
    "trigger": "limited to the patient and the provider",
    "cueLeft": "Health care info limited to patient & provider?",
    "cueRight": "FALSE ✘ (+ type of care, outcomes, processes & systems)",
    "ar": "غلط — عناصر المعلومات الصحية مش مقتصرة على المريض ومقدم الخدمة بس، بتشمل كمان نوع الرعاية والنتائج والعمليات والأنظمة.",
    "wrongPart": "limited to patient and provider",
    "rightPart": "also includes type of care, outcomes, processes & systems"
  },
  {
    "id": 57,
    "lecture": 1,
    "type": "tf",
    "q": "Information must be accurate, timely, accessible and understandable.",
    "ans": "True",
    "trigger": "accurate, timely, accessible and understandable",
    "cueLeft": "Four required qualities of information",
    "cueRight": "TRUE ✔ (accurate, timely, accessible, understandable)",
    "ar": "صح — لازم المعلومة تكون دقيقة وفي وقتها ومتاحة ومفهومة."
  },
  {
    "id": 58,
    "lecture": 1,
    "type": "tf",
    "q": "Electronic health records have already been adopted everywhere in the world.",
    "ans": "False",
    "trigger": "adopted everywhere in the world",
    "cueLeft": "EHRs already adopted everywhere in the world?",
    "cueRight": "FALSE ✘ (not yet adopted everywhere)",
    "ar": "غلط — السجلات الصحية الإلكترونية لسه متطبقتش في كل مكان في العالم.",
    "wrongPart": "already been adopted everywhere",
    "rightPart": "NOT yet adopted everywhere"
  },
  {
    "id": 11,
    "lecture": 2,
    "type": "mcq",
    "q": "Health information technology (HIT) is defined as the application of information processing, involving computer hardware and software, that deals with:",
    "ans": "D",
    "trigger": "Health information technology (HIT)",
    "cueLeft": "HIT (hardware + software) deals with",
    "cueRight": "storage, retrieval, sharing & use of health info",
    "ar": "HIT هي معالجة المعلومات بالأجهزة والبرامج لتخزين واسترجاع ومشاركة واستخدام البيانات الصحية للتواصل واتخاذ القرار.",
    "options": {
      "A": "the repair of hospital equipment only",
      "B": "nursing education programmes only",
      "C": "financial and billing records only",
      "D": "the storage, retrieval, sharing and use of health care information, health data and knowledge for communication and decision making"
    }
  },
  {
    "id": 12,
    "lecture": 2,
    "type": "mcq",
    "q": "Which field focuses on the hardware and software needed to keep a healthcare facility running, including help desk support and troubleshooting?",
    "ans": "C",
    "trigger": "help desk support and troubleshooting",
    "cueLeft": "Hardware, software, help desk & troubleshooting",
    "cueRight": "Healthcare technology systems",
    "ar": "الأجهزة والبرامج اللي بتشغّل المنشأة + الـ help desk وحل الأعطال = Healthcare technology systems.",
    "options": {
      "A": "Bioinformatics",
      "B": "Healthcare information technology",
      "C": "Healthcare technology systems",
      "D": "Health information management"
    }
  },
  {
    "id": 13,
    "lecture": 2,
    "type": "mcq",
    "q": "A document imaging technician is primarily responsible for:",
    "ans": "B",
    "trigger": "document imaging technician",
    "cueLeft": "Document imaging technician role",
    "cueRight": "paper → electronic + quality check",
    "ar": "فني التصوير المستندي وظيفته يحوّل الورق لإلكتروني (scanning) ويراجع جودة التحويل.",
    "options": {
      "A": "assigning clinical codes for reimbursement",
      "B": "converting paper documents into electronic form and checking the quality of the conversion",
      "C": "installing and maintaining network cables",
      "D": "designing clinical protocols"
    }
  },
  {
    "id": 14,
    "lecture": 2,
    "type": "mcq",
    "q": "The Registered Health Information Technician (RHIT) certification is offered through:",
    "ans": "A",
    "trigger": "RHIT",
    "cueLeft": "RHIT certification offered through",
    "cueRight": "AHIMA",
    "ar": "شهادة RHIT بتطلع من جمعية AHIMA (American Health Information Management Association).",
    "options": {
      "A": "the American Health Information Management Association (AHIMA)",
      "B": "the World Health Organization (WHO)",
      "C": "the Certified Information Systems Auditor (CISA) board",
      "D": "the American Nurses Association (ANA)"
    }
  },
  {
    "id": 15,
    "lecture": 2,
    "type": "mcq",
    "q": "Medical practice management (MPM) software is geared mainly toward:",
    "ans": "D",
    "trigger": "Medical practice management (MPM)",
    "cueLeft": "MPM software is geared toward",
    "cueRight": "clerical work (appointments & insurance)",
    "ar": "برامج MPM معمولة للشغل الإداري والمكتبي زي تنظيم المواعيد والتأكد من التأمين — مش للتشخيص الطبي.",
    "options": {
      "A": "interpreting radiology images",
      "B": "nursing research",
      "C": "clinical diagnosis and treatment decisions",
      "D": "the clerical work of a facility, such as organizing appointments and verifying insurance"
    }
  },
  {
    "id": 16,
    "lecture": 2,
    "type": "mcq",
    "q": "Which of the following is an infrastructural barrier to the adoption of health information technology in developing countries?",
    "ans": "C",
    "trigger": "infrastructural barrier",
    "cueLeft": "Infrastructural barrier to HIT",
    "cueRight": "poor internet availability",
    "ar": "ضعف الإنترنت (poor internet availability) عائق بنية تحتية — وباقي الاختيارات كلها حاجات إيجابية مش عوائق أصلاً!",
    "options": {
      "A": "an adequate supply of skilled personnel",
      "B": "strong national HIT policies",
      "C": "poor internet availability",
      "D": "highly motivated health workers"
    }
  },
  {
    "id": 17,
    "lecture": 2,
    "type": "mcq",
    "q": "The \"digital gap\" and \"e-readiness\" are described as which type of barrier to health information systems?",
    "ans": "B",
    "trigger": "\"digital gap\" and \"e-readiness\"",
    "cueLeft": "\"digital gap\" & \"e-readiness\" barrier type",
    "cueRight": "social and cultural barriers",
    "ar": "الفجوة الرقمية (digital gap) والجاهزية الإلكترونية (e-readiness) دول عوائق اجتماعية وثقافية.",
    "options": {
      "A": "infrastructural barriers",
      "B": "social and cultural barriers",
      "C": "financial barriers",
      "D": "legislative barriers"
    }
  },
  {
    "id": 18,
    "lecture": 2,
    "type": "mcq",
    "q": "Standard 1 of the Standards of Informatics Nurse Specialist Practice is:",
    "ans": "A",
    "trigger": "Standard 1",
    "cueLeft": "Standard 1 of Informatics Nurse Practice",
    "cueRight": "Assessment",
    "ar": "المعايير من 1 لـ 6 ماشية بنفس ترتيب العملية التمريضية، فأول معيار (Standard 1) هو Assessment.",
    "options": {
      "A": "Assessment",
      "B": "Evaluation",
      "C": "Ethics",
      "D": "Planning"
    }
  },
  {
    "id": 19,
    "lecture": 2,
    "type": "mcq",
    "q": "Which standard requires the informatics nurse to practise ethically?",
    "ans": "D",
    "trigger": "practise ethically",
    "cueLeft": "Standard requiring ethical practice",
    "cueRight": "Standard 7 (Ethics)",
    "ar": "Standard 7 هو معيار الأخلاقيات (Ethics) اللي بيتطلب ممارسة أخلاقية.",
    "options": {
      "A": "Standard 9",
      "B": "Standard 11",
      "C": "Standard 6",
      "D": "Standard 7"
    }
  },
  {
    "id": 20,
    "lecture": 2,
    "type": "mcq",
    "q": "In the informatics nurse competencies, the beginning nurse is expected to:",
    "ans": "C",
    "trigger": "beginning nurse",
    "cueLeft": "Beginning nurse competency",
    "cueRight": "basic computer skills + use tech for care",
    "ar": "الممرض المبتدئ مطلوب منه مهارات كمبيوتر أساسية واستخدام التكنولوجيا في الرعاية والتواصل — أما تصميم الأنظمة فشغل المتخصص.",
    "options": {
      "A": "design and select information systems",
      "B": "lead documentation system design decisions",
      "C": "have basic computer skills and use technology for care delivery, communication and decision support",
      "D": "evaluate the quality of population-based information sources"
    }
  },
  {
    "id": 59,
    "lecture": 2,
    "type": "tf",
    "q": "Health informatics deals with the resources, devices and methods required for optimizing the acquisition, storage, retrieval and use of information in health and biomedicine.",
    "ans": "True",
    "trigger": "resources, devices and methods",
    "cueLeft": "Health informatics optimizes acquisition, storage & use via",
    "cueRight": "TRUE ✔ (resources, devices & methods)",
    "ar": "صح — ده التعريف الرسمي لـ Health informatics بالظبط."
  },
  {
    "id": 60,
    "lecture": 2,
    "type": "tf",
    "q": "Health informatics tools include only computers, and never clinical guidelines or formal medical terminologies.",
    "ans": "False",
    "trigger": "only computers, and never clinical guidelines",
    "cueLeft": "Health informatics tools include ONLY computers?",
    "cueRight": "FALSE ✘ (+ clinical guidelines & medical terminologies)",
    "ar": "غلط — أدوات المعلوماتية الصحية مش كمبيوتر بس، بتشمل كمان الإرشادات الإكلينيكية والمصطلحات الطبية الرسمية.",
    "wrongPart": "only computers, never guidelines",
    "rightPart": "computers + clinical guidelines & formal medical terminologies"
  },
  {
    "id": 61,
    "lecture": 2,
    "type": "tf",
    "q": "Healthcare technology systems focus on managing the flow of information and on the design of the information system.",
    "ans": "False",
    "trigger": "Healthcare technology systems focus on managing the flow",
    "cueLeft": "Technology systems focus on info flow & system design?",
    "cueRight": "FALSE ✘ (that is Health Information Technology)",
    "ar": "غلط — إدارة تدفق المعلومات وتصميم النظام ده شغل Healthcare Information Technology، أما Technology Systems فتركّز على الأجهزة والبرامج والـ help desk.",
    "wrongPart": "Healthcare technology systems",
    "rightPart": "Healthcare information technology",
    "verifiedNote": "مُراجَع من السلايد (ص 46): Healthcare Technology Systems = الأجهزة والبرامج والـ help desk، بينما Healthcare Information Technology = تدفق المعلومات وتصميم النظام."
  },
  {
    "id": 62,
    "lecture": 2,
    "type": "tf",
    "q": "Health information exchanges are designed to prevent healthcare facilities from accessing common health records.",
    "ans": "False",
    "trigger": "prevent healthcare facilities from accessing",
    "cueLeft": "HIE prevents facilities from accessing common records?",
    "cueRight": "FALSE ✘ (allows access to common records)",
    "ar": "غلط — HIE معمول عشان يسمح للمنشآت إنها توصل لسجلات مشتركة مش يمنعها!",
    "wrongPart": "prevent accessing",
    "rightPart": "allow accessing common health records"
  },
  {
    "id": 63,
    "lecture": 2,
    "type": "tf",
    "q": "Poor internet availability is not considered a barrier to the adoption of health information technology.",
    "ans": "False",
    "trigger": "not considered a barrier",
    "cueLeft": "Poor internet is NOT a barrier to HIT?",
    "cueRight": "FALSE ✘ (it IS an infrastructural barrier)",
    "ar": "غلط — ضعف الإنترنت عائق أساسي من عوائق البنية التحتية لتبني HIT.",
    "wrongPart": "not considered a barrier",
    "rightPart": "IS an infrastructural barrier"
  },
  {
    "id": 64,
    "lecture": 2,
    "type": "tf",
    "q": "Transforming a paper-based health system into a computerized information system can be completed in a short period of time.",
    "ans": "False",
    "trigger": "short period of time",
    "cueLeft": "Paper → computerized system takes a short time?",
    "cueRight": "FALSE ✘ (takes a long period of time)",
    "ar": "غلط — التحويل من النظام الورقي لنظام إلكتروني بياخد وقت طويل مش قصير.",
    "wrongPart": "short period of time",
    "rightPart": "long period of time"
  },
  {
    "id": 65,
    "lecture": 2,
    "type": "tf",
    "q": "An organizational barrier to HIT is resistance from people in higher positions whose reporting needs are already satisfied by the existing system.",
    "ans": "True",
    "trigger": "resistance from people in higher positions",
    "cueLeft": "Resistance from people in higher positions",
    "cueRight": "TRUE ✔ (organizational barrier to HIT)",
    "ar": "صح — مقاومة القيادات العليا (اللي النظام الحالي مكفّي تقاريرهم بالفعل) ده عائق تنظيمي."
  },
  {
    "id": 38,
    "lecture": 3,
    "type": "mcq",
    "q": "The patient record is best described as:",
    "ans": "A",
    "trigger": "patient record",
    "cueLeft": "Patient record definition",
    "cueRight": "amalgam of all data during patient's course",
    "ar": "سجل المريض = خليط (amalgam) من كل البيانات اللي اتجمعت واتعملت طول رحلة المريض في النظام الصحي.",
    "options": {
      "A": "an amalgam of all the data acquired and created during a patient's course through the health care system",
      "B": "a billing statement for the insurer",
      "C": "a nursing care plan",
      "D": "a summary of the last admission only"
    }
  },
  {
    "id": 39,
    "lecture": 3,
    "type": "mcq",
    "q": "Which of the following is NOT an advantage of the paper-based medical record?",
    "ans": "D",
    "trigger": "NOT an advantage of the paper-based",
    "cueLeft": "NOT an advantage of paper record",
    "cueRight": "available for simultaneous use",
    "ar": "السجل الورقي ميزته إنه سهل ومش محتاج تدريب ومفيش downtime، لكن مينفعش أكتر من حد يستخدمه في نفس الوقت (simultaneous use).",
    "options": {
      "A": "it has no downtime",
      "B": "it does not require training",
      "C": "it is easy and simple to use",
      "D": "records are available for simultaneous use"
    }
  },
  {
    "id": 40,
    "lecture": 3,
    "type": "mcq",
    "q": "A hybrid medical record is:",
    "ans": "C",
    "trigger": "hybrid medical record",
    "cueLeft": "Hybrid medical record",
    "cueRight": "both electronic and paper documentation",
    "ar": "السجل الهجين (Hybrid) بيجمع بين التوثيق الإلكتروني والورقي مع بعض.",
    "options": {
      "A": "a record used only in research",
      "B": "a record kept only in paper form",
      "C": "a record consisting of both electronic and paper documentation",
      "D": "a record shared between hospitals by a health information exchange"
    }
  },
  {
    "id": 41,
    "lecture": 3,
    "type": "mcq",
    "q": "Electronic health records received their first real validation in a 1991 Institute of Medicine report entitled:",
    "ans": "B",
    "trigger": "1991 Institute of Medicine report",
    "cueLeft": "1991 IOM report title",
    "cueRight": "\"The Computer-Based Patient Record...\"",
    "ar": "تقرير معهد الطب (IOM) سنة 1991 اللي اعتمد السجلات الإلكترونية كان اسمه \"The Computer-Based Patient Record: An Essential Technology for Health Care\".",
    "options": {
      "A": "\"To Err Is Human\"",
      "B": "\"The Computer-Based Patient Record: An Essential Technology for Health Care\"",
      "C": "\"Crossing the Quality Chasm\"",
      "D": "\"The Future of Nursing\""
    }
  },
  {
    "id": 42,
    "lecture": 3,
    "type": "mcq",
    "q": "An electronic medical record (EMR) represents a medical record within:",
    "ans": "A",
    "trigger": "electronic medical record (EMR)",
    "cueLeft": "EMR represents a record within",
    "cueRight": "a single facility (office/clinic)",
    "ar": "EMR = سجل طبي جوه منشأة واحدة فقط (عيادة أو مستشفى) — أما EHR فبيتشارك بين منشآت متعددة.",
    "options": {
      "A": "a single facility, such as a doctor's office or a clinic",
      "B": "multiple countries at the same time",
      "C": "a research database only",
      "D": "all facilities in a country"
    }
  },
  {
    "id": 43,
    "lecture": 3,
    "type": "mcq",
    "q": "Which level of the EMR model (NHSE 1998) includes electronic access to knowledge bases, embedded guidelines, rules, electronic alerts and expert system support?",
    "ans": "D",
    "trigger": "knowledge bases, embedded guidelines",
    "cueLeft": "NHSE 1998: knowledge bases, alerts, expert system",
    "cueRight": "Level 4",
    "ar": "المستوى الرابع (Level 4) في نموذج NHSE 1998 هو مستوى دعم القرار: قواعد معرفة، إرشادات، تنبيهات، ونظم خبيرة.",
    "options": {
      "A": "Level 3",
      "B": "Level 6",
      "C": "Level 2",
      "D": "Level 4"
    }
  },
  {
    "id": 86,
    "lecture": 3,
    "type": "tf",
    "q": "The paper-based medical record is usually organized by problem rather than chronologically.",
    "ans": "False",
    "trigger": "by problem rather than chronologically",
    "cueLeft": "Paper record organized by problem (not chronologically)?",
    "cueRight": "FALSE ✘ (organized chronologically)",
    "ar": "غلط — السجل الورقي بيتنظّم عادةً بالترتيب الزمني (chronologically) مش حسب المشكلة.",
    "wrongPart": "by problem rather than chronologically",
    "rightPart": "chronologically (by time)"
  },
  {
    "id": 87,
    "lecture": 3,
    "type": "tf",
    "q": "Paper records are unavailable 10 to 30 percent of the time because of record movement.",
    "ans": "True",
    "trigger": "10 to 30 percent",
    "cueLeft": "Paper records unavailability due to movement",
    "cueRight": "TRUE ✔ (10 to 30 percent of the time)",
    "ar": "صح — السجلات الورقية بتكون غير متاحة بنسبة 10–30% من الوقت بسبب حركتها ونقلها."
  },
  {
    "id": 88,
    "lecture": 3,
    "type": "tf",
    "q": "A hybrid record removes the need for extra staff to maintain both manual and electronic records.",
    "ans": "False",
    "trigger": "removes the need for extra staff",
    "cueLeft": "Hybrid record removes need for extra staff?",
    "cueRight": "FALSE ✘ (needs extra staff for both systems)",
    "ar": "غلط — بالعكس، السجل الهجين بيحتاج موظفين زيادة عشان يتابعوا الورقي والإلكتروني مع بعض.",
    "wrongPart": "removes the need for extra staff",
    "rightPart": "NEEDS extra staff to maintain both"
  },
  {
    "id": 89,
    "lecture": 3,
    "type": "tf",
    "q": "An electronic health record is a record in digital format that is theoretically capable of being shared across different health care settings.",
    "ans": "True",
    "trigger": "shared across different health care settings",
    "cueLeft": "EHR digital record capability",
    "cueRight": "TRUE ✔ (shareable across different settings)",
    "ar": "صح — ده تعريف الـ EHR بالظبط: سجل رقمي قابل نظرياً للمشاركة بين أماكن الرعاية الصحية المختلفة.",
    "verifiedNote": "تصحيح مهم مُراجَع من السلايد (ص 156): ده التعريف الحرفي للـ EHR في المحاضرة وإجابته True 100%."
  },
  {
    "id": 90,
    "lecture": 3,
    "type": "tf",
    "q": "EHRs may include demographics, medical history, medication and allergies, immunization status, laboratory test results, radiology images, vital signs and billing information.",
    "ans": "True",
    "trigger": "demographics, medical history, medication and allergies",
    "cueLeft": "EHR data contents (demographics to billing)",
    "cueRight": "TRUE ✔ (history, allergies, labs, vitals, billing)",
    "ar": "صح — كل العناصر دي (البيانات الديموغرافية، التاريخ المرضي، الأدوية، الحساسية، التطعيمات، التحاليل، الأشعة، العلامات الحيوية، الفواتير) من محتويات الـ EHR."
  },
  {
    "id": 91,
    "lecture": 3,
    "type": "tf",
    "q": "One disadvantage of electronic medical records is that failure to update them immediately may lead other providers to rely on inaccurate data.",
    "ans": "True",
    "trigger": "failure to update them immediately",
    "cueLeft": "Risk of not updating EMR immediately",
    "cueRight": "TRUE ✔ (other providers rely on inaccurate data)",
    "ar": "صح — من عيوب السجل الإلكتروني إنه لو متحدثش فوراً، باقي مقدمي الرعاية ممكن يعتمدوا على بيانات غلط أو قديمة."
  },
  {
    "id": 26,
    "lecture": 4,
    "type": "mcq",
    "q": "Confidentiality is defined as:",
    "ans": "A",
    "trigger": "Confidentiality",
    "cueLeft": "Confidentiality definition",
    "cueRight": "unauthorized person cannot access info",
    "ar": "السرية (Confidentiality) = حماية المعلومات في النظام عشان الشخص غير المصرّح له ميوصلهاش.",
    "options": {
      "A": "the protection of information in the system so that an unauthorized person cannot access it",
      "B": "the continuous availability of the system",
      "C": "the speed of data transmission",
      "D": "the accuracy and completeness of stored data"
    }
  },
  {
    "id": 27,
    "lecture": 4,
    "type": "mcq",
    "q": "The most commonly used model for describing the enforcement of confidentiality is the:",
    "ans": "D",
    "trigger": "enforcement of confidentiality",
    "cueLeft": "Most common confidentiality model",
    "cueRight": "Bell-LaPadula model",
    "ar": "أشهر نموذج لوصف تطبيق السرية هو نموذج Bell-LaPadula.",
    "options": {
      "A": "CIA triad",
      "B": "Gordon-Loeb model",
      "C": "access control model",
      "D": "Bell-LaPadula model"
    }
  },
  {
    "id": 28,
    "lecture": 4,
    "type": "mcq",
    "q": "In the Bell-LaPadula model, files, records, programs and equipment are described as:",
    "ans": "C",
    "trigger": "files, records, programs and equipment",
    "cueLeft": "Bell-LaPadula: files, records, programs, equipment",
    "cueRight": "objects",
    "ar": "في Bell-LaPadula: الملفات والسجلات والبرامج والأجهزة هي Objects، أما الأشخاص والعمليات فهي Subjects.",
    "options": {
      "A": "threats",
      "B": "subjects",
      "C": "objects",
      "D": "operations"
    }
  },
  {
    "id": 29,
    "lecture": 4,
    "type": "mcq",
    "q": "In the access control model, a set of rules specifies:",
    "ans": "B",
    "trigger": "access control model",
    "cueLeft": "Access control model rules specify",
    "cueRight": "which operation · on which object · by which subject",
    "ar": "قواعد التحكم في الوصول بتحدد: أنهي عملية (operation) تتعمل على أنهي ملف/جهاز (object) بواسطة أنهي شخص (subject).",
    "options": {
      "A": "the cost of the information system",
      "B": "which operation may be performed on an object by which subject",
      "C": "the training needs of the staff",
      "D": "the physical layout of the server room"
    }
  },
  {
    "id": 30,
    "lecture": 4,
    "type": "mcq",
    "q": "The CIA triad of information security refers to:",
    "ans": "A",
    "trigger": "CIA triad",
    "cueLeft": "CIA triad stands for",
    "cueRight": "confidentiality, integrity & availability",
    "ar": "مثلث CIA = Confidentiality (سرية) + Integrity (سلامة) + Availability (إتاحة).",
    "options": {
      "A": "confidentiality, integrity and availability",
      "B": "confidentiality, identity and authentication",
      "C": "cost, integrity and accountability",
      "D": "control, information and access"
    }
  },
  {
    "id": 31,
    "lecture": 4,
    "type": "mcq",
    "q": "Residual risk is:",
    "ans": "D",
    "trigger": "Residual risk",
    "cueLeft": "Residual risk definition",
    "cueRight": "remaining risk after countermeasures",
    "ar": "الخطر المتبقي (Residual risk) = الخطر اللي بيفضل موجود بعد ما نطبّق إجراءات الحماية.",
    "options": {
      "A": "the total risk measured before the assessment",
      "B": "a risk that leadership chooses to deny",
      "C": "risk that has been transferred to another business by insurance",
      "D": "the remaining risk after countermeasures have been applied"
    }
  },
  {
    "id": 32,
    "lecture": 4,
    "type": "mcq",
    "q": "The Gordon-Loeb model provides:",
    "ans": "C",
    "trigger": "Gordon-Loeb model",
    "cueLeft": "Gordon-Loeb model provides",
    "cueRight": "mathematical economic model: security vs. cost",
    "ar": "نموذج Gordon-Loeb هو نموذج اقتصادي رياضي بيوازن بين أمن المعلومات وتكلفة الحماية.",
    "options": {
      "A": "a standard for EHR interoperability",
      "B": "a nursing care pathway for chronic disease",
      "C": "a mathematical economic approach for balancing information security against cost",
      "D": "a method for telephone triage"
    }
  },
  {
    "id": 73,
    "lecture": 4,
    "type": "tf",
    "q": "Confidentiality is the protection of information in the system so that an unauthorized person cannot access it.",
    "ans": "True",
    "trigger": "unauthorized person cannot access it",
    "cueLeft": "Protection so unauthorized persons cannot access info",
    "cueRight": "TRUE ✔ (definition of confidentiality)",
    "ar": "صح — ده تعريف السرية (Confidentiality) بالظبط."
  },
  {
    "id": 74,
    "lecture": 4,
    "type": "tf",
    "q": "Positive identification of each system user is essential for the effectiveness of policies that specify who is allowed to access which data items.",
    "ans": "True",
    "trigger": "Positive identification of each system user",
    "cueLeft": "Essential for user access-control policies",
    "cueRight": "TRUE ✔ (positive identification of each user)",
    "ar": "صح — تحديد هوية كل مستخدم بشكل واضح أساسي عشان سياسات «مين مسموح له يشوف إيه» تنجح."
  },
  {
    "id": 75,
    "lecture": 4,
    "type": "tf",
    "q": "In the Bell-LaPadula model, subjects are the files, records and programs that contain information.",
    "ans": "False",
    "trigger": "subjects are the files, records and programs",
    "cueLeft": "Bell-LaPadula: subjects = files, records & programs?",
    "cueRight": "FALSE ✘ (those are objects, not subjects)",
    "ar": "غلط — الملفات والسجلات والبرامج هي Objects مش Subjects (الـ Subjects هما الأشخاص والعمليات).",
    "wrongPart": "subjects",
    "rightPart": "objects"
  },
  {
    "id": 76,
    "lecture": 4,
    "type": "tf",
    "q": "Information security's primary focus is the balanced protection of the confidentiality, integrity and availability of data.",
    "ans": "True",
    "trigger": "balanced protection of the confidentiality, integrity and availability",
    "cueLeft": "Primary focus of information security",
    "cueRight": "TRUE ✔ (balanced protection of CIA)",
    "ar": "صح — التركيز الأساسي لأمن المعلومات هو الحماية المتوازنة لمثلث CIA (السرية والسلامة والإتاحة).",
    "verifiedNote": "تصحيح مهم مُراجَع من السلايد: الجملة صحيحة 100% (True) — نسخة PDF قديمة كانت طابعة شارة False بالخطأ رغم إن شرحها نفسه بيؤكد إنها True."
  },
  {
    "id": 77,
    "lecture": 4,
    "type": "tf",
    "q": "It is possible to identify all risks and to eliminate all risk.",
    "ans": "False",
    "trigger": "possible to identify all risks and to eliminate all risk",
    "cueLeft": "Possible to identify & eliminate ALL risk?",
    "cueRight": "FALSE ✘ (NOT possible → residual risk always remains)",
    "ar": "غلط — مستحيل نحدد كل المخاطر أو نلغيها 100%، ودايماً بيفضل خطر متبقي (residual risk).",
    "wrongPart": "possible to eliminate all risk",
    "rightPart": "NOT possible (residual risk remains)"
  },
  {
    "id": 78,
    "lecture": 4,
    "type": "tf",
    "q": "Research shows that the most vulnerable point in most information systems is the human user, operator or designer.",
    "ans": "True",
    "trigger": "human user, operator or designer",
    "cueLeft": "Most vulnerable point in most info systems",
    "cueRight": "TRUE ✔ (human user, operator or designer)",
    "ar": "صح — الأبحاث بتثبت إن أضعف نقطة في أغلب أنظمة المعلومات هي العنصر البشري (المستخدم أو المشغّل أو المصمم).",
    "verifiedNote": "تصحيح مهم مُراجَع من السلايد (ص 141 واختياري ص 120): الجملة مطابقة حرفياً للمحاضرة وإجابتها True 100%."
  },
  {
    "id": 79,
    "lecture": 4,
    "type": "tf",
    "q": "Under the principle of public responsibility, confidentiality may be breached to support national priorities such as public health, research, promoting quality care and combating fraud and abuse.",
    "ans": "True",
    "trigger": "public responsibility",
    "cueLeft": "Public health, research, quality & anti-fraud",
    "cueRight": "TRUE ✔ (public responsibility may breach confidentiality)",
    "ar": "صح — تحت مبدأ المسؤولية العامة، يجوز كسر السرية لأولويات قومية زي الصحة العامة والأبحاث وجودة الرعاية ومحاربة الاحتيال."
  },
  {
    "id": 21,
    "lecture": 5,
    "type": "mcq",
    "q": "Telehealth, as defined by the Center for Connected Health Policy, is:",
    "ans": "B",
    "trigger": "Center for Connected Health Policy",
    "cueLeft": "Telehealth (CCHP definition)",
    "cueRight": "broad variety of technologies & tactics",
    "ar": "حسب CCHP، التيلي هيلث مجموعة واسعة من التقنيات والأساليب لتقديم خدمات طبية وصحية وتعليمية افتراضية — مش خدمة واحدة.",
    "options": {
      "A": "one specific service provided only by physicians",
      "B": "a broad variety of technologies and tactics used to deliver virtual medical, health and education services",
      "C": "a type of hospital ward",
      "D": "a method of paper record keeping"
    }
  },
  {
    "id": 22,
    "lecture": 5,
    "type": "mcq",
    "q": "Which type of telehealth uses technology designed to monitor a patient's blood pressure, blood sugar or heart rate and reduces the need for numerous appointments?",
    "ans": "A",
    "trigger": "blood pressure, blood sugar or heart rate",
    "cueLeft": "Monitors BP, blood sugar & heart rate",
    "cueRight": "Remote patient monitoring",
    "ar": "متابعة الضغط والسكر والنبض عن بُعد لتقليل عدد الزيارات = Remote patient monitoring.",
    "options": {
      "A": "Remote patient monitoring",
      "B": "Digital transmission",
      "C": "Mobile health",
      "D": "Video conferencing"
    }
  },
  {
    "id": 23,
    "lecture": 5,
    "type": "mcq",
    "q": "Smartphone and tablet applications that track calorie intake and exercise are an example of:",
    "ans": "D",
    "trigger": "calorie intake and exercise",
    "cueLeft": "Smartphone/tablet calorie & exercise apps",
    "cueRight": "mobile health (mHealth)",
    "ar": "تطبيقات الموبايل والتابلت اللي بتتابع السعرات الحرارية والرياضة = mobile health.",
    "options": {
      "A": "video conferencing",
      "B": "digital transmission",
      "C": "remote patient monitoring",
      "D": "mobile health"
    }
  },
  {
    "id": 24,
    "lecture": 5,
    "type": "mcq",
    "q": "Which of the following is a disadvantage of telehealth?",
    "ans": "C",
    "trigger": "disadvantage of telehealth",
    "cueLeft": "Disadvantage of telehealth",
    "cueRight": "reduced continuity of care",
    "ar": "عيب التيلي هيلث: ضعف استمرارية الرعاية لأن المريض ممكن يتواصل مع دكتور أو ممرض مختلف كل مرة.",
    "options": {
      "A": "decreased patient engagement",
      "B": "increased travel time for patients",
      "C": "reduced continuity of care, because patients may connect with a different provider each time",
      "D": "higher office space costs"
    }
  },
  {
    "id": 25,
    "lecture": 5,
    "type": "mcq",
    "q": "Telenursing is defined as the use of information technology in the provision of nursing services whenever:",
    "ans": "B",
    "trigger": "Telenursing",
    "cueLeft": "Telenursing occurs whenever",
    "cueRight": "physical distance exists (patient/nurses)",
    "ar": "التمريض عن بُعد = استخدام تكنولوجيا المعلومات في تقديم التمريض لما يكون فيه مسافة فعلية بين المريض والممرض أو بين الممرضين.",
    "options": {
      "A": "nurses work overtime",
      "B": "physical distance exists between the patient and the nurse, or between any number of nurses",
      "C": "patients are admitted to hospital",
      "D": "nurses are still students"
    }
  },
  {
    "id": 66,
    "lecture": 5,
    "type": "tf",
    "q": "Telehealth is one specific service rather than a collection of means to enhance care delivery.",
    "ans": "False",
    "trigger": "one specific service",
    "cueLeft": "Telehealth is one specific service?",
    "cueRight": "FALSE ✘ (a collection of means/technologies)",
    "ar": "غلط — التيلي هيلث مجموعة وسائل وتقنيات لتحسين الرعاية، مش خدمة واحدة محددة.",
    "wrongPart": "one specific service",
    "rightPart": "a collection of means / broad variety of technologies"
  },
  {
    "id": 67,
    "lecture": 5,
    "type": "tf",
    "q": "Video conferencing is best used for consulting, conducting mental health evaluations and diagnosing basic ailments.",
    "ans": "True",
    "trigger": "consulting, conducting mental health evaluations",
    "cueLeft": "Video conferencing is best used for",
    "cueRight": "TRUE ✔ (consulting, mental health, basic ailments)",
    "ar": "صح — جملة السلايد حرفياً بتقول إن الفيديو كونفرنس أنسب للاستشارات والتقييم النفسي وتشخيص الأمراض البسيطة.",
    "verifiedNote": "مُراجَع من السلايد (ص 93): الجملة مطابقة حرفياً لنص المحاضرة، والإجابة الصحيحة True (لو صادفت نسخة قديمة كاتباها False فده خطأ مفتاح)."
  },
  {
    "id": 68,
    "lecture": 5,
    "type": "tf",
    "q": "Digital transmission requires the provider to be physically present in the radiology department in order to read a scan.",
    "ans": "False",
    "trigger": "physically present in the radiology department",
    "cueLeft": "Digital transmission requires being in radiology dept?",
    "cueRight": "FALSE ✘ (read scans from anywhere)",
    "ar": "غلط — فكرة النقل الرقمي أصلاً إن مقدم الخدمة يقرأ الأشعة من أي مكان بدون ما يكون موجود في قسم الأشعة.",
    "wrongPart": "must be physically present",
    "rightPart": "can read scans from anywhere"
  },
  {
    "id": 69,
    "lecture": 5,
    "type": "tf",
    "q": "Telenursing is a potential application of nursing informatics.",
    "ans": "True",
    "trigger": "potential application of nursing informatics",
    "cueLeft": "Telenursing relationship to nursing informatics",
    "cueRight": "TRUE ✔ (potential application of NI)",
    "ar": "صح — التمريض عن بُعد تطبيق محتمل من تطبيقات المعلوماتية التمريضية."
  },
  {
    "id": 70,
    "lecture": 5,
    "type": "tf",
    "q": "Telenursing may help solve increasing shortages of nurses.",
    "ans": "True",
    "trigger": "increasing shortages of nurses",
    "cueLeft": "Telenursing impact on nursing workforce",
    "cueRight": "TRUE ✔ (helps solve nurse shortages)",
    "ar": "صح — التمريض عن بُعد ممكن يساعد في حل مشكلة النقص المتزايد في أعداد الممرضين."
  },
  {
    "id": 71,
    "lecture": 5,
    "type": "tf",
    "q": "A telenurse needs a licence only in the country where the patient receiving telecare is located.",
    "ans": "False",
    "trigger": "only in the country where the patient",
    "cueLeft": "Telenurse needs licence ONLY in patient's country?",
    "cueRight": "FALSE ✘ (both nurse's AND patient's country)",
    "ar": "غلط — الممرض عن بُعد محتاج ترخيص في بلده وفي بلد المريض كمان، مش بلد المريض بس.",
    "wrongPart": "only in patient's country",
    "rightPart": "in BOTH nurse's and patient's country"
  },
  {
    "id": 72,
    "lecture": 5,
    "type": "tf",
    "q": "Telenursing practice raises no legal, ethical or regulatory issues.",
    "ans": "False",
    "trigger": "no legal, ethical or regulatory issues",
    "cueLeft": "Telenursing raises NO legal/ethical/regulatory issues?",
    "cueRight": "FALSE ✘ (raises legal, ethical & regulatory issues)",
    "ar": "غلط — ممارسة التمريض عن بُعد بتثير قضايا قانونية وأخلاقية وتنظيمية كتيرة.",
    "wrongPart": "no legal, ethical or regulatory issues",
    "rightPart": "raises legal, ethical and regulatory issues"
  },
  {
    "id": 33,
    "lecture": 6,
    "type": "mcq",
    "q": "Artificial intelligence is defined as:",
    "ans": "B",
    "trigger": "Artificial intelligence",
    "cueLeft": "Artificial intelligence definition",
    "cueRight": "simulation of human intelligence in machines",
    "ar": "الذكاء الاصطناعي = محاكاة الذكاء البشري في آلات مبرمجة إنها تفكر زي الإنسان وتقلّد أفعاله.",
    "options": {
      "A": "a hospital information system",
      "B": "the simulation of human intelligence in machines that are programmed to think like humans and mimic their actions",
      "C": "a branch of telemedicine",
      "D": "a confidentiality model"
    }
  },
  {
    "id": 34,
    "lecture": 6,
    "type": "mcq",
    "q": "The term \"artificial intelligence\" was coined in 1956 by:",
    "ans": "A",
    "trigger": "coined in 1956",
    "cueLeft": "Coined \"artificial intelligence\" (1956)",
    "cueRight": "John McCarthy",
    "ar": "اللي صاغ مصطلح Artificial Intelligence سنة 1956 هو John McCarthy.",
    "options": {
      "A": "John McCarthy",
      "B": "Bill Gates",
      "C": "Tim Berners-Lee",
      "D": "Alan Turing"
    }
  },
  {
    "id": 35,
    "lecture": 6,
    "type": "mcq",
    "q": "Weak artificial intelligence is described as a system designed to:",
    "ans": "D",
    "trigger": "Weak artificial intelligence",
    "cueLeft": "Weak AI is designed to",
    "cueRight": "carry out one particular job",
    "ar": "الذكاء الاصطناعي الضعيف (Weak AI) معمول لمهمة واحدة محددة فقط (زي لعبة الشطرنج أو Siri/Alexa).",
    "options": {
      "A": "replace all clinical staff",
      "B": "operate a self-driving car in every condition",
      "C": "perform any human-like task without a person intervening",
      "D": "carry out one particular job"
    }
  },
  {
    "id": 36,
    "lecture": 6,
    "type": "mcq",
    "q": "The AiCure app, created by the National Institutes of Health, uses a smartphone webcam and AI to:",
    "ans": "C",
    "trigger": "AiCure app",
    "cueLeft": "AiCure app (NIH) uses webcam + AI to",
    "cueRight": "confirm patients take their prescriptions",
    "ar": "تطبيق AiCure (من NIH) بيستخدم كاميرا الموبايل والذكاء الاصطناعي عشان يتأكد إن المريض بياخد أدويته الموصوفة.",
    "options": {
      "A": "schedule clinic appointments",
      "B": "diagnose skin lesions",
      "C": "confirm that patients are taking their prescriptions",
      "D": "predict the RNA sequence of a virus"
    }
  },
  {
    "id": 37,
    "lecture": 6,
    "type": "mcq",
    "q": "Which statement about AI in healthcare is supported by the book?",
    "ans": "B",
    "trigger": "supported by the book",
    "cueLeft": "Book's stance on AI in healthcare",
    "cueRight": "still at an infant level (needs time to match nurses)",
    "ar": "حسب الكتاب، الذكاء الاصطناعي في الرعاية الصحية لسه في مرحلة الطفولة (infant level) والروبوتات محتاجة وقت عشان توصل لمستوى الممرض.",
    "options": {
      "A": "AI has already replaced most nursing roles",
      "B": "AI is still at an infant level in healthcare and robots will take time to match the level of human nurses",
      "C": "AI eliminates all diagnostic errors",
      "D": "AI systems need no data to function"
    }
  },
  {
    "id": 80,
    "lecture": 6,
    "type": "tf",
    "q": "Strong artificial intelligence systems are designed to carry out one particular job, such as playing chess.",
    "ans": "False",
    "trigger": "Strong artificial intelligence",
    "cueLeft": "Strong AI = one particular job (chess)?",
    "cueRight": "FALSE ✘ (that is Weak AI, not Strong AI)",
    "ar": "غلط — اللي معمول لمهمة واحدة زي الشطرنج ده Weak AI، أما Strong AI فبيعمل مهام بشرية معقدة.",
    "wrongPart": "Strong artificial intelligence",
    "rightPart": "Weak artificial intelligence"
  },
  {
    "id": 81,
    "lecture": 6,
    "type": "tf",
    "q": "The supercomputer Deep Blue defeated the world chess champion in 1997.",
    "ans": "True",
    "trigger": "Deep Blue defeated the world chess champion in 1997",
    "cueLeft": "Supercomputer Deep Blue chess milestone",
    "cueRight": "TRUE ✔ (defeated world champion in 1997)",
    "ar": "صح — الكمبيوتر الفائق Deep Blue غلب بطل العالم في الشطرنج سنة 1997."
  },
  {
    "id": 82,
    "lecture": 6,
    "type": "tf",
    "q": "Baidu's LinearFold algorithm could predict the RNA sequence of the SARS-CoV-2 virus in 27 minutes.",
    "ans": "False",
    "trigger": "27 minutes",
    "cueLeft": "LinearFold predicted SARS-CoV-2 RNA in 27 minutes?",
    "cueRight": "FALSE ✘ (27 seconds, not 27 minutes)",
    "ar": "غلط — خوارزمية LinearFold من Baidu توقّعت التسلسل في 27 ثانية مش 27 دقيقة!",
    "wrongPart": "27 minutes",
    "rightPart": "27 seconds"
  },
  {
    "id": 83,
    "lecture": 6,
    "type": "tf",
    "q": "Robots can execute nursing functions such as collecting vital signs, providing ambulation support and administering medications.",
    "ans": "True",
    "trigger": "collecting vital signs, providing ambulation support",
    "cueLeft": "Nursing tasks robots can execute",
    "cueRight": "TRUE ✔ (vital signs, ambulation & meds)",
    "ar": "صح — الروبوتات بتقدر تنفّذ وظائف تمريضية زي قياس العلامات الحيوية والمساعدة في الحركة وإعطاء الأدوية.",
    "verifiedNote": "تصحيح مهم مُراجَع من السلايد (ص 199 و226): الجملة منقولة حرفياً من المحاضرة وإجابتها True 100%."
  },
  {
    "id": 84,
    "lecture": 6,
    "type": "tf",
    "q": "According to research cited in the book, 8 to 16 percent of the time nurses spend on the job is assigned to duties that are not specifically nursing duties.",
    "ans": "True",
    "trigger": "8 to 16 percent",
    "cueLeft": "Share of nurses' job time on non-nursing duties",
    "cueRight": "TRUE ✔ (8 to 16 percent)",
    "ar": "صح — الأبحاث المذكورة في الكتاب بتقول إن 8% إلى 16% من وقت الممرض بيروح في مهام غير تمريضية."
  },
  {
    "id": 85,
    "lecture": 6,
    "type": "tf",
    "q": "AI in healthcare raises no ethical issues.",
    "ans": "False",
    "trigger": "no ethical issues",
    "cueLeft": "AI in healthcare raises NO ethical issues?",
    "cueRight": "FALSE ✘ (AI raises ethical issues)",
    "ar": "غلط — الذكاء الاصطناعي في الرعاية الصحية بيثير قضايا أخلاقية مهمة.",
    "wrongPart": "no ethical issues",
    "rightPart": "raises ethical issues"
  },
  {
    "id": 44,
    "lecture": 7,
    "type": "mcq",
    "q": "Clinical integration is commonly defined as:",
    "ans": "C",
    "trigger": "Clinical integration",
    "cueLeft": "Clinical integration definition",
    "cueRight": "proven protocols → better care, lower cost, value",
    "ar": "التكامل الإكلينيكي = شبكة صحية بتشتغل مع بعض ببروتوكولات ومقاييس مثبتة لتحسين الرعاية وتقليل التكلفة وإثبات القيمة.",
    "options": {
      "A": "the transfer of patients between wards",
      "B": "the merging of hospital budgets and finances",
      "C": "a health network working together, using proven protocols and measures, to improve patient care, decrease cost and demonstrate value to the market",
      "D": "the purchase of new computer hardware by a hospital"
    }
  },
  {
    "id": 45,
    "lecture": 7,
    "type": "mcq",
    "q": "A physician-hospital organization is described as:",
    "ans": "B",
    "trigger": "physician-hospital organization",
    "cueLeft": "Physician-Hospital Organization (PHO)",
    "cueRight": "joint venture: health system + medical staffs",
    "ar": "PHO مشروع مشترك (joint venture) بين النظام الصحي والطاقم الطبي — خلي بالك \"physician partners only\" دي بتاعة IPA!",
    "options": {
      "A": "a practice owned and operated only by physician partners",
      "B": "a joint venture between a health system and its medical staffs",
      "C": "a subsidiary whose sole corporate member is the health system",
      "D": "a government regulatory body"
    }
  },
  {
    "id": 46,
    "lecture": 7,
    "type": "mcq",
    "q": "A patient registry is:",
    "ans": "A",
    "trigger": "patient registry",
    "cueLeft": "Patient registry definition",
    "cueRight": "repository specific to a disease, implant or drug",
    "ar": "Patient registry = مخزن بيحتفظ بمعلومات إكلينيكية خاصة بمرض معيّن أو جهاز مزروع (implant) أو دواء.",
    "options": {
      "A": "a repository that holds clinical information specific to a disease, disease process, implant or drug",
      "B": "a hospital billing system",
      "C": "a nursing staffing roster",
      "D": "a list of all patients admitted to a hospital"
    }
  },
  {
    "id": 92,
    "lecture": 7,
    "type": "tf",
    "q": "Creating a clinical integration network for the sole purpose of negotiating better rates is the main purpose of clinical integration.",
    "ans": "False",
    "trigger": "sole purpose of negotiating better rates",
    "cueLeft": "Clinical integration sole purpose = better rates?",
    "cueRight": "FALSE ✘ (purpose is better care, lower cost & value)",
    "ar": "غلط — الهدف الرئيسي من التكامل الإكلينيكي تحسين الرعاية وتقليل التكلفة، مش التفاوض على أسعار أحسن وبس.",
    "wrongPart": "sole purpose of negotiating better rates",
    "rightPart": "improving patient care, lowering cost & demonstrating value"
  },
  {
    "id": 93,
    "lecture": 7,
    "type": "tf",
    "q": "An independent practice association is owned and operated only by physician partners.",
    "ans": "True",
    "trigger": "only by physician partners",
    "cueLeft": "Independent Practice Association (IPA) ownership",
    "cueRight": "TRUE ✔ (owned & operated only by physician partners)",
    "ar": "صح — جمعية الممارسة المستقلة (IPA) مملوكة ومُدارة بواسطة أطباء شركاء فقط."
  },
  {
    "id": 94,
    "lecture": 7,
    "type": "tf",
    "q": "The calculation and distribution of clinical integration incentives to physicians occurs before performance is achieved.",
    "ans": "False",
    "trigger": "before performance is achieved",
    "cueLeft": "CI incentives paid BEFORE performance is achieved?",
    "cueRight": "FALSE ✘ (paid AFTER performance is achieved)",
    "ar": "غلط — حساب وتوزيع الحوافز للأطباء بيحصل بعد ما يتحقق الأداء (after) مش قبله!",
    "wrongPart": "before performance is achieved",
    "rightPart": "after performance is achieved"
  },
  {
    "id": 95,
    "lecture": 7,
    "type": "tf",
    "q": "The nurse has a role in identifying and defining data elements that an interface can supply.",
    "ans": "True",
    "trigger": "identifying and defining data elements",
    "cueLeft": "Nurse role in clinical integration interfaces",
    "cueRight": "TRUE ✔ (identifies & defines interface data elements)",
    "ar": "صح — الممرض له دور في تحديد وتعريف عناصر البيانات اللي يقدر الـ interface يوفّرها."
  },
  {
    "id": 47,
    "lecture": 8,
    "type": "mcq",
    "q": "A smart hospital relies on optimized and automated processes built on an ICT environment of interconnected assets, particularly based on:",
    "ans": "D",
    "trigger": "smart hospital",
    "cueLeft": "Smart hospital particularly based on",
    "cueRight": "the internet of things (IoT)",
    "ar": "المستشفى الذكي بيعتمد على أتمتة وبيئة ICT مترابطة، وخصوصاً إنترنت الأشياء (IoT).",
    "options": {
      "A": "fax machines",
      "B": "manual audits",
      "C": "paper records",
      "D": "the internet of things (IoT)"
    }
  },
  {
    "id": 48,
    "lecture": 8,
    "type": "mcq",
    "q": "In the phrase \"GREEN + SAFE = SMART\", a smart hospital links:",
    "ans": "C",
    "trigger": "\"GREEN + SAFE = SMART\"",
    "cueLeft": "\"GREEN + SAFE = SMART\" links",
    "cueRight": "safety + green interventions at reasonable cost-benefit",
    "ar": "معادلة أخضر + آمن = ذكي بتربط الأمان الإنشائي والتشغيلي بالتدخلات الخضراء الصديقة للبيئة بتكلفة مناسبة للفائدة.",
    "options": {
      "A": "insurance with billing",
      "B": "low cost with high patient volume",
      "C": "structural and operational safety with green interventions at a reasonable cost-to-benefit ratio",
      "D": "research with teaching"
    }
  },
  {
    "id": 49,
    "lecture": 8,
    "type": "mcq",
    "q": "Real-time locating systems (RTLS) in the ICU can be used to:",
    "ans": "B",
    "trigger": "Real-time locating systems (RTLS)",
    "cueLeft": "RTLS in the ICU is used to",
    "cueRight": "monitor hand-washing compliance (tags + sensors)",
    "ar": "نظام RTLS في العناية المركزة بيراقب الالتزام بغسيل الأيدي عن طريق بادج على الطاقم وسنسور في موزّع المطهّر.",
    "options": {
      "A": "replace the electronic medical record",
      "B": "monitor hand-washing compliance through tagged staff and sensors built into dispensers",
      "C": "sterilize surgical instruments",
      "D": "calculate patient bills"
    }
  },
  {
    "id": 50,
    "lecture": 8,
    "type": "mcq",
    "q": "The Smart Cyber Operating Theater (SCOT) is described as:",
    "ans": "A",
    "trigger": "Smart Cyber Operating Theater (SCOT)",
    "cueLeft": "SCOT (Smart Cyber Operating Theater)",
    "cueRight": "cutting-edge OR with high-performance computing",
    "ar": "SCOT هي غرفة عمليات ذكية متطورة بحوسبة عالية الأداء وشبكات لتحسين أمان وكفاءة العلاج.",
    "options": {
      "A": "a cutting-edge operating room for improving treatment safety and efficiency with high performance computing and networking",
      "B": "a robotic vacuum system for the ward",
      "C": "a type of bedside console in a patient room",
      "D": "a virtual reality game for nursing students"
    }
  },
  {
    "id": 96,
    "lecture": 8,
    "type": "tf",
    "q": "Smart hospitals rely mainly on paper-based documentation and manual audits.",
    "ans": "False",
    "trigger": "paper-based documentation and manual audits",
    "cueLeft": "Smart hospitals rely on paper & manual audits?",
    "cueRight": "FALSE ✘ (rely on IoT & automated ICT processes)",
    "ar": "غلط — المستشفى الذكي بيعتمد على الأتمتة وإنترنت الأشياء (IoT)، مش التوثيق الورقي والمراجعة اليدوية.",
    "wrongPart": "paper-based documentation and manual audits",
    "rightPart": "IoT and automated ICT processes"
  },
  {
    "id": 97,
    "lecture": 8,
    "type": "tf",
    "q": "Smart hospitals can reduce greenhouse gas emissions and reduce electricity and water bills.",
    "ans": "True",
    "trigger": "reduce greenhouse gas emissions",
    "cueLeft": "Environmental & utility benefit of smart hospitals",
    "cueRight": "TRUE ✔ (reduces emissions, electricity & water bills)",
    "ar": "صح — المستشفيات الذكية بتقلل انبعاثات الغازات الدفيئة وبتوفّر في فواتير الكهرباء والمياه."
  },
  {
    "id": 98,
    "lecture": 8,
    "type": "tf",
    "q": "In a smart hospital, caregivers are expected to carry several separate devices such as a phone, pager, beeper and nurse call system.",
    "ans": "False",
    "trigger": "carry several separate devices",
    "cueLeft": "Smart hospital caregivers carry several devices?",
    "cueRight": "FALSE ✘ (carry ONE integrated device)",
    "ar": "غلط — الهدف في المستشفى الذكي إن الممرض يشيل جهاز واحد شامل بدل التليفون والبيجر والبيبر وجهاز النداء.",
    "wrongPart": "carry several separate devices",
    "rightPart": "carry ONE unified device"
  },
  {
    "id": 99,
    "lecture": 8,
    "type": "tf",
    "q": "Sensors in caregivers' identification badges can make the caregiver's name and title appear on the patient's TV monitor when they enter the room.",
    "ans": "True",
    "trigger": "caregiver's name and title appear on the patient's TV",
    "cueLeft": "Sensors in caregivers' ID badges",
    "cueRight": "TRUE ✔ (show name & title on patient TV)",
    "ar": "صح — السنسور اللي في بادج الممرض بيخلي اسمه ووظيفته يظهروا على شاشة التليفزيون في غرفة المريض أول ما يدخل."
  },
  {
    "id": 100,
    "lecture": 8,
    "type": "tf",
    "q": "A smart patient room is designed to be provider-centred rather than patient-centred.",
    "ans": "False",
    "trigger": "provider-centred rather than patient-centred",
    "cueLeft": "Smart patient room is provider-centred?",
    "cueRight": "FALSE ✘ (patient-centred, not provider-centred)",
    "ar": "غلط — غرفة المريض الذكية متصممة تكون متمركزة حول المريض (patient-centred) مش مقدم الخدمة.",
    "wrongPart": "provider-centred rather than patient-centred",
    "rightPart": "patient-centred"
  }
];
