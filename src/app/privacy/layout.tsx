import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Procurable Group privacy policy and information-handling practices.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return children;
}
