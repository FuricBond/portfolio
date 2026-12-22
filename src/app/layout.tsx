import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import 'lenis/dist/lenis.css';
import './globals.css';
import { Footer } from '@/components/layout/Footer';
import { MotionProvider } from '@/components/layout/MotionProvider';
import { Nav } from '@/components/layout/Nav';
import { NavigationMark } from '@/components/layout/NavigationMark';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { contact } from '@/content/site';
import { MOTION_INIT_SCRIPT } from '@/lib/motion';
import { COLORS } from '@/lib/palette';
import { HOME_DESCRIPTION, HOME_TITLE, SITE_URL } from '@/lib/site';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Vidal Deo', locale: 'en', title: HOME_TITLE, description: HOME_DESCRIPTION },
  twitter: { card: 'summary_large_image' },
};

/** Phones paint their browser bar in this colour. Case studies use their own. */
export const viewport: Viewport = { themeColor: COLORS.bg };

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vidal Deo',
  url: SITE_URL,
  jobTitle: 'AI & Data Science student',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Vishwakarma Institute of Technology, Pune' },
  sameAs: [contact.githubUrl, contact.linkedinUrl],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-motion is set by the head script before hydration, hence suppressHydrationWarning.
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <MotionProvider>
          <NavigationMark />
          <SmoothScroll />
          <ScrollProgress />
          <Nav />
          {children}
          <Footer />
        </MotionProvider>
        {/* The analytics script is served by Vercel itself; off Vercel it would only 404. */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
