"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useTransition } from "react";

const localeNames = {
  en: "English",
  sw: "Kiswahili",
  fr: "Français",
  ar: "العربية",
  pt: "Português",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    const nextLocale = e.target.value;
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <div className="lang-switcher" title="Switch language">
      <span className="lang-globe">🌐</span>
      <select
        value={locale}
        onChange={handleChange}
        disabled={isPending}
        aria-label="Select language"
        className="lang-select"
      >
        {Object.entries(localeNames).map(([code, name]) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </select>
    </div>
  );
}
