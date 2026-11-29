import type { ClubItem } from '@/types/extracurriculars';

export const CLUBS_DATA: ClubItem[] = [
  {
    id: 'elevia-academy',
    name: 'Elevia Academy',
    founded: '21/08/2025',
    founders: 'Ahmed Ragab (Founder) · Co-Founders: Ahmed Ramadan, Mohamed Ahmed, Yassin Ahmed',
    email: 'ahmed.ramadan.200907@gmail.com',
    summary:
      'A student-led educational initiative producing free, complete STEM curriculum video lessons and transition guides for fellow STEM students.',
    description:
      'Born when NCSS’s first Grade 10 cohort had no older classes to guide them through the STEM curriculum, Elevia Academy was founded to make quality education free and accessible. The student team creates detailed, high-quality video lessons covering STEM curricula alongside orientation guides covering Capstone projects and residential dorm life.',
    logoUrl: 'https://lh3.googleusercontent.com/d/12omDm91Mo-FnTb-LoBcu2tVLPOj-J0Lb',
    teamImageUrl: 'https://lh3.googleusercontent.com/d/1ZW7WRMOKq-Om_d8Ag5j8taPU4TWCyYzG',
    fallbackLogo: '/images/logo.png',
    fallbackTeamImage: '/images/Campus/lab 3.jpg',
  },
  {
    id: 'nutshell',
    name: 'Nutshell',
    founded: '19/03/2025',
    founders: 'Yahia Gomaa & Jana Ahmed',
    email: 'mido682008mido@gmail.com',
    summary:
      'A student-led academic collaboration club preparing organized study files, accessible concept summaries, and STEM community events.',
    description:
      'Nutshell is a student-led club built on collaboration, sharing, and mutual support within the STEM community. Its members prepare well-organized study files and accessible resources that simplify complex STEM concepts—combining academic writing, design, and peer mentorship.',
    logoUrl: 'https://lh3.googleusercontent.com/d/1cefJ41EBbJ1U5QGsYc87C5PPtgLUjWKA',
    teamImageUrl: 'https://lh3.googleusercontent.com/d/1cs7q6SnaJAgEG2cRXrA2OYkQ69rcmfj0',
    fallbackLogo: '/images/logo.png',
    fallbackTeamImage: '/images/Campus/overview 3.jpg',
    achievements: [
      {
        title: 'Partner at the Next Step Summit Event',
        date: '30/07/2025',
        description:
          'Nutshell partnered in the Next Step Summit event, hosting interactive trivia and quiz competitions, awarding winners, and connecting with students across the STEM community who use Nutshell study resources.',
        imageUrl: 'https://lh3.googleusercontent.com/d/1HXM9mgkjsZtMsA68cc8yIWij59j77QOP',
      },
    ],
  },
];
