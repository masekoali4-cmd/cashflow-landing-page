import { ArrowRight, BookOpen, CheckCircle2, QrCode, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackClick } from '../services/analytics';

interface HeroSectionProps {
  onOpenSampleModal: () => void;
}

export function HeroSection({ onOpenSampleModal }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-slate-950 text-white"
    >
      {/* Subtle warm dawn glow inspired by the flipbook cover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(245,158,11,0.18),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(217,119,6,0.12),_transparent_50%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:py-24">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-amber-300">
            <span>{siteConfig.PRODUCT.format.toUpperCase()} FOR SA SOLO OPERATORS</span>
            <span className="text-amber-500/60">•</span>
            <span>BY {siteConfig.PRODUCT.author.toUpperCase()}</span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
            The Cash Flow Survival Guide:{' '}
            <span className="text-amber-400">
              How Solo Business Owners Move From Constant Crisis to Financial Control
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Practical cash-flow clarity for South African solo operators, subcontractors, and
            township entrepreneurs tired of late payments, bounced debit orders, and constant
            financial pressure.
          </p>

          <ul className="mt-6 grid gap-2.5 text-sm text-slate-200 sm:grid-cols-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
              <span>Why profit on paper still leaves you broke</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
              <span>30-minute weekly cash-flow reset system</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{siteConfig.PRODUCT.format} delivered by Ali Maseko</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
              <span>FREE digital flipbook &amp; ask-ally.com tracker</span>
            </li>
          </ul>

          {/* CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#checkout"
              onClick={() =>
                trackClick('Hero Primary CTA - Get Paperback', 'hero', {
                  format: siteConfig.PRODUCT.format,
                  priceZar: siteConfig.PRODUCT.price,
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
            >
              <span>
                Get The Cash Flow Survival Guide — {siteConfig.PRODUCT.currencySymbol}
                {siteConfig.PRODUCT.price}
              </span>
              <ArrowRight className="h-5 w-5" />
            </a>

            <a
              href="#free-sample"
              onClick={() => trackClick('Hero Secondary CTA - Free Flipbook QR', 'hero')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-4 text-sm font-semibold text-white transition hover:border-amber-400 hover:bg-slate-900"
            >
              <QrCode className="h-4 w-4 text-amber-400" />
              <span>Get Free Digital Flipbook (QR)</span>
            </a>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
              <span>{siteConfig.PRODUCT.fulfillmentNote}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                trackClick('Hero Inline Free Flipbook Modal Trigger', 'hero');
                onOpenSampleModal();
              }}
              className="inline-flex items-center gap-1 font-medium text-amber-300 underline decoration-amber-400/50 underline-offset-4 hover:text-amber-200"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Read free digital flipbook preview</span>
            </button>
          </div>
        </div>

        {/* Right Visual Cover Mockup */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm rounded-2xl border border-amber-500/30 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-6 shadow-2xl shadow-black/60">
            <div className="rounded-xl border border-slate-800 bg-[radial-gradient(circle_at_50%_38%,_rgba(245,158,11,0.32),_rgba(15,23,42,0.96)_68%)] p-6 text-center">
              <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-slate-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-amber-300">
                {siteConfig.PRODUCT.format}
              </div>

              <p className="mt-2 text-xs font-bold uppercase tracking-[0.25em] text-amber-300">
                THE
              </p>
              <h2 className="mt-1 text-2xl font-black uppercase leading-none tracking-tight text-amber-400 sm:text-3xl">
                CASH FLOW
                <span className="block text-white">SURVIVAL</span>
                <span className="block text-amber-300/90">GUIDE</span>
              </h2>

              <div className="mx-auto my-5 h-px w-20 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

              <p className="font-serif text-sm italic leading-relaxed text-amber-100/90">
                How Solo Business Owners Move From Constant Crisis to Financial Control
              </p>

              <p className="mt-5 text-sm font-bold tracking-wide text-amber-400">
                Ali Maseko
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                {siteConfig.PRODUCT.format} · Practical Mechanics, Zero Fluff
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={siteConfig.GOLDEN_UNICORN_LOGO_PATH}
                  alt="Golden Unicorn Publishers"
                  className="h-9 w-9 rounded-full border border-amber-400/40 object-cover"
                />
                <div>
                  <p className="text-xs font-semibold text-white">Golden Unicorn Publishers</p>
                  <p className="text-[11px] text-slate-400">South African Business Series</p>
                </div>
              </div>
              <div className="text-right">
                {siteConfig.PRODUCT.compareAtPrice > siteConfig.PRODUCT.price && (
                  <span className="block text-[11px] text-slate-400 line-through">
                    {siteConfig.PRODUCT.currencySymbol}
                    {siteConfig.PRODUCT.compareAtPrice}
                  </span>
                )}
                <span className="text-lg font-extrabold text-amber-400">
                  {siteConfig.PRODUCT.currencySymbol}
                  {siteConfig.PRODUCT.price}
                </span>
                <span className="block text-[10px] font-medium text-slate-400">
                  Direct SA Shipping
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
