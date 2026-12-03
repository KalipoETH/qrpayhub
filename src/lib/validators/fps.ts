export type FPSKeyType = 'mobile' | 'email' | 'fps_id';

/**
 * Normalises a Hong Kong mobile number to the FPS QR format "+852-XXXXXXXX".
 * Accepts 91234567, +85291234567, 852 9123 4567, +852-9123-4567, …
 * Returns null if the input is not a valid 8-digit HK mobile number.
 */
export function normaliseHKMobile(input: string): string | null {
  let s = input.trim().replace(/[\s\-().]/g, '');
  if (s.startsWith('+852')) s = s.slice(4);
  else if (s.startsWith('00852')) s = s.slice(5);
  else if (/^852\d{8}$/.test(s)) s = s.slice(3);
  return /^[5-9]\d{7}$/.test(s) ? `+852-${s}` : null;
}

/**
 * Validates and classifies a Hong Kong FPS proxy identifier.
 *
 *  mobile  – 8-digit HK number starting with 5–9, optionally with +852 / 852
 *  email   – e-mail address
 *  fps_id  – 7–9 digit FPS ID assigned by the bank
 *
 * An 8-digit number starting with 5–9 is read as a mobile number (it can't be
 * told apart from an 8-digit FPS ID by its digits alone).
 */
export function validateFPSKey(key: string): {
  valid: boolean;
  type: FPSKeyType | null;
  error?: string;
} {
  const trimmed = key.trim();
  if (!trimmed) {
    return { valid: false, type: null, error: 'FPS key is required' };
  }

  if (trimmed.includes('@')) {
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) && trimmed.length <= 99 - 4) {
      return { valid: true, type: 'email' };
    }
    return { valid: false, type: 'email', error: 'Invalid email address' };
  }

  const compact = trimmed.replace(/[\s\-().]/g, '');
  const looksLikeMobile =
    compact.startsWith('+') || compact.startsWith('00852') ||
    /^852\d{8}$/.test(compact) || /^[5-9]\d{7}$/.test(compact);

  if (looksLikeMobile) {
    if (normaliseHKMobile(trimmed)) return { valid: true, type: 'mobile' };
    return {
      valid: false,
      type: 'mobile',
      error: 'HK mobile numbers have 8 digits (optionally with +852)',
    };
  }

  if (/^\d{7,9}$/.test(compact)) {
    return { valid: true, type: 'fps_id' };
  }

  return {
    valid: false,
    type: null,
    error: 'Enter a HK mobile number (+852 XXXXXXXX), email address or 7–9 digit FPS ID',
  };
}
