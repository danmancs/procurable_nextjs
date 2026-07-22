import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Procurable Group in Brisbane to discuss project management, procurement, contract management, or infrastructure delivery support.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Procurable Group',
    description:
      'Discuss project management, procurement, contract management, or infrastructure delivery support with Procurable Group.',
    url: '/contact',
    type: 'website',
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
