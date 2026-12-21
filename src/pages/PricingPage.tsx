import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Check, Minus, Receipt, Tag } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import HomeFAQ from '@/components/home/HomeFAQ';
import { PRICING_PLANS } from '@/data/products';
import { PRICING_FAQS } from '@/data/faq';
import { CCM_EDITIONS } from '@/data/ccm';
import { MAVERA_CONFIG } from '@/lib/constants';

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const EDITION_ROWS: [string, boolean][] = [
  ...CCM_EDITIONS[0].core.split(', ').map((t): [string, boolean] => [t, true]),
  ...CCM_EDITIONS[1].ai.split(', ').map((t): [string, boolean] => [t, false]),
];

const Tick = () => (
  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mv-action/10 text-mv-action">
    <Check className="h-3 w-3" strokeWidth={3} />
  </span>
);

export default function PricingPage() {
  return (
    <PageLayout title="Plans & Pricing — Mavera" description="Every Mavera feature is included on every plan. Plans differ by cloud coverage, team size and subscription period.">
      {/* HERO with plan cards */}
      <section
        className="pb-12 pt-28 sm:pb-16 sm:pt-28"
        style={{ background: 'linear-gradient(180deg, color-mix(in srgb, var(--mv-color-action) 4%, #fff) 0%, #fff 45%, color-mix(in srgb, var(--mv-color-action) 12%, #fff) 100%)' }}
      >
        <Container className="max-w-6xl">
          <Reveal className="flex flex-col items-center text-center">
            <h1 className="text-[clamp(1.85rem,4.4vw,3.5rem)] font-bold leading-[1.1] text-mv-text">
              Simple Plans. <span className="block">Every Feature on <span className="text-mv-action">Every Plan.</span></span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-[1.75] text-mv-text-muted sm:text-lg">
              All Cloud Cost Monitor and Shield features are included whichever plan you choose. Plans differ by cloud coverage, team size and subscription period.
            </p>
            <div className="mt-8 flex w-full max-w-[17rem] flex-col items-stretch sm:w-auto sm:max-w-none sm:flex-row flex-wrap justify-center gap-4">
              <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external className="w-full sm:w-auto">Get Started Free</Button>
              <Button variant="secondary" to="/contact?topic=pricing" className="w-full sm:w-auto">Talk to Our Team</Button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-3 md:items-stretch">
            {PRICING_PLANS.map((plan, i) => {
                            return (
                <Reveal key={plan.name} delay={i * 0.08} className="relative flex">
                  <div
                    className={`relative flex w-full flex-col rounded-3xl bg-white p-6 sm:p-7 ${
                      plan.popular ? 'border-2 border-mv-action bg-mv-primary-soft/30 md:-mt-3 md:pb-9' : 'border border-mv-action/40'
                    }`}
                  >
                    {plan.popular && (
                      <span className="absolute -top-3 right-6 rounded-full bg-mv-action px-4 py-1 text-xs font-semibold text-white">Most popular</span>
                    )}
                    <div className="flex items-start gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-mv-text">{plan.name}</h2>
                        <p className="mt-1 text-sm leading-[1.55] text-mv-text-muted">{plan.tagline}</p>
                      </div>
                    </div>
                    <ul className="mt-6 flex-1 space-y-3">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm leading-[1.6] text-mv-text-muted">
                          <Tick />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={plan.popular ? 'primary' : 'secondary'}
                      href={plan.isExternal ? plan.ctaHref : undefined}
                      to={!plan.isExternal ? plan.ctaHref : undefined}
                      external={plan.isExternal}
                      className="mt-7 w-full text-center"
                    >
                      {plan.ctaLabel}
                    </Button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. EDITIONS: comparison table */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-5xl">
          <Reveal className="flex flex-col items-center text-center">
            <span className="rounded-full bg-mv-primary-soft px-4 py-1.5 text-sm font-semibold text-mv-text">Cloud Cost Monitor</span>
            <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.4rem)] font-bold text-mv-text">
              Standard Edition vs <span className="text-mv-action">AI Edition</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-[1.7] text-mv-text-muted">
              Compare features and pick the edition that fits your needs. Editions are separate from the Free, Professional and Enterprise platform plans.
            </p>
          </Reveal>
          <Reveal className="mt-10">
            <div className="overflow-x-auto rounded-3xl border border-mv-action/40">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className="bg-mv-surface-2 px-5 py-5 text-lg font-bold text-mv-text sm:px-8">Features</th>
                    <th className="bg-mv-surface-2 px-4 py-5 text-center sm:px-8">
                      <div className="text-lg font-bold text-mv-text">Standard Edition</div>
                      <div className="mt-0.5 text-sm font-normal text-mv-text-muted">Core monitoring</div>
                    </th>
                    <th className="bg-mv-primary-soft px-4 py-5 text-center sm:px-8">
                      <div className="text-lg font-bold text-mv-action">AI Edition</div>
                      <div className="mt-0.5 text-sm font-normal text-mv-text-muted">Everything in Standard, plus AI</div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EDITION_ROWS.map(([label, std]) => (
                    <tr key={label} className="border-t border-mv-border">
                      <th className="px-5 py-4 text-sm font-semibold text-mv-text sm:px-8 sm:text-base">{label}</th>
                      <td className="px-4 py-4 sm:px-8">
                        <span className="mx-auto grid h-6 w-6 place-items-center text-mv-text-faint">
                          {std ? <Check className="h-5 w-5 text-mv-action" strokeWidth={3} /> : <Minus className="h-5 w-5" />}
                        </span>
                      </td>
                      <td className="bg-mv-primary-soft/40 px-4 py-4 sm:px-8">
                        <span className="mx-auto grid h-6 w-6 place-items-center">
                          <Check className="h-5 w-5 text-mv-action" strokeWidth={3} />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 5. FLEXIBLE: circles joined by dotted curves */}
      <section className="bg-white py-8 sm:py-12">
        <Container className="max-w-6xl">
          <Reveal className="text-center">
            <h2 className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold text-mv-text">
              Flexible by <span className="text-mv-action">Design</span>
            </h2>
            <span className="mx-auto mt-4 block h-1 w-14 rounded-full bg-mv-action/50" />
          </Reveal>
          <div className="relative mt-12 grid gap-12 md:grid-cols-3 md:gap-6">
            <svg className="pointer-events-none absolute left-0 top-4 hidden h-12 w-full md:block" viewBox="0 0 1000 48" preserveAspectRatio="none" fill="none" aria-hidden>
              <path d="M212 24 C 290 2, 380 2, 458 24" stroke="currentColor" className="text-mv-border-strong" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path d="M542 24 C 620 2, 710 2, 788 24" stroke="currentColor" className="text-mv-border-strong" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {[
              { icon: Calendar, title: 'Plan Changes & Renewals', text: 'Request a plan change or renewal from inside the app and your Maitsys team handles the rest.' },
              { icon: Tag, title: 'Optimized Cloud Pricing', text: 'Maitsys CSP pricing can reduce what you pay your cloud providers.' },
              { icon: Receipt, title: 'Simple Invoicing & Payments', text: 'Invoicing and payment terms are managed by Maitsys and visible in your Billing page.' },
            ].map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 0.08} className="relative flex flex-col items-center text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-mv-action/40 bg-white text-mv-action">
                  <Icon className="h-8 w-8" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 max-w-[14rem] text-xl font-bold leading-snug text-mv-text">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-[1.7] text-mv-text-muted sm:text-base">{text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <HomeFAQ items={PRICING_FAQS} />
    </PageLayout>
  );
}
