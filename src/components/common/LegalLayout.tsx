import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import { cn } from '@/lib/utils';

interface Props {
  pageTitle: string;
  title: string;
  accent: string;
  product: string;
  dates: string;
  children: ReactNode;
}

interface TocItem { id: string; label: string }

/** Shared layout for legal documents: calm hero, sticky contents list, readable body. */
export default function LegalLayout({ pageTitle, title, accent, product, dates, children }: Props) {
  const body = useRef<HTMLDivElement>(null);
  const [toc, setToc] = useState<TocItem[]>([]);
  const [active, setActive] = useState('');

  useEffect(() => {
    const heads = Array.from(body.current?.querySelectorAll<HTMLHeadingElement>('section > h2') ?? []);
    const items = heads.map((h, i) => {
      h.id = h.id || `section-${i + 1}`;
      return { id: h.id, label: (h.textContent ?? '').replace(/^\d+\.\s*/, '') };
    });
    setToc(items);
    if (!items.length) return;
    setActive(items[0].id);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-15% 0px -75% 0px' }
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <PageLayout title={pageTitle} description={`${pageTitle.split(' — ')[0]} for the Mavera platform, provided by Maitsys.`}>
      <section
        className="pb-10 pt-24 sm:pb-14 sm:pt-28"
        style={{ background: 'linear-gradient(180deg, color-mix(in srgb, var(--mv-color-action) 7%, #fff), #fff)' }}
      >
        <Container className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <span className="rounded-full bg-mv-primary-soft px-4 py-1.5 text-sm font-semibold text-mv-text">{product}</span>
            <h1 className="mt-5 text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.1] text-mv-text">
              {title} <span className="text-mv-action">{accent}</span>
            </h1>
            <p className="mt-4 text-sm text-mv-text-muted sm:text-base">{dates}</p>
          </motion.div>
        </Container>
      </section>

      <section className="bg-white pb-10 sm:pb-14">
        <Container className="max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:gap-16">
            <nav aria-label="Contents" className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl bg-mv-surface-2 p-5">
                <div className="mb-3 px-2 text-sm font-bold text-mv-text">On this page</div>
                <ol className="relative ml-2 border-l border-mv-border-strong/50">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#${t.id}`}
                        className={cn(
                          '-ml-px block border-l-2 py-1.5 pl-4 pr-2 text-sm leading-snug transition-colors',
                          active === t.id
                            ? 'border-mv-action font-semibold text-mv-action'
                            : 'border-transparent text-mv-text-muted hover:text-mv-text'
                        )}
                      >
                        {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </nav>

            <div
              ref={body}
              className="max-w-3xl [&_h2]:scroll-mt-28 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-mv-text sm:[&_h2]:text-2xl [&_li]:marker:text-mv-action [&_p]:text-base [&_li]:text-base"
            >
              {children}
            </div>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
