import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import localFont from "next/font/local";

import classNames from "classnames";
import { Quicksand } from "next/font/google";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "../../../i18n/routing";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-quicksand",
});
const myFont = localFont({
  src: "../../../../public/fonts/porshaRichela.ttf",
  variable: "--font-porsha",
});

export const metadata: Metadata = {
  title: "JMauricio | Portfolio",
};

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={classNames(quicksand.variable, myFont.variable)}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
