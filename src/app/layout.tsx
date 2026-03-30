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
    default: 'Best Freelance Web Developer in Chennai India | Hire Full Stack Developer for Global Businesses',
    template: '%s | Sivanandh Dev - Expert Web Developer in Chennai & India'
  },
  description: 'Hire the best freelance web developer in Chennai, India. Specializing in high-performance React, Next.js websites for US, UK, Canada, and Australian clients. Expert in E-commerce, SEO, and Full Stack development.',
  keywords: ['best web developer in chennai', 'freelance web developer india', 'hire full stack developer india', 'web development services chennai', 'remote developer for US clients', 'affordable web designer tamil nadu', 'ecommerce website developer india', 'next.js expert chennai', 'react developer india', 'Sivanandh Dev', 'Sivanandh C C'],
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
    title: 'Best Freelance Web Developer in Chennai India | Sivanandh Dev',
    description: 'Expert web development services in Chennai, India for global businesses. High-performance, SEO-optimized digital solutions.',
    siteName: 'Sivanandh Dev - Best Web Developer in Chennai',
    images: [{
      url: '/hero.png', // Assuming host can serve it or update dynamically
      width: 1200,
      height: 630,
      alt: 'Sivanandh C C - Digital Business Architect'
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hire Best Freelance Web Developer in Chennai India | Sivanandh Dev',
    description: 'Helping businesses in US, UK, and Australia with high-quality remote web development from India.',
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
