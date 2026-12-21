import { motion } from 'framer-motion';
import { Building2, Cloud, Database, Users } from 'lucide-react';
import Container from '@/components/common/Container';
import { GETTING_STARTED_STEPS } from '@/data/home';

const ICONS = [Building2, Users, Cloud, Database];

export default function GettingStartedSection() {
  return (
    <section className="bg-white py-10 sm:py-14">
      <Container className="max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-bold leading-[1.2] text-mv-text">Get Started in Four Steps</h2>
          <p className="mt-3 text-base leading-[1.7] text-mv-text-muted sm:text-lg">
            Set up, connect and start saving in just a few minutes.
          </p>
        </motion.div>

        <ol className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:mt-14 lg:grid-cols-4 lg:gap-x-0">
          {GETTING_STARTED_STEPS.map((step, i) => {
            const Icon = ICONS[i] ?? Building2;
            return (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: i * 0.1 }}
                className="relative flex flex-col items-center px-2 text-center lg:px-6"
              >
                {/* dashed connector to the next step */}
                {i < GETTING_STARTED_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[calc(50%+3.75rem)] right-[calc(-50%+3.75rem)] top-[2.25rem] hidden border-t-2 border-dashed border-mv-border-strong/60 lg:block"
                  />
                )}
                <span className="grid h-[4.5rem] w-[4.5rem] place-items-center rounded-3xl bg-mv-primary-soft text-mv-action sm:h-20 sm:w-20">
                  <Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-base font-bold text-mv-text sm:text-lg">{step.title}</h3>
                <p className="mt-2 max-w-[16rem] text-sm leading-[1.7] text-mv-text-muted sm:text-base">{step.description}</p>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
