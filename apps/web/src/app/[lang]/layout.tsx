import { notFound } from "next/navigation";
import { hasLocale, locales } from "./dictionaries";
import { Bebas_Neue, Montserrat } from "next/font/google";
import "../globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${bebas.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}