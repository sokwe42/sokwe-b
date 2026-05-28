import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'sw', 'fr', 'ar', 'pt'],
  defaultLocale: 'en'
});

export type Locale = (typeof routing.locales)[number];
