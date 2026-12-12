import { ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackClick } from '../services/analytics';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Golden Unicorn Publishers Prominent Circular Logo */}
          <div className="flex items-center gap-4">
            <img
              src={siteConfig.GOLDEN_UNICORN_LOGO_PATH}
              alt="Golden Unicorn Publishers Logo"
              className="h-20 w-20 rounded-full border-2 border-amber-400/70 bg-amber-50 object-cover shadow-lg shadow-amber-500/10"
            />
            <div>
              <p className="text-base font-extrabold text-white">
                {siteConfig.PRODUCT.publisher}
              </p>
              <p className="mt-0.5 text-sm text-amber-400">
                {siteConfig.PRODUCT.title} · {siteConfig.PRODUCT.author}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                ISBN {siteConfig.PRODUCT.isbn} · Practical Cash-Flow Guidance for SA Solo Owners
              </p>
            </div>
          </div>

          {/* Links & ask-ally.com */}
          <div className="flex flex-col items-start gap-3 md:items-end">
            <div className="flex flex-wrap gap-5 text-sm font-medium text-slate-300">
              <a href="#overview" className="hover:text-amber-300">
                Overview
              </a>
              <a href="#whats-inside" className="hover:text-amber-300">
                What&apos;s Inside
              </a>
              <a href="#free-sample" className="hover:text-amber-300">
                Free Flipbook / QR
              </a>
              <a href="#checkout" className="hover:text-amber-300">
                Order Paperback
              </a>
              <a href="#author" className="hover:text-amber-300">
                About the Author
              </a>
            </div>

            <a
              href={siteConfig.ASK_ALLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick('Footer Ask-Ally Link', 'footer')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-amber-500/20"
            >
              <span>Clarity Calls &amp; Weekly Cash-Flow Tracker: ask-ally.com</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteConfig.PRODUCT.author} / {siteConfig.PRODUCT.publisher}. All
            rights reserved.
          </p>
          <p>Built for South African solo operators, subcontractors &amp; township entrepreneurs.</p>
        </div>
      </div>
    </footer>
  );
}
