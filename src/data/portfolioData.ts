export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Live Web & SaaS" | "AI & Data" | "Enterprise Java";
  badge: string;
  description: string;
  highlights?: string[];
  tech: string[];
  liveUrl?: string;
  repoUrl: string;
  featured?: boolean;
}

export interface JourneyItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  impactMetric: string;
  bullets: string[];
  skills: string[];
  certificateUrl?: string;
  certificateTitle?: string;
}

export interface SkillGroup {
  id: string;
  code: string;
  domain: string;
  summary: string;
  skills: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  organization: string;
  description: string;
  link?: string;
  certificateUrl?: string;
  certificateTitle?: string;
}

export interface CertificationItem {
  id: string;
  issuer: string;
  title: string;
  tag: string;
  certificateUrl?: string;
  certificateTitle?: string;
}

export const profileData = {
  name: "Pranav Sharma",
  monogram: "<PS/>",
  headlineRoles: [
    "Pranav Sharma",
    "Full-Stack Software Engineer",
    "Java & Spring Boot Developer",
    "MERN & Python Architect",
    "AI & Data Platform Builder",
  ],
  tagline:
    "Computer Science undergraduate engineering resilient Java & Spring Boot enterprise systems, full-stack MERN/Next.js web platforms, and intelligent Python data applications.",
  location: "Indore, Madhya Pradesh, India",
  availability: "Open to Software Engineering Roles & Internships",
  graduation: "B.Tech CSE '28 • Medi-Caps University",
  email: "pranavssharma03@gmail.com",
  gmailComposeUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&to=pranavssharma03@gmail.com&su=Software%20Engineering%20Opportunity%20%E2%80%94%20Pranav%20Sharma",
  phone: "+91 81200 30706",
  phoneHref: "tel:+918120030706",
  linkedin: "https://www.linkedin.com/in/pranav-sharma-7184a433a",
  github: "https://github.com/Pranav-03072006",
  leetcode: "https://leetcode.com/u/pranavssharma/",
  resumeUrl: "/resume.pdf",
  heroMetrics: [
    { value: "300+", label: "LeetCode & CodeChef", href: "https://leetcode.com/u/pranavssharma/" },
    { value: "4", label: "SWE Internships", href: "#experience" },
    { value: "5", label: "Live Cloud Apps", href: "#projects" },
    { value: "2x", label: "Hackathon Finalist", href: "#credentials" },
  ],
};

