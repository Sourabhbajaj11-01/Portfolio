// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE.
//  Edit this file to update the portfolio — no need to touch components.
//  Project facts live ONLY in `projects` (shown in the Work section).
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Sourabh Bajaj',
  firstName: 'Sourabh',
  initials: 'SB',
  role: 'Full Stack & ML Engineer',
  base: 'Patna, India',
  domains: 'ML Security, Full Stack, Predictive Systems',
  status: 'Open to SDE / ML internships',
  email: 'sourabhbajaj541@gmail.com',
  phone: '+91 82904 89899',
  phoneHref: 'tel:+918290489899',
  timezone: 'Asia/Kolkata',
  portrait: '/portrait.webp',
  resumeUrl: '/resume.pdf',
};

// ───── YOUR LINKS ─────  paste full URLs between the quotes.
// Empty ones show as "Link coming soon" (not clickable) until you fill them in.
export const links = {
  github: 'https://github.com/Sourabhbajaj11-01',
  linkedin: 'https://www.linkedin.com/in/sourabh-bajaj-97b94b313/',
  codolio: 'https://codolio.com/profile/SourabhBajaj',
  codeforces: 'https://codeforces.com/profile/vengeance96', // shown only in Achievements
  leetcode: 'https://leetcode.com/u/sourabhbajaj541/', //       shown only in Achievements
};

// Profile links shown in the nav and the Contact column.
export const socials = [
  { key: 'github', label: 'GitHub', short: 'GH', href: links.github },
  { key: 'linkedin', label: 'LinkedIn', short: 'LI', href: links.linkedin },
  { key: 'codolio', label: 'Codolio', short: 'CO', href: links.codolio },
];
export const liveSocials = socials.filter((s) => s.href);

export const hero = {
  eyebrow: 'Overview // 01',
  greeting: 'Hello, I’m Sourabh',
  headline: 'Building intelligent systems, from neural detectors to full stack products.',
  about:
    'CSE undergrad at NIT Patna (2023 – 2027). I work across the stack, with React and Node on the front and FastAPI and Spring Boot behind, and I build machine learning systems in PyTorch with a focus on security and prediction.',
  philosophy:
    'A model is only as good as the data it sees and the system it ships in. I care about both ends: honest evaluation on unseen data, and clean APIs that make the model useful.',
  stack: ['PyTorch', 'React', 'FastAPI', 'Spring Boot'],
};

export const projects = [
  {
    id: 'ids',
    tag: 'ML Security // 2026',
    badge: 'Flagship',
    title: 'Zero-Day Intrusion Detection',
    subtitle: 'LLM-assisted hybrid BERT-DNN model',
    description:
      'A hybrid BERT-DNN architecture that classifies network traffic across 12 classes, paired with a local Qwen2.5 pipeline that synthesizes stealthy adversarial payloads, validates them, and feeds them back into training.',
    bullets: [
      'Tokenized string mappings capture complex log syntax',
      'Automated adversarial synthesis + validation filter before injection',
      '2.0M+ row augmented dataset, 50/50 balanced, tested on unseen holdouts',
    ],
    metrics: [
      { label: 'Accuracy', value: '94.40%' },
      { label: 'Precision', value: '95.16%' },
      { label: 'F1-score', value: '0.9433' },
      { label: 'DNS Sinkhole F1', value: '0.98' },
    ],
    stack: ['Python', 'PyTorch', 'BERT', 'Qwen2.5', 'Hugging Face'],
    visual: 'network',
    link: null, // add GitHub repo URL here to show a "View source" link
  },
  {
    id: 'parksight',
    tag: 'Predictive Systems // 2026',
    badge: 'Smart City',
    title: 'ParkSight',
    subtitle: 'Predictive urban dispatch engine',
    description:
      'A B2B municipal command center that forecasts traffic bottlenecks caused by illegal parking clusters, shifting city dispatch from reactive to predictive.',
    bullets: [
      'Decoupled microservices: React-Leaflet frontend, Spring Boot API gateway, containerized FastAPI inference engine',
      'Proprietary “Choke Score” ranks hotspots to optimize police workforce deployment',
      'Trained on a 300,000-record dataset with CatBoost',
    ],
    metrics: [
      { label: 'Validation MAE', value: '0.0225' },
      { label: 'Training records', value: '300K' },
      { label: 'Services', value: '3' },
      { label: 'Model', value: 'CatBoost' },
    ],
    stack: ['Python', 'Java', 'Spring Boot', 'React.js', 'FastAPI', 'CatBoost', 'Docker', 'Leaflet'],
    image: '/projects/parksight.webp',
    imageAlt: 'ParkSight dashboard: Bengaluru map with predicted parking-violation hotspots, voice command bar and 24-hour time-lapse',
    link: null,
  },
];

export const education = [
  { school: 'National Institute of Technology, Patna', detail: 'B.Tech, Computer Science & Engineering', period: '2023 — 2027', score: 'CGPA 8.37' },
  { school: 'Prince School, Sikar', detail: 'Senior Secondary (Class XII)', period: '2023', score: '90.8%' },
  { school: 'Tagore International Academy, Losal', detail: 'Secondary (Class X)', period: '2021', score: '99.0%' },
];

export const experience = [
  {
    role: 'Freelance AI & Full Stack Developer',
    org: 'After Query Experts',
    period: 'Feb 2026 — May 2026',
    tag: 'Freelance',
    summary: 'Scalable web applications built and deployed for clients, tailored to their business requirements.',
    points: [
      'Collaborated with clients to build and deploy projects using React.js, Node.js, Express, MongoDB and Python.',
      'Designed and implemented secure backend REST APIs with JWT authentication.',
    ],
    metrics: [
      { label: 'Stack', value: 'MERN + Python' },
      { label: 'Auth', value: 'JWT' },
    ],
    chips: ['React', 'Node.js', 'Express', 'MongoDB', 'Python', 'JWT'],
    visual: 'api',
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'C', 'C++', 'SQL'] },
  { group: 'Backend & Web', items: ['REST APIs', 'Microservices', 'Node.js', 'Express.js', 'FastAPI', 'Spring Boot', 'React.js', 'JWT'] },
  { group: 'ML / Data Science', items: ['PyTorch', 'BERT', 'LLMs', 'Hugging Face', 'Pandas', 'CatBoost', 'Adversarial ML', 'Anomaly Detection'] },
  { group: 'Security', items: ['Network Intrusion Detection', 'Cryptography Basics'] },
  { group: 'Databases', items: ['MongoDB', 'MySQL'] },
  { group: 'Tools & DevOps', items: ['Git & GitHub', 'Docker', 'CI/CD', 'Postman', 'API Testing'] },
  { group: 'Core CS', items: ['Data Structures & Algorithms', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'] },
];

export const achievements = [
  {
    value: 1300,
    suffix: '+',
    label: 'Codeforces rating',
    title: 'Rated Pupil on Codeforces',
    link: links.codeforces,
    linkLabel: 'Check live rating on Codeforces',
    text: 'Active participant in global algorithmic contests that demand fast, careful reasoning under time pressure.',
  },
  {
    value: 700,
    suffix: '+',
    label: 'DSA problems solved',
    title: 'LeetCode & Codeforces',
    link: links.leetcode,
    linkLabel: 'View solved problems on LeetCode',
    text: 'Emphasis on time and space optimization and on debugging edge cases.',
  },
];
