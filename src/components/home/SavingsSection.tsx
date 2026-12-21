import { motion } from 'framer-motion';
import { FileText, Sparkles, Tag } from 'lucide-react';
import Container from '@/components/common/Container';
import { HOME_SAVINGS } from '@/data/ccm';

const ICONS = { tag: Tag, sparkles: Sparkles, file: FileText } as const;

export default function SavingsSection() {
  return (
    <section className="bg-white py-8 sm:py-12">
      <Container className="max-w-6xl">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}
          >
            <h2 className="text-[clamp(1.75rem,2.9vw,2.75rem)] font-bold leading-[1.12] text-mv-text">
              Turn Cloud Spend Into <span className="block text-mv-action">Actionable Savings</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-[1.75] text-mv-text-muted sm:text-lg">
              A unified view of cloud costs, resources, savings opportunities, forecasting, smart alerts and AI-driven FinOps insights across Azure, AWS and SAP BTP.
            </p>
          </motion.div>

          <span aria-hidden="true" className="hidden h-full min-h-[16rem] w-px self-stretch bg-mv-border lg:block" />

          <ul className="flex flex-col gap-7">
            {HOME_SAVINGS.map((item, i) => {
              const Icon = ICONS[item.icon as keyof typeof ICONS] ?? Tag;
              return (
                <motion.li
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="flex items-start gap-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-mv-primary-soft text-mv-action">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-mv-text">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-[1.65] text-mv-text-muted sm:text-base">{item.description}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
