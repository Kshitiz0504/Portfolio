/**
 * SINGLE SOURCE OF TRUTH
 * Edit only this file to update anything on the portfolio:
 * personal info, links, skills, projects, experience, achievements, profiles.
 */

export const personal = {
  name: "Kshitiz Shukla",
  shortName: "Kshitiz",
  
roles: [
  "Software Engineer",
  "Full Stack Developer",
  "Applied ML Enthusiast"
],

tagline:
  "I build scalable web applications and intelligent solutions using modern technologies. Passionate about software engineering, problem-solving, and applying machine learning to solve real-world challenges.",

location: "Delhi, India",
email: "kshitizshukla05@gmail.com",
resumeUrl: "/Kshitiz_Shukla_Resume_combined.pdf",

about: [
  "I'm a final-year ECE student at MSIT with a passion for software engineering, full-stack development, and applied machine learning.",

 "I enjoy turning complex problems into practical solutions, building intuitive applications, and exploring the intersection of software and artificial intelligence."
  
],

highlights: [
  { label: "DSA Problems", value: "400+" },
  { label: "Projects Built", value: "10+" },
  { label: "Primary Stack", value: "MERN" },
  {
    label: "Areas of Interest",
    value: [
      "Software Engineering",
      "Full Stack Development",
      "Applied Machine Learning"
    ],
  },
],
}

export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/Kshitiz0504" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/kshitiz-shukla-46ba55288/" },
  { name: "LeetCode", icon: "leetcode", url: "https://leetcode.com/u/Kshitiz_Shukla_05/" },
  { name: "Email", icon: "mail", url: "kshitizshukla05@gmail.com" },
];