export const projectsData: ProjectItem[] = [
  {
    id: "smart-record-analyzer",
    title: "Smart Record Analyzer",
    subtitle: "Full-Stack Automated Data Profiling & Visual Intelligence Platform",
    category: "AI & Data",
    badge: "FLAGSHIP • LIVE DEPLOYMENT",
    description:
      "Built a full-stack data visualization and automated record analytics platform powered by FastAPI REST endpoints, Pandas statistical profiling, and interactive Plotly charts—containerized end-to-end with Docker.",
    highlights: [
      "Automated dataset ingestion & Pandas schema/anomaly profiling via FastAPI",
      "Interactive multi-axis Plotly visual analytics rendered in a responsive Next.js UI",
      "Containerized microservice workflow with Docker for consistent cloud deployment",
    ],
    tech: ["Next.js", "FastAPI", "Python", "Pandas", "Plotly", "Docker", "JavaScript"],
    liveUrl: "https://smart-record-analyze-web.vercel.app/",
    repoUrl: "https://github.com/Pranav-03072006",
    featured: true,
  },
  {
    id: "chargefuel",
    title: "CHARGEFUEL — Dynamic EV Services",
    subtitle: "On-Demand EV Charging & Emergency Fuel Dispatch Platform",
    category: "Live Web & SaaS",
    badge: "LIVE ON VERCEL",
    description:
      "Engineered a full-stack mobility service platform for on-demand electric vehicle charging and roadside fuel delivery with secure user authentication, slot scheduling, and real-time booking management.",
    tech: ["Django", "Python", "SQLite", "Authentication", "REST Architecture", "Web UI"],
    liveUrl: "https://charge-fuel.vercel.app",
    repoUrl: "https://github.com/Pranav-03072006",
  },
  {
    id: "bankease",
    title: "BankEase — Digital Banking Suite",
    subtitle: "Streamlined FinTech Account & Transaction Interface",
    category: "Live Web & SaaS",
    badge: "LIVE ON VERCEL",
    description:
      "Designed and deployed a modern digital banking web experience emphasizing clean account overview telemetry, intuitive financial workflows, and responsive cross-device precision.",
    tech: ["React.js", "JavaScript", "Node.js", "REST APIs", "HTML5 / CSS3"],
    liveUrl: "https://bank-ease-3aqw.vercel.app/",
    repoUrl: "https://github.com/Pranav-03072006",
  },
  {
    id: "weather-prediction",
    title: "Weather Prediction Engine",
    subtitle: "Predictive Meteorology & Real-Time Forecast Web App",
    category: "AI & Data",
    badge: "LIVE ON VERCEL",
    description:
      "Developed a data-driven weather forecasting application uniting predictive atmospheric modeling with live environmental indicators and crisp multi-metric forecast cards.",
    tech: ["Python", "Scikit-learn", "Pandas", "React.js", "REST API"],
    liveUrl: "https://weather-prediction-wheat.vercel.app/",
    repoUrl: "https://github.com/Pranav-03072006",
  },
  {
    id: "language-recognizer",
    title: "Language Recognizer",
    subtitle: "Multilingual NLP Text Classification Utility",
    category: "AI & Data",
    badge: "LIVE ON VERCEL",
    description:
      "Created an interactive natural-language detection web tool that analyzes multilingual text inputs and classifies human languages with instant browser-level feedback.",
    tech: ["Python", "NLP / AI-ML", "JavaScript", "Text Classification", "Vercel"],
    liveUrl: "https://language-recognizer.vercel.app/",
    repoUrl: "https://github.com/Pranav-03072006",
  },
  {
    id: "ecoride",
    title: "ECORIDE — Enterprise Cab Platform",
    subtitle: "Multi-Tier SOA Ride Booking & Fleet Persistence System",
    category: "Enterprise Java",
    badge: "SOA & MVC ARCHITECTURE",
    description:
      "Designed and deployed a multi-tier enterprise cab booking application utilizing secure MVC separation, Service-Oriented Architecture (SOA), Apache Struts, and Hibernate ORM backed by MySQL.",
    tech: ["Java", "Hibernate ORM", "Apache Struts", "MySQL", "SOA", "Agile"],
    repoUrl: "https://github.com/Pranav-03072006",
  },
  {
    id: "medicore",
    title: "MEDICORE — Hospital Management",
    subtitle: "Integrated Clinical Workflow & Asynchronous Operations Suite",
    category: "Enterprise Java",
    badge: "SPRING & HIBERNATE",
    description:
      "Developed a comprehensive hospital administration platform with an integrated digital clinical menu system using Spring MVC, Hibernate ORM, non-blocking AJAX updates, and relational MySQL storage.",
    tech: ["Spring MVC", "Hibernate ORM", "Java", "AJAX", "MySQL", "DOM"],
    repoUrl: "https://github.com/Pranav-03072006",
  },
];

