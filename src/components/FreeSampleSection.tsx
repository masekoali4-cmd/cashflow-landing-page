import { QRCodeSVG } from 'qrcode.react';
import { BookOpen, ExternalLink, QrCode, Smartphone } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { trackClick } from '../services/analytics';

interface FreeSampleSectionProps {
  onOpenSampleModal: () => void;
}

export function FreeSampleSection({ onOpenSampleModal }: FreeSampleSectionProps) {
  return (
    <section id="free-sample" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-3xl border border-slate-200 bg-gradient-to-br from-stone-50 via-white to-amber-50/60 p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          {/* Left Explanation */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-900">
              <QrCode className="h-3.5 w-3.5" />
              <span>Free Digital Flipbook · QR Gift</span>
            </div>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Get the Free Digital Flipbook — Scan the QR Code or Open Instantly
            </h2>

            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Get started at zero cost with our FREE Digital Flipbook edition. Point your phone
              camera at the QR code to open the digital flipbook directly on your phone—or read
              the interactive preview right here before ordering your printed{' '}
              <strong className="text-slate-900">{siteConfig.PRODUCT.format}</strong>.
            </p>

            {/* Phone Camera Instructions */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-950">
                <Smartphone className="h-4 w-4 text-amber-600" />
                <span>How to scan with your phone camera (30 seconds):</span>
              </div>
              <ol className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <span className="font-bold text-slate-900">1.</span> Open the standard{' '}
                  <strong className="text-slate-900">Camera app</strong> on your Android or iPhone
                  (no extra QR app needed on most phones).
                </li>
                <li>
                  <span className="font-bold text-slate-900">2.</span> Hold your camera steady over
                  the QR code until the link banner appears on your screen.
                </li>
                <li>
                  <span className="font-bold text-slate-900">3.</span> Tap the link to open the
                  free digital flipbook immediately on your phone.
                </li>
              </ol>
            </div>

            {/* Fallback Buttons */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  trackClick('Open Interactive Free Flipbook Modal', 'free_sample');
                  onOpenSampleModal();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800"
              >
                <BookOpen className="h-4 w-4 text-amber-400" />
                <span>Read Free Flipbook Preview Here</span>
              </button>

              <a
                href={siteConfig.FREE_FLIPBOOK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackClick('Open Free Digital Flipbook Direct Link', 'free_sample', {
                    url: siteConfig.FREE_FLIPBOOK_DOWNLOAD_URL,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-amber-500 hover:bg-amber-50"
              >
                <span>Open Free Digital Flipbook</span>
                <ExternalLink className="h-4 w-4 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Right Scannable QR Card */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-xs rounded-2xl border-2 border-slate-900 bg-white p-6 text-center shadow-lg">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-700">
                Scan For Freebie
              </p>
              <div className="mt-4 inline-flex rounded-xl border border-slate-200 bg-white p-3">
                <QRCodeSVG
                  value={siteConfig.FREE_FLIPBOOK_QR_URL}
                  size={200}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#0f172a"
                  title="Scan for Free Digital Flipbook"
                />
              </div>
              <p className="mt-4 text-sm font-bold text-slate-950">
                Free Digital Flipbook Access
              </p>
              <p className="mt-1 break-all text-[11px] text-slate-500">
                {siteConfig.FREE_FLIPBOOK_QR_URL}
              </p>
              <button
                type="button"
                onClick={() => {
                  trackClick('QR Card Preview Tap', 'free_sample');
                  onOpenSampleModal();
                }}
                className="mt-4 w-full rounded-lg bg-amber-100 px-3 py-2 text-xs font-bold text-amber-950 transition hover:bg-amber-200"
              >
                On this phone already? Tap to preview →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
