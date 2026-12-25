/**
 * Privacy-Conscious Recruiter & Engagement Analytics Engine
 *
 * If no VITE_ANALYTICS_ID or Vercel Analytics is active, all calls act
 * as zero-overhead, zero-network silent functions with zero console noise.
 */

export type AnalyticsEventName =
  | 'resume_click'
  | 'resume_download'
  | 'resume_open_tab'
  | 'github_click'
  | 'linkedin_click'
  | 'leetcode_click'
  | 'recruiter_scan_open'
  | 'project_open'
  | 'project_github_click'
  | 'project_demo_click'
  | 'contact_submit'
  | 'email_copy'
  | 'sound_toggle';

export interface AnalyticsEventProps {
  location?: string;
  projectId?: string;
  projectTitle?: string;
  source?: string;
  [key: string]: unknown;
}

export const trackEvent = (eventName: AnalyticsEventName, properties?: AnalyticsEventProps): void => {
  if (typeof window === 'undefined') return;

  const analyticsId = import.meta.env.VITE_ANALYTICS_ID;

  // 1. If custom analytics ID or Google Analytics is configured:
  if (analyticsId) {
    try {
      const win = window as unknown as { gtag?: (...args: unknown[]) => void; va?: (...args: unknown[]) => void };
      if (typeof win.gtag === 'function') {
        win.gtag('event', eventName, properties);
      }
      if (typeof win.va === 'function') {
        win.va('event', { name: eventName, data: properties });
      }
    } catch {
      // Ignore tracking errors to prevent UX interruption
    }
  }

  // 2. In local development mode: Optional lightweight debug log
  if (import.meta.env.DEV && import.meta.env.VITE_DEBUG_ANALYTICS === 'true') {
    console.debug(`[Analytics] ${eventName}:`, properties);
  }
};
