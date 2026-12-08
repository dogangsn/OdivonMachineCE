import { trackConversion } from './track';

describe('trackConversion', () => {
  const w = window as unknown as { fbq?: unknown; gtag?: unknown };

  afterEach(() => {
    delete w.fbq;
    delete w.gtag;
  });

  it('does nothing when no tracker is loaded', () => {
    expect(() => trackConversion('CompleteRegistration', 'sign_up')).not.toThrow();
  });

  it('sends the event to Meta Pixel and GA4', () => {
    const calls: unknown[][] = [];
    w.fbq = (...args: unknown[]) => calls.push(['fbq', ...args]);
    w.gtag = (...args: unknown[]) => calls.push(['gtag', ...args]);
    trackConversion('Subscribe', 'purchase', { plan: 'pro' });
    expect(calls).toEqual([
      ['fbq', 'track', 'Subscribe', { plan: 'pro' }],
      ['gtag', 'event', 'purchase', { plan: 'pro' }],
    ]);
  });
});
