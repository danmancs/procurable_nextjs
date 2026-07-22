import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Project Management Guide',
  description:
    'A practical introduction to project management concepts, delivery methodologies, governance, procurement, risk, and stakeholder management.',
  alternates: { canonical: '/guides' },
  openGraph: {
    title: 'Project Management Guide | Procurable Group',
    description:
      'A practical introduction to project management, governance, procurement, risk, and stakeholder management.',
    url: '/guides',
    type: 'article',
  },
};

export default function GuidesLayout({ children }: { children: ReactNode }) {
  return children;
}
