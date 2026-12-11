export const resumeUrl: string | null = "/Pranjal_Borade.pdf";

export const profile = {
  first: "Pranjal",
  middle: "Vishal",
  last: "Borade",
  location: "Nashik, Maharashtra, India",
  tagline: "Building practical digital experiences with code, data and a designer's eye.",
  intro:
    "MCA student with hands-on experience in software development, web technologies and data analytics, passionate about learning new technologies and building practical, user-focused solutions.",
  meta: ["MCA", "Frontend", "Data", "Technology"],
  email: "pranjalborade009@gmail.com",
  phone: "+91 94051 76254",
  links: {
    linkedin: "https://www.linkedin.com/in/pranjalborade/",
    github: "https://github.com/pranjalborade009",
    upwork: "https://www.upwork.com/freelancers/~01640fd2f5d641b4d0",
    portfolio: "https://pranjalborade009.github.io/",
  },
};

export const aboutParagraphs = [
  "I'm Pranjal, an MCA student at K. K. Wagh Institute of Engineering Education & Research in Nashik, with a BCA background from Savitribai Phule Pune University.",
  "My work spans interests that keep overlapping, including building clean, responsive interfaces with React and JavaScript, and making sense of information with Python, SQL, Excel and Power BI.",
  "Alongside coursework I've taken on freelance client work since 2023, written educational content, and built projects like PromptShield and Assam Tea. I learn by building something small, breaking it, and fixing it properly.",
];

export const aboutPillars = [
  { word: "Build", note: "Interfaces, components, working products." },
  { word: "Analyze", note: "Clean the data, then read what it says." },
  { word: "Learn", note: "Certifications, courses, and side projects." },
  { word: "Explore", note: "Art, sketching and visual experiments." },
];

export type Milestone = {
  year?: string;
  category: "Education" | "Experience" | "Project" | "Hackathon" | "Achievement";
  title: string;
  org?: string;
  detail: string;
};

export const milestones: Milestone[] = [
  {
    year: "2022 – 2025",
    category: "Education",
    title: "Bachelor of Computer Applications",
    org: "K.T.H.M. College, Savitribai Phule Pune University",
    detail: "CGPA 8.16. Foundations in programming, DBMS, web technologies and software engineering.",
  },
  {
    year: "Aug 2023 – Present",
    category: "Experience",
    title: "Freelance Data & Document Specialist",
    org: "Upwork / Independent Clients",
    detail:
      "Client-facing work in PDF editing, document formatting, data entry and Excel formatting — with a 100% Job Success Score and 5.0 rating.",
  },
  {
    year: "2025 – 2027",
    category: "Education",
    title: "Master of Computer Applications",
    org: "K. K. Wagh Institute of Engineering Education & Research, Nashik",
    detail: "Currently pursuing. Expected graduation 2027.",
  },
  {
    year: "Apr 2025 – Present",
    category: "Experience",
    title: "Associate Content Writer",
    org: "IITian Academy (Remote)",
    detail: "Researching and developing educational content and digital learning materials.",
  },
  {
    year: "Jan 2026",
    category: "Experience",
    title: "React JS Frontend Intern (Training)",
    org: "Techgarner IT Services Pvt. Ltd.",
    detail:
      "Hands-on training internship in React.js, JavaScript, HTML and CSS — component-based development and basic state management.",
  },
  {
    year: "Feb 2026",
    category: "Project",
    title: "Assam Tea — Ritual Commerce",
    detail:
      "Interactive commerce experience built with React, with scroll-based storytelling and a Node.js + Nodemailer subscription workflow.",
  },
  {
    year: "Feb 2026",
    category: "Achievement",
    title: "3rd Prize, Art Competition",
    org: "Maffick Event, K. K. Wagh Institute",
    detail: "Recognition for creative work outside the technical curriculum.",
  },
  {
    year: "Feb 2026",
    category: "Achievement",
    title: "Qualified to Round 2 — Neuro-On 6.0",
    org: "ISTE",
    detail: "General knowledge competition.",
  },
  {
    year: "Mar 2026",
    category: "Hackathon",
    title: "PromptShield — 24-hour hackathon finalist",
    detail: "Led a 4-member team as Team Lead & Frontend Developer; the project reached the finals.",
  },
  {
    year: "Jun 2026",
    category: "Project",
    title: "Kaabil AI",
    detail: "Collaborative academic research project on campus placement preparation. Worked on frontend development and integration.",
  },
  {
    year: "Oct 2026",
    category: "Project",
    title: "NUTRIFY",
    detail: "Nutrition web application for food discovery, assessment and a daily food diary, with a food-clustering module.",
  },
  {
    year: "Nov 2026",
    category: "Project",
    title: "Memora AI",
    detail: "Intelligent journaling platform with emotion detection and semantic memory search.",
  },
];

