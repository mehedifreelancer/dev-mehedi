import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiJquery,
  SiPrimereact,
  SiShadcnui,
  SiRedux,
  SiReduxsaga,
  SiReactquery,
  SiZod,
  SiJest,
  SiSocketdotio,
  SiNodedotjs,
  SiExpress,
  SiPrisma,
  SiMysql,
  SiLaravel,
  SiPhp,
  SiGit,
  SiGithub,
  SiGitlab,
  SiPostman,
  SiClickup,
  SiUbuntu,
  SiClaude,
  SiGithubcopilot,
} from 'react-icons/si';
import { TbApi, TbCloudUpload } from 'react-icons/tb';
import { VscVscode } from 'react-icons/vsc';

export const skillGroups = [
  {
    title: 'Frontend',
    blurb: 'Responsive, accessible interfaces that feel fast.',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js (SSR / ISR)', icon: SiNextdotjs, color: '#E6EAF2' },
      { name: 'JavaScript (ES6+)', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'jQuery', icon: SiJquery, color: '#0769AD' },
    ],
  },
  {
    title: 'UI & State',
    blurb: 'Component libraries, state and data fetching.',
    skills: [
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'PrimeReact', icon: SiPrimereact, color: '#03C4E8' },
      { name: 'shadcn/ui', icon: SiShadcnui, color: '#E6EAF2' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'Redux Toolkit', icon: SiRedux, color: '#764ABC' },
      { name: 'Thunk & Saga', icon: SiReduxsaga, color: '#86D46B' },
      { name: 'React Query', icon: SiReactquery, color: '#FF4154' },
      { name: 'WebSockets', icon: SiSocketdotio, color: '#E6EAF2' },
      { name: 'Zod', icon: SiZod, color: '#3E67B1' },
      { name: 'Jest', icon: SiJest, color: '#C21325' },
    ],
  },
  {
    title: 'Backend',
    blurb: 'APIs, admin panels and the data behind them.',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: '#E6EAF2' },
      { name: 'REST API design', icon: TbApi, color: '#38BDF8' },
      { name: 'Prisma', icon: SiPrisma, color: '#E6EAF2' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
    ],
  },
  {
    title: 'Tools & AI',
    blurb: 'Shipping, collaboration and AI-assisted workflow.',
    skills: [
      { name: 'Claude', icon: SiClaude, color: '#D97757' },
      { name: 'GitHub Copilot', icon: SiGithubcopilot, color: '#E6EAF2' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#E6EAF2' },
      { name: 'GitLab', icon: SiGitlab, color: '#FC6D26' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'VS Code', icon: VscVscode, color: '#2F80ED' },
      { name: 'ClickUp', icon: SiClickup, color: '#7B68EE' },
      { name: 'Linux (Ubuntu)', icon: SiUbuntu, color: '#E95420' },
      { name: 'Deployment', icon: TbCloudUpload, color: '#38BDF8' },
    ],
  },
];

// "Stack vs Expertise" bars. Front-end values come from Mehedi; the rest are
// estimates to adjust. Front-end is the core strength; back-end is real,
// shipped experience that gives end-to-end product understanding.
export const expertise = {
  frontend: {
    title: 'Front-end',
    tag: 'Strong & focused',
    blurb: 'My core craft — where I spend my days and lead teams.',
    items: [
      { name: 'React', level: 85, icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', level: 85, icon: SiNextdotjs, color: '#E6EAF2' },
      { name: 'HTML5', level: 85, icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', level: 85, icon: SiCss, color: '#1572B6' },
      { name: 'API integration', level: 85, icon: TbApi, color: '#38BDF8' },
      { name: 'JavaScript', level: 80, icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind CSS', level: 80, icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Bootstrap', level: 80, icon: SiBootstrap, color: '#7952B3' },
      { name: 'Redux Toolkit', level: 80, icon: SiRedux, color: '#764ABC' },
      { name: 'PrimeReact', level: 80, icon: SiPrimereact, color: '#03C4E8' },
      { name: 'TypeScript', level: 70, icon: SiTypescript, color: '#3178C6' },
      { name: 'jQuery', level: 60, icon: SiJquery, color: '#0769AD' },
    ],
  },
  backend: {
    title: 'Back-end',
    tag: 'Experienced',
    blurb: 'Built and shipped real APIs and admin systems.',
    items: [
      { name: 'Node.js & Express', level: 70, icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'REST API design', level: 70, icon: TbApi, color: '#38BDF8' },
      { name: 'Prisma & MySQL', level: 70, icon: SiPrisma, color: '#E6EAF2' },
      { name: 'Laravel & PHP', level: 65, icon: SiLaravel, color: '#FF2D20' },
    ],
  },
  workflow: {
    title: 'Workflow',
    items: [
      { name: 'Git, GitHub & GitLab', level: 85, icon: SiGit, color: '#F05032' },
      { name: 'Linux deployment', level: 65, icon: SiUbuntu, color: '#E95420' },
    ],
  },
};

// The product flow shown under the bars: which layers are core vs experience.
export const endToEnd = [
  { label: 'UI & UX', level: 'core' },
  { label: 'State & data', level: 'core' },
  { label: 'API integration', level: 'core' },
  { label: 'REST API', level: 'experienced' },
  { label: 'Database', level: 'experienced' },
  { label: 'Deploy', level: 'experienced' },
];
