'use client';

import Footer from '@/components/footer';
import Navigation from '@/components/navigation';
import Image from 'next/image';
import Link from 'next/link';

const capabilities = [
  { title: 'Project & contract management', text: 'Clear governance, disciplined administration and practical leadership from scope through to close-out.' },
  { title: 'Procurement & tender support', text: 'Structured procurement and contract pathways that keep critical decisions moving.' },
  { title: 'Engineering coordination', text: 'Technical input connected to programme, risk, constructability and delivery.' },
  { title: 'Project assurance', text: 'Independent oversight of scope, risk, quality and interfaces before they become delivery problems.' },
];

const sectors = [
  ['Government & public infrastructure', 'Governance, procurement discipline and practical coordination for complex public-sector delivery.'],
  ['Complex capital works', 'A single view of scope, risk, technical inputs and commercial decisions throughout the lifecycle.'],
  ['Ports & marine', 'Project leadership for marine assets, interfaces and infrastructure environments.'],
  ['Aviation', 'Delivery support where safety, operations and stakeholder coordination must remain aligned.'],
];

export default function HomePage() {
  return <div className="relative min-h-screen overflow-x-hidden bg-[#070504] text-white">
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[1350px] bg-[radial-gradient(ellipse_at_8%_8%,rgba(154,61,10,0.95)_0%,rgba(90,34,9,0.68)_25%,rgba(20,13,10,0.42)_52%,transparent_76%)]" />
    <div className="relative"><Navigation /><main>
      <section className="relative isolate overflow-hidden"><div className="absolute inset-0 bg-[radial-gradient(circle_at_13%_20%,rgba(201,96,27,0.18),transparent_31%),linear-gradient(110deg,rgba(72,30,10,0.18),transparent_56%)]" />
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-6 pb-20 pt-20 sm:px-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-28">
          <div className="max-w-3xl"><p className="mb-7 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-amber-300"><span className="h-px w-10 bg-amber-300/80" /> Procurable Group</p><h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Project leadership for infrastructure that cannot drift.</h1><p className="mt-8 max-w-2xl text-lg leading-8 text-stone-200 sm:text-xl">We help government and private-sector clients plan, procure and deliver public infrastructure and complex capital works with clear governance, technical coordination and accountable delivery.</p><div className="mt-10 flex flex-wrap gap-4"><Link href="/contact" className="rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-amber-300">Discuss your project</Link><Link href="/project-experience" className="rounded-full bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">Explore experience</Link></div></div>
          <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] bg-black/25 shadow-2xl shadow-black/40 lg:min-h-[560px]"><Image src="/images/structural.jpg" alt="Complex infrastructure" fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover opacity-80" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" /><div className="absolute bottom-0 left-0 right-0 p-7"><p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">Integrated delivery</p><p className="mt-3 max-w-sm text-lg font-medium leading-7 text-white">Scope, risk, procurement and technical decisions connected from the outset.</p></div></div>
        </div>
      </section>

      <section className="relative mx-auto max-w-[1440px] px-6 pb-28 pt-12 sm:px-10"><div className="grid gap-16 lg:grid-cols-[0.72fr_1.28fr]"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">How we help</p><h2 className="mt-5 border-0 pt-0 text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">The discipline to keep delivery moving.</h2><p className="mt-6 max-w-md text-base leading-7 text-stone-300">Procurable brings project leadership and technical understanding together, so decisions remain grounded in what can actually be delivered.</p><Link href="/project-experience" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200">Project experience <span aria-hidden="true">→</span></Link></div><div className="grid gap-3 sm:grid-cols-2">{capabilities.map((capability) => <article key={capability.title} className="group min-h-[220px] rounded-2xl bg-white/[0.045] p-7 transition hover:-translate-y-1 hover:bg-white/[0.08]"><h3 className="mt-10 text-2xl font-semibold leading-tight text-white">{capability.title}</h3><p className="mt-4 text-sm leading-6 text-stone-300">{capability.text}</p></article>)}</div></div></section>

      <section className="relative"><div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10"><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">Where we work</p><h2 className="mt-5 border-0 pt-0 text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">Focused where project decisions carry lasting consequences.</h2></div><p className="max-w-sm text-sm leading-6 text-stone-300">Government and public infrastructure lead our focus, supported by complex capital works and specialist sector experience.</p></div><div className="mt-12 grid gap-3 md:grid-cols-2">{sectors.map(([title, text]) => <article key={title} className="rounded-2xl bg-white/[0.045] p-8 transition hover:bg-white/[0.08]"><h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3><p className="mt-4 max-w-md text-sm leading-6 text-stone-300">{text}</p></article>)}</div></div></section>

      <section className="relative mx-auto max-w-[1440px] px-6 py-24 sm:px-10"><div className="overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_8%_0%,rgba(186,77,13,0.78),transparent_39%),linear-gradient(110deg,rgba(99,40,10,0.72),rgba(9,8,7,0.92)_66%)] px-8 py-14 shadow-2xl shadow-black/30 sm:px-14"><div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">Start a conversation</p><h2 className="mt-5 border-0 pt-0 text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">Bring us in before delivery becomes difficult.</h2><p className="mt-6 text-lg leading-8 text-stone-200">Whether you need targeted support or end-to-end project leadership, we will help define a clear, workable next step.</p><Link href="/contact" className="mt-9 inline-block rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-amber-300">Discuss your project</Link></div><div className="rounded-2xl bg-black/15 p-8 lg:pb-8"><p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">Engagement</p><p className="mt-5 text-2xl font-medium leading-snug tracking-[-0.03em] text-white">Targeted advisory. Tender support. Project leadership.</p><p className="mt-5 max-w-md text-sm leading-6 text-stone-300">Clear scope, the right people around the table, and a delivery path that can be acted on.</p></div></div></div></section>
    </main><Footer /></div>
  </div>;
}