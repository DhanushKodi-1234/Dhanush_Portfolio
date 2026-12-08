import portrait from './assets/graduation-glow.png';
import { graduationSilhouette } from './particles/silhouette';

export const profile = {
  name: 'Dhanushkodi S',
  roleBold: 'Full Stack',
  roleItalic: 'Developer',
  intro: 'I’m Dhanushkodi S, a full stack developer at GrowwPark Technologies and a Computer Science and Engineering graduate. I build Angular interfaces, integrate REST APIs, and work with Node.js and MongoDB on full-stack projects.',
  company: 'GrowwPark Technologies',
  location: 'Tamil Nadu, India',
  email: 'sdhanushkodi397@gmail.com',
  phone: '+919080780822',
  github: 'https://github.com/DhanushKodi-1234',
  linkedin: 'https://www.linkedin.com/in/dhanushkodi-s2003/',
  leetcode: 'https://leetcode.com/u/Dhanushkodi_S/',
};

export const portraitConfig = {
  src: portrait,
  alt: 'Dhanushkodi S in graduation robes',
  silhouette: graduationSilhouette,
  photo: true,
};

export const skills = [
  { group: 'Languages', items: ['C', 'Python', 'Java', 'JavaScript', 'SQL'] },
  { group: 'Frontend', items: ['Angular', 'HTML5', 'CSS3', 'Bootstrap', 'React (basics)'] },
  { group: 'Backend & databases', items: ['Node.js', 'Express.js', 'JDBC', 'Spring Boot (basics)', 'MySQL', 'MongoDB'] },
  { group: 'APIs & tools', items: ['REST APIs', 'API integration', 'JSON', 'Postman', 'Git', 'GitHub'] },
  { group: 'AI', items: ['ChatGPT', 'Claude Code', 'Cursor', 'Prompt engineering', 'LLM fundamentals', 'RAG (basics)', 'Embeddings (basics)'] },
];

export const projects = [
  {
    icon: 'gym' as const,
    name: 'Gym Management Application',
    kind: 'In development',
    description: 'A full-stack gym management application with user registration, login, JWT-based authentication, and Angular route guards. The personalized fitness dashboard, calorie tracking, diet plans, REST API integration, and MongoDB operations are in development.',
    scope: ['Registration and login', 'Protected routes', 'Fitness dashboard', 'Calorie tracking', 'Personalized diet plans'],
    stack: ['Angular 19', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    icon: 'mechanic' as const,
    name: 'Mechanical Assistant',
    kind: 'Service booking platform',
    description: 'A platform that connects customers with mechanics within 10 km. It supports mechanic approvals, service bookings, image uploads, and Razorpay payments, with JWT authentication and role-based access for customers, mechanics, and admins.',
    scope: ['Geolocation', 'Mechanic approval', 'Service booking', 'Image uploads', 'Payments'],
    stack: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'Leaflet', 'OpenStreetMap', 'Razorpay'],
  },
  {
    icon: 'documents' as const,
    name: 'AI-Powered Document Search and Question Answering',
    kind: 'Retrieval-augmented generation',
    description: 'A Python application that extracts text from uploaded PDFs, splits it into chunks, and stores embeddings in ChromaDB. It uses semantic search to retrieve relevant passages as context for answering questions.',
    scope: ['PDF text extraction', 'Text chunking', 'Vector storage', 'Semantic search', 'Context retrieval'],
    stack: ['Python', 'RAG', 'LLMs', 'Embeddings', 'PyPDF', 'ChromaDB'],
  },
];

export const experience = [
  {
    role: 'Full Stack Developer',
    company: 'GrowwPark Technologies',
    period: 'Oct 2026 – Present',
    location: 'Hosur, India',
    points: [
      'Developed and enhanced Angular application features and integrated REST APIs with frontend components.',
      'Tested features manually, debugged issues, and supported application enhancements.',
      'Gained exposure to React, Node.js, and MongoDB operations.',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Namith Software Solutions',
    period: 'Mar 2026 – Jun 2026',
    location: 'Coimbatore, India',
    points: [
      'Developed and maintained Angular features for business applications, added form validation, and resolved bugs.',
      'Integrated REST APIs with Angular components and services.',
      'Performed manual testing, verified fixes against business requirements, and gained exposure to Node.js and MongoDB.',
    ],
  },
];

export const education = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Karpagam College of Engineering',
    period: '2021 – 2025',
    location: 'Coimbatore, India',
    result: 'First Class',
  },
];

export const certificates = [
  { title: 'DSA Using Java', issuer: 'NPTEL', detail: 'Elite' },
  { title: 'Problem Solving', issuer: 'HackerRank' },
  { title: 'Java', issuer: 'Besant Technologies' },
  { title: 'HTML', issuer: 'Infosys Springboard' },
];

export const activities = ['Member, Rotaract Club of Karpagam College of Engineering', 'Member, Rotary Club'];

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export const contactLinks = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'Phone', href: `tel:${profile.phone}` },
  { label: 'GitHub', href: profile.github },
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'LeetCode', href: profile.leetcode },
];

