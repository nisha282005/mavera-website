import type { ComponentType, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { Bell, CheckCircle2, Database, Flag, Layers, ListChecks, Settings, Shield } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import HomeFAQ from '@/components/home/HomeFAQ';
import { SHIELD_TREND_DATA, SHIELD_WORKFLOW } from '@/data/products';
import { SHIELD_FAQS } from '@/data/faq';
import { MAVERA_CONFIG } from '@/lib/constants';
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

const CAPABILITIES: { icon: Icon; title: string; desc: string }[] = [
  { icon: Database, title: 'Assets and Vulnerabilities', desc: 'A clear inventory of systems and every vulnerability against them.' },
  { icon: ListChecks, title: 'Service Desk', desc: 'Incidents, service requests, problems and changes, with priority driving the response time.' },
  { icon: Layers, title: 'Ticket Hierarchy', desc: 'Group tickets under a parent problem, change or larger incident.' },
  { icon: Flag, title: 'Accepted Risks', desc: 'Record risks you have consciously accepted so they are visible, not forgotten.' },
  { icon: Settings, title: 'Lifecycle Governance', desc: 'Control how each item moves from open to resolved.' },
  { icon: Bell, title: 'Notifications', desc: 'Be told about assignments, deadlines and approvals that need you.' },
];

const AUDIENCE: { icon: Icon; title: string; desc: string }[] = [
  { icon: Shield, title: 'Security Teams', desc: 'Prioritise and track remediation end to end.' },
  { icon: Settings, title: 'IT Operations', desc: 'Receive clear, scheduled work instead of ad hoc requests.' },
  { icon: CheckCircle2, title: 'Risk and Compliance', desc: 'Show evidence of process and ownership.' },
];

const IMG = {
  tablet: '/images/sap/tablet-chart.webp',
  meeting: '/images/sap/meeting.webp',
  plants: '/images/sap/plants-laptop.webp',
  workspace: '/images/sap/workspace.webp',
};

function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" width={1200} height={800} className={'h-full w-full object-cover ' + (className ?? '')} />;
}

const AUDIENCE_IMG = [IMG.workspace, IMG.plants, IMG.meeting];
const AUDIENCE_ALT = ['A desk with a laptop and tablet', 'A person working on a laptop in a bright space', 'Two colleagues discussing at a table'];

// Soft, basic tints for the capability tiles (blue, green, amber, violet, with one brand-red tile).
const CAP_TINTS = ['bg-[#fdecec]', 'bg-[#eef4ff]', 'bg-[#ecf8f1]', 'bg-[#fff6e5]', 'bg-[#f4efff]'];

