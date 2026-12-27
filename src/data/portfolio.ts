export type SkillCategory =
  | "All"
  | "AI & Machine Learning"
  | "Languages & Web"
  | "IoT & Embedded"
  | "Tools";

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, "All">;
  shortCode: string;
  accent: string;
}

export interface ProjectItem {
  id: string;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  deviceType: "laptop" | "phone" | "hybrid" | "terminal";
  stars?: number;
  badge?: string;
  metricsPreview?: { label: string; value: string }[];
}

export interface EducationItem {
  institution: string;
  shortName: string;
  degree: string;
  department: string;
  period: string;
  status: string;
  gpa?: string;
  coursework?: string;
  details: string;
}

export interface HonorItem {
  title: string;
  organization: string;
  date: string;
  badge: string;
  description: string;
  image?: string;
  gallery?: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  url?: string;
}

export const portfolioData = {
  brand: "Saif El-Islam Adel.",
  firstName: "SAIF",
  fullName: "SAIF EL-ISLAM ADEL",
  displayName: "SAIF EL-ISLAM",
  roleBigTitle: "AI ENGINEER",
  roleSubtitle: "AI Engineer & Developer",
  cvUrl: "/Saif-Adel-CV.pdf",
  portraitUrl: "/images/saif-cutout.png",
  location: "Kafr El-Sheikh / Cairo, Egypt",
  email: "saifadel2001234@gmail.com",
  phone: "+20 106 755 9517",
  phoneRaw: "+201067559517",
  socials: {
    github: "https://github.com/saifadel20071234-sudo",
    linkedin: "https://www.linkedin.com/in/saif-adel-0b82873b3",
    email: "mailto:saifadel2001234@gmail.com",
  },
  heroPillars: [
    "AI & Machine Learning",
    "Full-Stack & IoT Systems",
    "Professional Vibe Coding",
    "Data Analysis & Insights",
  ],
  about: {
    headline: "Artificial Intelligence Undergraduate,",
    highlight: "AI Engineer & Developer.",
    paragraphs: [
      "I'm a 2nd-year Artificial Intelligence student at Kafr El-Sheikh National University (KNU) with a 3.0/4.0 GPA and a proven record of national engineering competition success — including 2nd Place Nationwide in IoT at RoboDam 2026 out of 45 university teams.",
      "I bridge physical hardware, Data Analysis, and rapid Vibe Coding with modern software architectures: from Piezoelectric energy harvesting, Wi-Fi CSI sensing, and ONNX Edge Robotics to Arabic NLP research, multi-agent AI systems, and Full-Stack Next.js & FastAPI applications.",
      "Beyond engineering, I have completed the full memorization of the Holy Quran (Hafiz, Hafs 'an 'Asim) — an achievement that anchors my discipline, sharp memory, ethical integrity, and deep focus in every team I lead.",
    ],
    cards: [
      {
        index: "01",
        title: "AI & COMPUTER VISION",
        subtitle: "PyTorch • ONNX • OpenCV • NLP",
      },
      {
        index: "02",
        title: "EDGE & IOT SYSTEMS",
        subtitle: "ESP32 • Wi-Fi CSI • RPi 5 • Arduino",
      },
      {
        index: "03",
        title: "FULL-STACK & AGENTIC AI",
        subtitle: "Next.js • FastAPI • Flask • PWA",
      },
    ],
  },
  skillCategories: [
    "All",
    "AI & Machine Learning",
    "Languages & Web",
    "IoT & Embedded",
    "Tools",
  ] as SkillCategory[],
  softSkills: [
    {
      title: "Leadership & Team Management",
      detail:
        "Consistent Team Leader (NovAI 5-member & VENOM 6-member teams), Batch/Cohort Leader, and Head of Organization for major KNU conferences and freshmen orientation.",
    },
    {
      title: "Discipline, Focus & Memory (Quran Hafiz)",
      detail:
        "Completed full memorization of the Holy Quran (Hafiz, Hafs 'an 'Asim) and earned 3rd Place in the Dar Al-Imam Hamza Competition — cultivating deep focus, long-term commitment, and precision.",
    },
    {
      title: "Initiative & Problem-Solving",
      detail:
        "Proactively reached out to university officials and architected the KNU Certification Platform to eliminate delays and enable cryptographic QR verification.",
    },
    {
      title: "Teamwork & Collaboration",
      detail:
        "Collaborated effectively across multidisciplinary engineering teams in PowerStep Grid, VENOM, and multiple co-architected university platforms.",
    },
    {
      title: "Coordination & Task Delegation",
      detail:
        "Delegated specialized tracks in VENOM (data, ML, IR search, backend, PWA frontend, triage logic) and led end-to-end system integration in PowerStep Grid.",
    },
    {
      title: "Event Organization & Logistics",
      detail:
        "Co-organized two major KNU conferences (AI in Emergency Management & Digital Finance) in the presence of University Leadership, plus Freshmen Orientation 2026.",
    },
    {
      title: "Adaptability & Fast Learning",
      detail:
        "Rapidly mastered AI-augmented workflows (Google Antigravity & OpenCode) to ship full-stack PWAs, Computer Vision, and IoT dashboards by Year 2.",
    },
    {
      title: "Resilience Under Pressure",
      detail:
        "Competed under high-stakes national hackathon conditions at RoboDam 2026 against 45 university teams and secured 2nd Place Nationwide in the IoT Track.",
    },
  ] as { title: string; detail?: string }[],
  skills: [
    { name: "Python", category: "AI & Machine Learning", shortCode: "Py", accent: "#3776AB" },
    { name: "PyTorch", category: "AI & Machine Learning", shortCode: "PT", accent: "#EE4C2C" },
    { name: "Scikit-Learn", category: "AI & Machine Learning", shortCode: "SK", accent: "#F7931E" },
    { name: "ONNX Runtime", category: "AI & Machine Learning", shortCode: "OX", accent: "#005CED" },
    { name: "OpenCV", category: "AI & Machine Learning", shortCode: "CV", accent: "#5C3EE8" },
    { name: "TF-IDF & IR", category: "AI & Machine Learning", shortCode: "IR", accent: "#10B981" },
    { name: "mE5-small", category: "AI & Machine Learning", shortCode: "mE5", accent: "#38BDF8" },
    { name: "Pandas & Data", category: "AI & Machine Learning", shortCode: "PD", accent: "#F2C811" },
    { name: "Power BI", category: "AI & Machine Learning", shortCode: "PBI", accent: "#E8A100" },
    { name: "LLMs & RAG", category: "AI & Machine Learning", shortCode: "RAG", accent: "#34D399" },
    { name: "YOLO Vision", category: "AI & Machine Learning", shortCode: "YLO", accent: "#60A5FA" },
    { name: "Agentic AI", category: "AI & Machine Learning", shortCode: "AGT", accent: "#10B981" },

    { name: "C++", category: "Languages & Web", shortCode: "C++", accent: "#00599C" },
    { name: "C#", category: "Languages & Web", shortCode: "C#", accent: "#9B4F96" },
    { name: "TypeScript", category: "Languages & Web", shortCode: "TS", accent: "#3178C6" },
    { name: "JavaScript", category: "Languages & Web", shortCode: "JS", accent: "#F7DF1E" },
    { name: "Next.js", category: "Languages & Web", shortCode: "NX", accent: "#FFFFFF" },
    { name: "React", category: "Languages & Web", shortCode: "RE", accent: "#61DAFB" },
    { name: "FastAPI", category: "Languages & Web", shortCode: "FA", accent: "#009688" },
    { name: "Flask", category: "Languages & Web", shortCode: "FL", accent: "#E2E8F0" },
    { name: "Tailwind CSS", category: "Languages & Web", shortCode: "TW", accent: "#06B6D4" },
    { name: "Framer Motion", category: "Languages & Web", shortCode: "FM", accent: "#E11D48" },
    { name: "PWA / Workers", category: "Languages & Web", shortCode: "PWA", accent: "#A855F7" },
    { name: "REST APIs", category: "Languages & Web", shortCode: "API", accent: "#34D399" },

    { name: "ESP32 & CSI", category: "IoT & Embedded", shortCode: "ESP", accent: "#E7352C" },
    { name: "Raspberry Pi 5", category: "IoT & Embedded", shortCode: "RPi", accent: "#A22846" },
    { name: "Arduino Mega", category: "IoT & Embedded", shortCode: "ARD", accent: "#00979D" },
    { name: "Piezoelectric Sensors", category: "IoT & Embedded", shortCode: "PZT", accent: "#2DD4BF" },
    { name: "Kalman Filter", category: "IoT & Embedded", shortCode: "KF", accent: "#2DD4BF" },

    { name: "Git & GitHub", category: "Tools", shortCode: "GIT", accent: "#F05032" },
    { name: "Docker", category: "Tools", shortCode: "DCK", accent: "#2496ED" },
    { name: "AI Automation", category: "Tools", shortCode: "AUTO", accent: "#10B981" },
    { name: "Vibe Coding", category: "Tools", shortCode: "VC", accent: "#34D399" },
    { name: "Data Analysis", category: "AI & Machine Learning", shortCode: "DA", accent: "#38BDF8" },
    { name: "Vercel", category: "Tools", shortCode: "VCL", accent: "#FFFFFF" },
    { name: "Pytest", category: "Tools", shortCode: "TST", accent: "#0A9EDC" },
  ] as SkillItem[],
  projects: [
    {
      id: "powerstep",
      categoryLabel: "CLEANTECH IOT & PREDICTIVE ML",
      badge: "2nd Place Nationwide • RoboDam 2026",
      title: "PowerStep Grid.",
      subtitle: "HYBRID PIEZOELECTRIC ENERGY & WI-FI CSI SMART FLOOR",
      description:
        "Awarded 2nd Place out of 45 university teams nationwide at RoboDam 2026. Led the 5-engineer NovAI team to build a dual-value smart floor capturing kinetic footstep energy while tracking indoor occupancy without cameras using Wi-Fi CSI and Kalman filtering.",
      features: [
        "2nd Place Nationwide (45 teams)",
        "Piezoelectric micro-energy harvesting",
        "Kalman filter RF noise purification",
        "Random Forest step classification",
        "Peak-hour traffic forecasting",
        "Real-time energy & occupancy UI",
      ],
      tech: [
        "Python",
        "ESP32",
        "Wi-Fi CSI",
        "Kalman Filter",
        "Scikit-Learn",
        "OpenCV",
      ],
      githubUrl: "https://github.com/saifadel20071234-sudo/PowerStep_New",
      image: "/projects/robodam-top.jpg",
      deviceType: "laptop",
    },
    {
      id: "pharmasort",
      categoryLabel: "EDGE AI & ROBOTICS",
      title: "PharmaSort v3.0.",
      subtitle: "AUTONOMOUS MEDICINE INSPECTION & SORTING MACHINE",
      description:
        "An autonomous Egyptian medicine inspection, bilingual OCR, and smart sorting machine combining real-time computer vision on Raspberry Pi 5 with Arduino Mega hardware actuation and a FastAPI + React control interface.",
      features: [
        "Bilingual Arabic/English OCR pipeline",
        "ONNX Runtime real-time inference",
        "OpenCV defect & label inspection",
        "Raspberry Pi 5 edge orchestration",
        "Arduino Mega conveyor & sorting",
        "FastAPI + React TypeScript dashboard",
      ],
      tech: [
        "Python",
        "ONNX Runtime",
        "OpenCV",
        "FastAPI",
        "React",
        "Raspberry Pi 5",
        "Arduino",
      ],
      githubUrl: "https://github.com/saifadel20071234-sudo/Robotics-CV",
      image: "/projects/pharmasort-v3.jpg",
      deviceType: "laptop",
      stars: 11,
    },
    {
      id: "knu-cert-platform",
      categoryLabel: "FULL-STACK & CRYPTOGRAPHY",
      title: "KNU Certification.",
      subtitle: "UNIVERSITY ACADEMIC EVENTS & QR VERIFICATION PLATFORM",
      description:
        "Initiated and deployed a production web platform for Kafrelsheikh National University to automate batch PDF certificate generation from Excel sheets, featuring custom Arabic text shaping and cryptographic QR verification.",
      features: [
        "Batch PDF generation from Excel sheets",
        "Custom Arabic diacritics & ligature shaping",
        "Cryptographic QR verification links",
        "One-click LinkedIn & WhatsApp sharing",
        "Deployed for 2 major KNU conferences",
        "Serverless Vercel hosting",
      ],
      tech: ["Python", "Flask", "ReportLab", "Pandas", "QR Crypto", "Vercel"],
      githubUrl: "https://github.com/saifadel20071234-sudo",
      image: "/projects/knu-cert.jpg",
      deviceType: "laptop",
    },
    {
      id: "wifi-csi",
      categoryLabel: "SIGNAL PROCESSING & ML",
      title: "WiFi CSI Sensing.",
      subtitle: "CONTACTLESS HUMAN PRESENCE & 2D TRACKING",
      description:
        "A camera-free human presence detection, coarse 2D tracking, and people counting system powered by Wi-Fi Channel State Information (CSI) captured via dual ESP32 boards and processed with scikit-learn.",
      features: [
        "Camera-free privacy-preserving sensing",
        "Live 2D thermal heatmap tracker",
        "Dual ESP32 CSI packet capture",
        "Scikit-Learn occupancy classification",
        "Real-time people counting pipeline",
        "OpenCV visualization overlay",
      ],
      tech: ["Python", "OpenCV", "Scikit-Learn", "ESP32", "DSP", "Wi-Fi CSI"],
      githubUrl: "https://github.com/saifadel20071234-sudo/Wi-FI-csi-main",
      image: "/projects/wificsi.png",
      deviceType: "laptop",
      stars: 4,
    },
    {
      id: "venom",
      categoryLabel: "CLINICAL AI & PWA",
      title: "VENOM Triage.",
      subtitle: "AI-POWERED OFFLINE EMERGENCY HEALTH ASSISTANT",
      description:
        "Led a 6-member engineering team to build an offline-first Progressive Web App for critical emergencies, powered by a TF-IDF medical Information Retrieval engine, Red/Orange/Green automated triage logic, and 69/69 passing automated tests.",
      features: [
        "100% offline-ready PWA & Service Workers",
        "TF-IDF medical IR search (zero latency)",
        "Red / Orange / Green triage protocol",
        "CPR cadence timer & 3D guidance",
        "69/69 automated Pytest suite",
        "Deployed live on Vercel",
      ],
      tech: ["Python", "Flask", "TF-IDF", "Scikit-Learn", "PWA", "Pytest"],
      githubUrl: "https://github.com/saifadel20071234-sudo/oop-_-venom",
      liveUrl: "https://oop-venom.vercel.app",
      image: "/projects/venom.jpg",
      deviceType: "laptop",
    },
    {
      id: "namaa",
      categoryLabel: "AGRI-TECH AI & ROBOTICS",
      title: "Namaa (نماء).",
      subtitle: "AI-POWERED SMART AGRICULTURE PLATFORM",
      description:
        "An AI-driven smart agriculture initiative built at Kafr El-Sheikh National University to empower local farmers with early crop disease detection, weather & satellite insights, smart irrigation, and agricultural robotics.",
      features: [
        "AI Crop Diagnosis & disease detection",
        "Smart Crop Guide for local farmers",
        "Weather & satellite field monitoring",
        "Smart irrigation water optimization",
        "Agricultural robotics integration",
        "Built for Kafr El-Sheikh agriculture",
      ],
      tech: ["AI Vision", "Machine Learning", "IoT", "Satellite Data", "Robotics"],
      githubUrl: "https://github.com/saifadel20071234-sudo",
      liveUrl: "https://lnkd.in/p/etVTiBfw",
      image: "/projects/namaa.jpg",
      deviceType: "laptop",
    },
    {
      id: "athar",
      categoryLabel: "CIVIC TECH & INNOVATION",
      title: "Athar (أثر).",
      subtitle: "COMMUNITY-TO-UNIVERSITY AI INNOVATION INITIATIVE",
      description:
        "A civic-tech innovation platform at Kafr El-Sheikh National University bridging real-world local community challenges with university scientific capabilities and executable student engineering projects.",
      features: [
        "Citizen problem submission portal",
        "University-community challenge matching",
        "Student AI & engineering team routing",
        "Executable prototype incubation",
        "Faculty & local impact tracking",
        "Built at KNU Faculty of AI",
      ],
      tech: ["Full-Stack", "AI Systems", "Civic Tech", "KNU Initiative"],
      githubUrl: "https://github.com/saifadel20071234-sudo",
      liveUrl: "https://lnkd.in/p/edjTjFFB",
      image: "/projects/athar.jpg",
      deviceType: "laptop",
    },
    {
      id: "embedded-robotics",
      categoryLabel: "EMBEDDED ROBOTICS",
      title: "Arduino Projects.",
      subtitle: "BLACK LINE-FOLLOWING ROBOT & EMBEDDED PROTOTYPES",
      description:
        "Built a collection of hands-on Arduino embedded projects centered around an autonomous black line-following robot using dual IR sensors, differential motor PWM speed control, and low-latency Arduino C++ logic for sharp curves and track recovery.",
      features: [
        "Autonomous black-line tracking robot",
        "Closed-loop IR sensor feedback",
        "Differential PWM motor steering",
        "Sharp-curve & junction handling",
        "Low-latency Arduino C++ firmware",
        "Modular hardware & sensor wiring",
      ],
      tech: [
        "Arduino C++",
        "IR Sensors",
        "Motor Drivers",
        "PWM Control",
        "Embedded Systems",
      ],
      githubUrl: "https://github.com/saifadel20071234-sudo",
      image: "/projects/autonomous-rovers.jpg",
      deviceType: "laptop",
    },
    {
      id: "dentalskill",
      categoryLabel: "FULL-STACK WEB & 3D AI",
      title: "DentalSkill AI.",
      subtitle: "3D HOLOGRAPHIC DENTAL TRAINING PLATFORM",
      description:
        "An interactive dental training and evaluation platform featuring student exam portals, a 3D holographic wireframe tooth scanner, and a doctor-in-the-loop question bank built with Next.js 15 and Framer Motion.",
      features: [
        "3D holographic molar scan visualizer",
        "Student exam & stage progression",
        "QR camera scanner login flow",
        "Doctor-in-the-loop review portal",
        "Wrong-answer analytics & history",
        "Responsive Next.js 15 App Router UI",
      ],
      tech: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Tailwind v4",
        "Framer Motion",
        "Vercel",
      ],
      githubUrl: "https://github.com/saifadel20071234-sudo/DentalSkill",
      liveUrl: "https://dental-skill.vercel.app",
      image: "/projects/dentalskill-v2.jpg",
      deviceType: "hybrid",
    },
    {
      id: "autovalue-egypt",
      categoryLabel: "MACHINE LEARNING & REGRESSION",
      title: "AutoValue Egypt.",
      subtitle: "EGYPTIAN USED CAR PRICE PREDICTION & MARKET ANALYTICS",
      description:
        "Co-engineered an end-to-end Machine Learning valuation platform trained on 20,436 cleaned Egyptian car listings across 99 brands and 834 models, comparing 9 regression algorithms with an Ensemble (XGBoost + HistGBM + Poly2 Ridge) achieving 0.9024 Log R².",
      features: [
        "20,436 cleaned listings (99 brands, 834 models)",
        "Ensemble model: 0.8024 Test R² | 0.9024 Log R²",
        "9 regression models benchmarked (5-fold CV)",
        "Instant EGP fair-price calculator & presets",
        "Searchable 150-model Egyptian market guide",
        "Interactive residual & brand analytics charts",
      ],
      tech: [
        "Python",
        "XGBoost",
        "HistGBM",
        "Scikit-Learn",
        "TargetEncoder",
        "Regression ML",
      ],
      githubUrl: "https://github.com/saifadel20071234-sudo",
      liveUrl:
        "https://ziadasaad13.github.io/autovalue-egypt-car-price-regression/",
      image: "/projects/autovalue-egypt.png",
      deviceType: "laptop",
    },
    {
      id: "arabic-ir",
      categoryLabel: "NLP & RESEARCH",
      title: "Arabic IR Study.",
      subtitle: "MORPHOLOGY IN THE DENSE ERA (QURAN QA 2023)",
      description:
        "A reproducible Information Retrieval research study investigating whether Arabic normalization, light stemming (Tashaphyne), and root indexing (ISRI) still improve BM25 against dense embeddings (mE5-small) and Hybrid RRF.",
      features: [
        "4 Arabic preprocessing pipelines",
        "BM25Okapi vs mE5-small dense retrieval",
        "Linear & Reciprocal Rank Fusion (RRF)",
        "Official ir_measures evaluation",
        "Paired t-test & Fisher significance",
        "One-command reproducible experiments",
      ],
      tech: [
        "Python",
        "mE5-small",
        "BM25Okapi",
        "Tashaphyne",
        "ir_measures",
        "LaTeX",
      ],
      githubUrl:
        "https://github.com/saifadel20071234-sudo/arabic-ir-morphology-4loop",
      image: "/projects/arabic-ir-paper.jpg",
      deviceType: "laptop",
    },
  ] as ProjectItem[],
  education: [
    {
      institution: "Kafr El-Sheikh National University (KNU)",
      shortName: "KNU",
      degree: "B.Sc. in Artificial Intelligence",
      department: "Faculty of Artificial Intelligence — AI Department",
      period: "2025 – 2029",
      status: "CURRENTLY STUDYING • 2ND YEAR",
      gpa: "GPA: 3.0 / 4.0 (Very Good Standing)",
      coursework:
        "Robotics & Computer Vision, Machine Learning, Information Retrieval, OOP, Computer Architecture, Networks, Linear Algebra, Probability & Statistics.",
      details:
        "Combining strong theoretical foundations in AI & Mathematics with hands-on leadership in national IoT/AI competitions and university conferences.",
    },
    {
      institution: "Instant Academy (instanteg.com)",
      shortName: "INSTANT",
      degree: "Comprehensive Artificial Intelligence Diploma (500 Hours)",
      department: "Data Science, Deep Learning, LLMs & Agentic AI Track",
      period: "2026",
      status: "NEAR COMPLETION",
      coursework:
        "Machine Learning, Deep Learning (CNNs/RNNs), Computer Vision & YOLO, NLP, LLM Fine-Tuning, RAG, Agentic AI Workflows, AI Automation & Docker for ML.",
      details:
        "Intensive 500-hour industry-aligned AI engineering diploma bridging mathematical foundations with practical deployment of Computer Vision, LLM/RAG, and Agentic Automation systems.",
    },
  ] as EducationItem[],
  honors: [
    {
      title: "2nd Place Nationwide — IoT Track | RoboDam 2026",
      organization: "Damanhour University • 45 University Teams",
      date: "Sept 2026",
      badge: "NATIONAL AWARD • 2ND PLACE",
      image: "/projects/robodam.jpg",
      description:
        "Awarded 2nd place nationwide for the PowerStep Grid smart floor project and officially commended by KNU leadership.",
    },
    {
      title: "University Leadership Recognition & Conference Lead",
      organization: "Kafrelsheikh National University (KNU)",
      date: "2025 – 2026",
      badge: "LEADERSHIP & SERVICE",
      gallery: [
        "/honors/leadership-1.jpg",
        "/honors/leadership-2.jpg",
        "/honors/leadership-3.jpg",
        "/honors/leadership-4.jpg",
        "/honors/leadership-5.jpg",
        "/honors/leadership-6.jpg",
      ],
      description:
        "Formally commended by the University President, Vice President, and Dean of AI for co-organizing major AI & Digital Finance conferences and serving as Freshmen Orientation Leader.",
    },
  ] as HonorItem[],
  certificates: [
    {
      title: "2nd Place Nationwide — RoboDam 2026 (IoT Track)",
      issuer: "Damanhour University • ITI • Ruijie • Golden Tech",
      date: "Sept 2026",
      image: "/certificates/robodam-2026-cert.jpg",
    },
    {
      title: "ROBODAM 2026 Competition — Certificate of Appreciation",
      issuer: "Damanhour University • Faculty of Computers & Information",
      date: "2026",
      image: "/certificates/robodam-attendance-2026.jpg",
    },
    {
      title: "University Student Chess Championship — Organizing Committee",
      issuer: "Kafr El-Sheikh National University (KNU)",
      date: "2026",
      image: "/certificates/knu-chess-2026.jpg",
    },
    {
      title: "National Financial Literacy Program — Organization Recognition",
      issuer: "Kafr El-Sheikh National University (KNU) • Youth Care",
      date: "2026",
      image: "/certificates/knu-financial-literacy-2026.jpg",
    },
    {
      title: "Introduction to Python",
      issuer: "Mahara Tech (ITI)",
      date: "2026",
      image: "/certificates/maharatech-python.jpg",
      url: "https://www.linkedin.com/posts/saif-adel-0b82873b3_python-programming-maharatech-activity-7456799110306779136-kEW9",
    },
    {
      title: "One Million Prompters (Prompt Engineering)",
      issuer: "Dubai Future Foundation",
      date: "2026",
      image: "/certificates/one-million-prompters.jpg",
      url: "https://lnkd.in/p/eNYzgp38",
    },
    {
      title: "Complete Memorization of the Holy Quran (Hafs 'an 'Asim)",
      issuer: "Certificate of Excellence — Sheikh Amir Amer",
      date: "Honor",
      image: "/certificates/quran-hafiz.jpg",
    },
    {
      title: "3rd Place — Dar Al-Imam Hamza Holy Quran Competition",
      issuer: "Dar Al-Imam Hamza • Sheikh Amir Amer",
      date: "Honor",
      image: "/certificates/quran-competition-3rd.jpg",
    },
  ] as CertificateItem[],
};
