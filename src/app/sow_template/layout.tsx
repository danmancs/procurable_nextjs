import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  alternates: { canonical: '/sow_template' },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function ScopeTemplateLayout({ children }: { children: ReactNode }) {
  return children;
}
