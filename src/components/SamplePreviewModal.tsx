import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { sampleFlipbookPages } from '../data/flipbookContent';
import { trackClick } from '../services/analytics';

interface SamplePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SamplePreviewModal({ isOpen, onClose }: SamplePreviewModalProps) {
  const [pageIndex, setPageIndex] = useState(0);

  if (!isOpen) return null;

  const page = sampleFlipbookPages[pageIndex];
  const isFirst = pageIndex === 0;
  const isLast = pageIndex === sampleFlipbookPages.length - 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sample-modal-title"
    >
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-amber-500/30 bg-slate-950 text-white shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2 text-sm font-bold text-amber-400">
            <BookOpen className="h-4 w-4" />
            <span id="sample-modal-title">
              Free Digital Flipbook — Page {pageIndex + 1} of {sampleFlipbookPages.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sample preview"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Page Content */}
        <div className="bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.12),_transparent_50%)] p-6 sm:p-8">
          <span className="inline-block rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            {page.eyebrow}
          </span>
          <h3 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl">{page.title}</h3>

          <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {page.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <blockquote className="mt-6 rounded-xl border border-amber-500/25 bg-slate-900/90 px-5 py-4 font-serif text-sm italic text-amber-200 sm:text-base">
            {page.reflectionQuote}
          </blockquote>
        </div>

        {/* Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 bg-slate-900/70 px-5 py-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => {
                const next = Math.max(0, pageIndex - 1);
                setPageIndex(next);
                trackClick(`Sample Modal Prev -> Page ${next + 1}`, 'sample_modal');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-white transition hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              disabled={isLast}
              onClick={() => {
                const next = Math.min(sampleFlipbookPages.length - 1, pageIndex + 1);
                setPageIndex(next);
                trackClick(`Sample Modal Next -> Page ${next + 1}`, 'sample_modal');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-white transition hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <a
            href="#checkout"
            onClick={() => {
              trackClick('Sample Modal -> Order Paperback', 'sample_modal');
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400 sm:text-sm"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              Order {siteConfig.PRODUCT.format} ({siteConfig.PRODUCT.currencySymbol}
              {siteConfig.PRODUCT.price})
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
