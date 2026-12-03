// Work history from the resume, most recent first.
// `logo` is optional — without one, the company's initials are shown.
export const companies = [
  {
    name: 'Intellier LTD (Team Group)',
    role: 'Senior Front-End Developer',
    period: 'Apr 2025 — Present',
    location: 'Dhaka, Bangladesh',
    current: true,
    summary:
      'Leading the front end of Nidle, a garments (RMG) software solution — about 80% complete and ongoing. Building the React + PrimeReact + Tailwind architecture, dashboards and API integration.',
    projects: [{ label: 'Nidle — RMG software', to: '/projects/nidle' }],
  },
  {
    name: 'BYSL Global Technology',
    role: 'Front-End Developer (Lead)',
    period: 'Feb 2022 — Apr 2025',
    location: 'Dhaka, Bangladesh',
    logo: 'bysl.webp',
    summary:
      'Led front-end delivery for the group’s products — responsive, scalable React and Next.js apps, API integration and close work with the back-end team.',
    projects: [
      { label: 'smartoffice.ai', url: 'https://smartoffice.ai/' },
      { label: 'intellidigital.com', url: 'https://www.intellidigital.com/' },
      { label: 'scheck.bysl.live', url: 'https://scheck.bysl.live/login' },
      { label: 'drinksakura.com', url: 'https://www.drinksakura.com/' },
    ],
  },
  {
    name: 'Digital Consulting',
    role: 'Front-End Developer',
    period: 'Apr 2021 — Feb 2022',
    location: 'Florida, USA · Remote',
    summary: 'Remote front-end development for a US-based consultancy, building and maintaining client web applications.',
  },
  {
    name: 'Doodle Inc.',
    role: 'Front-End Developer',
    period: 'Jan 2020 — Mar 2021',
    location: 'Dhaka, Bangladesh',
    logo: 'doodle.webp',
    summary: 'Front-end work on the company website and client products.',
    projects: [
      { label: 'thedoodleinc.com', url: 'https://www.thedoodleinc.com/' },
      { label: 'strata-assist.com', url: 'https://strata-assist.com/' },
    ],
  },
];


export const education = [
  { degree: 'BSc in Computer Science & Engineering', school: 'Daffodil International University', year: '2019' },
  { degree: 'HSC', school: null, year: '2014' },
  { degree: 'SSC', school: 'BEPZA Public School & College', year: '2012' },
];
