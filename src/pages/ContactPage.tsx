import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, ChevronDown, Clock, LogIn, Mail, MapPin, Phone } from 'lucide-react';
import PageLayout from '@/components/layout/PageLayout';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { MAVERA_CONFIG } from '@/lib/constants';

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required.'),
  email: z.string().trim().email('Enter a valid work email, such as name@company.com.'),
  company: z.string().trim().min(1, 'Company is required.'),
  interest: z.enum(['Cloud Cost Monitor', 'SAP Monitoring', 'Shield'], { errorMap: () => ({ message: 'Please choose a topic.' }) }),
  message: z.string().trim().min(5, 'Please enter a short message (at least 5 characters).'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const TOPIC_MAP: Record<string, ContactFormValues['interest']> = {
  sap: 'SAP Monitoring',
  shield: 'Shield',
  cost: 'Cloud Cost Monitor',
};

const field = 'w-full rounded-xl border border-mv-border-strong/70 bg-white px-5 text-base text-mv-text transition focus:border-mv-action focus:outline-none focus:ring-2 focus:ring-mv-border pb-1.5 pt-5';
const floatLabel = 'pointer-events-none absolute left-5 origin-left text-mv-text-muted transition-all duration-150 top-[1.05rem] text-base peer-focus:top-1.5 peer-focus:text-xs peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs';

function WaveBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, #fff 0%, color-mix(in srgb, var(--mv-color-action) 4%, #fff) 55%, color-mix(in srgb, var(--mv-color-action) 12%, #fff) 100%)',
      }}
    />
  );
}

const INTERESTS = ['Cloud Cost Monitor', 'SAP Monitoring', 'Shield'] as const;

