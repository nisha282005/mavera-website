import { motion, useReducedMotion, type Variants } from 'framer-motion';

const LINE = 'w-[1.5px] origin-top bg-gradient-to-b from-mv-action/50 to-mv-action/20';
const EASE = [0.4, 0, 0.2, 1] as const;

// Column centres as a share of the grid width (3 columns, 24px gaps)
const PROBLEM_X = [16, 50, 84];
const MODULE_X = [17.8, 50, 82.2]; // module grid is the narrower 72rem container

// Timeline (seconds): problem lines -> pill -> module lines. Time-based, so it always completes.
const upperPath: Variants = {
  hide: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.8, ease: EASE } },
};
const lowerPath: Variants = {
  hide: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 0.8, delay: 1.1, ease: EASE } },
};
const upperLine: Variants = {
  hide: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: 0.6, ease: EASE } },
};
const lowerLine: Variants = {
  hide: { scaleY: 0 },
  show: { scaleY: 1, transition: { duration: 0.6, delay: 0.9, ease: EASE } },
};
const pillV: Variants = {
  hide: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.7, ease: EASE } },
};
const dotV: Variants = {
  hide: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

function Pill() {
  return (
    <div className="relative z-10 flex items-center rounded-full border border-mv-action/25 bg-mv-surface px-6 py-2.5 shadow-[0_12px_32px_-12px_color-mix(in_srgb,var(--mv-color-action)_32%,transparent)] sm:px-8 sm:py-3">
      <span className="text-center">
        <span className="block text-sm font-bold text-mv-text sm:text-base">One Connected Platform.</span>
        <span className="block text-xs font-medium text-mv-text-muted sm:text-sm">Total Operational Clarity.</span>
      </span>
    </div>
  );
}

const curve = (from: number, to: number) => `M ${from * 10} 0 C ${from * 10} 55, ${to * 10} 35, ${to * 10} 90`;

/** Problem cards converge into one platform, then fan out to the three modules. */
export default function MaveraConnector() {
  const reduce = useReducedMotion();
  const px = 'mx-auto w-full max-w-[80rem] px-4 sm:px-6 lg:px-8';
  const mx = 'mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8';

  return (
    <motion.div
      className="relative"
      aria-hidden="true"
      initial={reduce ? 'show' : 'hide'}
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      {/* tablet / phone: single centred line */}
      <div className="flex flex-col items-center pt-2 lg:hidden">
        <motion.span variants={upperLine} className={`h-10 sm:h-12 ${LINE}`} />
        <motion.div variants={pillV}><Pill /></motion.div>
        <motion.span variants={lowerLine} className={`h-10 sm:h-12 ${LINE}`} />
      </div>

      {/* desktop: curves from each problem card into the pill, and out to each module */}
      <div className="hidden lg:block">
        <div className={px}>
          <div className="relative h-[84px]">
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 90" preserveAspectRatio="none">
              <defs>
                <linearGradient id="mv-up" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="90">
                  <stop offset="0" stopColor="var(--mv-color-action)" stopOpacity="0.5" />
                  <stop offset="1" stopColor="var(--mv-color-action)" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              {PROBLEM_X.map((x) => (
                <motion.path
                  key={x} variants={upperPath} d={curve(x, 50)} fill="none" stroke="url(#mv-up)" strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            {PROBLEM_X.map((x) => (
              <motion.span
                key={x} variants={dotV}
                className="absolute top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mv-action/60"
                style={{ left: `${x}%` }}
              />
            ))}
          </div>
        </div>

        <motion.div variants={pillV} className="relative z-10 -my-px flex justify-center"><Pill /></motion.div>

        <div className={mx}>
          <div className="relative h-[84px]">
            <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1000 90" preserveAspectRatio="none">
              <defs>
                <linearGradient id="mv-down" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="90">
                  <stop offset="0" stopColor="var(--mv-color-action)" stopOpacity="0.2" />
                  <stop offset="1" stopColor="var(--mv-color-action)" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              {MODULE_X.map((x) => (
                <motion.path
                  key={x} variants={lowerPath} d={curve(50, x)} fill="none" stroke="url(#mv-down)" strokeWidth="1.5"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