export default function ShieldPage() {
  const cap = (i: number) => CAPABILITIES[i];
  const Tile = ({ i, className, tone }: { i: number; className?: string; tone: string }) => {
    const { title, desc } = cap(i);
    return (
      <Reveal className={className}>
        <div className={cn('group h-full rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-0.5 sm:p-6', tone)}>
          <h3 className="text-lg font-bold text-mv-text sm:text-xl">{title}</h3>
          <p className="mt-2 text-sm leading-[1.7] text-mv-text-muted sm:text-base">{desc}</p>
        </div>
      </Reveal>
    );
  };
  return (
    <PageLayout title="Shield Vulnerability Operations — Mavera" description="Turn raw vulnerability scan results into owned, time-bound work with findings, fix plans, service desk tickets and audit evidence.">
      {/* 1. HERO: white, centred copy, faint dotted texture fading toward the text */}
      <section className="relative overflow-hidden bg-white pb-10 pt-28 sm:pb-12 sm:pt-32">
        <motion.div
          aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--mv-color-action) 22%, transparent) 1.5px, transparent 2px)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse 55% 75% at 50% 50%, transparent 35%, #000 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 55% 75% at 50% 50%, transparent 35%, #000 100%)',
          }}
        />
        <Container className="relative max-w-[74rem] px-3 sm:px-4 lg:px-4">
          <Reveal className="mx-auto flex max-w-5xl flex-col items-center text-center">
            <h1 className="text-[clamp(1.85rem,4.6vw,3.2rem)] font-bold leading-[1.12] text-mv-text sm:whitespace-nowrap">
              From Scan Result <span className="text-mv-action">To Closed Fix.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.75] text-mv-text-muted sm:text-lg">
              Shield turns raw vulnerability scan output into owned, time-bound work: findings, fix plans and service desk tickets, with the evidence auditors ask for.
            </p>
            <div className="mt-8 flex w-full max-w-[17rem] flex-col items-stretch sm:w-auto sm:max-w-none sm:flex-row flex-wrap justify-center gap-5">
              <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external className="w-full sm:w-auto">Get Started Free</Button>
              <Button variant="secondary" to="/contact?topic=shield" className="w-full sm:w-auto">Talk to Our Team</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 2. WORKFLOW: wide, short rows */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <Reveal><Head title="The Shield" accent="Workflow" subtitle="Five steps from an imported scan to work that is closed and evidenced." /></Reveal>
          <ol className="relative mx-auto mt-12 max-w-4xl space-y-5 lg:space-y-0">
            <span aria-hidden className="absolute bottom-6 left-5 top-6 w-px bg-mv-action/25 lg:left-1/2" />
            {SHIELD_WORKFLOW.map((st, i) => {
              const last = i === SHIELD_WORKFLOW.length - 1;
              const right = i % 2 === 1;
              return (
                <motion.li
                  key={st.number}
                  initial={{ opacity: 0, x: right ? 30 : -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.55 }}
                  className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:pb-8 lg:pl-0"
                >
                  <span className={cn('absolute left-0 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border-2 bg-white text-sm font-bold lg:left-1/2 lg:-translate-x-1/2', last ? 'border-mv-action bg-mv-action text-white' : 'border-mv-action/50 text-mv-action')}>{st.number}</span>
                  <div className={cn('rounded-2xl border border-mv-border bg-white p-5 shadow-[0_14px_30px_-18px_rgba(16,24,40,0.3)]', right ? 'lg:col-start-2' : 'lg:col-start-1 lg:text-right')}>
                    <h3 className="text-lg font-bold text-mv-text">{st.title}</h3>
                    <p className="mt-1.5 text-sm leading-[1.65] text-mv-text-muted sm:text-base">{st.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* 3. CAPABILITIES: asymmetric bento with a photo tile */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <Reveal><Head title="Key" accent="Capabilities" /></Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <Reveal className="order-last lg:order-first">
              <div className="relative h-64 overflow-hidden rounded-3xl lg:h-full lg:min-h-[20rem]">
                <Photo src={IMG.tablet} alt="A tablet showing a live line chart" className="absolute inset-0" />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 p-5">
                  <h3 className="text-lg font-bold text-mv-text">{cap(5).title}</h3>
                  <p className="mt-1.5 text-sm leading-[1.6] text-mv-text-muted">{cap(5).desc}</p>
                </div>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <Tile key={i} i={i} className={i === 4 ? 'sm:col-span-2' : ''} tone={CAP_TINTS[i]} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. REPORTS: chart card left, text right, no panel */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
            <Reveal>
              <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_70px_-38px_rgba(16,24,40,0.45)] ring-1 ring-mv-action/10 sm:p-8">
                <div className="mb-3 flex items-center justify-between text-sm">
                  <span className="font-semibold text-mv-text">Exposure trend (open findings)</span>
                  <span className="rounded-full bg-[#eef4ff] px-3 py-0.5 text-xs font-semibold text-[#175cd3]">Illustrative</span>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={SHIELD_TREND_DATA}>
                      <XAxis dataKey="week" tick={{ fontSize: 11, fill: 'var(--mv-color-text-faint)' }} axisLine={false} tickLine={false} />
                      <Tooltip />
                      <Area isAnimationActive={false} type="monotone" dataKey="open" stroke="var(--mv-color-action)" fill="var(--mv-color-action)" fillOpacity={0.12} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.2] text-mv-text">
                Reports and <span className="text-mv-action">Visibility</span>
              </h2>
              <ul className="mt-6 space-y-4">
                {[
                  'Dashboard with weekly snapshots.',
                  'Trend and analytics views to see whether exposure is falling.',
                  'SLA aging to prioritise the oldest and most urgent work.',
                  'Reports and a full activity log for audits.',
                ].map((t, i) => (
                  <li key={t} className="flex items-start gap-4 text-sm leading-[1.7] text-mv-text sm:text-base">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mv-primary-soft text-sm font-bold text-mv-action">{i + 1}</span>
                    <span className="pt-1">{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 5. AUDIENCE: round photos on a soft band */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <Reveal>
            <Head title="Who It Is" accent="For" />
            <div className="mt-10 grid gap-10 md:grid-cols-3">
              {AUDIENCE.map(({ icon: I, title, desc }, i) => (
                <div key={title} className="text-center">
                  <div className="relative mx-auto h-40 w-40">
                    <div className="h-full w-full overflow-hidden rounded-full ring-1 ring-mv-action/15"><Photo src={AUDIENCE_IMG[i]} alt={AUDIENCE_ALT[i]} /></div>
                    <span className="absolute bottom-1 right-1 grid h-10 w-10 place-items-center rounded-full bg-mv-action text-white"><I className="h-5 w-5" strokeWidth={1.75} /></span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-mv-text">{title}</h3>
                  <p className="mx-auto mt-2 max-w-[17rem] text-sm leading-[1.7] text-mv-text-muted sm:text-base">{desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <HomeFAQ items={SHIELD_FAQS} />
    </PageLayout>
  );
}
