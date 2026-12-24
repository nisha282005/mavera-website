import { motion } from 'framer-motion';
import { Cloud, Database, ShieldCheck } from 'lucide-react';
import Container from '@/components/common/Container';
import DotGrid from '@/components/home/DotGrid';
import Button from '@/components/common/Button';
import { HOME_HERO } from '@/data/home';
import { MAVERA_CONFIG } from '@/lib/constants';

/* ---------------------------------------------------------------- brand marks
   Simplified vector marks for the integration chips. Swap in the official
   asset files if you have them. */

export function GoogleCloudMark() {
  return (
    <svg viewBox="0 0 48 32" className="h-[1.9em] w-auto" aria-hidden="true" fill="none" strokeWidth="5" strokeLinecap="round">
      <path d="M8 13.1A10 10 0 0 1 27 9" stroke="#ea4335" />
      <path d="M27 9a9 9 0 0 1 7 4a6.5 6.5 0 0 1 3.5 14" stroke="#4285f4" />
      <path d="M8 13.1A7 7 0 0 0 9 27" stroke="#fbbc04" />
      <path d="M9 27h28.5" stroke="#34a853" />
    </svg>
  );
}

export function AwsMark() {
  return (
    <svg viewBox="0 0 52 30" className="h-[1.7em] w-auto" aria-hidden="true">
      <text x="2" y="17" fontSize="17" fontWeight="800" fill="#232f3e" fontFamily="Plus Jakarta Sans, Arial, sans-serif" letterSpacing="-0.5">aws</text>
      <path d="M4 22c10 5 26 5 38 0" fill="none" stroke="#ff9900" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M38 19.5l5 2.2-3.4 4" fill="none" stroke="#ff9900" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AzureMark() {
  return (
    <svg viewBox="0 0 32 32" className="h-[1.7em] w-auto" aria-hidden="true">
      <path d="M12 4h8L9 28H2z" fill="#0078d4" />
      <path d="M20 4l10 24H12l9-8-5-6z" fill="#3aa0f3" />
    </svg>
  );
}

export function SapMark({ sub }: { sub?: string } = {}) {
  const logo = (
    <svg viewBox="0 0 56 28" className="h-[1.5em] w-auto" aria-hidden="true">
      <path d="M0 0h56L28 28H0z" fill="#0070f2" />
      <text x="5" y="19" fontSize="14" fontWeight="900" fill="#fff" fontFamily="Arial, sans-serif">SAP</text>
    </svg>
  );
  if (!sub) return logo;
  return (
    <span className="flex items-center gap-[0.4em]">
      {logo}
      <span className="text-[0.75em] font-bold leading-none text-mv-text">{sub}</span>
    </span>
  );
}

/* --------------------------------------------------------------- headline + product window hero */

const LINES = ['See every cost.', 'Watch every system.'];
const TABS: [string, typeof Cloud][] = [['Cloud Cost Monitor', Cloud], ['SAP Monitoring', Database], ['Shield', ShieldCheck]];
const SYSTEMS: [string, string, string][] = [
  ['SAP System', 'Healthy', 'bg-mv-success'],
  ['Destinations', 'Healthy', 'bg-mv-success'],
  ['SAP HANA', 'Needs attention', 'bg-mv-warning'],
  ['Cloud Accounts', 'Healthy', 'bg-mv-success'],
];

/** Illustrative product window (no real data). */
function ProductWindow() {
  return (
    <div className="overflow-hidden rounded-t-2xl border border-black/10 bg-white text-left shadow-[0_40px_90px_-40px_rgba(16,24,40,0.45)]">
      <div className="flex items-center gap-1.5 border-b border-mv-border bg-[#fbfcfd] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#fda29b]" /><span className="h-2.5 w-2.5 rounded-full bg-[#fedf89]" /><span className="h-2.5 w-2.5 rounded-full bg-[#a6f4c5]" />
        <ul className="ml-4 hidden gap-1 sm:flex">
          {TABS.map(([t, I], i) => (
            <li key={t} className={'inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold ' + (i === 0 ? 'bg-white text-mv-text ring-1 ring-black/10' : 'text-mv-text-muted')}><I className="h-3.5 w-3.5" />{t}</li>
          ))}
        </ul>
        <span className="ml-auto rounded-full bg-[#eef4ff] px-2 py-0.5 text-[10px] font-semibold text-[#175cd3]">Illustrative</span>
      </div>
      <div className="grid gap-0 md:grid-cols-[11rem_minmax(0,1fr)_16rem]">
        <aside className="hidden border-r border-mv-border p-4 text-xs md:block">
          <p className="font-semibold text-mv-text-muted">Providers</p>
          <ul className="mt-3 space-y-1.5 font-medium text-mv-text">
            {['Azure', 'AWS', 'Google Cloud', 'SAP BTP'].map((p, i) => (
              <li key={p} className={'rounded-md px-2.5 py-1.5 ' + (i === 0 ? 'bg-mv-surface-2' : 'text-mv-text-muted')}>{p}</li>
            ))}
          </ul>
        </aside>
        <div className="min-w-0 p-4 sm:p-5">
          <p className="text-sm font-semibold text-mv-text">Spend Trend</p>
          <svg viewBox="0 0 520 170" preserveAspectRatio="none" className="mt-3 h-40 w-full" aria-hidden="true">
            <defs><linearGradient id="hw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dc2626" stopOpacity="0.2" /><stop offset="1" stopColor="#dc2626" stopOpacity="0" /></linearGradient></defs>
            {[40, 80, 120].map((y) => <line key={y} x1="0" x2="520" y1={y} y2={y} stroke="#e5e7eb" />)}
            <path d="M0,130 C50,110 90,140 140,100 C190,62 230,100 280,70 C330,40 380,76 430,44 C470,22 500,32 520,18 L520,170 L0,170Z" fill="url(#hw)" />
            <path d="M0,130 C50,110 90,140 140,100 C190,62 230,100 280,70 C330,40 380,76 430,44 C470,22 500,32 520,18" fill="none" stroke="#dc2626" strokeWidth="3" strokeLinecap="round" pathLength={1} className="mv-line-loop" />
          </svg>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {['Cloud Spend', 'SAP Systems', 'Open Findings'].map((t, i) => (
              <div key={t} className="rounded-lg border border-mv-border p-3">
                <p className="text-[11px] font-semibold text-mv-text-muted">{t}</p>
                <span className="mt-2 block h-1.5 rounded-full bg-mv-surface-2"><span className="mv-bar-x block h-1.5 rounded-full bg-mv-text/80" style={{ width: `${[68, 82, 36][i]}%`, animationDelay: `${0.8 + i * 0.2}s` }} /></span>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden border-l border-mv-border p-4 md:block">
          <div className="rounded-xl border border-mv-border p-4">
            <p className="text-xs font-semibold text-mv-text">Landscape Health</p>
            <ul className="mt-3 space-y-3 text-xs font-medium text-mv-text">
              {SYSTEMS.map(([n, st, dot]) => (
                <li key={n} className="flex items-center gap-2"><span className={'mv-blink h-2 w-2 rounded-full ' + dot} />{n}<span className="ml-auto font-normal text-mv-text-muted">{st}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8FA] pt-28 sm:pt-32" style={{ backgroundImage: 'radial-gradient(ellipse 60% 60% at 8% 0%, rgba(220,38,38,0.14), rgba(220,38,38,0) 70%), radial-gradient(ellipse 55% 55% at 95% 12%, rgba(220,38,38,0.09), rgba(220,38,38,0) 70%), linear-gradient(180deg, rgba(254,226,226,0.55) 0%, rgba(247,248,250,0) 55%)' }}>
      <DotGrid />
      <Container className="relative z-10 max-w-[80rem]">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          <h1 className="text-[clamp(2rem,3.7vw,3.7rem)] font-bold leading-[1.06] text-mv-text lg:whitespace-nowrap">
            {LINES.map((l, i) => (
              <motion.span key={l} initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.05 + i * 0.12 }} className="block">{l}</motion.span>
            ))}
            <motion.span initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="block">
              Close every risk.
            </motion.span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="pb-2">
            <p className="max-w-md text-base leading-[1.75] text-mv-text-muted sm:text-lg">{HOME_HERO.lead}</p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external className="w-full sm:w-auto">Get Started Free</Button>
              <Button variant="secondary" to="/contact" className="w-full sm:w-auto">Talk to Our Team</Button>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease: 'easeOut' }} className="mt-12 sm:mt-16">
          <ProductWindow />
        </motion.div>
      </Container>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-b from-white/0 via-white/70 to-white" />
    </section>
  );
}
