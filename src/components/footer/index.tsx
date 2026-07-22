'use client';

import Image from 'next/legacy/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const businesses = [
  { label: 'Project Management', href: '/' },
  { label: 'Marine & Infrastructure', href: '/marine' },
  { label: 'Survey', href: '/survey' },
  { label: 'Engineering', href: '/engineering' },
];

const companyLinks = [
  { label: 'About Us', href: '/about-us' },
  { label: 'Project Experience', href: '/project-experience' },
  { label: 'Contact', href: '/contact' },
];

export default function Footer() {
  return <footer className={cn('border-t border-white/10 bg-black/30')}><div className={cn('mx-auto grid max-w-[1440px] gap-10 px-8 py-14 sm:px-10 md:grid-cols-[1.35fr_0.8fr_0.7fr]')}>
    <div><Link href="/" className="flex items-center gap-3"><Image src="/images/logo.png" alt="Procurable Group" width={52} height={52} /><span className="text-2xl font-bold">Procurable Group</span></Link><p className="mt-5 max-w-sm text-sm leading-6 text-neutral-400">Independent businesses delivering project management and specialist capability across infrastructure.</p></div>
    <div><h2 className="border-0 pt-0 text-base font-semibold uppercase tracking-[0.16em] text-neutral-300">Businesses</h2><ul className="ml-0 mt-4 list-none space-y-3">{businesses.map((link) => <li key={link.label}><Link href={link.href} className="text-sm text-neutral-300 transition hover:text-amber-400">{link.label}</Link></li>)}</ul></div>
    <div><h2 className="border-0 pt-0 text-base font-semibold uppercase tracking-[0.16em] text-neutral-300">Company</h2><ul className="ml-0 mt-4 list-none space-y-3">{companyLinks.map((link) => <li key={link.label}><Link href={link.href} className="text-sm text-neutral-300 transition hover:text-amber-400">{link.label}</Link></li>)}</ul></div>
  </div></footer>;
}
