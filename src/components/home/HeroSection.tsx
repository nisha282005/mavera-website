import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import Container from '@/components/common/Container';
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

function ShieldMark() {
  return <ShieldCheck className="h-[1.7em] w-[1.7em] text-mv-action" strokeWidth={2} />;
}

/* --------------------------------------------------------------- diagram data */

const W = 1672; // reference canvas width
const H = 400;
const CX = 837;
const CY = 232;

type Node = { label: string; x: number; y: number; mark: JSX.Element; left: boolean };
const NODES: Node[] = [
  { label: 'Google Cloud', x: 290, y: 36, mark: <GoogleCloudMark />, left: true },
  { label: 'AWS', x: 300, y: 172, mark: <AwsMark />, left: true },
  { label: 'Azure', x: 300, y: 308, mark: <AzureMark />, left: true },
  { label: 'SAP BTP', x: 1390, y: 41, mark: <SapMark sub="BTP" />, left: false },
  { label: 'SAP HANA', x: 1382, y: 176, mark: <SapMark sub="HANA" />, left: false },
  { label: 'Shield', x: 1383, y: 315, mark: <ShieldMark />, left: false },
];

const nodePath = (n: Node) => {
  const sx = n.left ? n.x + 70 : n.x - 70;
  const ex = n.left ? CX - 85 : CX + 85;
  const mid = (sx + ex) / 2;
  return `M ${sx} ${n.y} C ${mid} ${n.y}, ${mid} ${CY}, ${ex} ${CY + (n.y - CY) * 0.1}`;
};

// faint outer sweeps that run off the edges, as in the design
const LEFT_WAVES = [
  'M 40 -150 C 260 -50, 520 120, 752 215',
  'M -20 -30 C 240 50, 520 175, 752 223',
  'M -20 215 C 300 185, 560 218, 752 229',
  'M -20 285 C 300 320, 560 252, 752 237',
  'M 20 345 C 300 372, 600 292, 752 243',
];
const mirror = (d: string) => d.replace(/(-?\d+) (-?\d+)/g, (_m, x, y) => `${W - Number(x)} ${y}`);
const OUTER = [...LEFT_WAVES, ...LEFT_WAVES.map(mirror)];

function Chip({ label, mark }: { label: string; mark: JSX.Element }) {
  return (
    <span className="mv-chip flex items-center justify-center" role="img" aria-label={label} title={label}>
      {mark}
    </span>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-8 pt-28 sm:pb-12 sm:pt-[88px]" style={{
        background:
          'radial-gradient(ellipse 28% 55% at 0% 38%, color-mix(in srgb, var(--mv-color-action) 4%, transparent), transparent), radial-gradient(ellipse 28% 55% at 100% 38%, color-mix(in srgb, var(--mv-color-action) 4%, transparent), transparent), linear-gradient(180deg, #fff 0%, color-mix(in srgb, var(--mv-color-action) 4%, #fff) 100%)',
      }}
    >
      <div className="relative">
        <Container className="relative z-10 flex max-w-[80rem] flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}
            className="max-w-[22ch] text-[clamp(1.85rem,3.1vw,3.25rem)] font-bold leading-[1.15] text-mv-text sm:max-w-none"
          >
            {HOME_HERO.titleStart}
            <span className="block text-mv-action">{HOME_HERO.titleAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-7 max-w-[44rem] text-base leading-[1.75] text-mv-text-muted sm:text-[clamp(1rem,1.15vw,1.15rem)]"
          >
            {HOME_HERO.lead}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-10 flex flex-wrap justify-center gap-5"
          >
            <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external className="w-full max-w-[17rem] sm:w-auto sm:max-w-none">Get Started Free</Button>
            <Button variant="secondary" to="/contact" className="w-full max-w-[17rem] sm:w-auto sm:max-w-none">Talk to Our Team</Button>
          </motion.div>
        </Container>

        {/* full-width connected-platform diagram (tablet and up); top chips sit level with the buttons */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }}
          className="relative mx-auto hidden w-full max-w-[1672px] [container-type:inline-size] md:block md:-mt-[4%]"
          style={{ aspectRatio: `${W} / ${H}` }}
          role="img"
          aria-label="Mavera connected to Google Cloud, AWS, Azure, SAP BTP, SAP HANA and Shield"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[56%] h-[85%] w-[50%] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: 'radial-gradient(closest-side, color-mix(in srgb, var(--mv-color-action) 7%, transparent), transparent)' }}
          />
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="hero-l" gradientUnits="userSpaceOnUse" x1="0" x2="760" y1="0" y2="0">
                <stop offset="0" stopColor="var(--mv-color-action)" stopOpacity="0.05" />
                <stop offset="1" stopColor="var(--mv-color-action)" stopOpacity="0.35" />
              </linearGradient>
              <linearGradient id="hero-r" gradientUnits="userSpaceOnUse" x1="1672" x2="912" y1="0" y2="0">
                <stop offset="0" stopColor="var(--mv-color-action)" stopOpacity="0.05" />
                <stop offset="1" stopColor="var(--mv-color-action)" stopOpacity="0.35" />
              </linearGradient>
            </defs>
            {OUTER.map((d, i) => (
              <motion.path
                key={d} d={d} fill="none" stroke={i < 5 ? 'url(#hero-l)' : 'url(#hero-r)'} strokeWidth="1" vectorEffect="non-scaling-stroke" opacity="0.4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.4 + (i % 5) * 0.08, ease: 'easeOut' }}
              />
            ))}
            {NODES.map((n, i) => (
              <motion.path
                key={n.label} d={nodePath(n)} fill="none" stroke={n.left ? 'url(#hero-l)' : 'url(#hero-r)'} strokeWidth="1.2" vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: 'easeOut' }}
              />
            ))}
          </svg>

          {NODES.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 + i * 0.08 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-[max(13px,1.65cqw)]"
              style={{ left: `${(n.x / W) * 100}%`, top: `${(n.y / H) * 100}%` }}
            >
              <Chip label={n.label} mark={n.mark} />
            </motion.div>
          ))}

          <div
            className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[22%] bg-mv-surface"
            style={{
              left: `${(CX / W) * 100}%`, top: `${(CY / H) * 100}%`, width: '9.6%', aspectRatio: '1',
              boxShadow: '0 24px 50px -24px color-mix(in srgb, var(--mv-color-action) 28%, transparent)',
            }}
          >
            <img src="/mavera-mark.png" alt="Mavera" width={360} height={320} decoding="async" className="h-[74%] w-[74%] object-contain" />
          </div>
        </motion.div>

        {/* phone: simple connected list */}
        <Container className="mt-8 flex flex-col items-center gap-4 md:hidden">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-mv-surface shadow-[0_18px_44px_-14px_color-mix(in_srgb,var(--mv-color-action)_45%,transparent)]">
            <img src="/mavera-mark.png" alt="Mavera" width={360} height={320} className="h-12 w-12 object-contain" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-base">
            {NODES.map((n) => <Chip key={n.label} label={n.label} mark={n.mark} />)}
          </div>
        </Container>

      </div>
    </section>
  );
}
