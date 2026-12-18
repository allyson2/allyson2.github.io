import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as never)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}


// import "../globals.css";
// import {NextIntlClientProvider} from "next-intl";
// import {getMessages} from "next-intl/server";
// import { setRequestLocale } from "next-intl/server";
// import { notFound } from "next/navigation";
// import {routing} from "@/i18n/routing";
// import type {ReactNode} from "react";

// const locales = ["pt", "es", "en", "qu"];

// export function generateStaticParams() {
//   return locales.map((locale) => ({ locale }));
// }

// export default async function LocaleLayout({
//   children,
//   params,
// }: {
//   children: React.ReactNode;
//   params: Promise<{ locale: string }>;
// }) {
//   const { locale } = await params;

//   if (!locales.includes(locale)) {
//     notFound();
//   }

//   setRequestLocale(locale);

//   return (
//     <html lang={locale}>
//       <body>{children}</body>
//     </html>
//   );
// }