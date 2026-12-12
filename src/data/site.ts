// Site-wide settings. Edit these instead of hunting through components.

export const site = {
  name: 'Andrii Tsaruk',
  title: 'Andrii Tsaruk',
  description: 'Personal website: experience, projects and papers.',
  // Placeholder contact details. Fill in before launch.
  email: '',
  links: {
    linkedin: '',
    github: '',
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
