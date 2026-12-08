import type { Locale } from '@/shared/i18n/messages';

let current: Locale = 'es';

export function readLocale(): Locale {
  return current;
}

export function writeLocale(locale: Locale) {
  current = locale;
}
