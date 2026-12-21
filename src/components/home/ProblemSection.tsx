import { motion } from 'framer-motion';
import Container from '@/components/common/Container';
import Badge from '@/components/common/Badge';
import { HOME_PROBLEMS } from '@/data/home';

export default function ProblemSection() {
  return (
    <section className="relative pb-0 pt-8 sm:pt-10">
      <Container className="max-w-6xl">
        {/* Centered Header matching reference */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#dc2626]/60" aria-hidden="true" />
            <span className="text-xs font-semibold text-[#dc2626]">
              The Problem We Solve
            </span>
            <span className="h-px w-8 bg-[#dc2626]/60" aria-hidden="true" />
          </div>
          <h2 className="text-3xl font-bold leading-tight text-[#182230] sm:text-5xl">
            Where Cloud Complexity <span className="text-mv-action">Begins</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#475467] sm:text-base">
            Disconnected tools, fragmented data and manual tracking make operations harder to manage.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {HOME_PROBLEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.12 }}
              className="group rounded-3xl border border-mv-action/40 bg-white p-5 shadow-[0_18px_40px_-20px_color-mix(in_srgb,var(--mv-color-action)_22%,transparent),0_2px_8px_rgba(16,24,40,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-mv-action/70 hover:shadow-[0_26px_50px_-20px_color-mix(in_srgb,var(--mv-color-action)_30%,transparent)]"
            >
              {/* Visual Illustration Area */}
              <div className="relative mb-3 flex h-28 items-center justify-center overflow-hidden px-2">
                <div
                  className="pointer-events-none absolute bottom-2 h-20 w-56 rounded-full bg-[#fef2f2]/90 blur-md"
                  aria-hidden="true"
                />

                {item.id === 'spend' && (
                  <div className="relative z-10 flex items-center justify-center">
                    {[
                      { code: 'INV-A', cls: '-rotate-6 -mr-2 translate-y-1' },
                      { code: 'INV-B', cls: 'z-10 -translate-y-1' },
                      { code: 'INV-C', cls: 'rotate-6 -ml-2 translate-y-1.5' },
                    ].map((inv) => (
                      <div
                        key={inv.code}
                        className={`flex h-22 w-18 flex-col justify-between rounded-xl border border-[#e6e9ef] bg-white p-2.5 shadow-[0_4px_14px_rgba(16,24,40,0.06)] ${inv.cls}`}
                      >
                        <div className="text-[10px] font-bold text-[#182230]">
                          {inv.code}
                        </div>
                        <div className="space-y-1">
                          <div className="h-1 w-9 rounded-full bg-[#e6e9ef]" />
                          <div className="h-1 w-7 rounded-full bg-[#e6e9ef]" />
                          <div className="h-1 w-5 rounded-full bg-[#e6e9ef]" />
                        </div>
                        <div className="text-right text-[11px] font-bold text-[#dc2626]">$</div>
                      </div>
                    ))}
                  </div>
                )}

                {item.id === 'silos' && (
                  <div className="relative z-10 w-full max-w-[240px] overflow-hidden rounded-xl border border-[#e6e9ef] bg-white shadow-[0_6px_20px_rgba(16,24,40,0.07)]">
                    <div className="flex items-center gap-1 border-b border-[#e6e9ef] bg-[#f8f9fb] px-2.5 py-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#cbd5e1]" />
                    </div>
                    <div className="grid grid-cols-[auto_1fr] items-center gap-3 p-3">
                      <div className="flex h-12 w-14 items-center justify-center rounded-lg bg-[#eff6ff] text-xs font-extrabold text-[#0070f2]">
                        SAP
                      </div>
                      <div className="space-y-1.5 text-[11px]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#475467]">Transports</span>
                          <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#475467]">Security</span>
                          <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#475467]">Health</span>
                          <span className="h-2 w-2 rounded-full bg-[#eab308]" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {item.id === 'vulns' && (
                  <div className="relative z-10 flex w-full max-w-[255px] items-center justify-center gap-3">
                    <div className="flex-1 divide-y divide-[#f1f5f9] rounded-xl border border-[#e6e9ef] bg-white px-3 py-1.5 shadow-[0_6px_20px_rgba(16,24,40,0.07)]">
                      <div className="flex items-center justify-between gap-2 py-1.5 text-[11px]">
                        <span className="font-medium text-[#182230]">Finding #1</span>
                        <Badge variant="bad" className="px-2 py-0.5 text-[10px]">
                          Unassigned
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between gap-2 py-1.5 text-[11px]">
                        <span className="font-medium text-[#182230]">Finding #2</span>
                        <Badge variant="warn" className="px-2 py-0.5 text-[10px]">
                          Overdue
                        </Badge>
                      </div>
                    </div>

                    <svg
                      viewBox="0 0 44 44"
                      className="h-12 w-12 shrink-0"
                      aria-hidden="true"
                    >
                      <line x1="22" y1="2" x2="22" y2="6" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                      <line x1="13" y1="5" x2="15.5" y2="8.5" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                      <line x1="31" y1="5" x2="28.5" y2="8.5" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
                      <path
                        d="M22 10L39 38H5L22 10Z"
                        fill="#dc2626"
                        stroke="#dc2626"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <line x1="22" y1="19" x2="22" y2="27" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                      <circle cx="22" cy="32.5" r="1.4" fill="#fff" />
                    </svg>
                  </div>
                )}
              </div>

              <h3 className="text-base font-bold text-[#182230]">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#475467]">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
