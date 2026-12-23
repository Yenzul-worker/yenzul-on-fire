"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/app/[lang]/dictionaries";

type Props = {
  current: Locale;
  label: string;
};

export function LanguageSwitcher({ current, label }: Props) {
  const pathname = usePathname();
  const target: Locale = current === "es" ? "en" : "es";

  // /es/story -> /en/story: only the first segment changes (ADR 0004)
  const href = pathname.replace(/^\/(es|en)(?=\/|$)/, `/${target}`);

  function rememberChoice() {
    document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <Link
      href={href}
      hrefLang={target}
      aria-label={label}
      onClick={rememberChoice}
      className="rounded-full border border-wine px-3 py-1 text-wine transition-colors hover:bg-wine hover:text-wool"
    >
      {target.toUpperCase()}
    </Link>
  );
}