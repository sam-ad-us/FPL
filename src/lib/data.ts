import { PlaceHolderImages } from './placeholder-images';

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/team', label: 'Team' },
  { href: '/about', label: 'About' },
  { href: '/notices', label: 'Notices' },
  { href: '/contact', label: 'Contact' },
];

export const teamMembers = [
  {
    name: "Brother's 11",
    role: 'Team Captain / IGL',
    slug: 'brothers11',
    image: PlaceHolderImages.find((img) => img.id === 'team-member-3'),
  },
  {
    name: 'Town Star 11',
    role: 'AWPer',
    slug: 'townstar11',
    image: PlaceHolderImages.find((img) => img.id === 'team-member-2'),
  },
  {
    name: 'Champions XI',
    role: 'Entry Fragger',
    slug: 'champions11',
    image: PlaceHolderImages.find((img) => img.id === 'team-member-1'),
  },
  {
    name: 'Range Hitter',
    role: 'Analyst & Coach',
    slug: 'rangehitter',
    image: PlaceHolderImages.find((img) => img.id === 'team-member-4'),
  },
];
