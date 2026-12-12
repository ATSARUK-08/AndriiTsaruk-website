// Site-wide settings. Edit these instead of hunting through components.

export const site = {
  name: 'Andrii Tsaruk',
  title: 'Andrii Tsaruk',
  positioning: 'One-line positioning statement.',
  description:
    'Personal website: experience, projects and papers.',
  intro:
    'Two-sentence intro. Replaced with real copy once the repository is private.',
  availability: 'Availability line.',
  email: 'name@example.com',
  // Optional portrait under public/, e.g. '/portrait.jpg'. Empty hides the slot.
  portrait: '',
  // Resume PDF under public/, e.g. '/resume.pdf'. Empty hides every resume link.
  resumeUrl: '',
  links: {
    linkedin: 'https://www.linkedin.com/',
    github: '',
  },
  education: {
    school: 'University name',
    degree: 'Degree',
    location: 'City, State',
    dates: 'Expected 20XX',
    details: ['Major, minor, GPA', 'Relevant coursework', 'Organizations'],
  },
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/papers', label: 'Papers' },
  { href: '/contact', label: 'Contact' },
] as const;
