export const navigation = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about/school',
    children: [
      { label: 'School', href: '/about/school' },
      { label: 'Director', href: '/about/director' },
      { label: 'Principal', href: '/about/principal' },
      { label: 'Faculty', href: '/about/faculty' },
      { label: 'Support', href: '/about/support' },
      { label: 'Disclosure', href: '/about/disclosure' },
    ],
  },
  { label: 'Learning Space', href: '/learning-space' },
  { label: 'Admission', href: '/admission' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];
