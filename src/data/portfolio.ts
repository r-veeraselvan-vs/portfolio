export interface NavItem {
  label: string;
  href: string;
}

export interface InfovenzProject {
  id: string;
  name: string;
  category: string;
  description: string;
  contribution: string;
  technologies: string[];
  iconName: 'FileSpreadsheet' | 'LayoutGrid' | 'Ticket' | 'CalendarCheck' | 'Store';
  isEditableNote?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  isCurrent: boolean;
  location?: string;
  summary: string;
  responsibilities: string[];
}

export interface PreviousProject {
  id: string;
  name: string;
  period: string;
  role: string;
  category: string;
  technologies: string[];
  modules: string[];
  highlight?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  badgeType: 'core' | 'learning' | 'interest';
  items: string[];
  iconName: 'Code2' | 'Server' | 'Database' | 'Wrench' | 'Cloud' | 'BarChart3' | 'Sparkles';
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Smartphone' | 'Gamepad2' | 'Palette' | 'BrainCircuit' | 'Cloud' | 'Workflow';
  featuredLink?: {
    label: string;
    href: string;
  };
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Interests', href: '#interests' },
  { label: 'Contact', href: '#contact' },
];

export interface SocialLink {
  id: 'snapchat' | 'instagram' | 'facebook' | 'x';
  label: string;
  handle: string;
  url: string;
}

export const PERSONAL_INFO = {
  initials: 'VS',
  name: 'Veeraselvan',
  qualification: 'B.Tech – Information Technology',
  title: 'Full-Stack Web Developer',
  tagline: 'Building Digital Experiences Through Code, Creativity and Continuous Learning.',
  heroIntro:
    'Full-Stack Web Developer with hands-on experience since November 2022 building scalable web applications, e-commerce platforms, and interactive browser experiences.',
  currentCompany: {
    name: 'Infovenz Software Solutions',
    url: 'https://infovenz.com/',
    period: 'April 2026 – Present',
  },
  previousCompany: {
    name: 'ThulirSoft Technology Pvt Ltd',
    period: 'November 2022 – April 2026',
  },
  email: 'r.veeraselvan.vs@gmail.com',
  phone: '+91 7826041579',
  phoneHref: 'tel:+917826041579',
  profileImage: '/images/veeraselvan-profile.jpg',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@velaeversan',
    url: 'https://www.instagram.com/velaeversan/',
  },
  {
    id: 'x',
    label: 'X',
    handle: '@velaeversan',
    url: 'https://x.com/velaeversan',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'VelaeverSan',
    url: 'https://m.facebook.com/VelaeverSan/',
  },
  {
    id: 'snapchat',
    label: 'Snapchat',
    handle: 'Add on Snapchat',
    url: 'https://snapchat.com/t/0efrTmlz',
  },
];

