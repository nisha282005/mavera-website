import { useRef, useState } from 'react';
import type { ComponentType, ReactNode, RefObject } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import type { UseScrollOptions } from 'framer-motion';
import {
  BarChart3, Bell, Check, Eye, Layers, MessageSquare, Receipt, Sparkles, Tag, Target, TrendingUp,
} from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import HomeFAQ from '@/components/home/HomeFAQ';
import { COST_CAPABILITIES, COST_CONNECT_STEPS } from '@/data/products';
import { COST_FAQS } from '@/data/faq';
import { AwsMark, AzureMark, GoogleCloudMark, SapMark } from '@/components/home/HeroSection';
import { MAVERA_CONFIG } from '@/lib/constants';
import { CCM_AI, CCM_SAVINGS } from '@/data/ccm';
import { cn } from '@/lib/utils';

type Icon = ComponentType<{ className?: string; strokeWidth?: string | number }>;
const ICONS: Record<string, Icon> = {
  layers: Layers, eye: Eye, 'trending-up': TrendingUp, tag: Tag, target: Target, receipt: Receipt,
  sparkles: Sparkles, bell: Bell, chart: BarChart3, message: MessageSquare, check: Check,
};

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

/** Scroll progress (0..1) of an element, plus a step index derived from it. */
function useScrollSteps(ref: RefObject<HTMLElement | null>, count: number, offset: UseScrollOptions['offset']) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  const [index, setIndex] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setIndex(Math.max(0, Math.min(count - 1, Math.floor(p * count))));
  });
  return { progress: scrollYProgress, index };
}

const IMG = {
  desk: '/images/sap/dashboard-desk.webp',
  charts: '/images/sap/charts-notebook.webp',
  tablet: '/images/sap/tablet-chart.webp',
  workspace: '/images/sap/workspace.webp',
  meeting: '/images/sap/meeting.webp',
  plants: '/images/sap/plants-laptop.webp',
};
const CAP_IMG: [string, string][] = [
  [IMG.desk, 'A monitor on a desk showing a performance chart'],
  [IMG.workspace, 'A desk with a laptop and tablet'],
  [IMG.charts, 'Printed charts and a notebook beside a laptop'],
  [IMG.tablet, 'A tablet showing a live line chart'],
  [IMG.meeting, 'Two colleagues discussing at a table with laptops'],
  [IMG.plants, 'A person working on a laptop in a bright, plant-filled space'],
];
function Photo({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} loading="lazy" decoding="async" width={1200} height={800} className="h-full w-full object-cover" />;
}

const RING = 2 * Math.PI * 96;

const STRIP = [
  { label: 'Azure', mark: <AzureMark /> },
  { label: 'AWS', mark: <AwsMark /> },
  { label: 'Google Cloud', mark: <GoogleCloudMark /> },
  { label: 'SAP BTP', mark: <SapMark /> },
];

/* ------------------------------------------------------------------- page */

