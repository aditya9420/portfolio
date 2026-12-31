export interface Project {
  title: string;
  status: string;
  description: string;
  stack: string[];
  repoUrl: string;
}

export interface SkillCategory {
  category: string;
  subtitle: string;
  skills: { name: string; proficiency?: string; highlight?: boolean }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: 'internship' | 'simulation';
  description: string;
  bullets: string[];
  badge?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
  details: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  file?: string;
  category: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: "Aditya Chavan",
    title: "Software Developer | Full-Stack Web Development",
    eyebrow: "VOLUME 01 · ISSUE 2026 · CHHATRAPATI SAMBHAJINAGAR, MH",
    heroHeading: "ENGINEERING REAL-WORLD SOFTWARE SYSTEMS.",
    heroSubheading: "Computer Science undergraduate building responsive, database-driven applications with React, Node.js, and PHP/MySQL — focused on real-world, scalable software solutions.",
    location: "Chhatrapati Sambhajinagar, Maharashtra, India",
    coordinates: "19.8762° N, 75.3433° E",
    email: "chavanaditya444@gmail.com",
    phone: "+91-8767759323",
    github: "https://github.com/aditya9420",
    linkedin: "https://linkedin.com/in/chavanaditya444",
    leetcode: "https://leetcode.com/u/aditya9420",
    portfolioUrl: "https://aditya9420.github.io/portfolio",
    resumePdf: "resume.pdf",
    portraitCutout: "Picsart_26-09-09_22-24-23-630.png",
    portraitFull: "pfp.jpg",
  },

  skills: [
    {
      category: "Core Languages",
      subtitle: "Algorithmic thinking & backend syntax",
      skills: [
        { name: "C++", highlight: true },
        { name: "Python", highlight: true },
        { name: "JavaScript", highlight: true },
        { name: "PHP", highlight: false }
      ]
    },
    {
      category: "Web Technologies",
      subtitle: "Interactive interfaces & client state",
      skills: [
        { name: "React", highlight: true },
        { name: "Tailwind CSS", highlight: true },
        { name: "Node.js", highlight: true },
        { name: "HTML5 / Semantics", highlight: false },
        { name: "CSS3 / Modern Layouts", highlight: false }
      ]
    },
    {
      category: "Databases & Schemas",
      subtitle: "Relational persistence & relational queries",
      skills: [
        { name: "MySQL", highlight: true },
        { name: "PostgreSQL", highlight: true }
      ]
    },
    {
      category: "Development Tools",
      subtitle: "Version control & environment orchestration",
      skills: [
        { name: "Git", highlight: true },
        { name: "GitHub", highlight: true },
        { name: "VS Code", highlight: false },
        { name: "XAMPP Server", highlight: false },
        { name: "MS Office Suite", highlight: false }
      ]
    }
  ] as SkillCategory[],

  experiences: [
    {
      role: "Software Development Intern",
      company: "Modi Innovations",
      period: "August 2026",
      type: "internship",
      description: "Direct industry engagement focusing on software engineering principles, application architecture, and practical system development.",
      bullets: [
        "Built the React frontend, avatars and FastAPI, Gemini and speech backend for a Conversational AI Avatar.",
        "Collaborated on core software development tasks within a professional engineering workflow.",
        "Applied full-stack web and database principles to deliver functional software modules.",
        "Participated in code reviews, bug fixes, and system feature enhancements."
      ],
      badge: "INDUSTRY INTERNSHIP"
    },
    {
      role: "GenAI & Data Analytics Simulation",
      company: "Tata (via Forage)",
      period: "2026",
      type: "simulation",
      description: "Comprehensive virtual experience evaluating GenAI technologies, data modeling, and business intelligence solutions.",
      bullets: [
        "Analyzed operational datasets to extract predictive insights using AI-assisted methodologies.",
        "Formulated business transformation recommendations backed by empirical metrics."
      ],
      badge: "VIRTUAL EXPERIENCE"
    },
    {
      role: "Data Analytics Simulation",
      company: "Deloitte (via Forage)",
      period: "July 2026",
      type: "simulation",
      description: "Virtual engineering program focused on real-world data analytics pipelines, forensic data scrutiny, and reporting.",
      bullets: [
        "Executed data cleaning, structural validation, and visualization workflows.",
        "Demonstrated practical acumen in addressing enterprise-grade analytical challenges."
      ],
      badge: "VIRTUAL EXPERIENCE"
    }
  ] as ExperienceItem[],

  projects: [
    { title: "Conversational AI Avatar", status: "Internship project, Modi Innovations", description: "Hands-free voice conversations with animated avatars. The browser detects when you stop speaking, faster-whisper transcribes the audio, Gemini writes the reply, and Edge TTS speaks it with matching lip movements. Transcripts show live, and latency for each turn is logged to MySQL.", stack: ["React", "FastAPI", "Gemini API", "faster-whisper", "Edge TTS", "MySQL"], repoUrl: "https://github.com/aditya9420/conversational-ai-avatar" },
    { title: "FarmTrack", status: "", description: "A farming app in Marathi with a weather forecast, an AI assistant, crop disease diagnosis from a photo, crop tracking, market rates and government schemes.", stack: ["React Native", "Node.js", "Express", "MySQL"], repoUrl: "" },
    { title: "Finance Tracker", status: "", description: "Tracks expenses from payment notifications.", stack: [], repoUrl: "" }
  ] as Project[],

  education: [
    {
      degree: "Bachelor of Computer Science (BCS)",
      institution: "Deogiri Institute of Technology and Management Studies",
      period: "Expected 2027",
      details: "Comprehensive coursework in Data Structures, Algorithms, Database Management Systems, Object-Oriented Programming (C++), and Web Systems."
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Chhatrapati Shahu Maharaj College Of Science",
      period: "Completed 2024",
      score: "72.83%",
      details: "Maharashtra State Board of Secondary and Higher Secondary Education. Focus on Physics, Chemistry, and Mathematics."
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Shivna International School & Jr College",
      period: "Completed 2022",
      score: "72.83%",
      details: "Maharashtra State Board. Strong foundation in mathematics, science, and foundational computing."
    }
  ] as EducationItem[],

  certifications: [
    {
      id: "html-excellence",
      name: "HTML Certificate of Excellence",
      issuer: "Programming Hub",
      category: "Web Foundations",
      file: "certificates/Aditya Chavan_HTML.pdf"
    },
    {
      id: "js-programming-hub",
      name: "JavaScript Certification",
      issuer: "Programming Hub",
      category: "Programming",
      file: "certificates/Aditya Chavan_JavaScript_250305_224632.pdf"
    },
    {
      id: "react-bootcamp",
      name: "React Bootcamp Certification",
      issuer: "LetsUpgrade",
      category: "Frontend Frameworks",
      file: "certificates/LUERJSFEB1252143.pdf"
    },
    {
      id: "tata-genai",
      name: "GenAI Data Analytics Virtual Experience",
      issuer: "Tata (Forage)",
      category: "AI & Analytics"
    },
    {
      id: "deloitte-analytics",
      name: "Data Analytics Virtual Experience",
      issuer: "Deloitte (Forage)",
      category: "Business Intelligence"
    },
    {
      id: "mongodb-basics",
      name: "MongoDB Basics",
      issuer: "MongoDB University",
      category: "Databases"
    },
    {
      id: "power-bi",
      name: "Power BI Certification",
      issuer: "Cursa",
      category: "Data Visualization",
      file: "certificates/certificate_1754659549489.png"
    }
  ] as Certification[]
};
