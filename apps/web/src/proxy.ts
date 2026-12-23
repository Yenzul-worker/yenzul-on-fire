import { NextResponse, type NextRequest } from "next/server";
import { hasLocale, type Locale } from "@/app/[lang]/dictionaries";

const DEFAULT_LOCALE: Locale = "es";

function pickLocale(request: NextRequest): Locale {
    // 1. The visitor's own choice, saved by the language switcher
    const saved = request.cookies.get("NEXT_LOCALE")?.value;
    if (saved && hasLocale(saved)) return saved;

    // 2. The browser's languages, e.g. "en-US,en;q=0.9,es;q=0.8"
    const header = request.headers.get("accept-language") ?? "";
    const preferred = header
        .split(",")
        .map((part) => {
            const [tag, quality] = part.trim().split(";q=");
            return { lang: tag.slice(0, 2).toLowerCase(), q: quality ? Number(quality) : 1 };
        })
        .sort((a, b) => b.q - a.q);

    for (const { lang } of preferred) {
        if (hasLocale(lang)) return lang;
    }

    // 3. Spanish by default (ADR 0003)
    return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const firstSegment = pathname.split("/")[1];

    // Already has a language: let it through
    if (hasLocale(firstSegment)) return;

    // No language: redirect, e.g. / -> /es, /story -> /es/story
    const url = request.nextUrl.clone();
    url.pathname = `/${pickLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
}

export const config = {
    // Skip Next.js internals and files with an extension (icon.svg, /brand/*.svg)
    matcher: ["/((?!_next|.*\\..*).*)"],
};