export type Experience = {
  role: string;
  org: string;
  period: string;
  kind: string;
  points: string[];
  skills: string[];
  link?: { label: string; href: string };
};

export const experiences: Experience[] = [
  {
    role: "React JS Frontend Intern",
    org: "Techgarner IT Services Pvt. Ltd.",
    period: "Jan 2026",
    kind: "Training internship",
    points: [
      "Completed hands-on training in React.js, JavaScript, HTML and CSS.",
      "Practised component-based development and building reusable components.",
      "Worked through basic state management and responsive UI concepts.",
    ],
    skills: ["React.js", "JavaScript", "HTML", "CSS", "Components", "State basics"],
  },
  {
    role: "Associate Content Writer",
    org: "IITian Academy",
    period: "Apr 2025 – Present",
    kind: "Remote",
    points: [
      "Research and develop educational content and digital learning materials.",
      "Organize information so it reads clearly for students.",
      "Work independently to plan and deliver content on schedule.",
    ],
    skills: ["Content research", "Educational content", "Written communication", "Independent work"],
  },
  {
    role: "Freelance Data & Document Specialist",
    org: "Upwork / Independent Clients",
    period: "Aug 2023 – Present",
    kind: "Client work",
    points: [
      "Deliver PDF editing, document formatting, data entry and Excel formatting projects.",
      "Handle requirements, revisions and client communication directly.",
      "Manage deadlines and delivery independently.",
    ],
    skills: ["Excel", "Document formatting", "Data entry", "Client communication", "100% Job Success", "5.0 rating"],
    link: { label: "Upwork profile", href: profile.links.upwork },
  },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  date?: string;
  role?: string;
  contribution?: string[];
  collaborative?: boolean;
  type: string;
  summary: string;
  tech: string[];
  overview?: string;
  problem?: string;
  approach?: string[];
  features?: string[];
  challenges?: string;
  learned?: string[];
  result?: string;
};

