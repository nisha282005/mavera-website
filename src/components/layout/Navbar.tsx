import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import { MAIN_NAV_LINKS, PRODUCT_LINKS } from '@/data/navigation';
import { MAVERA_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const location = useLocation();
  const isHome = ['/', '/contact', '/cloud-cost-monitor', '/sap-monitoring', '/shield', '/security', '/privacy-policy', '/terms-and-conditions'].includes(location.pathname);
  const [scrolled, setScrolled] = useState(false);

  // Always start at the top on refresh so the transparent header lines up with the hero.
  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const isProductRoute = PRODUCT_LINKS.some((p) => location.pathname === p.to);

  return (
    <header
      className={cn(
        'top-0 z-40 border-b backdrop-blur transition-all duration-300',
        isHome ? 'fixed inset-x-0' : 'sticky',
        isHome && !scrolled && !mobileOpen
          ? 'border-transparent bg-transparent'
          : 'border-mv-bar-line bg-mv-bar-bg/95 shadow-[0_6px_24px_-14px_rgba(16,24,40,0.25)]'
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center shrink-0"
          aria-label="Mavera home"
        >
          <img src="/logo.png" alt="Mavera" width={520} height={97} fetchPriority="high" className="h-9 w-auto sm:h-10" />
        </Link>

        <div className="ml-auto hidden items-center gap-6 lg:flex">
          <nav className="flex items-center gap-7" aria-label="Main">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  'relative py-2 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-mv-action after:transition-transform after:duration-200 after:origin-center',
                  isActive
                    ? 'text-mv-primary-soft-text after:scale-x-100'
                    : 'text-mv-bar-muted hover:text-mv-bar-text after:scale-x-0 hover:after:scale-x-100'
                )
              }
            >
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setProductsOpen((prev) => !prev)}
                className={cn(
                  'relative flex items-center gap-1 py-2 text-sm font-medium transition-colors cursor-pointer after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-mv-action after:transition-transform after:duration-200 after:origin-center',
                  isProductRoute
                    ? 'text-mv-primary-soft-text after:scale-x-100'
                    : 'text-mv-bar-muted hover:text-mv-bar-text after:scale-x-0 hover:after:scale-x-100'
                )}
                aria-expanded={productsOpen}
              >
                <span>Products</span>
                <ChevronDown className="h-4 w-4" />
              </button>

              {productsOpen && (
                <div className="absolute left-0 top-full w-64 pt-1.5">
                  <div className="rounded-xl border border-mv-border bg-mv-surface p-2 shadow-mv-pop">
                    {PRODUCT_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-mv-surface-hover"
                      >
                        <div className="text-sm font-medium text-mv-text">{item.label}</div>
                        {item.description && (
                          <div className="text-xs text-mv-text-faint">{item.description}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {MAIN_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'relative py-2 text-sm font-medium transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-mv-action after:transition-transform after:duration-200 after:origin-center',
                    isActive
                      ? 'text-mv-primary-soft-text after:scale-x-100'
                      : 'text-mv-bar-muted hover:text-mv-bar-text after:scale-x-0 hover:after:scale-x-100'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <span className="h-5 w-px bg-mv-border" aria-hidden="true" />

          <Button variant="primary" size="sm" href={MAVERA_CONFIG.APP_URL} external>
            Login
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="grid h-10 w-10 place-items-center rounded-[var(--mv-control-radius)] border border-mv-border text-mv-bar-text lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-mv-border bg-mv-surface px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-mv-text hover:bg-mv-surface-2"
            >
              Home
            </Link>
            <div className="px-3 pt-2 text-xs font-semibold text-mv-text-faint">
              Products
            </div>
            {PRODUCT_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-5 py-3 text-sm text-mv-text-muted hover:bg-mv-surface-hover"
              >
                {item.label}
              </Link>
            ))}
            {MAIN_NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-mv-text hover:bg-mv-surface-2"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-mv-divider pt-3">
              <Button variant="primary" href={MAVERA_CONFIG.APP_URL} external>
                Login
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
