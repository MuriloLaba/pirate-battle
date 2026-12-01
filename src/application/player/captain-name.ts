// The name the player sails under in the ranking (DA-02, SC-05): 2 to 20 characters of letters,
// digits, spaces and . ' -, trimmed.

export const captainNameLimits = { min: 2, max: 20 } as const;

export type CaptainNameError = 'too-short' | 'too-long' | 'bad-characters';

export type CaptainNameValidation =
  | { readonly ok: true; readonly value: string }
  | { readonly ok: false; readonly error: CaptainNameError };

const allowed = /^[\p{L}\p{N} .'-]+$/u;

export function validateCaptainName(text: string): CaptainNameValidation {
  const value = text.trim().replace(/\s+/g, ' ');
  if (value.length < captainNameLimits.min) return { ok: false, error: 'too-short' };
  if (value.length > captainNameLimits.max) return { ok: false, error: 'too-long' };
  if (!allowed.test(value)) return { ok: false, error: 'bad-characters' };
  return { ok: true, value };
}
