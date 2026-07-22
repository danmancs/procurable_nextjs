import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Procurable Group, an Australian project management and specialist infrastructure group founded in 2022 and based in Brisbane, Queensland.',
  alternates: { canonical: '/about-us' },
  openGraph: {
    title: 'About Procurable Group',
    description:
      'An Australian project management and specialist infrastructure group founded in 2022 and based in Brisbane, Queensland.',
    url: '/about-us',
    type: 'website',
  },
};

export default function AboutUsLayout({ children }: { children: ReactNode }) {
  return children;
}
