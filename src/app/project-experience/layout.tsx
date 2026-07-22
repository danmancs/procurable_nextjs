import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Infrastructure Project Experience',
  description:
    'Project delivery experience across Queensland Government, education, TAFE, correctional centres, complex capital works, airports, and Aids to Navigation infrastructure.',
  alternates: { canonical: '/project-experience' },
  openGraph: {
    title: 'Infrastructure Project Experience | Procurable Group',
    description:
      'Experience across Queensland Government, public infrastructure, complex capital works, airports, and Aids to Navigation infrastructure.',
    url: '/project-experience',
    type: 'website',
  },
};

export default function ProjectExperienceLayout({ children }: { children: ReactNode }) {
  return children;
}