/** Simple custom dropdown: a white panel with soft rows and a red tick on the chosen option. */
function TopicSelect({ value, onChange, error }: { value: string; onChange: (v: ContactFormValues['interest']) => void; error?: string }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const pick = (v: (typeof INTERESTS)[number]) => { onChange(v); setOpen(false); };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setOpen(false);
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) { setHi(Math.max(0, INTERESTS.indexOf(value as never))); setOpen(true); } else setHi((hi + 1) % INTERESTS.length); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (open) setHi((hi - 1 + INTERESTS.length) % INTERESTS.length); }
    else if ((e.key === 'Enter' || e.key === ' ') && open) { e.preventDefault(); pick(INTERESTS[hi]); }
    else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div ref={root} className="relative" onKeyDown={onKey}>
      <button
        type="button" id="interest" aria-haspopup="listbox" aria-expanded={open}
        onClick={() => { setHi(Math.max(0, INTERESTS.indexOf(value as never))); setOpen((o) => !o); }}
        className={`${field} flex h-14 cursor-pointer items-end text-left ${open ? 'border-mv-action ring-2 ring-mv-border' : ''}`}
      >
        <span className={`pointer-events-none absolute left-5 text-mv-text-muted transition-all duration-150 ${value ? 'top-1.5 text-xs' : 'top-[1.05rem] text-base'}`}>
          Interested In <span className="text-mv-action">*</span>
        </span>
        {value}
        <ChevronDown className={`absolute right-5 top-1/2 h-4 w-4 -translate-y-1/2 text-mv-text-muted transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="listbox" aria-labelledby="interest" className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_18px_44px_-18px_rgba(16,24,40,0.35)] ring-1 ring-mv-border">
          {INTERESTS.map((o, i) => (
            <li
              key={o} role="option" aria-selected={value === o}
              onMouseEnter={() => setHi(i)} onClick={() => pick(o)}
              className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-base transition-colors ${hi === i ? 'bg-mv-primary-soft' : ''} ${value === o ? 'font-semibold text-mv-text' : 'text-mv-text-muted'}`}
            >
              {o}
              {value === o && <Check className="h-4 w-4 text-mv-action" strokeWidth={2.5} />}
            </li>
          ))}
        </ul>
      )}
      {error && <p className="mt-1 text-xs text-mv-danger">{error}</p>}
    </div>
  );
}

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [submitMessage, setSubmitMessage] = useState<string | null>(null);

  const topic = searchParams.get('topic') || '';
  const defaultInterest = (TOPIC_MAP[topic] || '') as ContactFormValues['interest'];

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      interest: defaultInterest,
      message: '',
    },
  });

  const interest = watch('interest');
  useEffect(() => { register('interest'); }, [register]);

  useEffect(() => {
    if (TOPIC_MAP[topic]) {
      setValue('interest', TOPIC_MAP[topic]);
    }
  }, [topic, setValue]);

  const onSubmit = async (data: ContactFormValues) => {
    if (MAVERA_CONFIG.FORM_ENDPOINT) {
      const res = await fetch(MAVERA_CONFIG.FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitMessage('Thank you. Your message has been sent and we will reply by email.');
        reset();
      } else {
        setSubmitMessage('Sorry, we could not send your message. Please try again in a moment.');
      }
      return;
    }

    setSubmitMessage(
      'Form validated locally. Configure MAVERA_CONFIG.FORM_ENDPOINT in src/lib/constants.ts to connect your mail service.'
    );
  };

  const infoRows = [
    { icon: Mail, title: 'Email', text: MAVERA_CONFIG.CONTACT_EMAIL || 'Use the form and we reply by email', href: MAVERA_CONFIG.CONTACT_EMAIL ? `mailto:${MAVERA_CONFIG.CONTACT_EMAIL}` : undefined },
    MAVERA_CONFIG.CONTACT_PHONE && { icon: Phone, title: 'Phone Number', text: MAVERA_CONFIG.CONTACT_PHONE },
    MAVERA_CONFIG.CONTACT_HOURS && { icon: Clock, title: 'Opening Hours', text: MAVERA_CONFIG.CONTACT_HOURS },
    MAVERA_CONFIG.CONTACT_ADDRESS && { icon: MapPin, title: 'Our Location', text: MAVERA_CONFIG.CONTACT_ADDRESS },
    { icon: LogIn, title: 'Existing Customer', text: 'Sign in and use Help and Support inside the app', href: MAVERA_CONFIG.APP_URL },
  ].filter(Boolean) as { icon: typeof Mail; title: string; text: string; href?: string }[];


  return (
    <PageLayout title="Contact — Mavera" description="Contact the Mavera team for a demo or support with Cloud Cost Monitor, SAP Monitoring and Shield.">
      <section className="relative overflow-hidden bg-white pb-8 pt-24 sm:pb-10 sm:pt-28">
        <WaveBackground />
        <Container className="relative grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <h1 className="text-center text-[clamp(1.85rem,4.6vw,3.75rem)] font-bold leading-[1.1] text-mv-text sm:text-left">
              Contact <span className="text-mv-action">Us</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-center text-base leading-[1.75] text-mv-text-muted sm:mx-0 sm:text-left sm:text-lg">
              Have a question, need a demo, or want to learn more about Mavera? We’re here to help.
            </p>
            <ul className="mt-8 space-y-9">
              {infoRows.map(({ icon: Icon, title, text, href }) => (
                <li key={title} className="flex items-center gap-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-mv-primary-soft text-mv-action"><Icon className="h-5 w-5" /></span>
                  <div className="min-w-0">
                    <div className="text-sm text-mv-text-muted">{title}</div>
                    {href ? (
                      <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-base font-semibold text-mv-text hover:text-mv-action">{text}</a>
                    ) : (
                      <div className="text-base font-semibold text-mv-text">{text}</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.1 }}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {([
                ['name', 'Full Name', 'text', 'name'],
                ['email', 'Work Email', 'email', 'email'],
                ['company', 'Company Name', 'text', 'organization'],
              ] as const).map(([key, label, type, ac]) => (
                <div key={key} className="relative">
                  <input id={key} type={type} autoComplete={ac} placeholder=" " aria-label={label} {...register(key)} className={`peer ${field} h-14`} />
                  <label htmlFor={key} className={floatLabel}>{label} <span className="text-mv-action">*</span></label>
                  {errors[key] && <p className="mt-1 text-xs text-mv-danger">{errors[key]?.message}</p>}
                </div>
              ))}
              <TopicSelect value={interest} onChange={(v) => setValue('interest', v, { shouldValidate: true })} error={errors.interest?.message} />
              <div className="relative">
                <textarea id="message" rows={6} placeholder=" " aria-label="Message" {...register('message')} className={`peer ${field} min-h-[9rem] resize-y`} />
                <label htmlFor="message" className={`${floatLabel} !top-4 peer-focus:!top-1.5 peer-[:not(:placeholder-shown)]:!top-1.5`}>How can we help? <span className="text-mv-action">*</span></label>
                {errors.message && <p className="mt-1 text-xs text-mv-danger">{errors.message.message}</p>}
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full disabled:opacity-60">
                {isSubmitting ? 'Sending…' : 'Send Message'}
              </Button>
              {submitMessage && (
                <div role="status" className="rounded-xl bg-mv-surface-2 px-4 py-3 text-sm text-mv-text">{submitMessage}</div>
              )}
            </form>
          </motion.div>
        </Container>
      </section>
    </PageLayout>
  );
}