export const skills = [
  {
    category: "Languages",
    icon: "code",
    items: ["C", "C++", , "Python", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    icon: "layout",
    items: ["React", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Backend",
    icon: "server",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  { category: "Database", icon: "database", items: ["MongoDB", "SQL"] },
{
  category: "Machine Learning",
  icon: "ml",
  items: [
    "Supervised Learning",
    "Unsupervised Learning",
    "Scikit-learn",
    "Model Evaluation",
    "Feature Engineering"
  ],
},
  {
    category: "Platforms",
    icon: "tools",
    items: ["Git", "GitHub", "VS Code", "Postman", "Vercel", "Render", "Jupyter Notebook"],
  },
{
  category: "Core Subjects",
  icon: "core",
  items: [
    "Data Structures & Algorithms",
    "OOP",
    "DBMS",
    "Operating Systems",
    "Computer Networks"
  ],
},
{
  category: "Libraries",
  icon: "libraries",
  items: [
    "NumPy",
    "Pandas",
    "Matplotlib",
    "Seaborn",
    "Joblib"
  ],
},

  
];

export const projects = [
  {
    title: "CareerForge",
    image: "/Images/CareerForge.png",
    blurb:
      "AI-powered career guidance platform that analyzes resumes, generates personalized interview questions, recommends learning roadmaps, and helps students prepare for software engineering roles.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Gemini AI"],
    github: "https://github.com/Kshitiz0504/CareerForge",
    demo: "https://career-forge-alpha.vercel.app/",
    accent: "primary",
    features: [
      "Resume parsing with skill-gap analysis",
      "Personalised job match scoring",
      "ATS Score and improvements based on your JD and resume",
      "JWT auth with protected dashboards",
    ],
  },
  
  {
  title: "Mental Health Score",
  image: "/Images/Mental_Health.png",
  blurb:
    "An ML-powered mental wellness assessment platform that predicts mental health scores based on lifestyle, academic, and behavioral factors.",
  tech: ["Python", "FastAPI", "Scikit-learn", "Random Forest", "NumPy", "Pandas"],
  github: "https://github.com/Kshitiz0504/Mental-Health_Signal",
  demo: "https://mental-health-signal-1-0p4f.onrender.com/",
  accent: "accent",
  features: [
    "Developed and deployed an end-to-end ML application predicting student mental health scores (0–10 scale) from demographic, academic, lifestyle, social-media, and digital-behaviour indicators; not a clinical or diagnostic tool.",
    "Performed EDA, feature engineering, and preprocessing on 5,000 records (13 columns); compared Linear Regression and Random Forest, with the saved Random Forest pipeline achieving test-set R2 of 0.8776, MAE 0.3472, and RMSE 0.4637.",
    "Integrated the trained pipeline with FastAPI and built an interactive frontend for user assessments and predictions."
  ],
},

  {
    title: "MarketMint",
    image: "/Images/MarketMint.png",
    blurb:
      "Cryptocurrency analytics dashboard that visualizes live market trends using the CoinGecko API with interactive charts, search functionality, and responsive UI.",
    tech: ["React", "CoinGecko API"],
    github: "https://github.com/Kshitiz0504/Webd-Journey/tree/main/CryptoVerse",
    demo: "https://crypto-verse-project01.vercel.app/",
    accent: "secondary",
    features: [
      "Designed dashboard displaying real-time cryptocurrency metrics using public APIs.",
      "Structured reusable UI components and dynamic routing.",
      "Integrated charts to visualize price movement and volatility."
    ],
  },

  {
    title: "SunShield",
    image: "/Images/SunShield.png",
    blurb:
      "A UV-index and sun-safety companion that turns live weather data into simple, actionable protection advice.",
    tech: ["Nodejs", "Express.JS", "REST APIs"],
    github: "https://github.com/your-username/sunshield",
    demo: "https://sunshield.example.com",
    accent: "accent",
    features: [
      "Designed and implemented RESTful APIs using Node.js and Express with middleware validation, modular routing,and API error handling.", 
      "Integrated geolocation-based UV forecast APIs",
      "Implemented middleware validation and structured routing",
    ],
  },
  {
  title: "Chat Assistant",
  image: "/Images/Chat Assistant.png",
  blurb:
    "An AI-powered chat application inspired by Google Gemini that delivers intelligent conversational responses through the Gemini API. It features a clean, responsive interface with real-time interactions and an intuitive user experience.",
  tech: [
    "React",
    "JavaScript",
    "CSS",
    "Gemini API",
    "Vite"
  ],
  github: "https://github.com/Kshitiz0504/Chat-Assistant",
  demo: "https://chat-assistant-tl1u.vercel.app/",
  accent: "primary",
  features: [
    "Google Gemini API integration",
    "Real-time AI-powered conversations",
    "Responsive and modern user interface",
    "Conversation history management",
    "Clean and intuitive chat experience",
    "Fast performance with Vite"
  ],
},
];

export const experience = [
  {
    role: "Frontend Developer Intern",
    company: "Technetium IT Labs", // ← update
    period: "Jun 2025 — July 2025",
    location: "Remote",
    points: [
      "Developed responsive user interfaces using React.js, JavaScript, HTML, CSS, and Bootstrap.",
      "Built reusable UI components and implemented modern frontend design principles to improve user experience.",
      "Integrated REST APIs and collaborated with the development team to enhance application functionality and responsiveness.",
      "Gained hands-on experience with Git, GitHub, debugging, and frontend development best practices."
    ],
  },
];

export const achievements = [
  {
    group: "Coding",
    icon: "trophy",
    items: [
      "Solved 400+ DSA problems across LeetCode and GFG",
    ],
  },
  {
    group: "Hackathons",
    icon: "rocket",
    items: [
      "Participant — Adobe India Hackathon",
      "Finalist - Decode Dilemma - College based hackathon",
      "Participant - PooonaWala Fincorp AI Hackathon",
      "Internal Hackathon participant - SIH"
    ],
  },
  {
    group: "Certifications",
    icon: "certificate",
    items: [
      "Artificial Intelligence Fundamentals - Certification by IBM SkillsBuild",
      "Data Structures & Algorithms in C++ — Certification by CodeHelp",
    ],
  },
  {
    group: "Leadership",
    icon: "users",
    items: [
      "Technical Member — Geek Room MSIT",
    ],
  },
];

export const codingProfiles = [
  {
    platform: "GitHub",
    icon: "github",
    handle: "Kshitiz0504",
    url: "https://github.com/Kshitiz0504",
    stats: [
      { label: "Repositories", value: "15+" },
      { label: "Contributions", value: "250+" },
    ],
  },
  {
    platform: "LeetCode",
    icon: "leetcode",
    handle: "Kshitiz_Shukla_05",
    url: "https://leetcode.com/u/Kshitiz_Shukla_05/",
    stats: [
      { label: "Problems", value: "400+" }
    ],
  },
  {
    platform: "GeeksforGeeks",
    icon: "gfg",
    handle: "Kshitiz Shukla",
    url: "https://www.geeksforgeeks.org/profile/kshitizsle1n",
    stats: [
      { label: "Problems", value: "100+" },
    ],
  },
  
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Profiles", href: "#profiles" },
  { label: "Contact", href: "#contact" },
];

/**
 * EmailJS configuration — create a free account at emailjs.com,
 * then paste your IDs here. Until then the contact form falls back
 * to a friendly "not configured yet" message.
 */
export const emailjsConfig = {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};