import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { Cairo, Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "../globals.css";
import AppShellSkeleton from "@/components/layouts/AppShellSkeleton";
import { routing } from "@/i18n/routing";

const headingFont = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-heading-family",
  display: "swap",
});

const bodyFont = Source_Sans_3({
  subsets: ["latin", "latin-ext"],
  variable: "--font-body-family",
  display: "swap",
});

const arabicFont = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic-family",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Massada Restaurant",
  description: "Massada Restaurant",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${headingFont.variable} ${bodyFont.variable} ${arabicFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<AppShellSkeleton />}>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  );
}
