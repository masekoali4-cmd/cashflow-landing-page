import { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackClick } from '../services/analytics';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: "What's Inside", href: '#whats-inside' },
  { label: 'Free Flipbook / QR', href: '#free-sample' },
  { label: 'Order Paperback', href: '#checkout' },
  { label: 'About the Author', href: '#author' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          onClick={() => trackClick('Navbar Brand', 'navbar')}
          className="flex items-center gap-3 text-left focus:outline-none"
        >
          <img
            src={siteConfig.GOLDEN_UNICORN_LOGO_PATH}
            alt="Golden Unicorn Publishers Logo"
            className="h-9 w-9 rounded-full border border-amber-400/50 object-cover bg-amber-50"
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-white">
              Cash Flow Survival Guide
            </span>
            <span className="block text-[11px] font-medium text-amber-400">
              {siteConfig.PRODUCT.author} · {siteConfig.PRODUCT.publisher}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => trackClick(`Nav: ${item.label}`, 'navbar')}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-amber-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#checkout"
            onClick={() => trackClick('Navbar Primary CTA', 'navbar')}
            className="hidden items-center gap-1.5 rounded-lg bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-400 sm:inline-flex"
          >
            <span>Get The Cash Flow Survival Guide</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 p-2 text-slate-200 hover:border-amber-400 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  trackClick(`Mobile Nav: ${item.label}`, 'navbar_mobile');
                  setMobileOpen(false);
                }}
                className="rounded-md px-2 py-1.5 text-base font-medium text-slate-200 hover:bg-slate-900 hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#checkout"
              onClick={() => {
                trackClick('Mobile Nav Primary CTA', 'navbar_mobile');
                setMobileOpen(false);
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-3 text-sm font-bold text-slate-950 hover:bg-amber-400"
            >
              <span>Get The Cash Flow Survival Guide</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
