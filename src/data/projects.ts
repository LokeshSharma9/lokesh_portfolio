export interface ProjectScreenshot {
  src: string;
  label: string;
}

export interface ProjectData {
  slug: string;
  name: string;
  url: string;
  platform: 'Web & App' | 'Web' | 'App';
  category: string;
  color: string;
  screenshots: ProjectScreenshot[];
  overview: string;
  features: string[];
  stack: string[];
  contribution: string;
  implementation: string;
  endpoints: string[];
}

export const projects: ProjectData[] = [
  {
    slug: 'fastbooking',
    name: 'FastBooking.ae',
    url: 'https://fastbooking.ae/',
    platform: 'Web & App',
    category: 'Web & App — Travel booking platform',
    color: '#67c9ff',
    screenshots: [
      {
        src: '/FastBooking/fastbooking-home.jpg',
        label: 'Flight & hotel search platform',
      },
    ],
    overview:
      'Travel booking platform powering flight and hotel search, end-to-end bookings, online payments and refund workflows across web and mobile.',
    features: [
      'Flight and hotel search',
      'End-to-end booking workflows',
      'Payment gateway integration',
      'Refund workflows',
      'Admin booking & transaction management',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'MongoDB', 'REST APIs'],
    contribution:
      'Built backend services and RESTful APIs for flight and hotel search, booking lifecycles, payment gateway integration, refund workflows and admin operations.',
    implementation:
      'Integrated third-party travel APIs and payment gateways with structured MongoDB booking records, role-based admin controls and production troubleshooting.',
    endpoints: [
      'POST /flights/search',
      'POST /hotels/book',
      'POST /payments/refund',
    ],
  },
  {
    slug: 'sander-aesthetics',
    name: 'Sander Aesthetics',
    url: 'https://sander-aesthetics.de/',
    platform: 'Web & App',
    category: 'Web & App — Healthcare / aesthetics platform',
    color: '#73e0c0',
    screenshots: [
      {
        src: '/SanderAesthetics/sander-aesthetics.jpg',
        label: 'Sander Aesthetics clinic & platform',
      },
    ],
    overview:
      'Healthcare and aesthetics platform combining clinic treatment booking with an integrated e-commerce experience across web and mobile.',
    features: [
      'Treatment booking & scheduling',
      'E-commerce product workflows',
      'Order and transaction tracking',
      'Role-based authorization',
      'Admin panel for bookings & catalog',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'React.js', 'MongoDB'],
    contribution:
      'Developed backend APIs, database schemas and frontend integrations supporting treatment booking, e-commerce orders, payments and admin panels.',
    implementation:
      'Combined treatment scheduling and e-commerce order pipelines using TypeScript, NestJS, MongoDB and AWS S3 media storage.',
    endpoints: [
      'GET /treatments',
      'POST /bookings',
      'POST /orders/checkout',
    ],
  },
  {
    slug: 'savr-plus',
    name: 'Savr+',
    url: 'https://savrplus.com/',
    platform: 'Web & App',
    category: 'Web & App — Business platform',
    color: '#a69af9',
    screenshots: [
      {
        src: '/SavrPlus/savr-plus.jpg',
        label: 'Savr+ web & mobile rewards platform',
      },
    ],
    overview:
      'Business platform engineered around structured user and business workflows across web and mobile.',
    features: [
      'User account workflows',
      'Business operations workflows',
      'Authentication & role-based access',
      'Third-party API integrations',
      'Admin data & transaction panels',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'MongoDB', 'REST APIs'],
    contribution:
      'Engineered RESTful APIs, authentication and role-based authorization, MongoDB data workflows and admin management tools for user and business operations.',
    implementation:
      'Structured modular NestJS services with third-party integrations, push notifications and validated API contracts tested via Postman.',
    endpoints: [
      'POST /auth/login',
      'GET /business/workflows',
      'PATCH /admin/users',
    ],
  },
  {
    slug: 'nirmanx',
    name: 'NirmanX',
    url: 'https://nirmanx.ai/',
    platform: 'Web',
    category: 'Web — EdTech / STEM learning platform',
    color: '#f59e0b',
    screenshots: [
      {
        src: '/NirmanX/nirmanx.jpg',
        label: 'NirmanX STEM learning platform',
      },
    ],
    overview:
      'EdTech and STEM learning web platform built for students, teachers and institutions serving Classes 6–12.',
    features: [
      'Student learning experience (Classes 6–12)',
      'Teacher management workflows',
      'Institutional administration',
      'Role-based authorization',
      'Database-driven content workflows',
    ],
    stack: ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB'],
    contribution:
      'Built web application features with React.js and Next.js alongside backend APIs, multi-role authorization and structured data workflows for students, teachers and institutions.',
    implementation:
      'Connected Next.js/React.js frontend modules to NestJS/Node.js RESTful APIs with role-based permissions and AWS S3 media handling.',
    endpoints: [
      'GET /curriculum/classes',
      'POST /institutions/assign',
      'GET /student/progress',
    ],
  },
  {
    slug: 'vedguru',
    name: 'VEDGURU',
    url: 'https://thevedguru.com/',
    platform: 'App',
    category: 'App — Astrology and spiritual services platform',
    color: '#ffb279',
    screenshots: [
      {
        src: '/Vedguru/vedguru-hero.jpg',
        label: 'VedGuru astrology & spiritual platform',
      },
      {
        src: '/Vedguru/vedguru-1.png',
        label: 'Astrology home screen',
      },
      {
        src: '/Vedguru/vedguru-2.png',
        label: 'Astrologer directory',
      },
      {
        src: '/Vedguru/vedguru-3.png',
        label: 'Live consultations & chat',
      },
      {
        src: '/Vedguru/vedguru-4.png',
        label: 'Spiritual products & services',
      },
      {
        src: '/Vedguru/vedguru-5.png',
        label: 'VedGuru platform showcase',
      },
    ],
    overview:
      'Astrology and spiritual services application providing Kundli, puja bookings and related spiritual services.',
    features: [
      'Kundli services',
      'Puja & ritual booking workflows',
      'Payment & transaction handling',
      'Push notifications',
      'Admin panel for users & bookings',
    ],
    stack: ['Node.js', 'NestJS', 'TypeScript', 'MongoDB', 'AWS S3'],
    contribution:
      'Developed backend APIs and database workflows powering Kundli, puja bookings, payment gateways, push notifications and admin panels.',
    implementation:
      'Designed MongoDB schemas, RESTful API endpoints, AWS S3 asset storage and PM2/Docker-backed production services.',
    endpoints: [
      'POST /kundli/generate',
      'POST /puja/bookings',
      'GET /transactions/history',
    ],
  },
];
