import type { Metadata } from 'next';
import { AdmissionsClient } from '@/components/admissions/AdmissionsClient';

export const metadata: Metadata = {
  title: 'Admissions 2026/2027',
  description:
    'Official 2026/2027 STEM Schools Admission Guide for New Cairo STEM School based on the Ministry of Education Central Unit for STEM Schools regulations.',
};

export default function AdmissionsPage() {
  return <AdmissionsClient />;
}