export const ABOUT_INFO = {
  heading: 'Crafting Reliable Web Applications With Clean Architecture',
  paragraphs: [
    'I am a Full-Stack Web Developer holding a B.Tech in Information Technology from University College of Engineering, BIT Campus, Anna University, Trichy. Since November 2022, I have been designing, developing, and maintaining production web applications across diverse business domains.',
    'My work spans end-to-end website and application development, client requirement implementation, database design, SEO optimization, and analytics reporting. Currently, I contribute to multi-product software initiatives at Infovenz Software Solutions while continuously exploring business intelligence, workflow automation, and interactive browser experiences.',
  ],
  highlights: [
    { label: 'Education', value: 'B.Tech – IT (Anna University)' },
    { label: 'Experience', value: 'Since November 2022' },
    { label: 'Current Role', value: 'Infovenz Software Solutions' },
    { label: 'Focus', value: 'Full-Stack Web & Modern UI' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'infovenz',
    company: 'Infovenz Software Solutions',
    companyUrl: 'https://infovenz.com/',
    role: 'Full-Stack Web Developer',
    period: 'April 2026 – Present',
    isCurrent: true,
    summary:
      'Contributing to multiple software products and suite platforms while exploring modern business intelligence and workflow automation tooling.',
    responsibilities: [
      'Contributing to product development across PX Form, Hub Suite, Park Pass Booking, PX Event Suite, and PX Marketplace.',
      'Collaborating on full-stack web features, user interfaces, and application workflows.',
      'Exploring Metabase for business intelligence dashboards and n8n for workflow automation and integrations.',
    ],
  },
  {
    id: 'thulirsoft',
    company: 'ThulirSoft Technology Pvt Ltd',
    role: 'Web Developer',
    period: 'November 2022 – April 2026',
    isCurrent: false,
    location: 'Chennai',
    summary:
      'Delivered full-stack websites, custom business portals, and e-commerce platforms for multiple domestic and international clients.',
    responsibilities: [
      'Full-stack website development using PHP, Laravel, JavaScript, HTML, CSS, Bootstrap 5, and MySQL.',
      'Client requirement implementation, troubleshooting, and ongoing application maintenance.',
      'SEO implementation, analytics, and reporting using Looker Studio, Google Analytics, and Google Search Console.',
      'Built and maintained multiple client projects including e-commerce, attendance systems, educational portals, and Malaysia enterprise modules.',
    ],
  },
];

/**
 * Editable Infovenz Software Solutions Projects
 * Update descriptions, contributions, and verified technologies here as needed.
 */
export const INFOVENZ_PROJECTS: InfovenzProject[] = [
  {
    id: 'px-form',
    name: 'PX Form',
    category: 'Form & Data Collection Suite',
    description:
      'A web-based form and structured data collection solution designed for streamlined user submissions and workflow handling.',
    contribution: 'Contributed to application development and feature implementation at Infovenz Software Solutions.',
    technologies: ['Web Application', 'Editable Tech Stack'],
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'hub-suite',
    name: 'Hub Suite',
    category: 'Integrated Business Platform',
    description:
      'A unified software suite centralizing operational tools and connected workflows within a single web interface.',
    contribution: 'Contributed to platform modules, UI integration, and ongoing product development.',
    technologies: ['Web Platform', 'Editable Tech Stack'],
    iconName: 'LayoutGrid',
  },
  {
    id: 'park-pass-booking',
    name: 'Park Pass Booking',
    category: 'Booking & Ticketing System',
    description:
      'An online pass booking and reservation platform enabling visitors to browse availability and book park passes.',
    contribution: 'Contributed to booking workflows, user-facing interfaces, and core web functionality.',
    technologies: ['Booking System', 'Editable Tech Stack'],
    iconName: 'Ticket',
  },
  {
    id: 'px-event-suite',
    name: 'PX Event Suite',
    category: 'Event Management Platform',
    description:
      'An end-to-end event management suite supporting event coordination, schedules, and participant interactions.',
    contribution: 'Contributed to event suite features, frontend views, and application logic.',
    technologies: ['Event Platform', 'Editable Tech Stack'],
    iconName: 'CalendarCheck',
  },
  {
    id: 'px-marketplace',
    name: 'PX Marketplace',
    category: 'Digital Marketplace',
    description:
      'A multi-listing marketplace web application connecting offerings, listings, and transactions in an organized storefront.',
    contribution: 'Contributed to marketplace development, listing workflows, and responsive UI.',
    technologies: ['Marketplace', 'Editable Tech Stack'],
    iconName: 'Store',
  },
];

export const CONTINUOUS_LEARNING = [
  {
    id: 'metabase',
    name: 'Metabase',
    category: 'Business Intelligence & Data Visualization',
    description:
      'Studied and explored Metabase for building interactive dashboards, querying data, and visualizing business metrics.',
    note: 'Self-directed exploration during current employment',
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'Workflow Automation & Integrations',
    description:
      'Explored n8n for designing automated workflows, connecting services, and orchestrating API integrations.',
    note: 'Self-directed exploration during current employment',
  },
];

export const FEATURED_PERSONAL_PROJECT = {
  id: 'neon-arcade',
  name: 'Neon Arcade',
  badge: 'Personal Project',
  category: 'Browser Arcade Games',
  liveUrl: 'https://neon-arcade.vs-browser-games.workers.dev/',
  description:
    'A browser-based arcade gaming website featuring interactive games that users can play directly in their browsers without any downloads or installations.',
  highlights: [
    'Built as a personal project to explore browser-based game development and interactive mechanics.',
    'Runs directly in modern web browsers with instant playability.',
    'Hosted on Cloudflare Workers for fast global access.',
  ],
  arcadeGamesPreview: [
    { title: 'Instant Browser Play', subtitle: 'Zero-install arcade action' },
    { title: 'Interactive Controls', subtitle: 'Keyboard & responsive input' },
    { title: 'Cloudflare Workers', subtitle: 'Edge-delivered web games' },
  ],
};

export const PREVIOUS_PROJECTS: PreviousProject[] = [
  {
    id: 'blackstone',
    name: 'BlackStone',
    period: 'May 2024 – Nov 2024',
    role: 'Full-Stack Developer',
    category: 'Workforce & Operations Portal',
    technologies: ['Laravel', 'MySQL'],
    modules: [
      'Attendance Management',
      'Timesheet Tracking',
      'Leave Management',
      'User Authentication',
      'Admin Dashboard',
      'Reporting and Analytics',
    ],
  },
  {
    id: 'myheart-prasarana',
    name: 'Myheart & Prasarana (Malaysia Projects)',
    period: 'ThulirSoft Tenure',
    role: 'Full-Stack Developer',
    category: 'International Enterprise Modules',
    technologies: ['Laravel', 'MySQL'],
    modules: [
      'Myheart: Education & Network modules',
      'Prasarana: Training & Notifications modules',
    ],
  },
  {
    id: 'panmaiveli',
    name: 'Panmaiveli',
    period: 'Feb 2024 – Apr 2024',
    role: 'Full-Stack Developer',
    category: 'CMS & Product Platform',
    technologies: ['Laravel', 'MySQL'],
    modules: [
      'Full-Stack Development',
      'Product Management',
      'Content Management System (CMS)',
      'User Registration & Authentication',
      'Analytics and Reporting',
    ],
  },
  {
    id: 'aria-jewellery',
    name: 'Aria Jewellery',
    period: 'Sep 2023 – Jan 2024',
    role: 'Web Developer',
    category: 'E-Commerce Platform',
    technologies: ['Laravel', 'MySQL'],
    modules: [
      'E-commerce Platform Development',
      'Product Listings & Inventory Management',
      'Shopping Cart & Payment Gateway Integration',
      'Order Management & Admin Dashboard',
    ],
  },
  {
    id: 'sriganesh-jewellery',
    name: 'Sriganesh Jewellery',
    period: 'Sep 2023 – Jan 2024',
    role: 'Web Developer',
    category: 'E-Commerce Platform',
    technologies: ['Laravel', 'MySQL'],
    modules: [
      'E-commerce Platform Development',
      'Product Listings & Inventory Management',
      'Shopping Cart & Payment Gateway Integration',
      'Order Management & Admin Dashboard',
    ],
  },
  {
    id: 'sri-lakshmi-jewellery',
    name: 'Sri Lakshmi Jewellery',
    period: 'Sep 2023 – Jan 2024',
    role: 'Web Developer',
    category: 'E-Commerce Platform',
    technologies: ['Laravel', 'MySQL'],
    modules: [
      'E-commerce Platform Development',
      'Product Listings & Inventory Management',
      'Shopping Cart & Payment Gateway Integration',
      'Order Management & Admin Dashboard',
    ],
  },
  {
    id: 'bots-and-drones',
    name: 'Bots and Drones',
    period: 'Feb 2023 – Apr 2023',
    role: 'Full-Stack Developer',
    category: 'Marketplace & Directory',
    technologies: ['PHP', 'MySQL', 'JavaScript'],
    modules: [
      'Product Listings & Search Filters',
      'User Dashboards & Messaging System',
      'Payment Integration',
      'Reviews, Ratings & Admin Panel',
    ],
  },
  {
    id: 'sba-madurai',
    name: 'SBA Madurai',
    period: 'Apr 2023 – Jun 2023',
    role: 'Web Developer',
    category: 'Institutional Web Portal',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    modules: [
      'Website Design & Navigation',
      'Online Enrollment Form',
      'Event Calendar & Admin Panel',
    ],
  },
  {
    id: 'mbec',
    name: 'MBEC',
    period: 'Jun 2023 – Jul 2023',
    role: 'Web Developer',
    category: 'Educational Website',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
    modules: [
      'Courses & Program Information',
      'Faculty Directory',
      'Admission Form Integration & News/Events',
    ],
  },
  {
    id: 'gcsmr',
    name: 'GCSMR',
    period: 'Jun 2023 – Jul 2023',
    role: 'Web Designer',
    category: 'Informational & Blog Site',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    modules: [
      'Website Design & Visual Elements',
      'Information Pages & Blog Integration',
      'Contact Form Implementation',
    ],
  },
  {
    id: 'thulirsoft-mmcons',
    name: 'Thulirsoft & MM Cons',
    period: 'August 2023',
    role: 'Web Developer',
    category: 'Corporate Websites',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    modules: [
      'Portfolio Showcase & Service Offerings Display',
      'Client Testimonials & Contact Integration',
    ],
  },
  {
    id: 'academic-recommendation',
    name: 'Recommendation System (Deep Learning & Text Mining)',
    period: 'Academic Project (B.Tech)',
    role: 'Developer',
    category: 'Academic ML Project',
    technologies: ['Python', 'MySQL', 'PyCharm'],
    modules: [
      'Online E-commerce Framework',
      'Review Collection & Sentiment Analysis',
      'Fake Reviews Monitoring & Product Recommendation',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Core & Project Technologies',
    badgeType: 'core',
    iconName: 'Code2',
    items: ['HTML', 'CSS', 'Bootstrap 5', 'JavaScript', 'React', 'Angular', 'Vue.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-Side & Frameworks',
    badgeType: 'core',
    iconName: 'Server',
    items: ['PHP', 'Laravel', 'Python', 'Java', 'Node.js'],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Data Modeling & Queries',
    badgeType: 'core',
    iconName: 'Database',
    items: ['MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools & Analytics',
    subtitle: 'Version Control, SEO & Design',
    badgeType: 'core',
    iconName: 'Wrench',
    items: ['Git', 'Bitbucket', 'Looker Studio', 'Canva'],
  },
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    subtitle: 'Hosting & Infrastructure',
    badgeType: 'core',
    iconName: 'Cloud',
    items: ['AWS S3', 'AWS EC2', 'AWS Lightsail'],
  },
  {
    id: 'bi-automation',
    title: 'BI & Workflow Automation',
    subtitle: 'Currently Learning & Exploring',
    badgeType: 'learning',
    iconName: 'BarChart3',
    items: ['Metabase', 'n8n'],
  },
  {
    id: 'additional-interests',
    title: 'Additional Interests',
    subtitle: 'Areas of Personal Exploration',
    badgeType: 'interest',
    iconName: 'Sparkles',
    items: [
      'iOS Development',
      'Browser Arcade Game Development',
      'UI/UX Design',
      'Artificial Intelligence and Machine Learning',
      'Cloud Computing',
    ],
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: 'ios',
    title: 'iOS Development',
    description:
      "Exploring mobile application development for Apple's ecosystem with an interest in building clean, intuitive, and user-friendly iOS applications.",
    iconName: 'Smartphone',
  },
  {
    id: 'arcade-games',
    title: 'Browser Arcade Games',
    description:
      'Interested in creating interactive games that run directly in web browsers, experimenting with responsive controls and arcade experiences.',
    iconName: 'Gamepad2',
    featuredLink: {
      label: 'Play Neon Arcade',
      href: 'https://neon-arcade.vs-browser-games.workers.dev/',
    },
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description:
      'Interested in intuitive interfaces, thoughtful visual hierarchy, and modern user experiences that feel effortless to navigate.',
    iconName: 'Palette',
  },
  {
    id: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Interested in intelligent applications, text mining, sentiment analysis, and recommendation systems.',
    iconName: 'BrainCircuit',
  },
  {
    id: 'cloud-computing',
    title: 'Cloud Computing',
    description:
      'Interested in application hosting, deployment workflows, and scalable cloud technologies.',
    iconName: 'Cloud',
  },
  {
    id: 'bi-automation-interest',
    title: 'Business Intelligence & Workflow Automation',
    description:
      'Exploring Metabase for data visualization and dashboards alongside n8n for workflow automation and integrations.',
    iconName: 'Workflow',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech – Information Technology',
    institution: 'University College of Engineering, BIT Campus, Anna University, Trichy',
    period: '2018 – 2022',
    score: 'CGPA: 7.5',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Tagore Matriculation Higher Secondary School, Salem',
    period: '2018',
    score: '89%',
  },
  {
    id: 'sslc',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'St. Antony Matriculation School, Neyveli',
    period: '2016',
    score: '91%',
  },
];
