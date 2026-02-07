export const products = [
  {
    image: 'https://images.unsplash.com/photo-1748712576514-75312137c3c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBncmFtbWFyJTIwYm9vayUyMGNvdmVyfGVufDF8fHx8MTc2OTk3MTc3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Grammar',
    title: 'Advanced Grammar Essentials',
    rating: 5,
    price: '29.99'
  },
  {
    image: 'https://images.unsplash.com/photo-1720421502211-eb2901acbf48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2b2NhYnVsYXJ5JTIwc3R1ZHklMjBtYXRlcmlhbHN8ZW58MXx8fHwxNzY5OTcxNzcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Vocabulary',
    title: 'Power Vocabulary Builder',
    rating: 5,
    price: '24.99'
  },
  {
    image: 'https://images.unsplash.com/photo-1581019055756-93b5361f9536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGVuZ2xpc2glMjB0ZXh0Ym9va3xlbnwxfHx8fDE3Njk5NzE3NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Business',
    title: 'Business English Mastery',
    rating: 5,
    price: '34.99'
  },
  {
    image: 'https://images.unsplash.com/photo-1698997367121-44809c8ecc79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9udW5jaWF0aW9uJTIwZ3VpZGUlMjBib29rfGVufDF8fHx8MTc2OTk3MTc3Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Pronunciation',
    title: 'Perfect Pronunciation Guide',
    rating: 4,
    price: '19.99'
  }
];

export const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

export const goals = [
  { id: 'speaking', label: 'Speaking' },
  { id: 'writing', label: 'Writing' },
  { id: 'business', label: 'Business' }
] as const;
