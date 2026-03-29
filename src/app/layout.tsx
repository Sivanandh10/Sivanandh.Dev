import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono, Caveat } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import CustomCursor from '@/components/CustomCursor';
import SmoothScroll from '@/components/SmoothScroll';
import Footer from '@/components/Footer';

// We map modern non-standard fonts requests to similar Google fonts:
// Clash Display / Satoshi -> Space_Grotesk
// General Sans / Inter Tight -> Inter
const fontHeading = Space_Grotesk({ subsets: ['latin'], variable: '--font-clash-display' });
const fontSans = Inter({ subsets: ['latin'], variable: '--font-general-sans' });
const fontMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });
const fontHandwritten = Caveat({ subsets: ['latin'], variable: '--font-caveat' });

export const metadata: Metadata = {
  metadataBase: new URL('https://sivanandh.dev'), // Update with actual domain
  title: {
    default: 'Sivanandh C C | Sivanandh Dev - Digital Business Architect',
    template: '%s | Sivanandh Dev'
  },
  description: 'Portfolio of Sivanandh C C (Sivanandh Dev). Digital Business Architect & Full Stack Developer specializing in highly scalable digital products, high-conversion landing pages, and enterprise web applications.',
  keywords: ['Sivanandh C C', 'Sivanandh Dev', 'Digital Business Architect', 'Full Stack Developer', 'React Developer', 'Next.js Developer', 'Web Designer Chennai', 'Software Engineer India', 'Ecommerce Developer', 'UI UX Design', 'Tech Consultant'],
  authors: [{ name: 'Sivanandh C C', url: 'https://sivanandh.dev' }],
  creator: 'Sivanandh C C',
  publisher: 'Sivanandh Dev',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://sivanandh.dev',
    title: 'Sivanandh C C | Sivanandh Dev - Digital Business Architect',
    description: 'Transforming complex business problems into elegant, scalable digital realities. Let\'s build your success together.',
    siteName: 'Sivanandh Dev Portfolio',
    images: [{
      url: '/hero.png', // Assuming host can serve it or update dynamically
      width: 1200,
      height: 630,
      alt: 'Sivanandh C C - Digital Business Architect'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sivanandh C C | Digital Business Architect',
    description: 'Portfolio of Sivanandh C C. Crafting premium web experiences and scalable digital products.',
    creator: '@sivanandh_dev', // Keep or remove if unused
    images: ['/hero.png'],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontHeading.variable} ${fontSans.variable} ${fontMono.variable} ${fontHandwritten.variable}`}>
      <body className="bg-black text-text-primary overflow-x-hidden pt-24 bg-none">
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