export const journeyData: JourneyItem[] = [
  {
    id: "evepaper-2026",
    role: "Web Development Intern",
    company: "Evepaper",
    location: "Remote",
    period: "June 2026 – Sep 2026",
    impactMetric: "4.5/5 Rating",
    bullets: [
      "Completed a 3-month Web Development Internship, building responsive front-end interfaces and full-stack web features for production workflows.",
      "Earned a 4.5/5 performance rating for technical competence, reliability, and timely delivery across development milestones.",
    ],
    skills: ["Web Development", "React.js", "JavaScript", "HTML5 / CSS3", "REST APIs", "Git"],
    certificateUrl: "/certificates/evepaper-internship.pdf",
    certificateTitle: "Evepaper — Web Development Internship Certificate",
  },
  {
    id: "anjaneyax-2026",
    role: "Web Developer Intern",
    company: "ANJANEYAX Consulting Services",
    location: "Indore, MP",
    period: "July 2026 – Sep 2026",
    impactMetric: "+30% Customer Reach",
    bullets: [
      "Developed and deployed client-facing full-stack web applications using both MEAN and MERN stacks, building responsive front-end interfaces and modular REST API back-ends.",
      "Debugged critical production and deployment issues and delivered client requirements on schedule, contributing directly to a 30% increase in customer reach.",
    ],
    skills: ["MERN Stack", "MEAN Stack", "React.js", "Node.js", "REST APIs", "Debugging"],
    certificateUrl: "/certificates/anjaneyax-internship.pdf",
    certificateTitle: "AnjaneyaX Consulting Services — Internship Completion Certificate",
  },
  {
    id: "technosoft-mern-2026",
    role: "MERN Stack Intern",
    company: "Techno Soft Informatics",
    location: "Indore, MP",
    period: "April 2026 – June 2026",
    impactMetric: "15+ REST APIs Built",
    bullets: [
      "Engineered full-stack MERN and Angular.js web modules, designing and shipping 15+ production-ready REST APIs across multi-team software projects.",
      "Implemented interactive front-end features using modern JavaScript, semantic HTML5, and CSS3, collaborating in agile sprints to hit every delivery milestone.",
    ],
    skills: ["MongoDB", "Express.js", "React.js", "Angular.js", "Node.js", "JavaScript"],
    certificateUrl: "/certificates/technosoft-mern-internship.jpg",
    certificateTitle: "TechnoSoft Informatics — MERN Stack Internship Certificate",
  },
  {
    id: "technosoft-python-2026",
    role: "Industrial Training — Python & Django",
    company: "Techno Soft Informatics",
    location: "Indore, MP",
    period: "Jan 2026 – Feb 2026",
    impactMetric: "7-Week Training",
    bullets: [
      "Completed seven weeks of intensive industrial training developing web-based projects using Python and the Django framework.",
      "Applied MVT (Model-View-Template) architecture, project development tools, and Agile methodologies to deliver structured backend applications.",
    ],
    skills: ["Python", "Django", "MVT Architecture", "Agile", "Web Applications"],
    certificateUrl: "/certificates/technosoft-python-training.jpg",
    certificateTitle: "TechnoSoft Informatics — Python & Django Industrial Training Certificate",
  },
  {
    id: "technosoft-java-2025",
    role: "Java / J2EE Software Developer Intern",
    company: "Techno Soft Informatics",
    location: "Indore, MP",
    period: "Oct 2025 – Dec 2025",
    impactMetric: "+40% User Adoption",
    bullets: [
      "Engineered a full-stack enterprise web application using Spring MVC and Hibernate ORM, driving a 40% increase in user adoption within the target operational domain.",
      "Developed transactional RESTful Web Services in Java and SQL to digitize employee management workflows with reliable relational data persistence.",
    ],
    skills: ["Java / J2EE", "Spring MVC", "Hibernate ORM", "SQL", "RESTful Services", "SOA"],
    certificateUrl: "/certificates/technosoft-java-internship.jpg",
    certificateTitle: "TechnoSoft Informatics — Java / J2EE Internship Certificate",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    code: "01 // BACKEND & SOA",
    domain: "Enterprise Back-End Architecture",
    summary: "Layered MVC frameworks, ORM persistence, and high-throughput RESTful microservices.",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Hibernate ORM",
      "Struts",
      "FastAPI",
      "Django",
      "REST APIs",
      "Web Services",
      "SOA",
      "MVC Architecture",
    ],
  },
  {
    id: "frontend",
    code: "02 // WEB & FULL-STACK",
    domain: "Modern Web & Runtime Interfaces",
    summary: "Component-driven interfaces, asynchronous DOM orchestration, and Node.js runtimes.",
    skills: [
      "React.js",
      "Next.js",
      "Angular.js",
      "Node.js",
      "Express.js",
      "JavaScript",
      "HTML5 / DOM",
      "CSS3",
      "AJAX",
      "HTTP",
      "CLI",
    ],
  },
  {
    id: "aiml",
    code: "03 // AI, ML & DATA",
    domain: "Machine Learning & Data Intelligence",
    summary: "Statistical profiling, deep learning pipelines, event streaming, and modern LLM / RAG architectures.",
    skills: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Plotly",
      "Kafka",
      "LLMs",
      "RAG",
    ],
  },
  {
    id: "data-cloud",
    code: "04 // DATA & DEVOPS",
    domain: "Databases, Containers & Cloud",
    summary: "Relational & NoSQL persistence paired with containerized Docker, Kubernetes, and AWS delivery.",
    skills: [
      "MySQL",
      "MongoDB",
      "Oracle DB",
      "SQLite",
      "SQL & NoSQL",
      "Docker",
      "Kubernetes",
      "AWS",
      "Cloud Computing",
      "Git & GitHub",
    ],
  },
  {
    id: "fundamentals",
    code: "05 // CORE ENGINEERING",
    domain: "Algorithms & Engineering Rigor",
    summary: "300+ algorithmic solutions across LeetCode & CodeChef applied to scalable, distributed production systems.",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "System Design",
      "Distributed Systems",
      "Microservices",
      "Automated Testing",
      "TCP/IP",
      "Production Debugging",
      "Agile Collaboration",
    ],
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: "sih-2026",
    title: "Smart India Hackathon (SIH) 2026",
    badge: "National Finalist",
    organization: "Government of India Innovation Initiative",
    description:
      "Selected as a National Finalist competing on high-scale real-world engineering problem statements under rapid 36-hour execution constraints.",
    certificateUrl: "/certificates/sih-2026-certificate.pdf",
    certificateTitle: "Smart India Hackathon (SIH) 2026 — Certificate of Participation",
  },
  {
    id: "bgi-2026",
    title: "BGI Hackathon 2026",
    badge: "Grand Finalist",
    organization: "Bansal Group of Institutions",
    description:
      "Earned Grand Finalist distinction for full-stack architecture, technical execution, and live product demonstration.",
    certificateUrl: "/certificates/bgi-2026-certificate.pdf",
    certificateTitle: "BGI Hackathon 2026 — Certificate of Participation",
  },
  {
    id: "leetcode-300",
    title: "300+ Questions on LeetCode & CodeChef",
    badge: "LeetCode & CodeChef",
    organization: "Competitive Problem Solving",
    description:
      "Solved 300+ algorithmic questions across LeetCode and CodeChef, demonstrating strong rigor across Dynamic Programming, Trees, Graphs, Sliding Window, and System Data Structures.",
    link: "https://leetcode.com/u/pranavssharma/",
  },
  {
    id: "imucet-2024",
    title: "All India Rank (AIR) 3651",
    badge: "IMUCET 2024",
    organization: "Indian Maritime University Common Entrance Test",
    description:
      "Secured top national merit standing in mathematics, physics, and analytical aptitude among tens of thousands of candidates nationwide.",
    certificateUrl: "/certificates/imucet-2024-rank-certificate.pdf",
    certificateTitle: "IMUCET 2024 — Provisional Rank Certificate (AIR 3651)",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    id: "microsoft-aiml",
    issuer: "Microsoft",
    title: "Microsoft AI and ML Engineering Professional Certificate",
    tag: "AI & ML ENGINEERING",
    certificateUrl: "/certificates/microsoft-aiml-certificate.pdf",
    certificateTitle: "Microsoft AI & ML Engineering Professional Certificate",
  },
  {
    id: "oracle-oci",
    issuer: "Oracle",
    title: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
    tag: "CLOUD & AI",
    certificateUrl: "/certificates/oracle-oci-ai-foundations.pdf",
    certificateTitle: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
  },
  {
    id: "salesforce-catalyst",
    issuer: "Salesforce",
    title: "Salesforce Developer Catalyst",
    tag: "ENTERPRISE CLOUD",
    certificateUrl: "/certificates/salesforce-developer-catalyst.pdf",
    certificateTitle: "Salesforce Developer Catalyst — Gold Certificate",
  },
  {
    id: "cisco-ccna",
    issuer: "Cisco Networking Academy",
    title: "CCNA - Cisco Certified Networking Associate",
    tag: "NETWORKING & SECURITY",
    certificateUrl: "/certificates/cisco-ccna-certificate.pdf",
    certificateTitle: "Cisco Networking Academy — CCNA: Introduction to Networks Certificate",
  },
  {
    id: "technosoft-fullstack",
    issuer: "Techno Soft Informatics",
    title: "Java EE, Spring, J2SE, Python, Django, AI/ML, DSA & MERN Stack",
    tag: "FULL-STACK & ENTERPRISE",
  },
];

export const educationData = {
  degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
  institution: "Medi-Caps University, Indore",
  period: "2024 – 2028 (Expected Graduation: 2028)",
  focus: "Full-Stack Systems, Enterprise Java (Spring/Hibernate), Data Structures & Algorithms, and Applied AI/ML",
};
