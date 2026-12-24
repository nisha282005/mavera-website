import { motion } from 'framer-motion';
import Container from '@/components/common/Container';
import { WHY_MAVERA_ITEMS } from '@/data/home';

export default function WhyMaveraSection() {
  return (
    <section className="bg-mv-surface py-10 sm:py-14">
      <Container className="max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:sticky lg:top-28 lg:self-start"
          >
            <span className="text-sm font-semibold text-mv-action">Why Mavera</span>
            <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.15] text-mv-text">
              Why Teams Choose <span className="text-mv-action">Mavera</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-[1.75] text-mv-text-muted">
              One platform, one source of truth, and the clarity to act on it.
            </p>
          </motion.div>

          <ol className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {WHY_MAVERA_ITEMS.map((item, idx) => (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: (idx % 2) * 0.08 }}
                className="group"
              >
                <span className="block text-4xl font-bold text-mv-text/15 transition-colors duration-300 group-hover:text-mv-text">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="mt-3 block h-0.5 w-8 rounded-full bg-mv-border-strong transition-all duration-300 group-hover:w-14" />
                <h3 className="mt-4 text-lg font-semibold text-mv-text">{item.title}</h3>
                <p className="mt-2 text-sm leading-[1.75] text-mv-text-muted">{item.description}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