export const projects: Project[] = [
  {
    slug: "memora-ai",
    index: "01",
    title: "Memora AI",
    subtitle: "AI-Powered Intelligent Journaling",
    date: "November 2026",
    role: "Full Stack Developer",
    type: "Web application",
    summary: "An intelligent journaling platform for documenting experiences, understanding emotional patterns and retrieving relevant memories through semantic search.",
    tech: ["React.js", "TypeScript", "TanStack Start", "Vite", "Tailwind CSS", "Python", "FastAPI", "Supabase", "PostgreSQL", "Gemini API", "Hugging Face", "Sentence Transformers"],
    overview: "Memora AI combines modern web development, natural language processing and generative AI to provide a personalized journaling experience.",
    contribution: ["Developed the frontend and backend application.", "Integrated AI models and APIs into the journaling workflow.", "Implemented journal management and semantic search functionality.", "Integrated authentication and database services.", "Designed a responsive and user-friendly interface."],
    features: ["Personal journal creation and management", "AI-powered emotion detection", "Semantic memory search", "Vector embeddings using all-MiniLM-L6-v2", "Personalized AI-generated reflections", "Context-aware AI responses", "Secure user authentication", "User-specific data access and privacy"],
  },
  {
    slug: "nutrify",
    index: "02",
    title: "NUTRIFY",
    subtitle: "Nutrition & Food Intelligence",
    date: "October 2026",
    role: "Machine Learning Developer",
    type: "Web application",
    summary: "A web application for discovering foods, keeping a daily food diary and reviewing nutrition for chosen portions.",
    tech: ["React", "TypeScript", "TanStack Start", "Tailwind CSS", "Supabase", "Python", "scikit-learn", "FastAPI"],
    overview:
      "NUTRIFY brings food discovery, a daily food diary and a personal assessment together in one place. It does not provide medical advice.",
    features: [
      "K-Means exploration of similarity between food nutrient profiles (separate Python module)",
      "Food search with cuisine, category, diet and meal filters",
      "Food diary with portions logged by meal and daily nutrition totals",
      "Personal assessment covering goals, routine, measurements and food preferences",
      "Account registration, login and password recovery",
    ],
  },
  {
    slug: "kaabil-ai",
    index: "03",
    title: "Kaabil AI",
    subtitle: "Intelligent Campus Placement Preparation Platform",
    date: "June 2026",
    role: "Frontend Developer & Integration",
    type: "Collaborative academic research project",
    collaborative: true,
    summary: "A collaborative academic research project that helps students prepare for recruitment assessments through domain-specific practice, AI-assisted question generation and performance analysis.",
    tech: ["React.js", "TypeScript", "Tailwind CSS", "REST APIs", "Vite"],
    overview: "Kaabil AI is a team project focused on intelligent campus placement preparation. The features listed here describe the platform as a whole; my own part is listed under My role.",
    contribution: ["Frontend development and user interface integration.", "Integration of frontend components with backend APIs.", "Integration of AI-powered features into the user interface.", "Responsive interface development.", "Collaboration with team members for application module integration."],
    features: ["Domain-specific placement preparation", "Aptitude and technical assessments", "AI-assisted question generation", "Performance analysis and progress tracking", "Personalized preparation assistance"],
  },
  {
    slug: "promptshield",
    index: "04",
    title: "PromptShield",
    subtitle: "AI Prompt-Safety Tool",
    date: "March 2026",
    role: "Team Lead & Frontend Developer",
    type: "Hackathon project",
    summary:
      "A tool built in a 24-hour hackathon that detects and filters unsafe or malicious prompt inputs before they reach a model.",
    tech: ["FastAPI", "Uvicorn", "Python", "HTML", "CSS"],
    overview:
      "PromptShield was built during a 24-hour hackathon with a four-member team. It takes a prompt, checks it against safety rules, and shows the user why an input was flagged.",
    problem:
      "Applications that pass user text straight into a language model have no guard in between. Unsafe or manipulative prompts get through without any visible signal to the user or the developer.",
    approach: [
      "Split the work across a four-member team and set the scope small enough to finish within 24 hours.",
      "Built a FastAPI service, served with Uvicorn, to handle prompt submission and safety checks.",
      "Designed a plain, readable frontend so the detection result is understandable at a glance.",
    ],
    features: [
      "Prompt submission interface",
      "Result visualization for detection output",
      "Input-validation logic on submitted prompts",
      "Prompt-safety detection endpoint built with FastAPI",
    ],
    challenges:
      "The hardest part was scope under a hard deadline — deciding what had to work by the demo and what could be left as a documented idea.",
    learned: [
      "Leading a small team means making decisions quickly and clearly.",
      "Building an API with FastAPI and wiring it to a simple frontend end to end.",
      "Input validation is a design problem as much as a code problem.",
    ],
    result: "The project secured a place in the finals of the hackathon.",
  },
  {
    slug: "assam-tea",
    index: "05",
    title: "Assam Tea",
    subtitle: "Ritual Commerce",
    date: "February 2026",
    role: "Frontend Developer",
    type: "Web experience",
    summary:
      "An interactive tea-commerce website built around product storytelling, scroll-based interaction and a working subscription flow.",
    tech: ["React", "JavaScript", "HTML", "CSS", "Node.js", "Nodemailer"],
    overview:
      "Assam Tea is a commerce experience where the browsing itself is part of the product — the page unfolds the ritual of the tea rather than listing items in a grid.",
    problem:
      "Most small product sites present a catalogue and stop there. The product had a story worth telling, and a plain grid loses it.",
    approach: [
      "Built the interface in React with reusable components for each story section.",
      "Used scroll-based animation to pace the narrative instead of decorating it.",
      "Added a Node.js backend with Nodemailer to handle subscriptions and automated invitation emails.",
    ],
    features: [
      "Scroll-based product storytelling",
      "Responsive layout across desktop and mobile",
      "Subscription workflow with email confirmation",
      "Automated invitation emails through Nodemailer / SMTP",
    ],
    challenges:
      "Getting SMTP authentication and email delivery working reliably took more debugging than the interface did.",
    learned: [
      "Animation is only useful when it carries meaning through the page.",
      "Connecting a React frontend to a Node.js mail service, including auth and error handling.",
      "Responsive design gets harder when the layout is narrative rather than tabular.",
    ],
    result: "A complete front-to-back web experience combining interaction design with a working backend integration.",
  },
];

export const analyticsFlow = ["Data", "Clean", "Analyze", "Visualize", "Insight"];

