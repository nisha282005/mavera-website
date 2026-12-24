import type { ComponentType, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BellRing, Boxes, Cloud, Cpu, Database, Eye, Gauge, Hammer, Layers, Link2, Network, Shield, Users } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import HomeFAQ from '@/components/home/HomeFAQ';
import { SAP_MONITORS } from '@/data/products';
import { SAP_FAQS } from '@/data/faq';
import { MAVERA_CONFIG } from '@/lib/constants';
import { BTP_MONITORED } from '@/data/ccm';

type Icon = ComponentType<{ className?: string; strokeWidth?: string | number }>;
const BTP_ICONS: Record<string, Icon> = {
  Subaccounts: Layers, 'Service instances and plans': Boxes, 'Cloud Foundry runtime applications': Cloud, 'SAP HANA Cloud': Database,
  'SAP Destination service': Link2, 'SAP Integration Suite': Network, 'SAP Build Apps': Hammer, 'SAP AI Core': Cpu,
  'Entitlement and consumption tracking': Gauge, 'New and deleted service detection with smart alerts': BellRing,
};
const BTP_ITEMS = BTP_MONITORED.map((b) => ({ title: b.title, Icon: BTP_ICONS[b.title] ?? Layers }));
const BTP_ROWS = [BTP_ITEMS.slice(0, 5), BTP_ITEMS.slice(5)];

const ICONS: Record<string, Icon> = { link: Link2, database: Database, 'arrow-right': ArrowRight, shield: Shield };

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

const WHY = [
  { icon: Eye, title: 'Fewer Surprises', desc: 'Find problems on your terms, not through user tickets.' },
  { icon: Layers, title: 'Less Tool Switching', desc: 'Cloud cost and SAP health sit side by side in the same workspace.' },
  { icon: Users, title: 'Clear Ownership', desc: 'Role-based permissions mean each team sees and manages only what it should.' },
];

const STEPS: [string, string, string][] = [
  ['01', 'Sign in to your workspace', 'Open Mavera and go to SAP Monitoring.'],
  ['02', 'Connect a system', 'Add an SAP system so its health, jobs and alerts can be monitored.'],
  ['03', 'Invite your Basis team', 'Give each person the permissions they need for destinations, SAP HANA, transports and SAP Security Notes.'],
];

const IMG = {
  workspace: '/images/sap/workspace.webp',
  tablet: '/images/sap/tablet-chart.webp',
  meeting: '/images/sap/meeting.webp',
  plants: '/images/sap/plants-laptop.webp',
};

function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" width={1200} height={800} className={'h-full w-full object-cover ' + (className ?? '')} />;
}

// Soft, basic tints for the monitor cards.
const MONITOR_TINTS = ['bg-[#fdecec]', 'bg-[#eef4ff]', 'bg-[#ecf8f1]', 'bg-[#fff6e5]'];

