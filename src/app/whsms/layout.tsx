import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  alternates: { canonical: '/whsms' },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function WhsmsLayout({ children }: { children: ReactNode }) {
  return children;
}
