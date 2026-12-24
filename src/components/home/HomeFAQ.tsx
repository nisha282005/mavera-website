import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import Container from '@/components/common/Container';
import type { FAQItem } from '@/types';

export default function HomeFAQ({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="bg-white py-6 sm:py-8">
      <Container className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.2] text-mv-text">
            Frequently Asked <span className="text-mv-action">Questions</span>
          </h2>
          <p className="mt-2 text-sm leading-[1.6] text-mv-text-muted sm:text-base">
            Quick answers about getting started with Mavera.
          </p>
        </motion.div>

        <ul className="mt-6 space-y-2 sm:mt-7">
          {items.map((item, i) => {
            const on = open === i;
            const id = `home-faq-${i}`;
            return (
              <motion.li
                key={item.question}
                initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`rounded-2xl border transition-colors duration-200 ${on ? 'border-mv-border-strong bg-mv-surface-2/60' : 'border-mv-border bg-white hover:border-mv-border-strong'}`}
              >
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={id}
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left sm:px-5 sm:py-3.5"
                >
                  <span className="text-sm font-semibold text-mv-text sm:text-base">{item.question}</span>
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full transition-colors duration-200 ${on ? 'bg-mv-text text-white' : 'bg-mv-surface-2 text-mv-text'}`}>
                    <Plus className={`h-4 w-4 transition-transform duration-200 ${on ? 'rotate-45' : ''}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      id={id}
                      initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-sm leading-[1.65] text-mv-text-muted sm:px-5">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
