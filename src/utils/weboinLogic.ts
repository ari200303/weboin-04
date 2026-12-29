export interface InquiryInput {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function validateInquiryForm(input: InquiryInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!isValidEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.trim() && !isValidPhone(input.phone)) {
    errors.phone = 'Please enter a valid 10–15 digit phone number.';
  }
  if (!input.service.trim()) {
    errors.service = 'Please select a service.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateNewsletterEmail(email: string): { valid: boolean; error?: string } {
  if (!email.trim()) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  if (!isValidEmail(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function cycleServiceIndex(currentIndex: number, total: number, delta: number): number {
  if (total <= 0) {
    return 0;
  }
  return ((currentIndex + delta) % total + total) % total;
}

export function getDialWindow<T>(items: T[], activeIndex: number, radius = 2): Array<{
  item: T;
  index: number;
  offset: number;
}> {
  const total = items.length;
  if (total === 0) {
    return [];
  }
  const result: Array<{ item: T; index: number; offset: number }> = [];
  for (let offset = -radius; offset <= radius; offset++) {
    const idx = cycleServiceIndex(activeIndex, total, offset);
    result.push({ item: items[idx], index: idx, offset });
  }
  return result;
}

export function parseStatValue(raw: string): { target: number; suffix: string } {
  const match = raw.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { target: 0, suffix: raw };
  }
  return {
    target: Number(match[1]),
    suffix: match[2] ?? '',
  };
}

export function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

export function formatCountValue(value: number, suffix: string): string {
  const rounded = Math.round(value);
  return `${rounded}${suffix}`;
}

