"use client";

import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("navbar");
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  function switchLocale(nextLocale: (typeof routing.locales)[number]) {
    if (nextLocale === locale) {
      return;
    }

    const query = Object.fromEntries(searchParams.entries());

    router.replace(
      {
        pathname,
        query,
      },
      { locale: nextLocale },
    );
  }

  return (
    <div
      role="group"
      aria-label={t("language")}
      className="flex items-center gap-1 bg-background-secondary/15 rounded-full p-1"
    >
      {routing.locales.map((item) => {
        const active = item === locale;

        return (
          <button
            key={item}
            type="button"
            aria-pressed={active}
            aria-label={item === "en" ? t("english") : t("dutch")}
            className={cx(
              "rounded-full px-2 py-1 text-caption font-medium tracking-label uppercase cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              active
                ? "bg-background-secondary text-espresso"
                : "text-background hover:text-background-secondary",
            )}
            onClick={() => switchLocale(item)}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