export default function CloudCostMonitorPage() {
  /* capabilities: pinned, advances as you scroll */
  const capRef = useRef<HTMLDivElement>(null);
  const { index: cap, progress: capProgress } = useScrollSteps(capRef, COST_CAPABILITIES.length, ['start start', 'end end']);

  const ActiveIcon = ICONS[COST_CAPABILITIES[cap].icon] ?? Layers;
  const jumpTo = (i: number) => {
    const el = capRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + range * ((i + 0.5) / COST_CAPABILITIES.length), behavior: 'smooth' });
  };

  /* budget: the meter fills as the card scrolls through the viewport */
  const budgetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: bp } = useScroll({ target: budgetRef, offset: ['start 0.85', 'end 0.5'] });
  const spendMv = useTransform(bp, [0, 1], [0, 112]);
  const [spend, setSpend] = useState(0);
  useMotionValueEvent(spendMv, 'change', (v) => setSpend(Math.round(v)));
  const ringOffset = useTransform(bp, [0, 1], [RING, RING * (1 - 112 / 120)]);
  const status = spend > 100
    ? { label: 'Exceeded', tone: 'bg-mv-danger', text: 'text-mv-danger', msg: 'An alert goes out when the limit is passed.' }
    : spend >= 80
      ? { label: 'Warning', tone: 'bg-mv-warning', text: 'text-mv-warning', msg: 'Early warning goes out when spend reaches 80% of the limit.' }
      : { label: 'On track', tone: 'bg-mv-success', text: 'text-mv-success', msg: 'Spend is within budget. Nothing needs attention.' };

  /* savings: cards light up one by one as you scroll */
  const savRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: savRef, offset: ['start 0.75', 'end 0.55'] });
  const [lit, setLit] = useState(0);
  useMotionValueEvent(sp, 'change', (p) => setLit(Math.round(p * CCM_SAVINGS.length)));

  /* connect: the line draws and steps activate while scrolling */
  const stepRef = useRef<HTMLOListElement>(null);
  const { progress: stepProgress, index: step } = useScrollSteps(stepRef, COST_CONNECT_STEPS.length, ['start 0.7', 'end 0.6']);

  return (
    <PageLayout title="Cloud Cost Monitor — Mavera" description="See spend across Azure, AWS, Google Cloud and SAP BTP in one real-time view, with budgets, savings insights and the controls to stay within budget.">
      {/* 1. HERO: centred headline on white with red ring arcs in the top corners, provider strip below */}
      <section className="relative overflow-hidden bg-white pb-10 pt-28 sm:pb-10 sm:pt-28">
        <motion.svg
          aria-hidden viewBox="0 0 400 400" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }}
          className="pointer-events-none absolute left-0 top-0 hidden h-[26rem] w-[26rem] sm:block lg:h-[32rem] lg:w-[32rem]"
          style={{ maskImage: 'radial-gradient(circle at 0% 0%, #000 15%, transparent 72%)', WebkitMaskImage: 'radial-gradient(circle at 0% 0%, #000 15%, transparent 72%)' }}
        >
          {Array.from({ length: 11 }, (_, k) => (
            <circle key={k} cx="0" cy="0" r={50 + k * 30} fill="none" stroke="#dc2626" strokeOpacity={0.55 - k * 0.04} strokeWidth="1.25" strokeDasharray={k % 3 === 2 ? '2 7' : undefined} />
          ))}
        </motion.svg>
        <motion.svg
          aria-hidden viewBox="0 0 400 400" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }}
          className="pointer-events-none absolute right-0 top-0 hidden h-[26rem] w-[26rem] sm:block lg:h-[32rem] lg:w-[32rem]"
          style={{ maskImage: 'radial-gradient(circle at 100% 0%, #000 15%, transparent 72%)', WebkitMaskImage: 'radial-gradient(circle at 100% 0%, #000 15%, transparent 72%)' }}
        >
          {Array.from({ length: 11 }, (_, k) => (
            <circle key={k} cx="400" cy="0" r={50 + k * 30} fill="none" stroke="#dc2626" strokeOpacity={0.55 - k * 0.04} strokeWidth="1.25" strokeDasharray={k % 3 === 2 ? '2 7' : undefined} />
          ))}
        </motion.svg>
        <Container className="relative max-w-4xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="text-[clamp(1.85rem,5vw,4rem)] font-bold leading-[1.1] text-mv-text"
          >
            Know What You Spend.
            <span className="block text-mv-action">Keep What You Save.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-base leading-[1.75] text-mv-text-muted sm:text-lg"
          >
            One real-time view of spend across Azure, AWS, Google Cloud and SAP BTP for finance and engineering teams, with the controls to stay within budget.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-7 flex w-full max-w-[17rem] flex-col items-stretch sm:w-auto sm:max-w-none sm:flex-row flex-wrap items-center justify-center gap-4"
          >
            <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external className="w-full sm:w-auto">Get Started Free</Button>
            <Button variant="secondary" to="/contact" className="w-full sm:w-auto">Talk to Our Team</Button>
          </motion.div>
        </Container>

        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }}
          className="relative mt-10 sm:mt-14"
        >
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-32 lg:block" style={{ backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--mv-color-action) 16%, transparent) 4px, transparent 4.5px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(90deg, #000, transparent)', WebkitMaskImage: 'linear-gradient(90deg, #000, transparent)' }} />
          <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-32 lg:block" style={{ backgroundImage: 'radial-gradient(circle, color-mix(in srgb, var(--mv-color-action) 16%, transparent) 4px, transparent 4.5px)', backgroundSize: '22px 22px', maskImage: 'linear-gradient(270deg, #000, transparent)', WebkitMaskImage: 'linear-gradient(270deg, #000, transparent)' }} />
          <Container className="max-w-5xl">
          <p className="text-center text-sm text-mv-text-muted">One platform across the clouds your teams already run on</p>
          <div
            className="mv-marquee mt-7 overflow-hidden lg:mx-16"
            style={{ maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)' }}
          >
            <div className="mv-marquee-track" style={{ animationDuration: '28s' }}>
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                  {[0, 1].flatMap((r) => STRIP.map(({ label, mark }) => (
                    <span key={copy + '-' + r + '-' + label} className="flex items-center gap-2.5 whitespace-nowrap px-8 text-lg font-bold text-mv-text sm:px-12 sm:text-xl">
                      <span className="flex h-9 items-center text-xl">{mark}</span>
                      {label}
                    </span>
                  )))}
                </div>
              ))}
            </div>
          </div>
          </Container>
        </motion.div>
      </section>

      {/* 2. CAPABILITIES: pinned. Numbered list on a progress bar (scroll or click), photo with live caption */}
      <section ref={capRef} className="relative bg-white" style={{ height: `${COST_CAPABILITIES.length * 55 + 45}vh` }}>
        <div className="sticky top-0 flex min-h-screen items-start pb-6 pt-20 sm:pb-12 sm:pt-24">
          <Container className="max-w-6xl">
            <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
              <div>
                <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-mv-text">
                  Everything Cloud Spend, <span className="text-mv-action">One View</span>
                </h2>
                <p className="mt-3 hidden text-base text-mv-text-muted sm:block sm:text-lg">Scroll to explore, or pick a capability.</p>
                <div className="relative mt-4 pl-7 sm:mt-9">
                  <span aria-hidden className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-mv-surface-2" />
                  <motion.span aria-hidden className="absolute inset-y-1 left-0 w-0.5 origin-top rounded-full bg-mv-action" style={{ scaleY: capProgress }} />
                  {COST_CAPABILITIES.map((c, i) => {
                    const on = i === cap;
                    return (
                      <button
                        key={c.title} type="button" onClick={() => jumpTo(i)} aria-current={on}
                        className="group block w-full py-1.5 text-left outline-none sm:py-2"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className={cn('w-6 shrink-0 text-sm font-bold tabular-nums transition-colors duration-300', on ? 'text-mv-action' : 'text-mv-text-faint')}>{String(i + 1).padStart(2, '0')}</span>
                          <span className={cn('font-bold transition-all duration-300', on ? 'text-xl text-mv-text sm:text-[1.7rem]' : 'text-lg text-mv-text-faint group-hover:text-mv-text-muted')}>{c.title}</span>
                        </span>
                        <AnimatePresence initial={false}>
                          {on && (
                            <motion.p
                              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35 }}
                              className="overflow-hidden pl-10 pt-2 text-base leading-[1.75] text-mv-text-muted"
                            >
                              <span className="block max-w-md">{c.description}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative h-28 overflow-hidden rounded-[2rem] bg-mv-surface-2 sm:h-64 lg:h-[30rem]">
                <AnimatePresence mode="wait">
                  <motion.div key={cap} className="absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                    <Photo src={CAP_IMG[cap % CAP_IMG.length][0]} alt={CAP_IMG[cap % CAP_IMG.length][1]} />
                  </motion.div>
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={cap}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}
                    className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-5 text-sm font-bold text-mv-text"
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-mv-action text-white"><ActiveIcon className="h-4 w-4" strokeWidth={2} /></span>
                    {COST_CAPABILITIES[cap].title}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* 3. BUDGET: full-width soft band, ring gauge fills with scroll, plain checklist beside it */}
      <section className="bg-mv-surface-2 py-10 sm:py-14">
        <Container className="max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
            <div ref={budgetRef} className="mx-auto flex flex-col items-center">
              <div className="relative h-64 w-64 sm:h-72 sm:w-72">
                <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90" aria-hidden>
                  <circle cx="110" cy="110" r="96" fill="none" stroke="white" strokeWidth="16" />
                  <motion.circle
                    cx="110" cy="110" r="96" fill="none" stroke="currentColor" strokeWidth="16" strokeLinecap="round"
                    strokeDasharray={RING} style={{ strokeDashoffset: ringOffset }}
                    className={cn('transition-colors duration-200', status.text)}
                  />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-center">
                  <div>
                    <div className="text-5xl font-bold text-mv-text sm:text-6xl">{spend}%</div>
                    <div className={cn('mt-1 text-base font-bold', status.text)}>{status.label}</div>
                  </div>
                </div>
              </div>
              <p className="mt-5 max-w-xs text-center text-sm leading-[1.6] text-mv-text-muted">{status.msg}</p>
              <p className="mt-1 text-xs text-mv-text-faint">Illustrative, moves as you scroll</p>
            </div>
            <div>
              <Reveal>
                <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-mv-text">
                  Never Be Surprised <span className="text-mv-action">by a Bill Again</span>
                </h2>
              </Reveal>
              <ul className="mt-7 space-y-5">
                {[
                  'Set an organisation-wide monthly budget.',
                  'Early warning when spend reaches 80% of the limit, and again when it is passed.',
                  'Choose who receives alert emails.',
                  'See open alerts ranked by urgency, with a link to the page where you can act.',
                ].map((t, i) => (
                  <motion.li key={t} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: i * 0.06 }} className="flex items-start gap-4">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mv-action text-white"><Check className="h-4 w-4" strokeWidth={3} /></span>
                      <span className="text-base leading-[1.7] text-mv-text sm:text-lg">{t}</span>
                    </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. SAVINGS: wide photo banner with heading, then plain three-column text that turns red as you scroll */}
      <section className="bg-white py-10 sm:py-14">
        <Container className="max-w-6xl">
          <Reveal>
            <div className="relative h-64 overflow-hidden rounded-[2rem] sm:h-80">
              <Photo src={IMG.charts} alt="Printed charts and a notebook beside a laptop" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" />
              <div className="absolute inset-0 flex items-center p-7 sm:p-12">
                <div>
                  <h2 className="text-[clamp(1.5rem,2.9vw,2.4rem)] font-bold leading-[1.2] text-mv-text sm:whitespace-nowrap">
                    Find It. Quantify It. <span className="text-mv-action">Act On It.</span>
                  </h2>
                  <p className="mt-3 text-base leading-[1.7] text-mv-text-muted sm:whitespace-nowrap sm:text-lg">Savings is the strongest reason teams adopt Cloud Cost Monitor.</p>
                </div>
              </div>
            </div>
          </Reveal>
          <div ref={savRef} className="mt-12 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {CCM_SAVINGS.map((sv, i) => {
              const on = i < lit;
              return (
                <article key={sv.title}>
                  <div className="flex items-center gap-3">
                    <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold transition-colors duration-500', on ? 'bg-mv-action text-white' : 'bg-mv-surface-2 text-mv-text-muted')}>
                      {on ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                    </span>
                    <h3 className={cn('text-base font-bold transition-colors duration-500 sm:text-lg', 'text-mv-text')}>{sv.title}</h3>
                  </div>
                  <p className="mt-2 pl-10 text-sm leading-[1.7] text-mv-text-muted">{sv.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 5. AI: centred arch photo with three features either side, icons facing the centre */}
      <section className="bg-mv-surface-2 py-10 sm:py-14">
        <Container className="max-w-6xl">
          <Reveal>
            <Head title="AI-Driven" accent="FinOps Intelligence" subtitle="AI capabilities are part of the AI edition." />
          </Reveal>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,18rem)_minmax(0,1fr)] lg:gap-12">
            {[CCM_AI.slice(0, Math.ceil(CCM_AI.length / 2)), CCM_AI.slice(Math.ceil(CCM_AI.length / 2))].map((group, gi) => (
              <div key={gi} className={cn('space-y-9', gi === 0 ? 'lg:order-1' : 'lg:order-3')}>
                {group.map((ai, i) => {
                  const I = ICONS[ai.icon] ?? Sparkles;
                  return (
                    <Reveal key={ai.title} delay={i * 0.07}>
                      <div className={cn('flex gap-4', gi === 0 && 'lg:flex-row-reverse lg:text-right')}>
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-mv-action"><I className="h-5 w-5" strokeWidth={1.75} /></span>
                        <div>
                          <h3 className="text-base font-bold text-mv-text sm:text-lg">{ai.title}</h3>
                          <p className="mt-1.5 text-sm leading-[1.7] text-mv-text-muted">{ai.description}</p>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            ))}
            <Reveal className="mx-auto order-first h-72 w-56 overflow-hidden rounded-t-[9rem] rounded-b-[2rem] sm:h-80 sm:w-64 lg:order-2 lg:h-[26rem] lg:w-full lg:max-w-[18rem]">
              <Photo src={IMG.plants} alt="A person working on a laptop in a bright, plant-filled space" />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 6. CONNECT: sticky heading on the left, vertical rail on the right fills as you scroll */}
      <section className="bg-white py-10 sm:py-14">
        <Container className="max-w-6xl">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-20">
            <Reveal className="lg:sticky lg:top-28">
              <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-mv-text sm:whitespace-nowrap lg:text-[clamp(1.5rem,2.3vw,2rem)]">
                Connect in Minutes, <span className="text-mv-action">Safely</span>
              </h2>
              <p className="mt-3 text-base leading-[1.7] text-mv-text-muted sm:text-lg">You grant read-only access. Mavera does the rest.</p>
              <div className="mt-6 h-48 overflow-hidden rounded-[2rem] sm:h-56"><Photo src={IMG.workspace} alt="A desk with a laptop and tablet" /></div>
            </Reveal>
            <ol ref={stepRef} className="relative">
              <span aria-hidden className="absolute bottom-3 left-[1.35rem] top-3 w-0.5 rounded-full bg-mv-surface-2" />
              <motion.span aria-hidden className="absolute bottom-3 left-[1.35rem] top-3 w-0.5 origin-top rounded-full bg-mv-action" style={{ scaleY: stepProgress }} />
              {COST_CONNECT_STEPS.map((st, i) => {
                const on = i <= step;
                return (
                  <li key={st.number} className="relative flex gap-6 pb-12 last:pb-0">
                    <span className={cn('relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors duration-500', on ? 'bg-mv-action text-white' : 'bg-mv-surface-2 text-mv-text-muted')}>
                      {st.number}
                    </span>
                    <div className={cn('pt-1.5 transition-opacity duration-500', on ? 'opacity-100' : 'opacity-80')}>
                      <h3 className="text-lg font-bold text-mv-text sm:text-xl">{st.title}</h3>
                      <p className="mt-2 max-w-md text-base leading-[1.7] text-mv-text-muted">{st.description}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Container>
      </section>

      <HomeFAQ items={COST_FAQS} />
    </PageLayout>
  );
}
