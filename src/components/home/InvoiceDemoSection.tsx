import { motion } from 'framer-motion';
import { Check, FileText, Lock } from 'lucide-react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { CLOUD_PROVIDERS, MAVERA_CONFIG } from '@/lib/constants';

const POINTS = [
  'Supports Azure, AWS, Google Cloud and SAP BTP invoices in PDF, Excel or CSV.',
  'See services, costs, taxes and a Maitsys CSP savings preview in visual charts.',
  'Parsed in your browser; your file never leaves your device and nothing is stored unless you register.',
];

/* Static concept image: illustrative only, no real figures. */
function ConceptImage() {
  const share = ['w-[42%]', 'w-[28%]', 'w-[20%]', 'w-[10%]'];
  const vars = ['--mv-chart-azure', '--mv-chart-aws', '--mv-chart-gcp', '--mv-chart-btp'];
  return (
    <div className="relative mx-auto w-full max-w-[28rem] pb-12 pr-4 sm:pr-8" role="img" aria-label="Illustration of an uploaded invoice turned into a cost breakdown">
      {/* breakdown window */}
      <div className="overflow-hidden rounded-3xl bg-mv-surface shadow-[0_28px_60px_-28px_rgba(16,24,40,0.4)]">
        <div className="flex items-center gap-2 bg-mv-surface-2 px-4 py-2.5 text-xs font-medium text-mv-text-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-mv-border-strong/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-mv-border-strong/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-mv-border-strong/70" />
          <span className="ml-2">Example cost breakdown</span>
        </div>
        <div className="space-y-3.5 p-4 text-xs">
          <div className="flex h-3.5 overflow-hidden rounded-full bg-mv-surface-2">
            {share.map((w, i) => (
              <span key={w} className={w} style={{ backgroundColor: `var(${vars[i]})` }} />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-mv-text-muted">
            {CLOUD_PROVIDERS.map((p) => (
              <span key={p.id} className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                {p.short}
              </span>
            ))}
          </div>
          <div className="space-y-2">
            {[72, 54, 38].map((w) => (
              <div key={w} className="flex items-center gap-3">
                <span className="h-2 w-16 rounded-full bg-mv-border-strong/50" />
                <span className="h-2 rounded-full bg-mv-action/25" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-mv-primary-soft px-4 py-3">
            <span className="font-semibold text-mv-text">Maitsys CSP savings</span>
            <span className="rounded-full bg-mv-surface px-3 py-1 font-semibold text-mv-action">Preview</span>
          </div>
        </div>
      </div>

      {/* uploaded invoice sheet */}
      <div className="absolute -bottom-0 right-0 flex w-44 items-center gap-3 rounded-2xl bg-mv-surface p-3.5 shadow-[0_20px_40px_-18px_rgba(16,24,40,0.4)] sm:w-52">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mv-primary-soft text-mv-action">
          <FileText className="h-5 w-5" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="h-2 w-full rounded-full bg-mv-border-strong/60" />
          <span className="h-2 w-2/3 rounded-full bg-mv-border-strong/60" />
        </span>
      </div>
    </div>
  );
}

export default function InvoiceDemoSection() {
  return (
    <section className="bg-white py-6 sm:py-8">
      <Container>
        <div className="grid items-center gap-6 rounded-3xl border border-mv-action/40 bg-white p-4 shadow-[0_20px_50px_-34px_rgba(16,24,40,0.25)] transition-all duration-300 hover:scale-[1.015] hover:border-mv-action hover:shadow-[inset_0_0_0_1px_var(--mv-color-action),0_20px_50px_-34px_rgba(16,24,40,0.25)] sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-12 lg:px-10 lg:py-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}
          >
            <h2 className="text-[clamp(1.5rem,2.5vw,2.1rem)] font-bold leading-[1.2] text-mv-text">
              Try It Without <span className="text-mv-action">Signing Up</span>
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-[1.65] text-mv-text-muted sm:text-base">
              Upload a cloud invoice and see your spend broken down instantly.
            </p>

            <div className="mt-3.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm font-medium text-mv-text">
              {CLOUD_PROVIDERS.map((p) => (
                <span key={p.id} className="inline-flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  {p.short}
                </span>
              ))}
            </div>

            <ul className="mt-4 space-y-2.5">
              {POINTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-[1.6] text-mv-text-muted">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mv-action/10 text-mv-action">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external>Try It Free</Button>
              <span className="inline-flex items-center gap-2 text-sm text-mv-text-muted">
                <Lock className="h-4 w-4 text-mv-success" />
                Your invoice stays private.
              </span>
            </div>
          </motion.div>

          <ConceptImage />
        </div>
      </Container>
    </section>
  );
}
