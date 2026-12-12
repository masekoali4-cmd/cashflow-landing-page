import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Lock,
  PackageCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  isLiveGatewayConfigured,
  siteConfig,
  type PaymentGatewayProvider,
} from '../config/siteConfig';
import { trackClick, trackSale } from '../services/analytics';

const gatewayLabels: Record<PaymentGatewayProvider, string> = {
  payfast: 'PayFast (ZAR · Instant EFT, Cards, SnapScan, Zapper)',
  paystack: 'Paystack (ZAR · Cards, EFT, SnapScan)',
  yoco: 'Yoco Online Checkout (SA Cards & Instant EFT)',
  stripe: 'Stripe Checkout',
  lemonsqueezy: 'LemonSqueezy Global Checkout',
  custom: 'Configured Payment Gateway',
};

const includedItems = [
  `Printed ${siteConfig.PRODUCT.format} of ${siteConfig.PRODUCT.title}`,
  'The 4-part Cash-Flow Visibility System for solo operators',
  '30-Minute Weekly Reset checklist to spot pressure weeks earlier',
  'Includes access to the FREE Digital Flipbook & Weekly Cash-Flow Tracker',
  'Fulfilled directly by Ali Maseko — delivery/shipping arranged after payment',
];

export function CheckoutSection() {
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerWhatsapp, setBuyerWhatsapp] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [businessType, setBusinessType] = useState('Solo Operator / Freelancer');
  const [isProcessing, setIsProcessing] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{
    orderRef: string;
    mode: 'live_redirect' | 'test_simulation';
    gatewayUrl?: string;
    submittedAddress: string;
  } | null>(null);

  const liveGateway = isLiveGatewayConfigured();
  const activeGatewayLabel = gatewayLabels[siteConfig.PAYMENT_GATEWAY_PROVIDER];

  const handleCheckoutSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !buyerEmail.trim() || !deliveryAddress.trim()) return;

    setIsProcessing(true);
    const orderRef = `CFSG-${Date.now().toString(36).toUpperCase()}`;

    await trackClick('PayFast Paperback Checkout Submit', 'checkout', {
      gateway: siteConfig.PAYMENT_GATEWAY_PROVIDER,
      format: siteConfig.PRODUCT.format,
      amountZar: siteConfig.PRODUCT.price,
      businessType,
    });

    const mode: 'live_redirect' | 'test_simulation' = liveGateway
      ? 'live_redirect'
      : 'test_simulation';

    await trackSale({
      orderRef,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      buyerWhatsapp: buyerWhatsapp.trim() || undefined,
      deliveryAddress: deliveryAddress.trim(),
      businessType,
      productFormat: siteConfig.PRODUCT.format,
      amountZar: siteConfig.PRODUCT.price,
      gateway: siteConfig.PAYMENT_GATEWAY_PROVIDER,
      mode,
    });

    if (liveGateway) {
      const separator = siteConfig.PAYMENT_GATEWAY_URL.includes('?') ? '&' : '?';
      const checkoutUrl = `${siteConfig.PAYMENT_GATEWAY_URL}${separator}email=${encodeURIComponent(
        buyerEmail.trim()
      )}&reference=${encodeURIComponent(orderRef)}`;

      window.open(checkoutUrl, '_blank', 'noopener,noreferrer');
      setCompletedOrder({
        orderRef,
        mode,
        gatewayUrl: checkoutUrl,
        submittedAddress: deliveryAddress.trim(),
      });
    } else {
      setCompletedOrder({
        orderRef,
        mode,
        submittedAddress: deliveryAddress.trim(),
      });
    }

    setIsProcessing(false);
  };

  return (
    <section id="checkout" className="bg-slate-950 py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
            {siteConfig.PRODUCT.format} · Direct Fulfillment by Ali Maseko
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Order Your Paperback Copy Today. Fulfilled Directly by Ali Maseko.
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            {siteConfig.PRODUCT.fulfillmentNote}
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Product Summary Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  {siteConfig.PRODUCT.format}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-white">
                  {siteConfig.PRODUCT.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  By {siteConfig.PRODUCT.author} · {siteConfig.PRODUCT.publisher}
                </p>
              </div>
              <div className="text-right">
                {siteConfig.PRODUCT.compareAtPrice > siteConfig.PRODUCT.price && (
                  <span className="block text-xs text-slate-400 line-through">
                    {siteConfig.PRODUCT.currencySymbol}
                    {siteConfig.PRODUCT.compareAtPrice}
                  </span>
                )}
                <span className="text-3xl font-black text-amber-400">
                  {siteConfig.PRODUCT.currencySymbol}
                  {siteConfig.PRODUCT.price}
                </span>
                <span className="block text-[11px] font-medium text-slate-400">
                  {siteConfig.PRODUCT.currency} · Once-off
                </span>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {includedItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-amber-500/30 bg-slate-950/90 p-4 text-xs text-slate-300">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Truck className="h-4 w-4 shrink-0 text-amber-400" />
                <span>Direct Paperback Fulfillment &amp; Shipping</span>
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-300">
                {siteConfig.PRODUCT.fulfillmentNote} Please provide your WhatsApp number and
                delivery area below so Ali can coordinate courier or local delivery right after
                your PayFast payment clears.
              </p>
            </div>
          </div>

          {/* Right Checkout Widget */}
          <div className="rounded-2xl border border-amber-500/30 bg-white p-6 text-slate-950 shadow-2xl sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-slate-950">
                  Secure {siteConfig.PRODUCT.format} Checkout
                </h3>
                <p className="text-xs font-medium text-slate-500">
                  Gateway: <span className="text-slate-800">{activeGatewayLabel}</span>
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  liveGateway
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-900'
                }`}
              >
                <Lock className="h-3 w-3" />
                {liveGateway ? 'PayFast Ready' : 'Test Mode (Placeholder Link)'}
              </span>
            </div>

            {completedOrder ? (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
                <div className="flex items-center gap-2 text-emerald-800">
                  <Sparkles className="h-5 w-5" />
                  <h4 className="text-lg font-extrabold">
                    {completedOrder.mode === 'live_redirect'
                      ? 'PayFast Checkout Opened & Order Logged!'
                      : 'Test Paperback Order Confirmed & Logged!'}
                  </h4>
                </div>
                <p className="mt-2 text-sm text-slate-700">
                  Reference: <strong className="font-mono">{completedOrder.orderRef}</strong> ·
                  Buyer: <strong>{buyerEmail}</strong>
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  Delivery Details: <strong>{completedOrder.submittedAddress}</strong>
                </p>
                <p className="mt-3 rounded-lg border border-emerald-200 bg-white p-3 text-xs font-medium text-slate-700">
                  {siteConfig.PRODUCT.fulfillmentNote}
                </p>
                <p className="mt-2 text-xs text-slate-600">
                  {completedOrder.mode === 'live_redirect'
                    ? 'Complete your payment in the newly opened PayFast tab. Ali Maseko will contact you shortly after payment to arrange delivery/shipping.'
                    : 'This simulated paperback order has been recorded in the Analytics & Google Drive log so you can verify the payload before inserting your live PayFast link in src/config/siteConfig.ts.'}
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.POST_PAYMENT_CONFIRMATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackClick('Post-Payment Confirmation Link', 'checkout', {
                        orderRef: completedOrder.orderRef,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800"
                  >
                    <PackageCheck className="h-4 w-4 text-amber-400" />
                    <span>View Order &amp; Delivery Confirmation</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={siteConfig.FREE_FLIPBOOK_DOWNLOAD_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackClick('Post-Order Free Flipbook Link', 'checkout', {
                        orderRef: completedOrder.orderRef,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <BookOpen className="h-4 w-4 text-amber-600" />
                    <span>Open Free Digital Flipbook</span>
                  </a>

                  {completedOrder.gatewayUrl && (
                    <a
                      href={completedOrder.gatewayUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      <span>Re-open PayFast</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setCompletedOrder(null)}
                    className="rounded-xl px-4 py-3 text-xs font-semibold text-slate-600 underline hover:text-slate-900"
                  >
                    Place another order
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCheckoutSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-name"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Full Name *
                    </label>
                    <input
                      id="buyer-name"
                      type="text"
                      required
                      placeholder="e.g. Thabo Mokoena"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-email"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Email for Order Confirmation *
                    </label>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      placeholder="you@business.co.za"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="buyer-whatsapp"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      WhatsApp / Phone (For Delivery) *
                    </label>
                    <input
                      id="buyer-whatsapp"
                      type="tel"
                      required
                      placeholder="e.g. 082 555 0199"
                      value={buyerWhatsapp}
                      onChange={(e) => setBuyerWhatsapp(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="business-type"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                    >
                      Your Business Type
                    </label>
                    <select
                      id="business-type"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                    >
                      <option>Solo Operator / Freelancer</option>
                      <option>Subcontractor / Construction</option>
                      <option>Township Entrepreneur</option>
                      <option>Informal / Side-Hustle Business</option>
                      <option>Small Service Business</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="delivery-address"
                    className="block text-xs font-bold uppercase tracking-wide text-slate-700"
                  >
                    Delivery Address / Suburb &amp; City *
                  </label>
                  <input
                    id="delivery-address"
                    type="text"
                    required
                    placeholder="e.g. 14 Main Rd, Soweto / Johannesburg (for courier or Paxi)"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-950 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
                  />
                </div>

                <div className="rounded-xl bg-stone-100 p-4 text-xs text-slate-600">
                  <div className="flex items-center justify-between font-bold text-slate-900">
                    <span>Total Due Today ({siteConfig.PRODUCT.format})</span>
                    <span className="text-base">
                      {siteConfig.PRODUCT.currencySymbol}
                      {siteConfig.PRODUCT.price}.00 {siteConfig.PRODUCT.currency}
                    </span>
                  </div>
                  <p className="mt-1.5 font-medium text-slate-700">
                    {siteConfig.PRODUCT.fulfillmentNote}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {liveGateway
                      ? `Clicking below opens ${siteConfig.PAYMENT_GATEWAY_PROVIDER.toUpperCase()} checkout and logs your paperback order to Google Drive.`
                      : 'Placeholder PayFast link active: submitting simulates checkout & logs a live paperback sale event to your Analytics / Google Drive preview.'}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-4 text-base font-extrabold text-slate-950 shadow-md transition hover:bg-amber-400 disabled:opacity-60"
                >
                  <CreditCard className="h-5 w-5" />
                  <span>
                    {isProcessing
                      ? 'Preparing PayFast Checkout...'
                      : liveGateway
                        ? `Order Paperback via PayFast (${siteConfig.PRODUCT.currencySymbol}${siteConfig.PRODUCT.price})`
                        : `Order Paperback (${siteConfig.PRODUCT.currencySymbol}${siteConfig.PRODUCT.price} · Test Mode)`}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
