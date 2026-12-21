import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Container from '@/components/common/Container';

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      return;
    }
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-mv-footer-bg py-14 text-sm text-mv-footer-text">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-mv-action opacity-20 blur-3xl"
      />
      <Container className="relative">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.1fr]">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="Mavera home">
              <img src="/logo.png" alt="Mavera" width={520} height={97} loading="lazy" className="h-9 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs leading-relaxed text-mv-footer-text">
              AI Cloud Intelligence Platform by Maitsys. Cloud cost, SAP monitoring and vulnerability
              operations in one place.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-mv-footer-heading">Legal</h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/privacy-policy"
                  className="inline-block transition-all duration-200 hover:translate-x-1.5 hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="inline-block transition-all duration-200 hover:translate-x-1.5 hover:text-white"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-base font-bold text-mv-footer-heading">Newsletter</h3>
            <p className="mb-4 max-w-sm leading-relaxed text-mv-footer-text">
              Get product updates, cloud cost insights and release notes from Maitsys.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex max-w-md items-stretch overflow-hidden rounded-[10px] border border-white/15 bg-white/10 focus-within:border-[#dc2626]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Enter your work email"
                aria-label="Work email for newsletter"
                className="min-h-[42px] min-w-0 flex-1 bg-transparent px-3.5 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[42px] shrink-0 cursor-pointer bg-[#dc2626] px-5 text-sm font-medium text-white transition-colors hover:bg-[#b91c1c]"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p role="status" className="mt-2.5 text-xs text-emerald-400">
                Thanks for subscribing. We&apos;ll keep you updated.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 text-left text-xs text-mv-footer-text">
          © {year} Maitsys. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