export default function SAPMonitoringPage() {
  const monitors = SAP_MONITORS.map((m, i) => ({ ...m, Icon: ICONS[m.icon] ?? Database, n: '0' + (i + 1) }));
  const slide = typeof window !== 'undefined' && window.innerWidth < 768 ? 90 : 260;
  return (
    <PageLayout title="SAP Monitoring — Mavera" description="One console for Basis and IT operations teams to watch SAP connections, databases, transports and security advisories.">
      {/* 1. HERO: white, centred copy over a faint line grid that fades toward the text */}
      <section className="relative overflow-hidden bg-white pb-10 pt-28 sm:pb-12 sm:pt-32">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ maskImage: 'linear-gradient(180deg, #000 55%, transparent)', WebkitMaskImage: 'linear-gradient(180deg, #000 55%, transparent)' }}>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(color-mix(in srgb, var(--mv-color-action) 26%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--mv-color-action) 26%, transparent) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 60% 85% at 50% 40%, transparent 30%, #000 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 60% 85% at 50% 40%, transparent 30%, #000 100%)',
          }}
        />
        </div>
        <Container className="relative max-w-[74rem] px-3 sm:px-4 lg:px-4">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <h1 className="text-[clamp(1.85rem,3.8vw,3.2rem)] font-bold leading-[1.12] text-mv-text">
              Keep SAP Healthy <span className="block text-mv-action">Before Users Notice.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.75] text-mv-text-muted sm:text-lg">
              SAP Monitoring gives Basis and IT operations teams a single console to watch the connections, databases, transports and security advisories that keep SAP running.
            </p>
            <div className="mt-8 flex w-full max-w-[17rem] flex-col items-stretch sm:w-auto sm:max-w-none sm:flex-row flex-wrap justify-center gap-4">
              <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external className="w-full sm:w-auto">Get Started Free</Button>
              <Button variant="secondary" to="/contact?topic=sap" className="w-full sm:w-auto">Talk to Our Team</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 2. WHAT YOU CAN MONITOR: bento with a photo tile */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <Reveal><Head title="What You Can" accent="Monitor" /></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            {[monitors[0], null, monitors[1], monitors[2], monitors[3]].map((m, i) =>
              m === null ? (
                <Reveal key="photo" className="min-h-[16rem] overflow-hidden rounded-3xl md:row-span-2">
                  <Photo src={IMG.tablet} alt="A tablet showing a live line chart" />
                </Reveal>
              ) : (
                <Reveal key={m.title} delay={i * 0.05} className={i === 3 || i === 4 ? '' : ''}>
                  <div className={'group relative h-full overflow-hidden rounded-3xl p-6 transition-colors duration-300 ' + MONITOR_TINTS[i % 4] + ' hover:-translate-y-0.5'}>
                    <span aria-hidden data-n={m.n} className="absolute right-5 top-3 text-4xl font-bold text-mv-action/10 before:content-[attr(data-n)]" />
                    <h3 className="pr-14 text-xl font-bold text-mv-text">{m.title}</h3>
                    <p className="mt-2 text-sm leading-[1.7] text-mv-text-muted sm:text-base">{m.description}</p>
                  </div>
                </Reveal>
              )
            )}
          </div>
        </Container>
      </section>

      {/* 3. WHY IT MATTERS: wide photo banner, cards overlapping its edge */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <Reveal>
            <div className="relative h-64 overflow-hidden rounded-[2rem] sm:h-80">
              <Photo src={IMG.meeting} alt="Two colleagues discussing at a table with laptops" className="object-[50%_35%]" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent" />
              <h2 className="absolute left-7 top-7 text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-white sm:left-10">Why It Matters</h2>
            </div>
          </Reveal>
          <div className="relative z-10 mx-4 -mt-12 grid gap-4 sm:mx-10 md:grid-cols-3">
            {WHY.map(({ icon: I, title, desc }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white p-6 shadow-[0_24px_50px_-30px_rgba(16,24,40,0.4)]">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-mv-action text-white"><I className="h-5 w-5" strokeWidth={1.75} /></span>
                  <h3 className="mt-4 text-lg font-bold text-mv-text">{title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.7] text-mv-text-muted">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. ALONGSIDE CLOUD: text with big numerals on the left, round photo with floating labels on the right */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <div>
              <Reveal>
                <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-mv-text">
                  Works Alongside <span className="text-mv-action">Your Cloud</span>
                </h2>
                <p className="mt-3 max-w-lg text-base leading-[1.7] text-mv-text-muted sm:text-lg">
                  Many SAP landscapes run on or beside public cloud and SAP BTP. Mavera lets you watch both.
                </p>
              </Reveal>
              <ul className="mt-8">
                {[
                  'Connect SAP BTP global accounts to follow consumption and services.',
                  'Use alerts and notifications to route what needs attention to the right people.',
                  'Combine with Shield to manage vulnerabilities on the same systems.',
                ].map((t, i) => (
                  <motion.li key={t} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.08 }} className={`flex items-center gap-5 py-4 ${i > 0 ? 'border-t border-mv-border' : ''}`}>
                      <span className="w-14 shrink-0 text-4xl font-bold text-mv-action/25">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-base leading-[1.65] text-mv-text sm:text-lg">{t}</span>
                    </motion.li>
                ))}
              </ul>
            </div>
            <Reveal>
              <div className="relative mx-auto aspect-square w-full max-w-md">
                <span aria-hidden className="absolute -inset-4 rounded-full border border-mv-border" />
                <div className="h-full w-full overflow-hidden rounded-full"><Photo src={IMG.plants} alt="A person working on a laptop in a bright, plant-filled space" /></div>
                {[
                  { label: 'Public Cloud', pos: 'left-0 top-[14%] md:left-[-4%]', d: 0 },
                  { label: 'SAP BTP', pos: 'right-0 top-[40%] md:right-[-6%]', d: 1.2 },
                  { label: 'Shield', pos: 'left-[6%] bottom-[8%]', d: 2.4 },
                ].map((c) => (
                  <motion.span
                    key={c.label}
                    animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: c.d }}
                    className={`absolute ${c.pos} rounded-full border border-mv-border bg-white px-5 py-2 text-sm font-bold text-mv-text`}
                  >
                    {c.label}
                  </motion.span>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4b. SAP BTP MONITORING: two rows of icon-over-label tiles; once, as the section scrolls into view, the top row slides in from the left and the bottom row from the right */}
      <section className="overflow-hidden bg-white py-8 sm:py-12">
        <Container className="max-w-5xl">
          <Reveal><Head title="SAP BTP" accent="Monitoring" subtitle="Go beyond cost: see what is running in your BTP landscape." /></Reveal>
        </Container>
        <div className="mt-10 space-y-3 md:space-y-5">
          {BTP_ROWS.map((row, ri) => (
            <motion.div
              key={ri}
              initial={{ opacity: 0, x: (ri === 0 ? -1 : 1) * slide }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.05 }} transition={{ duration: 0.9, delay: ri * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex flex-wrap justify-center gap-3 px-4 md:w-max md:flex-nowrap md:gap-4 md:px-0"
            >
              {row.map(({ title, Icon }) => (
                <div key={title} className="group flex w-[calc(50%-0.375rem)] flex-col items-center rounded-3xl border border-mv-border bg-white px-4 py-5 text-center shadow-[0_14px_30px_-16px_rgba(16,24,40,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-mv-border-strong hover:bg-mv-action md:w-48">
                  <span className={`grid h-12 w-12 place-items-center rounded-full transition-colors group-hover:bg-white/20 ${ri === 0 ? 'bg-[#eef4ff] text-[#175cd3]' : 'bg-[#ecf8f1] text-[#056b40]'} group-hover:text-white`}><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
                  <span className="mt-3 text-sm font-semibold leading-snug text-mv-text transition-colors group-hover:text-white">{title}</span>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. STEPS: horizontal path over a soft panel with photo */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <div className="grid overflow-hidden rounded-[2rem] bg-mv-surface-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
            <div className="p-7 sm:p-12">
              <Reveal><h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.2] text-mv-text">How to <span className="text-mv-action">Get Started</span></h2></Reveal>
              <div className="relative mt-8">
              <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 border-l-2 border-dotted border-mv-border" />
              <ol className="relative space-y-7">
                {STEPS.map(([n, title, desc], i) => (
                  <motion.li key={n} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.08 }} className="relative flex items-start gap-5">
                      <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mv-action text-sm font-bold text-white">{n}</span>
                      <div>
                        <h3 className="text-lg font-bold text-mv-text">{title}</h3>
                        <p className="mt-1 text-sm leading-[1.7] text-mv-text-muted sm:text-base">{desc}</p>
                      </div>
                    </motion.li>
                ))}
              </ol>
              </div>
            </div>
            <div className="h-64 lg:h-auto"><Photo src={IMG.workspace} alt="A desk with a laptop and tablet" /></div>
          </div>
        </Container>
      </section>

      <HomeFAQ items={SAP_FAQS} />
    </PageLayout>
  );
}
