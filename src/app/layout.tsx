import { ReactNode } from 'react';
import { Metadata } from 'next';
import '@/styles/aggregated.css';

import ThemeProvider from '@/components/providers/themeprovider';
import { fonts } from '@/styles/fonts';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  metadataBase: new URL('https://procurable.group'),
  title: {
    default: 'Infrastructure Project Management Queensland | Procurable Group',
    template: '%s | Procurable Group',
  },
  description:
    'Project and contract management for Queensland Government, public infrastructure, and complex capital works. Practical leadership from planning and procurement through delivery and close-out.',
  generator: 'Next.js',
  applicationName: 'Procurable Group',
  referrer: 'origin-when-cross-origin',
  authors: [{ name: 'Procurable Group', url: 'https://procurable.group' }],
  creator: 'Procurable Group',
  publisher: 'Procurable Group',
  alternates: {
    canonical: '/',
    languages: { 'en-AU': '/' },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Infrastructure Project Management Queensland | Procurable Group',
    description:
      'Project and contract management for Queensland Government, public infrastructure, and complex capital works.',
    url: 'https://procurable.group',
    siteName: 'Procurable Group',
    images: [
      { url: '/images/logo.png', width: 512, height: 512, alt: 'Procurable Group logo' },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Infrastructure Project Management Queensland | Procurable Group',
    description:
      'Project and contract management for Queensland Government, public infrastructure, and complex capital works.',
    images: ['/images/logo.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
    other: { rel: 'apple-touch-icon-precomposed', url: '/favicon.ico' },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

interface LayoutProps {
  children: ReactNode;
}

const organisationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://procurable.group/#organization',
  name: 'Procurable Group',
  legalName: 'Procurable Group Pty Ltd',
  url: 'https://procurable.group',
  logo: 'https://procurable.group/images/logo.png',
  foundingDate: '2022',
  email: 'info@procurable.group',
  telephone: '+61 405 209 719',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Brisbane',
    addressRegion: 'QLD',
    addressCountry: 'AU',
  },
  areaServed: { '@type': 'Country', name: 'Australia' },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://procurable.group/#website',
  url: 'https://procurable.group',
  name: 'Procurable Group',
  alternateName: 'Procurable',
  publisher: { '@id': 'https://procurable.group/#organization' },
  inLanguage: 'en-AU',
};

export default function RootLayout({ children }: LayoutProps) {
  return (
    <html lang="en-AU" className={cn(fonts, 'dark')} suppressHydrationWarning>
      <body className="font-nunito-sans bg-background-projects text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organisationSchema, websiteSchema]).replace(/</g, '\\u003c'),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
