import type { Metadata } from 'next';
import { AcademicsClient } from '@/components/academics/AcademicsClient';

export const metadata: Metadata = {
  title: 'Academics & Skills',
  description:
    'Explore NCSS’s inquiry-based STEM curriculum, semester Capstone projects, specialized science and Fab Labs, and weekly activity sessions.',
};

export default function AcademicsPage() {
  return <AcademicsClient />;
}
