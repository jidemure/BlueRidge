'use client';

import { useEffect, useState } from 'react';

declare global {
  interface Window {
    gm_authFailure?: () => void;
    __gmpQuotaListenerInstalled?: boolean;
  }
}

const QUOTA_EVENT_NAME = 'gmp-quota-exceeded';

export function emitMapsQuotaExceeded() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(QUOTA_EVENT_NAME));
  }
}

export function isMapsQuotaError(error: unknown): boolean {
  const msg = String(error ?? '');
  return (
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('429')
  );
}

export default function MapsQuotaGuard() {
  const [quotaReached, setQuotaReached] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaReached(true);
    window.addEventListener(QUOTA_EVENT_NAME, handleQuota);

    if (!window.__gmpQuotaListenerInstalled) {
      window.__gmpQuotaListenerInstalled = true;

      const prevAuthFailure = window.gm_authFailure;
      window.gm_authFailure = () => {
        if (typeof prevAuthFailure === 'function') {
          prevAuthFailure();
        }
        window.dispatchEvent(new CustomEvent(QUOTA_EVENT_NAME));
      };

      const origError = console.error;
      console.error = (...args: unknown[]) => {
        origError.apply(console, args);
        const msg = args.map((arg) => String(arg)).join(' ');
        if (
          msg.includes('OverQuotaMapError') ||
          msg.includes('QuotaExceededError')
        ) {
          window.dispatchEvent(new CustomEvent(QUOTA_EVENT_NAME));
        }
      };
    }

    return () => {
      window.removeEventListener(QUOTA_EVENT_NAME, handleQuota);
    };
  }, []);

  if (!quotaReached) return null;

  return (
    <div
      role="status"
      className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm"
    >
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-amber-950 underline hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
    </div>
  );
}
