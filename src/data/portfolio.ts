export interface NavItem {
  id: string;
  label: string;
}

export interface AcademicHighlight {
  label: string;
  value: string;
  isNumeric?: boolean;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: 'krushimitra' | 'floral-circle' | 'ongo';
  title: string;
  subtitle?: string;
  description: string;
  features?: string[];
  achievement?: string;
  tags: string[];
  githubUrl?: string;
  availabilityNote?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights?: string[];
  technologies: string[];
}

export interface AchievementItem {
  number: string;
  title: string;
  detail: string;
}

export interface ActivityItem {
  number: string;
  title: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  metaLabel: string;
  metaValue: string;
}

export const SITE = {
  brand: 'NAMRATA.',
  fullName: 'Namrata Sahane',
  resumePath: '/Namrata_Sahane_Resume.pdf',
  resumeFileName: 'Namrata_Sahane_Resume.pdf',
  email: 'namratasahane06@gmail.com',
  githubUrl: 'https://github.com/namrataa16',
  githubHandle: 'github.com/namrataa16',
  linkedinUrl: 'https://www.linkedin.com/in/namrata-sahane-a81533357/',
  linkedinLabel: 'linkedin.com/in/namrata-sahane',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS: AcademicHighlight[] = [
  { label: 'Program', value: 'BE Computer Engineering' },
  { label: 'Expected Graduation', value: '2027', isNumeric: true },
  { label: 'CGPA', value: '8.5', isNumeric: true },
  { label: 'Latest Semester SGPA', value: '9.09', isNumeric: true },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    items: ['Java', 'JavaScript', 'C', 'Python'],
  },
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'React.js', 'Responsive Web Design'],
  },
  {
    title: 'Backend & Database',
    items: ['Node.js', 'MongoDB'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'krushimitra',
    title: 'Krushimitra',
    subtitle: 'Smart Irrigation and Fertilization Decision Support System',
    description:
      'A MERN-based project designed to support smarter agricultural decisions through visual inputs, weather-integrated recommendations and simple actionable outputs.',
    features: [
      'Visual input system.',
      'Weather-integrated recommendations.',
      'Simple "what to do and why" outputs.',
      'AI assistant with voice and chat support.',
      'Multilingual interaction.',
      'Water-level monitoring through sensor simulation with 2D and 3D views.',
    ],
    achievement: '1st Prize at Quantum Hacks',
    tags: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    githubUrl: 'https://github.com/Sanika-13/QHacks',
  },
  {
    id: 'ongo',
    title: 'ONGO',
    subtitle: 'Smart Road Logistics Operating Platform',
    description:
      'A web platform connecting fleet owners, drivers and load providers to improve coordination and reduce vehicle idle time.',
    features: [
      'Designed user-focused workflows for fleet management, driver assignment, load management and logistics operations.',
    ],
    achievement: '2nd Rank – Project Pitching',
    tags: ['MERN Stack', 'MongoDB', 'Express.js', 'React.js', 'Node.js'],
    availabilityNote: 'Private repository — not publicly hosted',
  },
  {
    id: 'floral-circle',
    title: 'Floral Circle',
    description:
      'A flower-waste upcycling platform concept focused on collecting discarded flowers, giving them a new purpose, supporting livelihood opportunities and encouraging sustainable community participation.',
    tags: ['Platform Concept', 'Sustainability', 'Community'],
    githubUrl: 'https://github.com/namrataa16/floral-circle',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Web Development Intern',
    company: 'Sumago Infotech Pvt. Ltd.',
    location: 'Nashik',
    period: 'June 2023 – July 2023',
    summary: 'Worked on a Travel & Tourism Website.',
    highlights: [
      'Built responsive and user-friendly web pages using core web development technologies.',
      'Gained practical experience in frontend development, debugging and implementing web interfaces for real-world project requirements.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Python', 'PHP'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    number: '01',
    title: '1st Prize – Quantum Hacks',
    detail: 'Awarded for the Krushimitra project.',
  },
  {
    number: '02',
    title: '2nd Rank – Project Pitching, A.C. Patil College of Engineering',
    detail: 'Presented the ONGO smart logistics platform.',
  },
  {
    number: '03',
    title: 'Fundraising Volunteer Certificate',
    detail: 'Sudha Foundation.',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    number: '01',
    title: 'Suvidha Foundation',
    description:
      'Volunteered with Suvidha Foundation, contributing to fundraising initiatives supporting community development programs.',
  },
  {
    number: '02',
    title: 'Technova & College Events',
    description:
      'Volunteered at Technova and college events, contributing to coordination and execution.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'BE – Computer Engineering',
    institution: 'Datta Meghe College of Engineering',
    location: 'Airoli',
    metaLabel: 'Expected Graduation',
    metaValue: '2027',
  },
  {
    degree: 'Diploma',
    institution: 'Government Polytechnic',
    location: 'Thane',
    metaLabel: 'Percentage',
    metaValue: '88.63%',
  },
];
