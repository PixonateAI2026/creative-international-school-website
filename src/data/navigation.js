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
  {
    label: 'Learning Space',
    href: '/learning-space',
    children: [
      { label: 'Digital Classroom', href: '/learning-space/digital-classroom' },
      { label: 'Computer Lab', href: '/learning-space/computer-lab' },
      { label: 'Maths Lab', href: '/learning-space/maths-lab' },
      { label: 'Science Lab', href: '/learning-space/science-lab' },
      { label: 'Art & Craft Room', href: '/learning-space/art-craft-room' },
      { label: 'Dance & Music Room', href: '/learning-space/dance-music-room' },
      { label: 'Library', href: '/learning-space/library' },
    ],
  },
  { label: 'Admission', href: '/admission' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];
