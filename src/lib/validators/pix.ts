export type PIXKeyType = 'cpf' | 'cnpj' | 'phone' | 'email' | 'random';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Brazilian phone: +55 + DDD (2 digits) + number (8-9 digits)
const PHONE_LOOSE_RE = /^\+[0-9\s-]{9,16}$/;

// CNPJ: 14 characters after removing . / - and spaces. Classic CNPJs are all
// digits; the alphanumeric CNPJ has 12 alphanumeric characters + 2 check digits
// (e.g. 12ABC34501DE35).
const CNPJ_RE = /^[A-Z0-9]{12}\d{2}$/;

function stripKeyPunctuation(key: string): string {
  return key.replace(/[.\-/\s]/g, '');
}

export function detectPIXKeyType(key: string): PIXKeyType | null {
  const trimmed = key.trim();
  if (!trimmed) return null;

  // UUID / Random key (highest specificity — check first)
  if (UUID_RE.test(trimmed)) return 'random';

  // E-mail
  if (trimmed.includes('@') && EMAIL_RE.test(trimmed)) return 'email';

  // Phone keys are always international format: +55…
  if (trimmed.startsWith('+') && PHONE_LOOSE_RE.test(trimmed)) return 'phone';

  // CPF / CNPJ
  const compact = stripKeyPunctuation(trimmed).toUpperCase();
  if (/^\d{11}$/.test(compact)) return 'cpf';
  if (CNPJ_RE.test(compact)) return 'cnpj';

  return null;
}

/**
 * Normalises a PIX key to the form it is registered under in the DICT:
 *   CPF   → 11 digits             CNPJ  → 14 characters (uppercase, no punctuation)
 *   phone → "+55" + area code + number (no spaces/hyphens)
 *   email → trimmed, as entered   random → lowercase UUID with hyphens
 */
export function normalizePIXKey(key: string): string {
  const trimmed = key.trim();
  switch (detectPIXKeyType(trimmed)) {
    case 'cpf':
    case 'cnpj':
      return stripKeyPunctuation(trimmed).toUpperCase();
    case 'phone':
      return '+' + trimmed.replace(/\D/g, '');
    case 'random':
      return trimmed.toLowerCase();
    default:
      return trimmed;
  }
}

/** CPF check digits (mod 11). Rejects all-same-digit numbers like 11111111111. */
export function isValidCPF(cpf: string): boolean {
  if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false;
  const d = cpf.split('').map(Number);
  for (const len of [9, 10]) {
    let sum = 0;
    for (let i = 0; i < len; i++) sum += d[i] * (len + 1 - i);
    const check = (sum * 10) % 11 % 10;
    if (check !== d[len]) return false;
  }
  return true;
}

/**
 * Classic numeric CNPJ check digits (mod 11, weights 5..2,9..2 and 6..2,9..2).
 * Alphanumeric CNPJs are format-checked only (see CNPJ_RE).
 */
export function isValidNumericCNPJ(cnpj: string): boolean {
  if (!/^\d{14}$/.test(cnpj) || /^(\d)\1{13}$/.test(cnpj)) return false;
  const d = cnpj.split('').map(Number);
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const calc = (weights: number[]) => {
    const sum = weights.reduce((acc, w, i) => acc + w * d[i], 0);
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return calc(w1) === d[12] && calc(w2) === d[13];
}

export function validatePIXKey(key: string): {
  valid: boolean;
  type: PIXKeyType | null;
  error?: string;
} {
  const trimmed = key.trim();
  if (!trimmed) return { valid: false, type: null, error: 'PIX key is required' };

  const type = detectPIXKeyType(trimmed);

  if (type === null) {
    return {
      valid: false,
      type: null,
      error: 'Unrecognized PIX key format (CPF, CNPJ, +55 phone, email or UUID)',
    };
  }

  switch (type) {
    case 'cpf': {
      if (!isValidCPF(stripKeyPunctuation(trimmed))) {
        return { valid: false, type, error: 'Invalid CPF (check digits do not match)' };
      }
      return { valid: true, type };
    }

    case 'cnpj': {
      const compact = stripKeyPunctuation(trimmed).toUpperCase();
      if (!CNPJ_RE.test(compact)) {
        return { valid: false, type, error: 'CNPJ must have 14 characters' };
      }
      // Numeric CNPJ: verify check digits. Alphanumeric CNPJ: format only.
      if (/^\d{14}$/.test(compact) && !isValidNumericCNPJ(compact)) {
        return { valid: false, type, error: 'Invalid CNPJ (check digits do not match)' };
      }
      return { valid: true, type };
    }

    case 'phone': {
      const normalized = trimmed.replace(/[\s-]/g, '');
      if (!normalized.startsWith('+55')) {
        return {
          valid: false,
          type,
          error: 'Brazilian phone number must start with +55',
        };
      }
      const digits = normalized.replace(/\D/g, '');
      if (digits.length < 12 || digits.length > 13) {
        return { valid: false, type, error: 'Invalid Brazilian phone number length' };
      }
      return { valid: true, type };
    }

    case 'email': {
      if (!EMAIL_RE.test(trimmed)) {
        return { valid: false, type, error: 'Invalid email address' };
      }
      return { valid: true, type };
    }

    case 'random': {
      if (!UUID_RE.test(trimmed)) {
        return { valid: false, type, error: 'Random key must be a valid UUID' };
      }
      return { valid: true, type };
    }
  }
}
