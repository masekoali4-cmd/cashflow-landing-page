export type PaymentGatewayProvider =
  | 'payfast'
  | 'paystack'
  | 'yoco'
  | 'stripe'
  | 'lemonsqueezy'
  | 'custom';

export interface SiteConfig {
  PRODUCT: {
    title: string;
    subtitle: string;
    fullTitle: string;
    author: string;
    publisher: string;
    format: string;
    fulfillmentNote: string;
    pagesCount: number;
    isbn: string;
    price: number;
    compareAtPrice: number;
    currency: string;
    currencySymbol: string;
  };
  PAYMENT_GATEWAY_PROVIDER: PaymentGatewayProvider;
  PAYMENT_GATEWAY_URL: string;
  PAYMENT_GATEWAY_PUBLIC_KEY: string;
  FREE_FLIPBOOK_QR_URL: string;
  FREE_FLIPBOOK_DOWNLOAD_URL: string;
  POST_PAYMENT_CONFIRMATION_URL: string;
  GOOGLE_DRIVE_WEBHOOK_URL: string;
  GOLDEN_UNICORN_LOGO_PATH: string;
  ASK_ALLY_URL: string;
  CLARITY_CALL_URL: string;
  WEEKLY_TRACKER_URL: string;
  ENABLE_ANALYTICS_DEV_DRAWER: boolean;
}

const env = import.meta.env;

export const siteConfig: SiteConfig = {
  PRODUCT: {
    title: 'The Cash Flow Survival Guide',
    subtitle: 'How Solo Business Owners Move From Constant Crisis to Financial Control',
    fullTitle:
      'The Cash Flow Survival Guide: How Solo Business Owners Move From Constant Crisis to Financial Control',
    author: 'Ali Maseko',
    publisher: 'Golden Unicorn Publishers',
    format: 'Paperback Edition',
    fulfillmentNote:
      'Paperback order handled directly by Ali Maseko — shipment or delivery arranged after payment.',
    pagesCount: 18,
    isbn: '979-8882-72333-8',
    price: Number(env.VITE_PRODUCT_PRICE) || 299,
    compareAtPrice: Number(env.VITE_PRODUCT_COMPARE_PRICE) || 0,
    currency: 'ZAR',
    currencySymbol: 'R',
  },

  // Supported values: 'payfast' | 'paystack' | 'yoco' | 'stripe' | 'lemonsqueezy' | 'custom'
  PAYMENT_GATEWAY_PROVIDER:
    (env.VITE_PAYMENT_GATEWAY_PROVIDER as PaymentGatewayProvider) || 'payfast',

  // Live PayFast shareable payment link for the paperback edition
  PAYMENT_GATEWAY_URL:
    env.VITE_PAYMENT_GATEWAY_URL || 'https://payf.st/lv83s',

  // Optional merchant ID / public identifier if needed (never put secret keys in frontend code)
  PAYMENT_GATEWAY_PUBLIC_KEY:
    env.VITE_PAYMENT_GATEWAY_PUBLIC_KEY || 'MERCHANT_ID_REPLACE_WITH_YOUR_ID',

  // QR code asset URL for the FREE flipbook section
  FREE_FLIPBOOK_QR_URL:
    env.VITE_FREE_FLIPBOOK_QR_URL ||
    'https://api.qrcode-monkey.com/tmp/7d3e00d51666a585424a1dbc085ebfa9.svg?1796655700135',

  // Permanent Heyzine URL for the FREE digital flipbook
  FREE_FLIPBOOK_DOWNLOAD_URL:
    env.VITE_FREE_FLIPBOOK_DOWNLOAD_URL ||
    'https://heyzine.com/flip-book/1ce95c734c.html',

  // Return/confirmation page URL after PayFast payment (where buyer sees shipping/fulfillment instructions)
  POST_PAYMENT_CONFIRMATION_URL:
    env.VITE_POST_PAYMENT_CONFIRMATION_URL || 'https://ask-ally.com/order-confirmed',

  // Google Apps Script Web App URL connected to Google Drive / Google Sheets
  GOOGLE_DRIVE_WEBHOOK_URL:
    env.VITE_GOOGLE_DRIVE_WEBHOOK_URL ||
    'https://script.google.com/macros/s/AKfycbykrfs2hOpcHmViwX-hFciOHnIx40HA4QQNf9f9zYTSPKE2_ytucUnHRWQ_Zj7swiAnkg/exec',

  // Served from public/assets/golden-unicorn-logo.jpeg
  GOLDEN_UNICORN_LOGO_PATH:
    env.VITE_GOLDEN_UNICORN_LOGO_PATH || '/assets/golden-unicorn-logo.jpeg',

  ASK_ALLY_URL: 'https://ask-ally.com',
  CLARITY_CALL_URL: 'https://ask-ally.com',
  WEEKLY_TRACKER_URL: 'https://ask-ally.com',

  // Set VITE_ENABLE_ANALYTICS_DEV_DRAWER=false in production if you want to hide the admin log pill
  ENABLE_ANALYTICS_DEV_DRAWER: env.VITE_ENABLE_ANALYTICS_DEV_DRAWER !== 'false',
};

export function isLiveGatewayConfigured(): boolean {
  return (
    Boolean(siteConfig.PAYMENT_GATEWAY_URL) &&
    !siteConfig.PAYMENT_GATEWAY_URL.includes('REPLACE_WITH_')
  );
}

export function isGoogleDriveWebhookConfigured(): boolean {
  return (
    Boolean(siteConfig.GOOGLE_DRIVE_WEBHOOK_URL) &&
    !siteConfig.GOOGLE_DRIVE_WEBHOOK_URL.includes('REPLACE_WITH_')
  );
}