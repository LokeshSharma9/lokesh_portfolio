export const profile = {
  name: 'Lokesh Sharma',
  role: 'Node.js Backend Developer',
  headline: 'NODE.JS BACKEND DEVELOPER | NESTJS | TYPESCRIPT | REACT.JS',
  company: 'Delaine Technologies Pvt. Ltd.',
  companyLocation: 'Hisar, Haryana',
  location: 'Jind, Haryana, India',
  titles: [
    'Node.js Backend Developer',
    'NestJS & TypeScript Engineer',
    'Full Stack Developer',
    'REST API & Database Architect',
  ],
  description:
    'Backend & Full Stack Developer with 2.5+ years of professional experience building web applications, RESTful APIs and database-driven systems across travel, healthcare, EdTech and business platforms.',
  resume: '/Lokesh_Sharma_Resume.pdf',
  email: 'lokeshsharma0915@gmail.com',
  linkedin: '',
  phone: import.meta.env.VITE_PUBLIC_PHONE || '+91 9817502133',
};

export const navigation = [
  ['home', 'Home'],
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
];

export interface Achievement {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  context: string;
}

export const achievements: Achievement[] = [
  {
    value: 2.5,
    suffix: '+',
    label: 'Years of experience',
    context: 'Backend & Full Stack web applications',
  },
  {
    value: 5,
    suffix: '',
    label: 'Selected platforms',
    context: 'Travel, healthcare, business, EdTech & astrology',
  },
  {
    value: 3,
    suffix: '',
    label: 'Database systems',
    context: 'MongoDB, MySQL & PostgreSQL workflows',
  },
  {
    value: 4,
    suffix: '',
    label: 'Integration pillars',
    context: 'Auth, payment gateways, APIs & notifications',
  },
];
