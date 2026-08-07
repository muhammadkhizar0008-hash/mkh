export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  type: 'Executive' | 'Leadership' | 'Academic' | 'Volunteer';
  description: string;
  responsibilities?: string[];
  achievements?: string[];
  skills: string[];
  website?: string;
  highlightBadge?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  metrics?: { label: string; value: string }[];
  status: 'Incoming' | 'Graduated';
}

export interface HonorItem {
  id: string;
  title: string;
  category: string;
  date: string;
  issuer: string;
  description: string;
  iconName: string;
}

export interface SkillCategory {
  category: 'Finance' | 'Business' | 'Technology';
  description: string;
  skills: { name: string; level: string; detail: string }[];
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Muhammad Khizar",
    title: "Queen’s Commerce ’30 | Finance | Investment Banking | Entrepreneurship",
    school: "Smith School of Business at Queen’s University",
    gradYear: "2030",
    email: "mhmd.khizar.hussain@gmail.com",
    schoolEmail: "m.khizar@smith.queensu.ca",
    linkedin: "https://www.linkedin.com/in/muhammad-khizar-3595b1285",
    vyronexUrl: "https://www.vyronex.co/",
    bio: "Incoming Bachelor of Commerce student at Smith School of Business at Queen’s University passionate about financial markets, valuation, business strategy, entrepreneurship, and technology.",
    aboutDetailed: "Muhammad Khizar is an incoming Commerce student at Queen’s University focused on building expertise in finance, business strategy, entrepreneurship, and leadership. Combining a strong analytical foundation with entrepreneurial execution as the Founder & CEO of VYRONEX, he is dedicated to mastering financial modeling, business development, and market analysis.",
    stats: [
      { label: "Education", value: "Queen’s Commerce ’30", subtext: "Smith School of Business" },
      { label: "Venture", value: "Founder & CEO @ VYRONEX", subtext: "Digital Design & Strategy" },
      { label: "Focus Areas", value: "Finance + Entrepreneurship", subtext: "IB, Valuation & Growth" }
    ],
    aboutSkills: [
      { title: "Financial Analysis", desc: "Evaluating financial statements, market ratios, and operational drivers." },
      { title: "Valuation", desc: "Understanding DCF models, comparable company analysis, and precedent transactions." },
      { title: "Market Research", desc: "Conducting competitive landscapes, macro trends analysis, and industry diligence." },
      { title: "Leadership", desc: "Leading cross-functional teams, mentorship programs, and event operations." },
      { title: "Business Development", desc: "Client acquisition, pricing strategy, and value proposition alignment." }
    ]
  },
  experiences: [
    {
      id: "vyronex",
      role: "Co-Founder & CEO",
      organization: "VYRONEX",
      period: "May 2026 - Present",
      location: "Canada",
      type: "Executive",
      description: "Founded VYRONEX, a web design venture creating modern digital experiences for growth-oriented brands and startups.",
      responsibilities: [
        "Managed overall business operations and corporate strategy",
        "Developed competitive pricing strategies and financial forecasting models",
        "Managed capital allocation, budgeting, and financial decisions",
        "Led client acquisition and strategic business development initiatives",
        "Architected custom, high-converting digital solutions for clients"
      ],
      skills: ["Entrepreneurship", "Financial Management", "Pricing Strategy", "Client Acquisition", "Web Development"],
      website: "https://www.vyronex.co/",
      highlightBadge: "Active Venture"
    },
    {
      id: "socrates-club",
      role: "Socrates Club Tutor & Academic Mentor",
      organization: "Summit International School",
      period: "2024 - 2026",
      type: "Academic",
      description: "Selected as a mathematics and calculus tutor supporting advanced high school students academically.",
      achievements: [
        "Led 50+ individual and group tutoring sessions in mathematics and calculus",
        "Provided 80+ total hours of dedicated academic mentorship",
        "Helped students achieve average grade improvements of over 12%"
      ],
      skills: ["Leadership", "Communication", "Mentorship", "Calculus & Advanced Math"],
      highlightBadge: "50+ Sessions / 80+ Hours"
    },
    {
      id: "cs-club",
      role: "Computer Science Club Member",
      organization: "Summit International School",
      period: "2024 - 2026",
      type: "Leadership",
      description: "Explored the intersection of technology and business by creating finance-related applications and learning AI tools.",
      responsibilities: [
        "Built Python scripts for financial calculations and automated data parsing",
        "Collaborated with peers on exploring generative AI applications for business efficiency",
        "Participated in technology workshops and algorithmic problem-solving sessions"
      ],
      skills: ["Python", "Problem Solving", "Technology", "Business Applications"],
      highlightBadge: "Tech & Finance"
    },
    {
      id: "entrepreneurship-lead",
      role: "Entrepreneurship Booth Team Leader",
      organization: "Career Day Leadership Team",
      period: "2025",
      type: "Leadership",
      description: "Led a team of 5 students to organize and execute a high-impact Career Day entrepreneurship booth.",
      achievements: [
        "Managed end-to-end planning, logistics, marketing, and execution",
        "Engaged 200+ event visitors with interactive entrepreneurship showcases",
        "Collected and evaluated 30 actionable business ideas from attendees"
      ],
      skills: ["Team Management", "Event Execution", "Public Speaking", "Strategic Planning"],
      highlightBadge: "200+ Visitors Engaged"
    },
    {
      id: "volunteer-work",
      role: "Volunteer Experience",
      organization: "Community & School Events",
      period: "2022 - 2026",
      type: "Volunteer",
      description: "Supported diverse school events through organization, registration, attendee logistics, and operational support.",
      achievements: [
        "Completed 50+ total volunteer hours across multiple leadership roles",
        "Supported logistics and smooth execution for 8+ major school events",
        "Assisted over 1,000+ students, guests, and visiting professionals"
      ],
      skills: ["Operations", "Logistics", "Community Service", "Team Coordination"],
      highlightBadge: "50+ Volunteer Hours"
    }
  ] as ExperienceItem[],
  education: [
    {
      id: "queens",
      institution: "Smith School of Business at Queen's University",
      degree: "Bachelor of Commerce (Honours)",
      period: "2026 - 2030",
      location: "Kingston, Ontario",
      description: "Premier undergraduate business program in Canada renowned for excellence in finance, investment banking placement, and leadership development.",
      highlights: [
        "Incoming Commerce student focusing on Corporate Finance, Valuation, and Entrepreneurship",
        "Targeting involvement in student-run investment funds and commerce societies",
        "Rigorous curriculum covering Financial Accounting, Managerial Finance, Strategy, and Micro/Macroeconomics"
      ],
      metrics: [
        { label: "Class", value: "Class of 2030" },
        { label: "Focus", value: "Finance & IB" }
      ],
      status: "Incoming"
    },
    {
      id: "summit",
      institution: "Summit International School",
      degree: "High School Diploma",
      period: "2022 - 2026",
      location: "International",
      description: "Academic secondary education with top distinction in calculus, mathematics, business, and science.",
      highlights: [
        "Graduated with Honors",
        "Achieved a 97% Grade 12 Average",
        "Maintained a 91% Cumulative High School Average"
      ],
      metrics: [
        { label: "Grade 12 Avg", value: "97%" },
        { label: "Cumulative Avg", value: "91%" }
      ],
      status: "Graduated"
    }
  ] as EducationItem[],
  honors: [
    {
      id: "academic-honors",
      title: "Academic Honors Recognition",
      category: "Academic Distinction",
      date: "2026",
      issuer: "Summit International School",
      description: "Awarded for exceptional academic performance, maintaining a 97% Grade 12 Average and graduating with high distinction.",
      iconName: "Award"
    },
    {
      id: "ai-innovation",
      title: "Artificial Intelligence Innovation Recognition",
      category: "Technology & Business",
      date: "2025",
      issuer: "Computer Science & Leadership Board",
      description: "Recognized for initiative in exploring AI applications for financial technology, automated workflows, and digital business solutions.",
      iconName: "Zap"
    }
  ] as HonorItem[],
  skillCategories: [
    {
      category: "Finance",
      description: "Core analytical frameworks and quantitative modeling methodologies for corporate finance and market evaluation.",
      skills: [
        { name: "Financial Analysis", level: "Advanced", detail: "Three-statement modeling, ratio analysis, revenue forecasting" },
        { name: "Valuation", level: "Intermediate", detail: "DCF modeling, Trading Comps, Precedent Transactions" },
        { name: "Market Research", level: "Advanced", detail: "Industry landscapes, competitive positioning, macro analysis" },
        { name: "Excel", level: "Advanced", detail: "Financial formulas, data tables, sensitivity modeling" }
      ]
    },
    {
      category: "Business",
      description: "Strategic execution, venture leadership, negotiation, and client relationship management.",
      skills: [
        { name: "Entrepreneurship", level: "Founder", detail: "Venture origination, business model canvas, go-to-market" },
        { name: "Leadership", level: "Advanced", detail: "Team coordination, mentorship, project execution" },
        { name: "Strategy", level: "Intermediate", detail: "Pricing frameworks, competitive strategy, growth strategy" },
        { name: "Communication", level: "Advanced", detail: "Executive presentations, client negotiation, public speaking" }
      ]
    },
    {
      category: "Technology",
      description: "Technical tools and programming capabilities bridging technology with business automation.",
      skills: [
        { name: "Python", level: "Intermediate", detail: "Data parsing, financial calculations, script automation" },
        { name: "Web Development", level: "Advanced", detail: "Modern web architecture, UX design, digital solutions" },
        { name: "AI Tools", level: "Advanced", detail: "Prompt engineering, LLM workflow integration, productivity automation" }
      ]
    }
  ] as SkillCategory[],
  languages: [
    { name: "English", proficiency: "Native / Bilingual", percentage: 100 },
    { name: "Arabic", proficiency: "Professional Working Proficiency", percentage: 85 }
  ]
};

export const PERSONAL_INFO = PORTFOLIO_DATA.personal;
export const EXPERIENCES = PORTFOLIO_DATA.experiences;
export const EDUCATION = PORTFOLIO_DATA.education;
export const HONORS = PORTFOLIO_DATA.honors;
export const SKILL_CATEGORIES = PORTFOLIO_DATA.skillCategories;
export const LANGUAGES = PORTFOLIO_DATA.languages;

