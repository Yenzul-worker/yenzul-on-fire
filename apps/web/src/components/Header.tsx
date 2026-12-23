import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/app/[lang]/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = {
  lang: Locale;
  dict: Dictionary;
};

export function Header({ lang, dict }: Props) {
  return (
    <header className="border-b border-wine/15">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link href={`/${lang}`} className="flex items-center gap-3">
          <Image src="/brand/symbol-wine.svg" alt="" width={28} height={40} priority />
          <span className="font-display text-2xl tracking-wide text-wine-dark">
            Yenzul On Fire
          </span>
        </Link>

        <nav aria-label={dict.nav.label}>
          <ul className="flex items-center gap-6 text-sm font-semibold">
            <li>
              <Link href={`/${lang}/story`} className="hover:text-wine">
                {dict.nav.story}
              </Link>
            </li>
            <li>
              <LanguageSwitcher current={lang} label={dict.language.switch} />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}