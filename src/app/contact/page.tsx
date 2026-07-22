'use client';

import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { cn } from '@/lib/utils';

const Contact = () => {
  const initialState = { username: '', email: '', message: '' };
  const [{ username, email, message }, setState] = useState(initialState);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<null | { type: 'ok' | 'err'; text: string }>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice(null);
    setSending(true);
    try {
      await emailjs.sendForm('service_edwqne9', 'template_tjvg6gr', e.target as HTMLFormElement, 'Wi2gdRLfbTvFBbCDx');
      setState(initialState);
      setNotice({ type: 'ok', text: 'Thanks — your message has been sent.' });
    } catch {
      setNotice({ type: 'err', text: 'Sorry, something went wrong. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  return <div className="min-h-screen overflow-x-hidden bg-[#070504] bg-[radial-gradient(ellipse_130%_38%_at_5%_0%,#9b410d_0%,#4d2512_40%,#16100c_68%,#070504_100%)] text-white"><Navigation /><main>
    <section className="mx-auto max-w-[1440px] px-6 pb-20 pt-20 sm:px-10 lg:pb-24 lg:pt-28"><p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-300"><span className="h-px w-10 bg-amber-300/80" /> Start a conversation</p><h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-6xl lg:text-7xl">Start with the project.</h1><p className="mt-8 max-w-3xl text-lg leading-8 text-stone-200 sm:text-xl">Tell us what needs to move. We will come back with a clear, practical next step.</p></section>
    <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10"><div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]"><div><p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">What helps</p><h2 className="mt-5 border-0 pt-0 text-4xl font-semibold leading-tight tracking-[-0.035em] text-white">A little context is enough to begin.</h2><div className="mt-8 space-y-5 text-base leading-7 text-stone-300"><p>Tell us the project, the decision or delivery issue, and any timing that matters. We will direct the enquiry to the right person.</p><div className="pt-3"><p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-300">Direct contact</p><a href="mailto:info@procurable.group" className="mt-3 block text-lg font-medium text-white hover:text-amber-300">info@procurable.group</a><a href="tel:+61405209719" className="mt-1 block text-lg font-medium text-white hover:text-amber-300">0405 209 719</a><p className="mt-3 text-sm text-stone-400">Brisbane, Queensland, Australia</p></div></div></div>
      <section className="rounded-[2rem] bg-white/[0.045] p-8 sm:p-12"><p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-300">Enquiry</p><h2 className="mt-5 border-0 pt-0 text-3xl font-semibold text-white">Discuss your project</h2>{notice && <div className={cn('mt-6 rounded-xl px-4 py-3 text-sm', notice.type === 'ok' ? 'bg-emerald-900/40 text-emerald-200' : 'bg-red-900/40 text-red-200')} role="status">{notice.text}</div>}<form onSubmit={handleSubmit} className="mt-8 space-y-5"><div><label htmlFor="username" className="block text-sm font-medium text-stone-200">Your name</label><input type="text" id="username" name="username" value={username} onChange={handleChange} className="mt-2 w-full rounded-xl bg-black/35 px-4 py-3.5 text-white outline-none ring-1 ring-white/10 transition focus:ring-2 focus:ring-amber-400" placeholder="Jane Citizen" required /></div><div><label htmlFor="email" className="block text-sm font-medium text-stone-200">Email address</label><input type="email" id="email" name="email" value={email} onChange={handleChange} className="mt-2 w-full rounded-xl bg-black/35 px-4 py-3.5 text-white outline-none ring-1 ring-white/10 transition focus:ring-2 focus:ring-amber-400" placeholder="jane@example.com" required /></div><div><label htmlFor="message" className="block text-sm font-medium text-stone-200">How can we help?</label><textarea id="message" name="message" value={message} onChange={handleChange} rows={6} className="mt-2 w-full rounded-xl bg-black/35 px-4 py-3.5 text-white outline-none ring-1 ring-white/10 transition focus:ring-2 focus:ring-amber-400" placeholder="A short outline of the project, decision or delivery issue." required /></div><button type="submit" disabled={sending} className={cn('rounded-full bg-amber-400 px-6 py-3.5 text-sm font-bold text-black transition hover:bg-amber-300', sending && 'cursor-not-allowed opacity-60')}>{sending ? 'Sending…' : 'Send enquiry'}</button></form></section></div></section>
  </main><Footer /></div>;
};

export default Contact;