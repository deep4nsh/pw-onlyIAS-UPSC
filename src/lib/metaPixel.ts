export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
}

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

const UTM_STORAGE_KEY = 'pw_gate_utm_attribution';
const PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID as string | undefined;

let pixelInitialized = false;

export function captureUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const keys: (keyof UtmParams)[] = [
    'utm_source',
    'utm_medium',
    'utm_campaign',
    'utm_content',
    'utm_term',
    'fbclid',
  ];

  const found: UtmParams = {};
  let hasAny = false;
  for (const key of keys) {
    const val = params.get(key);
    if (val) {
      found[key] = val;
      hasAny = true;
    }
  }

  if (hasAny) {
    try {
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(found));
    } catch {
      // ignore storage errors
    }
    return found;
  }

  return getStoredUtmParams();
}

export function getStoredUtmParams(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

export function initMetaPixel(): void {
  captureUtmParams();
  if (typeof window === 'undefined' || pixelInitialized) return;
  if (!PIXEL_ID) return;

  /* eslint-disable */
  (function (f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq?.('init', PIXEL_ID);
  pixelInitialized = true;
}

export function trackPageView(path?: string): void {
  if (typeof window === 'undefined') return;
  if (window.fbq && PIXEL_ID) {
    window.fbq('track', 'PageView', path ? { page_path: path } : undefined);
  }
}

export function trackViewContent(payload: {
  content_name: string;
  content_category?: string;
  content_ids?: string[];
}): void {
  if (typeof window === 'undefined') return;
  if (window.fbq && PIXEL_ID) {
    window.fbq('track', 'ViewContent', {
      ...payload,
      ...getStoredUtmParams(),
    });
  }
}

export function trackLead(payload: {
  content_name: string;
  branch?: string;
  targetYear?: string;
}): void {
  if (typeof window === 'undefined') return;
  if (window.fbq && PIXEL_ID) {
    window.fbq('track', 'Lead', {
      ...payload,
      ...getStoredUtmParams(),
    });
  }
}

export function isMetaPixelConfigured(): boolean {
  return Boolean(PIXEL_ID);
}
