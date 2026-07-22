import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Marine and Aids to Navigation Infrastructure',
  description:
    'Marine and Aids to Navigation infrastructure products, including buoys, mooring systems, marine chains, AIS solutions, and Fish Aggregating Devices.',
  alternates: { canonical: '/marine' },
  openGraph: {
    title: 'Marine and Aids to Navigation Infrastructure | Procurable Group',
    description:
      'Marine and Aids to Navigation infrastructure products, including buoys, mooring systems, marine chains, AIS solutions, and Fish Aggregating Devices.',
    url: '/marine',
    type: 'website',
  },
};

export default function MarineLayout({ children }: { children: ReactNode }) {
  return children;
}
