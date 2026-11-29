import type { Metadata } from 'next';
import { HomeClient } from '@/components/homepage/HomeClient';

export const metadata: Metadata = {
  title: 'New Cairo STEM School (NCSS) — Excellence in STEM Education',
};

export default function HomePage() {
  return <HomeClient />;
}
