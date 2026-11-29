import { useCallback, useEffect, useRef, useState } from 'react';

export type AppAvailability = 'checking' | 'available' | 'unavailable';

const STATUS_TIMEOUT_MS = 12000;
const RETRY_DELAY_MS = 1500;

async function clearServiceWorkerCaches(unregisterWorkers: boolean) {
  try {
    if (typeof window !== 'undefined' && 'caches' in window) {
      const cacheKeys = await window.caches.keys();
      await Promise.all(cacheKeys.map((key) => window.caches.delete(key)));
    }
  } catch {
    // Ignore cache cleanup errors
  }

  if (unregisterWorkers) {
    try {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((reg) => reg.unregister()));
      }
    } catch {
      // Ignore service worker unregister errors
    }
  }
}

interface ProbeResult {
  outcome: 'enabled' | 'disabled' | 'unpublished' | 'transient';
  message?: string;
}

async function probeServerStatus(): Promise<ProbeResult> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), STATUS_TIMEOUT_MS);

  try {
    const res = await fetch('./api/status', {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache',
      },
      signal: controller.signal,
    });

    const contentType = res.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');
    const data = isJson ? await res.json().catch(() => null) : null;

    if (res.ok && data?.enabled === true) {
      return { outcome: 'enabled' };
    }

    if (data?.enabled === false && (data?.killSwitch === true || res.status === 503)) {
      return {
        outcome: 'disabled',
        message:
          (typeof data?.message === 'string' && data.message) ||
          'Antecessor is currently unavailable.',
      };
    }

    if (res.status === 404 || res.status === 410) {
      const isGitHubPages =
        typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
      return {
        outcome: 'unpublished',
        message: isGitHubPages
          ? 'GitHub Pages only hosts static files and cannot run Antecessor’s Node server or AI chat. Deploy this GitHub repository to a Node host (like Render, Railway, or Google AI Studio) with your GEMINI_API_KEY to use the live app.'
          : 'Antecessor is currently unavailable or has been unpublished.',
      };
    }

    // Non-JSON HTML responses (such as platform wake-up/loading or sign-in pages)
    // or generic gateway 502/503/504 errors are treated as transient so we retry once.
    return {
      outcome: 'transient',
      message:
        'Unable to verify Antecessor right now. The server may still be waking up or requires sign-in in your browser.',
    };
  } catch {
    return {
      outcome: 'transient',
      message:
        'Unable to reach Antecessor. This service may be unpublished or you may be offline.',
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function useAppAvailability(onUnavailable?: () => void) {
  const [availability, setAvailability] = useState<AppAvailability>('checking');
  const [unavailableMessage, setUnavailableMessage] = useState<string>(
    'Antecessor is currently unavailable.'
  );
  const [isRechecking, setIsRechecking] = useState(false);

  const availabilityRef = useRef<AppAvailability>('checking');
  availabilityRef.current = availability;

  const onUnavailableRef = useRef(onUnavailable);
  onUnavailableRef.current = onUnavailable;

  const lockApp = useCallback((message: string, unregisterWorkers: boolean) => {
    setUnavailableMessage(message);
    setAvailability('unavailable');
    onUnavailableRef.current?.();
    void clearServiceWorkerCaches(unregisterWorkers);
  }, []);

  const verifyAvailability = useCallback(
    async (options?: { background?: boolean }) => {
      const isBackground = options?.background === true;
      if (!isBackground) {
        setIsRechecking(true);
      }

      try {
        let result = await probeServerStatus();

        // Retry once on transient errors (cold-start wake-up pages, brief signal drops)
        if (result.outcome !== 'enabled' && result.outcome !== 'disabled') {
          await new Promise((resolve) => window.setTimeout(resolve, RETRY_DELAY_MS));
          result = await probeServerStatus();
        }

        if (result.outcome === 'enabled') {
          setAvailability('available');
          return;
        }

        if (result.outcome === 'disabled' || result.outcome === 'unpublished') {
          lockApp(
            result.message || 'Antecessor is currently unavailable or has been unpublished.',
            true
          );
          return;
        }

        // Transient failure:
        // - If the user is already in an active session and just switched apps/tabs,
        //   avoid wiping their chat on a brief network blip.
        // - If launching fresh or already on the lock screen, fail closed safely
        //   without unregistering the service worker (so Check Again / online recovery works).
        if (!isBackground || availabilityRef.current !== 'available') {
          lockApp(
            result.message ||
              'Unable to reach Antecessor. This service may be unpublished or you may be offline.',
            false
          );
        }
      } finally {
        if (!isBackground) {
          setIsRechecking(false);
        }
      }
    },
    [lockApp]
  );

  useEffect(() => {
    void verifyAvailability({ background: false });

    const handleFocus = () => {
      void verifyAvailability({
        background: availabilityRef.current === 'available',
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void verifyAvailability({
          background: availabilityRef.current === 'available',
        });
      }
    };

    const handleOnline = () => {
      void verifyAvailability({
        background: availabilityRef.current === 'available',
      });
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('online', handleOnline);
    };
  }, [verifyAvailability]);

  const markDisabled = useCallback(
    (message?: string) => {
      lockApp(message || 'Antecessor is currently unavailable.', true);
    },
    [lockApp]
  );

  return {
    availability,
    unavailableMessage,
    isRechecking,
    recheck: () => verifyAvailability({ background: false }),
    markDisabled,
  };
}
