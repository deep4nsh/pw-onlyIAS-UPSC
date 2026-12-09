import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, X } from 'lucide-react';
import { trackLead } from '../lib/metaPixel';
import { sanitizeIndianPhone } from '../utils/phone';
import type { UpscMedium } from '../types/upsc';

const POPUP_DISMISSED_KEY = 'pw_onlyias_lead_popup_dismissed';
const POPUP_DELAY_MS = 20_000;

export function StudentLeadPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [medium, setMedium] = useState<UpscMedium>('Hinglish');
  const [targetYear, setTargetYear] = useState<'2028' | '2029'>('2028');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(POPUP_DISMISSED_KEY) === '1') {
        return;
      }
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  const handlePhoneChange = (value: string) => {
    const cleaned = sanitizeIndianPhone(value);
    setPhone(cleaned);
    if (phoneError && cleaned.length === 10) {
      setPhoneError('');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (phone.length !== 10) {
      setPhoneError('Enter a valid 10-digit mobile number (without 0 or +91).');
      return;
    }

    trackLead({
      content_name: `UPSC ${medium} 20s Popup Lead`,
      branch: medium,
      targetYear,
    });

    try {
      sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }

    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-popup-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-2xl border border-[#5A4BDA]/45 bg-[#111318] p-5 text-white shadow-[0_24px_64px_rgba(0,0,0,0.85)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-800 bg-black/70 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#5A4BDA]/20 text-[#D2CCFF]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold text-white">
              Request Received
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Thanks <span className="font-medium text-white">{name}</span>! A PW OnlyIAS
              academic counselor will contact you on{' '}
              <span className="font-mono-tech text-white">{phone}</span>.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 min-h-[44px] w-full rounded-full bg-[#5A4BDA] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4938C8]"
            >
              Continue Learning
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="pr-8">
              <h2
                id="student-popup-title"
                className="font-display text-xl font-bold text-white sm:text-2xl"
              >
                Get Your Free UPSC Roadmap
              </h2>
              <p className="mt-1 text-xs text-zinc-400">
                1-on-1 Sankalp, Prahar &amp; Titan batch guidance + GS study plan.
              </p>
            </div>

            <div>
              <label
                htmlFor="popup-name"
                className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
              >
                Full Name
              </label>
              <input
                id="popup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Mishra"
                className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-black px-3.5 py-2.5 text-base text-white placeholder-zinc-600 focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="popup-phone"
                className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
              >
                Mobile / WhatsApp (10 Digits)
              </label>
              <input
                id="popup-phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                pattern="[1-9][0-9]{9}"
                required
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="9876543210"
                className="min-h-[44px] w-full rounded-xl border border-zinc-800 bg-black px-3.5 py-2.5 font-mono-tech text-base text-white placeholder-zinc-600 focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
              />
              <div className="mt-1 flex items-center justify-between text-[11px]">
                <span className={phoneError ? 'text-red-400' : 'text-zinc-500'}>
                  {phoneError || '10 digits only (no 0 or +91)'}
                </span>
                <span className="font-mono-tech text-zinc-500">{phone.length}/10</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="popup-medium"
                  className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
                >
                  Medium
                </label>
                <div className="relative">
                  <select
                    id="popup-medium"
                    value={medium}
                    onChange={(e) => setMedium(e.target.value as UpscMedium)}
                    className="min-h-[44px] w-full appearance-none rounded-xl border border-zinc-800 bg-black py-2.5 pr-9 pl-3.5 text-base text-white focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
                  >
                    <option value="Hinglish">Hinglish</option>
                    <option value="English">English (Titan)</option>
                    <option value="Hindi">Hindi Medium</option>
                    <option value="Optional + GS">Optional + GS</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="popup-year"
                  className="mb-1 block font-mono-tech text-[11px] text-zinc-400 uppercase"
                >
                  Target Year
                </label>
                <div className="relative">
                  <select
                    id="popup-year"
                    value={targetYear}
                    onChange={(e) => setTargetYear(e.target.value as '2028' | '2029')}
                    className="min-h-[44px] w-full appearance-none rounded-xl border border-zinc-800 bg-black py-2.5 pr-9 pl-3.5 text-base text-white focus:border-[#5A4BDA] focus:outline-none sm:text-sm"
                  >
                    <option value="2028">UPSC 2028</option>
                    <option value="2029">UPSC 2029</option>
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="min-h-[46px] w-full rounded-full bg-[#5A4BDA] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(90,75,218,0.35)] transition-colors hover:bg-[#4938C8]"
            >
              Get Free UPSC {targetYear} Roadmap →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
