import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Engineering Coordination and Advisory',
  description:
    'Practical engineering coordination and advisory support across civil, structural, mechanical, electrical, hydraulic, HVAC, and marine disciplines.',
  alternates: { canonical: '/engineering' },
  openGraph: {
    title: 'Engineering Coordination and Advisory | Procurable Group',
    description:
      'Practical multidisciplinary engineering coordination and advisory support for infrastructure projects.',
    url: '/engineering',
    type: 'website',
  },
};

export default function EngineeringLayout({ children }: { children: ReactNode }) {
  return children;
}
