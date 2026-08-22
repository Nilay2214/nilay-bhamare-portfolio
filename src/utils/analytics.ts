/**
 * Optional Privacy-Conscious Analytics Wrapper
 * If no VITE_ANALYTICS_ID is configured in environment variables,
 * all functions act as silent no-ops with zero console warnings or third-party requests.
 */

export const trackEvent = (_eventName: string, _properties?: Record<string, unknown>) => {
  const analyticsId = import.meta.env.VITE_ANALYTICS_ID;
  if (!analyticsId) {
    return; // Silent no-op
  }
  try {
    // If user configures Google Analytics (gtag) or similar:
    const win = window as unknown as { gtag?: (...args: unknown[]) => void };
    if (typeof win.gtag === 'function') {
      win.gtag('event', _eventName, _properties);
    }
  } catch {
    // Ignore any tracking errors
  }
};
