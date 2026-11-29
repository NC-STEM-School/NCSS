import type { Metadata } from 'next';
import { Instrument_Sans, Newsreader } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';
import { assetPath } from '@/lib/assets';
import '@/styles/tokens.css';
import '@/styles/globals.css';

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nc-stem-school.github.io/NCSS/'),
  title: {
    default: 'New Cairo STEM School (NCSS) — Excellence in STEM Education',
    template: '%s — New Cairo STEM School',
  },
  description:
    'New Cairo STEM School (NCSS) is a national residential STEM high school in New Cairo, Egypt, preparing high-potential students through inquiry-based science, engineering, and Capstone research.',
  icons: {
    icon: assetPath('/images/logo.png'),
  },
  openGraph: {
    title: 'New Cairo STEM School (NCSS)',
    description:
      'A national residential STEM high school in New Cairo, Egypt, advancing scientific inquiry, Capstone engineering, and student leadership.',
    type: 'website',
    images: [assetPath('/images/new_hero_image.jpg')],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${instrumentSans.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <div id="main-content">
          <PageTransition>{children}</PageTransition>
        </div>
        <Footer />
      </body>
    </html>
  );
}
