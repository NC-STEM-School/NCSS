import type { ExchangeProgramItem } from '@/types/extracurriculars';

export const EXCHANGE_PROGRAMS_DATA: ExchangeProgramItem[] = [
  {
    id: 'woman-2-woman-2025',
    name: 'Woman 2 Woman Leadership & Mentorship Program',
    category: 'Competitive Selection Program',
    date: '08/03/2025',
    summary:
      'NCSS student Hala Hossam was selected among just 50 participants out of 750 applicants—standing out as the only STEM student chosen.',
    description:
      'In March 2025, New Cairo STEM School celebrated the selection of student Hala Hossam for the prestigious Woman 2 Woman program. Out of 750 applicants nationwide, only 50 participants were selected, with Hala representing the entire Egyptian STEM school network as the sole STEM student chosen.',
    participants: ['Hala Hossam'],
    outcomes: [
      'Selected among 50 participants out of 750 total applicants.',
      'Only STEM high school student selected in the cohort.',
    ],
    imageUrl: 'https://lh3.googleusercontent.com/d/1CrZvltwOnDb021sbUa791t9HdM6XhShn',
    fallbackImage: '/images/Campus/overview 2.jpg',
  },
  {
    id: 'stem-network-global-readiness',
    name: 'Egypt STEM Network & International Academic Readiness',
    category: 'Institutional Framework',
    summary:
      'Built with foundational support from the Ministry of Education, USAID, and World Learning to prepare students for global academic exchange.',
    description:
      'As part of Egypt’s national network of STEM high schools—established with support from USAID, World Learning, and the Egyptian Ministry of Education—NCSS prepares students for cross-cultural collaboration through English-medium STEM instruction, Language Lab communication training, and inter-school Capstone exchanges.',
    outcomes: [
      'English-medium STEM curriculum and Language Lab communication practice.',
      'Inter-school collaboration across Egypt’s national STEM network.',
      'Preparation for Ministry-announced national and international exchange opportunities.',
    ],
    imageUrl: '/images/Campus/overview 1.jpg',
    fallbackImage: '/images/Campus/overview 1.jpg',
  },
];
