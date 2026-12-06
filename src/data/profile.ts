export const profile = {
  name: 'Alexander Joshua Jason Komari',
  shortName: 'Alexander Jason',
  handle: 'JasonKomari',
  role: 'Full-Stack Developer',
  tagline:
    'Software Engineer & Full-Stack Developer specializing in enterprise ' +
    'operational systems (MES, inventory management, and ERP/SAP ' +
    'integration) — from Oracle APEX & PL/SQL to Vue.js, Node.js, Python, ' +
    'and Flutter.',
  location: 'Jakarta, Indonesia',
  availability: 'Full-Stack Developer @ PT Japfa Comfeed Indonesia Tbk',
  email: 'jason.khoe@gmail.com',
  emailHref:
    'https://mail.google.com/mail/?view=cm&fs=1' +
    '&to=jason.khoe@gmail.com' +
    '&su=' +
    encodeURIComponent('Hello Alexander — Project / Opportunity Inquiry') +
    '&body=' +
    encodeURIComponent(
      'Hi Alexander,\n\n' +
        'I came across your portfolio and would love to connect regarding [project / opportunity / collaboration].\n\n' +
        'Best regards,\n[Your Name]'
    ),
  github: 'https://github.com/JasonKomari',
  linkedin: 'https://www.linkedin.com/in/alexander-jason-29404032b/',
  resumeUrl: '#', // Optional: place CV at public/cv.pdf and set '/cv.pdf'
  about: [
    'Software Engineer and Full-Stack Developer specializing in enterprise ' +
      'operational systems, including Manufacturing Execution Systems ' +
      '(MES), inventory management, and enterprise mobile applications.',
    'Experienced in integrating Oracle database architectures (APEX, ' +
      'PL/SQL), backend services (Python, Node.js), and modern interfaces ' +
      '(Vue.js, Vuetify, Flutter) to optimize inventory audit lead times ' +
      'and ensure robust data synchronization with ERP/SAP systems.',
    'Computer Science graduate from BINUS University (GPA 3.66/4.00) with ' +
      'an academic background in Quantitative Analytics and Predictive ' +
      'Data Engineering.',
  ],
};

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Enterprise & Databases',
    items: [
      'Oracle APEX (19.2+)',
      'PL/SQL',
      'Oracle Database',
      'SQL Developer',
      'PostgreSQL',
      'SAP Integration Queues / RFC',
    ],
  },
  {
    category: 'Programming & Frameworks',
    items: [
      'Python (Django, Flask)',
      'Dart (Flutter)',
      'JavaScript / TypeScript',
      'Node.js',
      'Vue.js & Vuetify',
      'SQL',
      'HTML & CSS',
    ],
  },
  {
    category: 'Architecture & Tools',
    items: [
      'RESTful API Design',
      'Git & CI/CD',
      'Microservices Fundamentals',
      'Linux CLI',
      'Relational Database Modeling',
      'AI-Assisted Coding',
    ],
  },
  {
    category: 'Core Competencies',
    items: [
      'Manufacturing Execution Systems (MES)',
      'Stock Opname Snapshot Management',
      'Production Yield Tracking',
      'Task Schedulers',
    ],
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export const experiences: ExperienceItem[] = [
  {
    period: 'Feb 2026 — Present',
    role: 'Full-Stack Developer',
    company: 'PT Japfa Comfeed Indonesia Tbk (IMEXS Team)',
    location: 'Jakarta, Indonesia',
    description:
      'Designing, deploying, and optimizing Manufacturing Execution Systems ' +
      '(MES) and real-time production data pipelines integrated with SAP.',
    achievements: [
      'Shopfloor Tracking & MES Development: Designed and deployed an ' +
        'Oracle APEX application centralizing real-time production yield ' +
        'rate reporting across operational lines.',
      'Stock Opname Snapshot Module: Developed periodic inventory snapshot ' +
        'management modules to facilitate book-balance cut-offs, streamline ' +
        'physical stock reconciliation, and minimize audit discrepancies.',
      'SAP Data Queue Integration: Developed an order release scheduler ' +
        'and Unusual Activity (UTA) logging integrated with SAP to minimize ' +
        'pipeline latency and prevent transaction synchronization failures.',
      'PL/SQL Query Performance Optimization: Optimized stored procedures, ' +
        'table indexing, and analytical aggregations, reducing average ' +
        'dashboard load times from ~8 seconds to under 1.5 seconds.',
    ],
    tech: [
      'Oracle APEX',
      'PL/SQL',
      'Oracle Database',
      'SAP RFC / Queues',
      'Vue.js',
      'Node.js',
    ],
  },
  {
    period: 'Feb 2025 — Feb 2026',
    role: 'Web Developer Intern',
    company: 'PT Japfa Comfeed Indonesia Tbk (IMEXS Team)',
    location: 'Jakarta, Indonesia',
    description:
      'Contributed to enterprise mobile application development, management ' +
      'analytical dashboards, and cross-functional agile delivery.',
    achievements: [
      'IMEX Mobile Development: Built a cross-platform mobile application ' +
        'using Flutter & Dart to digitize real-time field data collection ' +
        'and operational tracking.',
      'Reporting & Innovation Dashboards: Developed web-based IMEX ' +
        'Dashboard and Japfa Innovation modules to facilitate operational ' +
        'performance monitoring and management analytical reporting.',
      'Agile & CI/CD Collaboration: Actively participated in daily sprints, ' +
        'conducted code reviews via Git, and contributed to technical ' +
        'documentation for internal company APIs.',
    ],
    tech: ['Flutter', 'Dart', 'Vue.js', 'Vuetify', 'REST API', 'Git & CI/CD'],
  },
];

export const education = {
  university: 'BINUS University',
  degree: 'Bachelor of Computer Science (S.Kom.)',
  location: 'Jakarta, Indonesia',
  graduation: 'August 2026',
  gpa: '3.66 / 4.00',
  thesisTitle:
    'Integration of Hybrid Prophet-XGBoost Models and Deep-Time ' +
    'Architectures (NeuralProphet & N-HITS) to Improve Stock Price ' +
    'Forecasting Accuracy',
  researchTitle: 'Hybrid Predictive Forecasting Engine',
  researchTech: [
    'Prophet-XGBoost',
    'N-HITS',
    'N-BEATS',
    'NeuralProphet',
    'Python',
  ],
  researchDescription:
    'Built a comparative multivariate time-series hybrid forecasting ' +
    'architecture for commodity/energy sector equities (utilizing datasets ' +
    'including BUMI, DEWA, ELSA) backed by comprehensive backtesting ' +
    'validation.',
  coursework: [
    'Database Systems',
    'Advanced OOP',
    'Software Engineering',
    'Algorithm Analysis',
    'Web & Mobile Programming',
  ],
};
