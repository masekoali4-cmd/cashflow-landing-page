import { useEffect, useState } from 'react';
import { Activity, ChevronDown, ChevronUp, Download, Trash2, Webhook } from 'lucide-react';
import { isGoogleDriveWebhookConfigured, siteConfig } from '../config/siteConfig';
import {
  clearStoredEvents,
  computeAnalyticsSummary,
  getStoredEvents,
  subscribeAnalytics,
  trackSale,
  trackVisit,
  type AnalyticsEventRecord,
} from '../services/analytics';

export function AnalyticsDevDrawer() {
  const [events, setEvents] = useState<AnalyticsEventRecord[]>(() => getStoredEvents());
  const [isOpen, setIsOpen] = useState(false);

  // Allow forcing visibility via ?debug=1 even if VITE_ENABLE_ANALYTICS_DEV_DRAWER=false
  const forceDebug =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('debug') === '1';

  useEffect(() => {
    return subscribeAnalytics(setEvents);
  }, []);

  if (!siteConfig.ENABLE_ANALYTICS_DEV_DRAWER && !forceDebug) {
    return null;
  }

  const summary = computeAnalyticsSummary(events);
  const webhookLive = isGoogleDriveWebhookConfigured();

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(events, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cashflow-analytics-log-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-full">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-slate-950/95 px-4 py-2.5 text-xs font-bold text-white shadow-xl backdrop-blur transition hover:border-amber-400"
        >
          <Activity className="h-3.5 w-3.5 text-amber-400" />
          <span>
            Analytics Log ({events.length}) · {summary.visits}V / {summary.clicks}C /{' '}
            {summary.sales}S
          </span>
          <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
        </button>
      ) : (
        <div className="w-[calc(100vw-2rem)] max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 text-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <div className="flex items-center gap-2">
              <Webhook className="h-4 w-4 text-amber-400" />
              <div>
                <p className="text-xs font-extrabold text-white">
                  Google Drive &amp; Analytics Event Inspector
                </p>
                <p className="text-[11px] text-slate-400">
                  {webhookLive
                    ? 'Webhook connected → sending live POST payloads'
                    : 'Local preview mode → add GOOGLE_DRIVE_WEBHOOK_URL in siteConfig.ts'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Collapse analytics drawer"
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-4 gap-2 border-b border-slate-800 bg-slate-900/60 p-3 text-center">
            <div className="rounded-lg bg-slate-950 p-2">
              <p className="text-sm font-black text-sky-400">{summary.visits}</p>
              <p className="text-[10px] uppercase text-slate-400">Visits</p>
            </div>
            <div className="rounded-lg bg-slate-950 p-2">
              <p className="text-sm font-black text-amber-400">{summary.clicks}</p>
              <p className="text-[10px] uppercase text-slate-400">Clicks</p>
            </div>
            <div className="rounded-lg bg-slate-950 p-2">
              <p className="text-sm font-black text-purple-400">{summary.leads}</p>
              <p className="text-[10px] uppercase text-slate-400">Leads</p>
            </div>
            <div className="rounded-lg bg-slate-950 p-2">
              <p className="text-sm font-black text-emerald-400">
                {summary.sales} (R{summary.revenueZar})
              </p>
              <p className="text-[10px] uppercase text-slate-400">Sales</p>
            </div>
          </div>

          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 px-3 py-2 text-[11px]">
            <button
              type="button"
              onClick={() => trackVisit()}
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-semibold hover:border-sky-400"
            >
              + Test Visit
            </button>
            <button
              type="button"
              onClick={() =>
                trackSale({
                  orderRef: `TEST-${Date.now().toString(36).toUpperCase()}`,
                  buyerName: 'Test Buyer',
                  buyerEmail: 'test@example.co.za',
                  deliveryAddress: 'Johannesburg, Gauteng',
                  productFormat: siteConfig.PRODUCT.format,
                  amountZar: siteConfig.PRODUCT.price,
                  gateway: siteConfig.PAYMENT_GATEWAY_PROVIDER,
                  mode: 'test_simulation',
                })
              }
              className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-semibold hover:border-emerald-400"
            >
              + Test Sale
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="ml-auto inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-semibold hover:border-amber-400"
            >
              <Download className="h-3 w-3" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => clearStoredEvents()}
              className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 font-semibold text-rose-300 hover:border-rose-400"
            >
              <Trash2 className="h-3 w-3" />
              <span>Clear</span>
            </button>
          </div>

          {/* Event Stream */}
          <div className="max-h-64 space-y-2 overflow-y-auto p-3">
            {events.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-500">
                No events recorded yet. Interact with buttons or trigger a test event above.
              </p>
            ) : (
              events.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-2.5 text-[11px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                        ev.eventType === 'sale'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : ev.eventType === 'lead'
                            ? 'bg-purple-500/20 text-purple-300'
                            : ev.eventType === 'visit'
                              ? 'bg-sky-500/20 text-sky-300'
                              : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {ev.eventType}
                    </span>
                    <span className="truncate font-semibold text-slate-200">
                      {ev.label || ev.section}
                    </span>
                    <span className="ml-auto text-[10px] text-slate-500">
                      {new Date(ev.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <pre className="mt-1.5 overflow-x-auto rounded bg-slate-950 p-2 font-mono text-[10px] text-slate-400">
                    {JSON.stringify(
                      {
                        section: ev.section,
                        webhookStatus: ev.webhookStatus,
                        metadata: ev.metadata,
                      },
                      null,
                      2
                    )}
                  </pre>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
