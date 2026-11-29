import type { Metadata } from 'next';
import { Crimson_Pro, DM_Sans, Space_Grotesk } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { assetPath } from '@/lib/assets';
import '@/styles/tokens.css';
import '@/styles/globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
});

const crimsonPro = Crimson_Pro({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-crimson-pro',
});

export const metadata: Metadata = {
  title: {
    default: 'New Cairo STEM School (NCSS) — Excellence in STEM Education',
    template: '%s — New Cairo STEM School',
  },
  description:
    'New Cairo STEM School (NCSS) is a national residential STEM high school in New Cairo, Egypt, preparing high-potential students through inquiry-based science, engineering, and Capstone research.',
  icons: {
    icon: assetPath('/images/logo.png'),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} ${crimsonPro.variable}`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <div id="main-content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
