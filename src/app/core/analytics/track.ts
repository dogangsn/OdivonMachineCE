type Fbq = (command: 'track', event: string, params?: Record<string, unknown>) => void;
type Gtag = (command: 'event', event: string, params?: Record<string, unknown>) => void;

interface TrackingWindow {
  fbq?: Fbq;
  gtag?: Gtag;
}

/** Sends a conversion to Meta Pixel and GA4 when they are loaded. Never throws. */
export function trackConversion(
  meta: 'CompleteRegistration' | 'Subscribe',
  ga4: 'sign_up' | 'purchase',
  params: Record<string, unknown> = {},
): void {
  const w = window as unknown as TrackingWindow;
  try {
    w.fbq?.('track', meta, params);
    w.gtag?.('event', ga4, params);
  } catch {
    // Analytics must never break the user flow.
  }
}
