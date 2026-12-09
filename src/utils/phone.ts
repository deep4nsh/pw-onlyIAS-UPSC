export function sanitizeIndianPhone(raw: string): string {
  // Remove leading "+91" explicitly if present (even before full 10 digits are typed/pasted)
  const withoutPlus91 = raw.trim().startsWith('+91') ? raw.trim().slice(3) : raw;
  // Keep digits only
  let digits = withoutPlus91.replace(/\D/g, '');
  // Strip any leading zeros
  digits = digits.replace(/^0+/, '');
  // If browser autofill/paste included "91" country code (e.g. 919876543210), strip it
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2).replace(/^0+/, '');
  }
  return digits.slice(0, 10);
}
