export interface ContactLinks {
  email: string;
  linkedin: string;
  phone: string;
  github: string;
  gitlab: string;
}

export interface EducationItem {
  institution: string;
  period: string;
  degree: string;
}

export interface ExperienceItem {
  title: string;
  period: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  bullets: string[];
}

export interface SkillItem {
  category: string;
  items: string[];
}

export const resumeData = {
  name: 'MONDYAGU ABHILASH',
  contacts: {
    email: 'mondyaguabhilash@gmail.com',
    linkedin: 'https://www.linkedin.com/in/mondyagu-abhilash-5677873a5/',
    phone: '+91-8106350856',
    github: 'https://github.com/abhilash653',
    gitlab: 'https://gitlab.com/dashboard/projects',
  } satisfies ContactLinks,
  education: [
    {
      institution: 'ICFAI University, Hyderabad',
      period: '2022 – 2026',
      degree: 'Bachelor of Technology in Data Science and Artificial Intelligence – CGPA: 7.04 / 10.0',
    },
    {
      institution: 'Sri Chaitanya Junior College, Telangana',
      period: '2020 – 2022',
      degree: 'MPC Stream – Score: 91.1%',
    },
    {
      institution: 'Revathi High School',
      period: '2019 – 2020',
      degree: 'SSC – GPA: 10.0 / 10.0',
    },
  ] satisfies EducationItem[],
  experience: [
    {
      title: 'AI Viswam – Full-Time AI Developer Intern (Open Source Projects)',
      period: '6 months',
      bullets: [
        'Worked as a Full-Time AI Developer Intern contributing to AI-powered open-source projects involving frontend development, backend APIs, automation workflows, and AI agent-based solutions.',
        'Collaborated using GitLab workflows, merge requests, code reviews, testing, and documentation practices.',
      ],
    },
    {
      title: 'Cloud Intern Certificate – Unified Mentor (Remote)',
      period: 'June – July 2024',
      bullets: [
        'Conducted exploratory data analysis on AI and image steganography datasets using Python, Pandas, Matplotlib, and Seaborn.',
        'Cleaned, transformed, and visualized data using industry best practices.',
        'Developed dashboards using Tableau and Microsoft Power BI.',
        'Collaborated on model evaluation and interpretation for stakeholder presentations.',
      ],
    },
  ] satisfies ExperienceItem[],
  internshipProjects: [
    {
      title: 'Corpus Platform – Open Source AI Corpus Management Platform',
      bullets: [
        'Contributed to an AI corpus platform by developing React, TypeScript, and FastAPI features for multilingual datasets, GeoJSON visualization, and contribution analytics.',
        'Integrated FastAPI endpoints, Pydantic schemas, and service layers; wrote Vitest and Pytest tests and delivered code through GitLab merge requests and code reviews.',
      ],
    },
    {
      title: 'GitLab Compliance Checker – Repository Automation Tool',
      bullets: [
        'Developed automated GitLab repository compliance validation using Python, Streamlit, GitLab APIs, Docker, and Pandas.',
        'Implemented checks for README, LICENSE files, templates, metadata, and project configurations with batch analytics reporting.',
      ],
    },
    {
      title: 'EHRS (Electronic Health Record System)',
      bullets: [
        'Contributed to a healthcare management platform using React 19, TypeScript, Tailwind CSS, and TanStack Query.',
        'Integrated REST APIs using Axios and developed role-based interfaces for admin, coordinator, volunteer, doctor, and patient workflows.',
      ],
    },
    {
      title: 'Dify AI Agent Workflow – AI Content Verification System',
      bullets: [
        'Designed AI agent workflows using Dify for automated content analysis, original content detection, and licensed video verification.',
        'Worked with Agentic AI concepts, LLM workflows, prompt engineering, and AI automation pipelines for content verification systems.',
      ],
    },
  ] satisfies ProjectItem[],
  hackathonProjects: [
    {
      title: 'Agri-Tech Dashboard (Hackathon Project)',
      bullets: [
        'Built a React and TypeScript dashboard for agricultural commodity price visualization using government datasets from data.gov.in.',
        'Developed multilingual analytics (English, Hindi, Telugu) with KPI cards, interactive charts, and searchable market tables using Recharts and TanStack Query.',
        'Added multilingual support using i18next and optimized data fetching with Axios for efficient API handling.',
      ],
    },
    {
      title: 'Agricultural RAG Assistant',
      bullets: [
        'Developed a Retrieval-Augmented Generation application using Streamlit, embeddings, and vector search for agricultural document retrieval.',
        'Integrated Ollama as the local LLM to generate accurate, context-aware responses strictly from uploaded agricultural PDFs and documents.',
        'Enabled efficient question answering for farmers based on the provided agricultural knowledge base.',
      ],
    },
    {
      title: 'Localens Connect',
      bullets: [
        'Built a tourism platform using React, Vite, and Supabase to help travelers discover local attractions and connect with local guides.',
        'Enabled local communities to create and manage their own business listings including cultural experiences, village tours, and tourism services.',
        'Implemented authentication, data storage, and deployment support for Netlify and Vercel.',
      ],
    },
    {
      title: 'Image Steganography Using Deep Learning',
      bullets: [
        'Implemented secure data hiding using LSB image steganography techniques to conceal confidential information within images.',
        'Designed the system to keep changes imperceptible to the human eye while maintaining image quality.',
        'Demonstrated practical applications of secure communication and information protection techniques.',
      ],
    },
  ] satisfies ProjectItem[],
  skills: [
    {
      category: 'Programming Languages',
      items: ['Python', 'C', 'Java (Basic)', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'],
    },
    {
      category: 'Frontend Development',
      items: ['React.js', 'React 19', 'Vite', 'Tailwind CSS', 'Shadcn/UI', 'React Router DOM', 'TanStack Query', 'React Hook Form', 'Zod', 'Axios', 'i18next', 'Recharts'],
    },
    {
      category: 'Backend Development',
      items: ['FastAPI', 'Flask', 'REST APIs', 'Pydantic', 'JWT Authentication', 'OTP Authentication', 'Role-Based Access Control (RBAC)', 'WebSockets', 'API Integration'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'PostgreSQL', 'Supabase', 'SQLAlchemy', 'Alembic', 'Database Migrations'],
    },
    {
      category: 'AI & Machine Learning',
      items: ['Machine Learning', 'Deep Learning', 'RAG (Retrieval-Augmented Generation)', 'LLM Applications', 'Agentic AI Workflows', 'Dify AI Platform', 'Prompt Engineering', 'Embeddings', 'Vector Search', 'Ollama', 'AI Automation Pipelines'],
    },
    {
      category: 'Data Science & Analytics',
      items: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Exploratory Data Analysis (EDA)', 'Data Visualization', 'Tableau', 'Power BI'],
    },
    {
      category: 'DevOps & Tools',
      items: ['Git', 'GitHub', 'GitLab', 'GitLab CI/CD', 'Docker', 'Docker Compose', 'Bun', 'UV Package Manager', 'Linux', 'VS Code'],
    },
    {
      category: 'Testing & Quality',
      items: ['Vitest', 'Pytest', 'Unit Testing', 'API Testing', 'ESLint', 'Prettier', 'Code Reviews', 'Merge Requests'],
    },
    {
      category: 'Cloud & Deployment',
      items: ['Microsoft Azure AI Fundamentals', 'Netlify', 'Vercel', 'Cloudflare Tools'],
    },
    {
      category: 'Concepts',
      items: ['Data Structures and Algorithms', 'Object-Oriented Programming (OOP)', 'DBMS', 'Software Development Lifecycle', 'Open Source Development', 'Agile Methodologies'],
    },
  ] satisfies SkillItem[],
  certifications: [
    'Microsoft Certified: Azure AI Fundamentals',
    'Exploratory Data Analysis – SSC NASSCOM',
    'Acquiring Data – SSC NASSCOM',
    'Data Processing and Visualization – SSC NASSCOM',
  ],
} as const;

export type ResumeData = typeof resumeData;
