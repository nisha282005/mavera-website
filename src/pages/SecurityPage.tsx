import type { ComponentType, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Check, Clock, Eye, KeyRound, Lock, Shield, Smartphone, UserPlus, Users } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import HomeFAQ from '@/components/home/HomeFAQ';
import { SECURITY_FAQS } from '@/data/faq';
import { cn } from '@/lib/utils';

type Icon = ComponentType<{ className?: string; strokeWidth?: string | number }>;

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Head({ title, accent, subtitle }: { title: string; accent: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-mv-text">
        {title} <span className="text-mv-action">{accent}</span>
      </h2>
      {subtitle && <p className="mt-3 text-base leading-[1.7] text-mv-text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}

const APPROACH: { icon: Icon; title: string; desc: string }[] = [
  { icon: Eye, title: 'Read-Only by Design', desc: 'Mavera only views your cost data. It never changes your cloud.' },
  { icon: KeyRound, title: 'Encrypted Credentials', desc: 'Stored encrypted and never shown again.' },
  { icon: Lock, title: 'Your Data, Your Control', desc: 'Disconnect any account at any time.' },
];

const ACCESS: { icon: Icon; title: string }[] = [
  { icon: Shield, title: 'Multi-Factor Authentication' },
  { icon: Smartphone, title: 'Device Management' },
  { icon: Users, title: 'Role-Based Access' },
  { icon: KeyRound, title: 'Secure Password Reset' },
  { icon: Clock, title: 'Automatic Session End' },
  { icon: UserPlus, title: 'Invitation-Based Onboarding' },
];

const LOG: [string, string][] = [
  ['Mon 09:02', 'User invited to organisation'],
  ['Mon 10:15', 'Cloud account connected'],
  ['Tue 14:30', 'Role updated'],
];

/** One horizontal wave line for the hero background (the svg is mirrored by position, so the same path works on both sides). */
function wavePath(k: number) {
  const pts: string[] = [];
  for (let x = 0; x <= 400; x += 10) {
    const y = 150 + k * 11 + Math.sin(x / 400 * Math.PI * 2.6 + k * 0.38) * (20 + k * 1.5);
    pts.push(`${x === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export default function SecurityPage() {
  return (
    <PageLayout title="Security & Trust — Mavera" description="Read-only access, encrypted credentials and strong sign-in controls: how Mavera protects your cloud accounts and data.">
      {/* 1. HERO: centred copy on white, with partial red line arcs at the sides */}
      <section className="relative overflow-hidden bg-white pb-10 pt-28 sm:pb-10 sm:pt-32">
        <motion.svg
          aria-hidden viewBox="0 0 400 400" preserveAspectRatio="none"
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}
          className="pointer-events-none absolute inset-y-0 left-0 hidden h-full w-[26%] sm:block"
          style={{ maskImage: 'linear-gradient(90deg, #000 30%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, #000 30%, transparent)' }}
        >
          {Array.from({ length: 13 }, (_, k) => k).map((k) => (
            <path key={k} d={wavePath(k)} fill="none" stroke="#dc2626" strokeOpacity={0.5 - k * 0.025} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          ))}
        </motion.svg>
        <motion.svg
          aria-hidden viewBox="0 0 400 400" preserveAspectRatio="none"
          initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }}
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-[26%] sm:block"
          style={{ maskImage: 'linear-gradient(270deg, #000 30%, transparent)', WebkitMaskImage: 'linear-gradient(270deg, #000 30%, transparent)' }}
        >
          {Array.from({ length: 13 }, (_, k) => k).map((k) => (
            <path key={k} d={wavePath(k)} fill="none" stroke="#dc2626" strokeOpacity={0.5 - k * 0.025} strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
          ))}
        </motion.svg>
        <Container className="relative max-w-[74rem] px-3 sm:px-4 lg:px-4">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h1 className="text-[clamp(1.9rem,3.8vw,3.2rem)] font-bold leading-[1.1] text-mv-text">
              Built to Be Trusted With <span className="block text-mv-action">Your Cloud Accounts.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.75] text-mv-text-muted sm:text-lg">
              Read-only access, encrypted credentials and strong sign-in controls.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 2. APPROACH: three cards in a row, the hovered one highlights */}
      <section id="approach" className="scroll-mt-24 bg-white py-6 sm:py-8">
        <Container className="max-w-[74rem] px-3 sm:px-4 lg:px-4">
          <Reveal><Head title="Our" accent="Approach" subtitle="A simple, secure and transparent way to manage your cloud accounts." /></Reveal>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {APPROACH.map(({ icon: I, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="text-center">
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-mv-border text-mv-action">
                    <I className="h-6 w-6" strokeWidth={1.5} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-mv-text sm:text-xl">{title}</h3>
                  <p className="mx-auto mt-2 max-w-[18rem] text-sm leading-[1.7] text-mv-text-muted sm:text-base">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. SIGN-IN: soft pink band with six white tiles */}
      <section className="bg-white py-6 sm:py-8">
        <Container className="max-w-[74rem] px-3 sm:px-4 lg:px-4">
          <Reveal>
            <div>
              <Head title="Sign-In and" accent="Access" subtitle="Secure, role-based access for your team across cloud and SAP environments." />
              <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                {ACCESS.map(({ icon: I, title }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="group flex flex-col items-center rounded-3xl border border-mv-border bg-white p-5 text-center shadow-[0_16px_36px_-18px_rgba(16,24,40,0.3)] transition-colors duration-300 hover:border-mv-border-strong hover:bg-mv-action"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-mv-primary-soft text-mv-action transition-colors group-hover:bg-white/20 group-hover:text-white">
                      <I className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-4 text-base font-bold leading-snug text-mv-text transition-colors group-hover:text-white">{title}</h3>
                                      </motion.div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 4. ACCOUNTABILITY: red banner, with the invoice card centred on its bottom edge */}
      <section className="bg-white pb-28 pt-6 sm:pb-28 sm:pt-8">
        <Container className="max-w-[74rem] px-3 sm:px-4 lg:px-4">
          <Reveal>
            <div className="relative">
              <div
                className="rounded-[2rem] px-6 pb-28 pt-7 sm:px-12 sm:pb-24 sm:pt-9"
                style={{ background: 'linear-gradient(120deg, #ef4444 0%, var(--mv-color-action) 45%, #b91c1c 100%)' }}
              >
                <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
                  <div>
                    <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-white">
                      Accountability <span className="block">You Can See</span>
                    </h2>
                    <p className="mt-3 text-base leading-[1.7] text-white/90 sm:text-lg">Track activity and keep complete visibility.</p>
                    <ul className="mt-5 space-y-3">
                      {[
                        'Audit logs and reports',
                        'Activity log for tickets and data',
                        'Plan changes visible to admins',
                      ].map((t, i) => (
                  <motion.li key={t} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.07 }} className="flex items-start gap-3 text-base leading-[1.65] text-white">
                            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-mv-action"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                            {t}
                          </motion.li>
                      ))}
                    </ul>
                  </div>
                  <Reveal delay={0.1}>
                    <div className="rounded-[2rem] bg-white p-5 sm:p-6">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-3 text-lg font-bold text-mv-text">
                          <BarChart3 className="h-5 w-5 text-mv-action" strokeWidth={2.25} /> Activity Log
                        </span>
                        <span className="rounded-full bg-[#eef4ff] px-2.5 py-0.5 text-xs font-semibold text-[#175cd3]">Example view</span>
                      </div>
                      <ol className="mt-3">
                        {LOG.map(([time, text], i) => (
                          <motion.li
                            key={time}
                            initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.4, delay: i * 0.08 }}
                            className={cn('flex items-center gap-4 py-3 text-sm', i > 0 && 'border-t border-mv-surface-2')}
                          >
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mv-primary-soft"><span className="h-2 w-2 rounded-full bg-mv-action" /></span>
                            <span className="flex-1 font-medium text-mv-text">{text}</span>
                            <span className="whitespace-nowrap text-xs text-mv-text-faint">{time}</span>
                          </motion.li>
                        ))}
                      </ol>
                    </div>
                  </Reveal>
                </div>
              </div>

              {/* invoice card, centred over the banner's bottom edge */}
              <motion.div
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.6, delay: 0.15 }}
                className="absolute inset-x-4 bottom-0 mx-auto flex max-w-2xl translate-y-1/2 items-center gap-5 rounded-3xl bg-white p-5 shadow-[0_10px_26px_-14px_rgba(16,24,40,0.28)] sm:inset-x-6 sm:gap-6 sm:p-7"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-mv-primary-soft text-mv-action sm:h-16 sm:w-16"><Lock className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.75} /></span>
                <span aria-hidden className="hidden h-12 w-px bg-mv-action/30 sm:block" />
                <div>
                  <h2 className="text-lg font-bold text-mv-text sm:text-2xl">Your Invoices Stay <span className="text-mv-action">Private.</span></h2>
                  <p className="mt-1 text-sm leading-[1.65] text-mv-text-muted sm:text-base">Invoices are parsed in your browser, not uploaded.</p>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </Container>
      </section>

      <HomeFAQ items={SECURITY_FAQS} />
    </PageLayout>
  );
}
