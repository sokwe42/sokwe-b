import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

type Messages = Record<string, Record<string, unknown>>;

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !(routing.locales as readonly string[]).includes(locale)) {
    locale = routing.defaultLocale;
  }

  const messages: Messages = (await import(`../messages/${locale}.json`)).default;
  if (locale === routing.defaultLocale) {
    return { locale, messages };
  }

  // New copy is written in English first. Until a key is translated, fall back
  // to the English text instead of showing the raw key.
  const fallback: Messages = (await import(`../messages/${routing.defaultLocale}.json`)).default;
  const merged: Messages = {};
  for (const ns of Object.keys(fallback)) {
    merged[ns] = { ...fallback[ns], ...messages[ns] };
  }

  return { locale, messages: merged };
});
