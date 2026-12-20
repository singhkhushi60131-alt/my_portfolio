/**
 * Centralized Portfolio Configuration
 * -----------------------------------------------------------------------------
 * Edit any field below to personalize your portfolio with your own details,
 * links, skills, projects, education, certifications, and coding profiles.
 */

export type SkillCategory = 'Languages' | 'Web' | 'Database' | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  /** Editable comfort indicator (10 - 100) reflecting your self-assessment */
  proficiency: number;
  focus: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  credentialUrl: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    shortBrand: string;
    title: string;
    typingRoles: string[];
    heroIntro: string;
    profileImage: string;
    profileImageAlt: string;
    resumeUrl: string;
    resumeFileName: string;
    email: string;
    phone: string;
    location: string;
    linkedinUrl: string;
    githubUrl: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    focusAreas: Array<{
      label: string;
      value: string;
    }>;
  };
  skills: SkillItem[];
  education: EducationItem[];
  certificates: CertificateItem[];
  contact: {
    heading: string;
    subtext: string;
    /** Optional Formspree / Web3Forms / backend endpoint URL. Leave empty to use built-in mailto fallback. */
    formEndpoint: string;
  };
}

export const defaultPortfolioData: PortfolioData = {
  personal: {
    name: 'Khushboo Kumari',
    shortBrand: 'Khushboo Kumari',
    title: 'Final Year B.Tech CSE Student | Aspiring Software Developer',
    typingRoles: [
      'Software Developer',
      'Frontend Developer',
      'Problem Solver',
      'Tech Enthusiast',
    ],
    heroIntro:
      'Passionate about writing clean, maintainable code and turning complex computational problems into intuitive, reliable software products. Currently completing my B.Tech in Computer Science and Engineering while sharpening full-stack development and core algorithmic thinking.',
    profileImage: '/src/assets/images/hero_profile_portrait_1796304037520.jpg',
    profileImageAlt: 'Profile photo of Khushboo Kumari',
    resumeUrl: '/resume.pdf',
    resumeFileName: 'Resume_BTech_CSE.pdf',
    email: 'singhkhushi60131@gmail.com',
    phone: '+91 9234457581',
    location: 'Siwan, Bihar',
    linkedinUrl: 'https://www.linkedin.com/in/khushboo-kumari-9b1a2a2a0',
    githubUrl: 'https://github.com/singhkhushi60131-alt',
  },
  about: {
    heading: 'Building a strong engineering foundation with curiosity and rigor.',
    paragraphs: [
      'I am a final-year B.Tech Computer Science and Engineering student at Government Engineering College, Siwan, driven by a deep interest in software engineering, web architecture, and emerging technologies. Through my coursework and independent projects, I have built a solid grounding in computer science fundamentals including data structures, algorithms, object-oriented programming, and relational & non-relational databases.',
      'I enjoy breaking down ambiguous challenges into structured, testable solutions and writing software that feels effortless for users. Whether refining a responsive web interface or designing normalized database schemas, I approach every project with analytical rigor and attention to detail.',
      'Beyond academics, I actively explore modern developer tooling, practice algorithmic problem-solving, and continuously learn new frameworks to prepare for a full-time Software Developer role where I can contribute meaningfully to production engineering teams.',
    ],
    focusAreas: [
      {
        label: 'Academic Track',
        value: 'B.Tech Computer Science & Engineering (Final Year)',
      },
      {
        label: 'Primary Interest',
        value: 'Full-Stack Web Development & Core Software Engineering',
      },
      {
        label: 'Problem Solving',
        value: 'Data Structures, Algorithms & Object-Oriented Design',
      },
    ],
  },
  skills: [
    // Programming Languages
    {
      id: 'c',
      name: 'C',
      category: 'Languages',
      proficiency: 80,
      focus: 'Pointers, memory concepts & procedural fundamentals',
    },
    {
      id: 'cpp',
      name: 'C++',
      category: 'Languages',
      proficiency: 85,
      focus: 'OOP, STL & algorithmic problem solving',
    },
    {
      id: 'java',
      name: 'Java',
      category: 'Languages',
      proficiency: 80,
      focus: 'Object-oriented architecture & core APIs',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Languages',
      proficiency: 78,
      focus: 'Scripting, logic building & rapid prototyping',
    },
    {
      id: 'js-lang',
      name: 'JavaScript',
      category: 'Languages',
      proficiency: 85,
      focus: 'ES6+, async programming & DOM manipulation',
    },

    // Web Technologies
    {
      id: 'html5',
      name: 'HTML5',
      category: 'Web',
      proficiency: 90,
      focus: 'Semantic markup & accessible page structure',
    },
    {
      id: 'css3',
      name: 'CSS3',
      category: 'Web',
      proficiency: 86,
      focus: 'Responsive Flexbox, Grid & modern layouts',
    },
    {
      id: 'js-web',
      name: 'JavaScript',
      category: 'Web',
      proficiency: 85,
      focus: 'Interactive client logic & fetch APIs',
    },
    // Database
    {
      id: 'mysql',
      name: 'MySQL',
      category: 'Database',
      proficiency: 80,
      focus: 'Relational schemas, joins & SQL querying',
    },

    // Tools & Platforms
    {
      id: 'github',
      name: 'GitHub',
      category: 'Tools',
      proficiency: 85,
      focus: 'Repository hosting, PR workflows & collaboration',
    },
  ],
  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Government Engineering College, Siwan',
      period: '2022 – [YEAR]',
      scoreLabel: 'CGPA',
      scoreValue: '8.00',
      details:
        'Core coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Computer Networks, and Software Engineering.',
    },
    {
      id: 'class-12',
      degree: 'Class 12th (Senior Secondary)',
      institution: 'DAV College Siwan',
      period: '[YEAR]',
      scoreLabel: 'Percentage',
      scoreValue: '83.8%',
      details: '',
    },
    {
      id: 'class-10',
      degree: 'Class 10th (Secondary)',
      institution: 'Ramjee Ram Sundari H/S Siwan',
      period: '[YEAR]',
      scoreLabel: 'Percentage',
      scoreValue: '93.6%',
      details: '',
    },
  ],
  certificates: [
    {
      id: 'nptel-certificate-1',
      title: '[NPTEL Course Name 1]',
      issuer: 'NPTEL',
      year: '[Year]',
      description: 'NPTEL online certification course. Add your course title, institute, and credential link.',
      credentialUrl: '#',
    },
    {
      id: 'nptel-certificate-2',
      title: '[NPTEL Course Name 2]',
      issuer: 'NPTEL',
      year: '[Year]',
      description: 'NPTEL online certification course. Add your course title, institute, and credential link.',
      credentialUrl: '#',
    },
  ],
  contact: {
    heading: "Let's connect for software development opportunities.",
    subtext:
      'I am actively seeking entry-level Software Developer and Frontend Engineering roles. Feel free to reach out via email, phone, LinkedIn, or GitHub.',
    formEndpoint: '',
  },
};
