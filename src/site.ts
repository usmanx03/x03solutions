export const SITE = {
  name: 'x03solutions',
  url: 'https://x03solutions.com',
  email: 'info@x03solutions.com',
  emailSubject: 'About my business',
  founder: {
    name: 'Usman Zahid',
    email: 'usman.zahid@x03solutions.com',
    linkedin: 'https://www.linkedin.com/in/usmanzahidx03/',
  },
  replyTime: 'Usually within a few hours',
  footerLine: 'We put your business in one place and connect your AI to it, so your people can spend the day with customers.',
};

export const NAV = [
  { href: '/solutions/', label: 'Solutions' },
  { href: '/work/', label: 'Our work' },
  { href: '/approach/', label: 'How we work' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
];

export const mailto = (address: string, subject?: string) =>
  `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`;
