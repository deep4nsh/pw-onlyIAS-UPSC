import { Smartphone } from 'lucide-react';

export const PW_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=xyz.penpencil.physicswala';
export const PW_APP_STORE_URL =
  'https://apps.apple.com/in/app/pw-indias-learning-platform/id1641443555';

export type MobilePlatform = 'android' | 'ios' | 'desktop';

export function detectMobilePlatform(): MobilePlatform {
  if (typeof navigator === 'undefined') return 'desktop';
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'desktop';
}

export function getPwAppUrl(platform: MobilePlatform = detectMobilePlatform()): string {
  return platform === 'ios' ? PW_APP_STORE_URL : PW_PLAY_STORE_URL;
}

export function DownloadPwAppButton({
  className = '',
  label = 'Download PW App',
}: {
  className?: string;
  label?: string;
}) {
  const href = getPwAppUrl();

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FBDE47] px-4 py-2 text-sm font-bold text-[#1B2124] shadow-[0_6px_20px_rgba(251,222,71,0.2)] transition-transform hover:scale-[1.02] active:scale-[0.99] ${className}`}
    >
      <Smartphone className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
