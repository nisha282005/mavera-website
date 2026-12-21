import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '@/components/common/Container';
import MaveraConnector from '@/components/home/MaveraConnector';
import { HOME_MODULES } from '@/data/home';
import { cn } from '@/lib/utils';

const BAR_HEIGHTS = [24, 34, 46, 60, 74, 90];

function CostIllustration() {
  return (
    <div className="flex h-full w-full items-center justify-between gap-4 px-1">
      <div className="flex h-16 flex-1 items-end gap-1.5">
        {BAR_HEIGHTS.map((h, i) => (
          <span
            key={h}
            className="mv-grow flex-1 rounded-t-sm"
            style={{
              height: `${h}%`,
              animationDelay: `${i * 0.1}s`,
              backgroundColor: i % 2 === 1 ? 'var(--mv-color-action)' : 'color-mix(in srgb, var(--mv-color-action) 40%, white)',
            }}
          />
        ))}
      </div>
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 36 36" className="h-12 w-12 -rotate-90" aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill="none" className="stroke-mv-primary-soft" strokeWidth="5" />
          <circle cx="18" cy="18" r="13" fill="none" stroke="var(--mv-color-action)" strokeWidth="5" strokeDasharray="52 100" strokeLinecap="round" className="mv-ring" />
        </svg>
        <div className="space-y-1.5">
          {['bg-mv-action', 'bg-mv-warning', 'bg-mv-border-strong'].map((c) => (
            <div key={c} className="flex items-center gap-1.5">
              <span className={cn('h-1.5 w-1.5 rounded-full', c)} />
              <span className="h-1.5 w-7 rounded-full bg-mv-border" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SapIllustration() {
  return (
    <div className="grid w-full grid-cols-[auto_1fr] items-center gap-4 px-1">
      <div className="flex h-14 w-16 items-center justify-center rounded-xl bg-mv-info-soft text-sm font-extrabold text-mv-info">SAP</div>
      <div className="space-y-2.5">
        {[['w-20', 'bg-mv-success'], ['w-16', 'bg-mv-success'], ['w-24', 'bg-mv-warning']].map(([w, dot], i) => (
          <div key={i} className="flex items-center justify-between gap-3">
            <span className={cn('h-1.5 rounded-full bg-mv-border', w)} />
            <span className={cn('h-2 w-2 rounded-full mv-pulse', dot)} style={{ animationDelay: `${i * 0.4}s` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ShieldIllustration() {
  return (
    <div className="flex w-full flex-col justify-center gap-2.5">
      <div className="flex h-2.5 overflow-hidden rounded-full bg-mv-border">
        <div className="mv-bar-x w-[56%] bg-mv-success" />
        <div className="mv-bar-x w-[24%] bg-mv-warning" style={{ animationDelay: '.15s' }} />
        <div className="mv-bar-x w-[20%] bg-mv-danger" style={{ animationDelay: '.3s' }} />
      </div>
      {[['w-24', 'Unassigned', 'bg-mv-danger-soft text-mv-danger'], ['w-20', 'Overdue', 'bg-mv-warning-soft text-mv-warning']].map(([w, label, tone]) => (
        <div key={label} className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-mv-border" />
            <span className={cn('h-1.5 rounded-full bg-mv-border', w)} />
          </div>
          <span className={cn('rounded-full px-2 py-0.5 text-[10px] font-semibold', tone)}>{label}</span>
        </div>
      ))}
    </div>
  );
}

const ILLUSTRATIONS = { cost: CostIllustration, sap: SapIllustration, shield: ShieldIllustration };



export default function ModulesSection() {
  return (
    <section className="relative pb-8 pt-0 sm:pb-10">
      <MaveraConnector />
      <Container className="relative max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mx-auto mb-6 mt-4 max-w-5xl text-center sm:mb-8"
        >
          <div className="flex items-center justify-center">
            <h2 className="text-[clamp(1.5rem,5.5vw,3rem)] font-bold leading-tight text-mv-text sm:whitespace-nowrap">
              One Platform. <span className="text-mv-action">Complete Control.</span>
            </h2>
          </div>
          <p className="mt-2 text-sm text-mv-text-muted sm:text-base">
            Bring cloud costs, SAP systems and vulnerability operations together with Mavera.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {HOME_MODULES.map((mod, idx) => {
            const Illustration = ILLUSTRATIONS[mod.id as keyof typeof ILLUSTRATIONS];
            const featured = mod.id === 'sap';

            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.12 }}
                className={cn(idx === 2 && 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.5rem)] lg:col-span-1 lg:mx-0 lg:w-auto')}
              >
                <div
                  className={cn(
                    'group flex h-full flex-col items-center rounded-3xl border border-mv-action/30 bg-mv-surface hover:border-mv-action/60 p-5 text-center transition-all duration-300 ease-out hover:-translate-y-2',
                    featured
                      ? 'shadow-[0_24px_48px_-20px_color-mix(in_srgb,var(--mv-color-action)_22%,transparent)] hover:shadow-[0_30px_56px_-20px_color-mix(in_srgb,var(--mv-color-action)_28%,transparent)]'
                      : 'shadow-[0_18px_40px_-20px_color-mix(in_srgb,var(--mv-color-action)_14%,transparent),0_2px_8px_rgba(16,24,40,0.05)] hover:shadow-[0_28px_54px_-20px_color-mix(in_srgb,var(--mv-color-action)_35%,transparent)]'
                  )}
                >
                  <h3 className="text-base font-bold text-mv-text lg:whitespace-nowrap xl:text-lg">
                    {mod.title}
                  </h3>
                  <p className="mb-4 mt-2 text-sm leading-relaxed text-mv-text-muted">{mod.description}</p>

                  <div className="mt-auto flex h-24 w-full flex-none items-center justify-center rounded-2xl border border-mv-border bg-mv-surface-2 p-3">
                    <Illustration />
                  </div>

                  <Link
                    to={mod.to}
                    className="group/link mt-4 inline-flex items-center gap-1 self-start text-sm font-bold text-mv-action"
                    aria-label={`Explore ${mod.title}`}
                  >
                    Explore module
                    <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
