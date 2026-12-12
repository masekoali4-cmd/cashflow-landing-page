import { isGoogleDriveWebhookConfigured, siteConfig } from '../config/siteConfig';

export type AnalyticsEventType = 'visit' | 'click' | 'lead' | 'sale';

export type WebhookDeliveryStatus = 'sent' | 'simulated_local' | 'failed';

export interface AnalyticsEventRecord {
  id: string;
  eventType: AnalyticsEventType;
  timestamp: string;
  sessionId: string;
  pageUrl: string;
  referrer: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  label?: string;
  section?: string;
  metadata?: Record<string, string | number | boolean | undefined>;
  webhookStatus: WebhookDeliveryStatus;
}

export interface AnalyticsSummary {
  visits: number;
  clicks: number;
  leads: number;
  sales: number;
  revenueZar: number;
}

const STORAGE_KEY = 'cashflow_guide_analytics_events_v1';
const SESSION_KEY = 'cashflow_guide_session_id_v1';
const MAX_STORED_EVENTS = 100;

type Listener = (events: AnalyticsEventRecord[]) => void;
const listeners = new Set<Listener>();

function getSessionId(): string {
  try {
    const existing = sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const generated = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    sessionStorage.setItem(SESSION_KEY, generated);
    return generated;
  } catch {
    return `sess_${Date.now().toString(36)}`;
  }
}

function getUtmParams(): {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
} {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utmSource: params.get('utm_source') || undefined,
    utmMedium: params.get('utm_medium') || undefined,
    utmCampaign: params.get('utm_campaign') || undefined,
  };
}

export function getStoredEvents(): AnalyticsEventRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStoredEvents(events: AnalyticsEventRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events.slice(0, MAX_STORED_EVENTS)));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
  listeners.forEach((listener) => listener(events));
}

export function subscribeAnalytics(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function clearStoredEvents(): void {
  saveStoredEvents([]);
}

export function computeAnalyticsSummary(events: AnalyticsEventRecord[]): AnalyticsSummary {
  return events.reduce<AnalyticsSummary>(
    (acc, ev) => {
      if (ev.eventType === 'visit') acc.visits += 1;
      if (ev.eventType === 'click') acc.clicks += 1;
      if (ev.eventType === 'lead') acc.leads += 1;
      if (ev.eventType === 'sale') {
        acc.sales += 1;
        const amount = Number(ev.metadata?.amountZar ?? siteConfig.PRODUCT.price);
        acc.revenueZar += Number.isFinite(amount) ? amount : 0;
      }
      return acc;
    },
    { visits: 0, clicks: 0, leads: 0, sales: 0, revenueZar: 0 }
  );
}

/**
 * Posts structured JSON payload to the Google Apps Script Web App endpoint.
 * Uses `text/plain` + `no-cors` fallback compatibility so Google Apps Script
 * receives POST bodies cleanly without CORS preflight failures.
 */
async function postToGoogleDriveWebhook(
  payload: Omit<AnalyticsEventRecord, 'webhookStatus'>
): Promise<WebhookDeliveryStatus> {
  if (!isGoogleDriveWebhookConfigured()) {
    return 'simulated_local';
  }

  try {
    // Google Apps Script Web Apps do not respond to CORS preflight OPTIONS requests.
    // Sending as text/plain with no-cors ensures reliable delivery from any origin.
    await fetch(siteConfig.GOOGLE_DRIVE_WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    return 'sent';
  } catch {
    return 'failed';
  }
}

export async function trackEvent(
  eventType: AnalyticsEventType,
  options: {
    label?: string;
    section?: string;
    metadata?: Record<string, string | number | boolean | undefined>;
  } = {}
): Promise<AnalyticsEventRecord> {
  const utm = getUtmParams();
  const basePayload: Omit<AnalyticsEventRecord, 'webhookStatus'> = {
    id: `evt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
    eventType,
    timestamp: new Date().toISOString(),
    sessionId: getSessionId(),
    pageUrl: typeof window !== 'undefined' ? window.location.href : '',
    referrer: typeof document !== 'undefined' ? document.referrer || 'direct' : 'direct',
    ...utm,
    label: options.label,
    section: options.section,
    metadata: options.metadata,
  };

  // Store optimistically immediately so the UI and dev inspector update without delay
  const initialRecord: AnalyticsEventRecord = {
    ...basePayload,
    webhookStatus: isGoogleDriveWebhookConfigured() ? 'sent' : 'simulated_local',
  };

  const current = getStoredEvents();
  const updated = [initialRecord, ...current].slice(0, MAX_STORED_EVENTS);
  saveStoredEvents(updated);

  const finalStatus = await postToGoogleDriveWebhook(basePayload);
  if (finalStatus !== initialRecord.webhookStatus) {
    const latest = getStoredEvents().map((item) =>
      item.id === initialRecord.id ? { ...item, webhookStatus: finalStatus } : item
    );
    saveStoredEvents(latest);
    return { ...initialRecord, webhookStatus: finalStatus };
  }

  return initialRecord;
}

export function trackVisit(): Promise<AnalyticsEventRecord> {
  return trackEvent('visit', {
    label: 'Landing Page Visit',
    section: 'page_load',
    metadata: {
      viewportWidth: typeof window !== 'undefined' ? window.innerWidth : 0,
      userAgentShort:
        typeof navigator !== 'undefined' ? navigator.userAgent.slice(0, 80) : 'unknown',
    },
  });
}

export function trackClick(
  label: string,
  section: string,
  metadata?: Record<string, string | number | boolean | undefined>
): Promise<AnalyticsEventRecord> {
  return trackEvent('click', { label, section, metadata });
}

export function trackLead(
  label: string,
  section: string,
  metadata: {
    name?: string;
    email?: string;
    whatsapp?: string;
    interest?: string;
  }
): Promise<AnalyticsEventRecord> {
  return trackEvent('lead', { label, section, metadata });
}

export function trackSale(sale: {
  orderRef: string;
  buyerName: string;
  buyerEmail: string;
  buyerWhatsapp?: string;
  deliveryAddress?: string;
  businessType?: string;
  productFormat?: string;
  amountZar: number;
  gateway: string;
  mode: 'live_redirect' | 'test_simulation';
}): Promise<AnalyticsEventRecord> {
  return trackEvent('sale', {
    label: `Paperback Sale (${sale.gateway})`,
    section: 'checkout',
    metadata: sale,
  });
}
