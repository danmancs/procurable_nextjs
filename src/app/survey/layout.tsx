import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Independent Cargo Surveying',
  description:
    'Independent damaged cargo inspections and cargo surveying for insurers, brokers, freight forwarders, vessel owners, and cargo interests.',
  alternates: { canonical: '/survey' },
  openGraph: {
    title: 'Independent Cargo Surveying | Procurable Group',
    description:
      'Independent damaged cargo inspections and cargo surveying for insurance claims and commercial cargo interests.',
    url: '/survey',
    type: 'website',
  },
};

export default function SurveyLayout({ children }: { children: ReactNode }) {
  return children;
}