export const analyticsTech = ["Python", "Pandas", "NumPy", "SQL", "Excel", "Power BI", "Data Visualization"];

export const skillGroups: { label: string; items: string[] }[] = [
  { label: "Programming Languages", items: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { label: "Frontend", items: ["HTML5", "CSS3", "React.js", "Tailwind CSS", "Responsive Web Design"] },
  { label: "Backend / APIs", items: ["Flask", "FastAPI", "Node.js", "Express.js", "REST APIs"] },
  { label: "AI & Machine Learning", items: ["Scikit-learn", "NLP", "Hugging Face", "Sentence Transformers", "Gemini API", "LangChain", "LangGraph", "RAG", "Vector Embeddings"] },
  { label: "Data Analytics", items: ["Pandas", "NumPy", "Microsoft Excel", "Power BI", "Data Visualization"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "PostgreSQL", "SQLite", "Supabase"] },
  { label: "Tools & Cloud", items: ["Git", "GitHub", "VS Code", "Android Studio", "Vite", "AWS"] },
  { label: "Design", items: ["UI/UX Design", "Figma"] },
  { label: "Core Concepts", items: ["OOP", "DBMS", "Data Structures & Algorithms", "Component-Based Development", "State Management"] },
];

export type Certification = {
  title: string;
  org: string;
  date: string;
  credentialId?: string;
  skills: string[];
};

export const certifications: Certification[] = [
  {
    title: "Python for Data Science, AI & Development",
    org: "IBM",
    date: "Feb 2026",
    credentialId: "XI3FA725FKB7",
    skills: ["Python", "Data Science"],
  },
  { title: "Data Analysis with Python", org: "IBM", date: "Feb 2026", skills: ["Python", "Pandas", "Analysis"] },
  {
    title: "Introduction to Data Analytics",
    org: "IBM",
    date: "Feb 2026",
    credentialId: "T10PBT91MI8S",
    skills: ["Analytics foundations"],
  },
  {
    title: "Data Visualization and Dashboards with Excel and Cognos",
    org: "IBM",
    date: "Feb 2026",
    credentialId: "MSYHWHJ7Y5US",
    skills: ["Excel", "Dashboards", "Visualization"],
  },
  {
    title: "Excel Basics for Data Analysis",
    org: "IBM",
    date: "Feb 2026",
    credentialId: "T90PZOG4JZEK",
    skills: ["Excel", "Data cleaning"],
  },
  {
    title: "Python Project for Data Science",
    org: "IBM",
    date: "Feb 2026",
    credentialId: "GNPOHOZI5PJI",
    skills: ["Python", "Project work"],
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    org: "AWS Training and Certification",
    date: "Aug 2026",
    skills: ["Cloud fundamentals", "AWS"],
  },
  {
    title: "Serverless Analytics",
    org: "AWS Skill Builder",
    date: "Aug 2026",
    skills: ["Analytics", "AWS"],
  },
];

export const achievements = [
  {
    title: "Hackathon finalist — PromptShield",
    meta: "Mar 2026",
    detail: "Led a 4-member team through a 24-hour hackathon as Team Lead & Frontend Developer; the project reached the finals.",
  },
  {
    title: "100% Job Success Score",
    meta: "Upwork",
    detail: "Maintained a 100% Job Success Score and a 5.0 client rating across independent freelance work since 2023.",
  },
  {
    title: "3rd Prize — Art Competition",
    meta: "Maffick Event, K. K. Wagh Institute · Feb 2026",
    detail: "Recognition for creative work alongside the technical curriculum.",
  },
  {
    title: "Round 2 — Neuro-On 6.0",
    meta: "ISTE · Feb 2026",
    detail: "Qualified to the second round of the general knowledge competition.",
  },
];

export const beyondCode = [
  { title: "Drawing & sketching", detail: "A long-running habit — and the reason a 3rd prize sits next to the certifications." },
  { title: "UI design", detail: "Figma, layout, type and colour. Most of my projects start as a sketch before any code." },
  { title: "Reading & stories", detail: "Novels and poetry, and a preference for audio and video storytelling." },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    org: "K. K. Wagh Institute of Engineering Education & Research, Nashik",
    period: "2025 – 2027 (Expected)",
    note: "Currently pursuing",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    org: "K.T.H.M. College · Savitribai Phule Pune University",
    period: "2022 – 2025",
    note: "CGPA 8.16",
  },
];

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "More", href: "#more" },
  { label: "Contact", href: "#contact" },
];