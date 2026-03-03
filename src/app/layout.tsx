import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import MessengerWidget from "@/components/messenger-widget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://kzexport.kz";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "KZExport — Импорт авто из США в Казахстан",
    template: "%s | KZExport",
  },
  description:
    "Платформа импорта автомобилей из США в Казахстан. Каталог авто с аукционов Copart и IAAI, калькулятор растаможки, отслеживание заказов.",
  keywords: [
    "импорт авто из США",
    "авто из Америки в Казахстан",
    "Copart",
    "IAAI",
    "растаможка авто",
    "калькулятор растаможки",
    "авто из США Алматы",
    "купить авто из Америки",
    "доставка авто из США",
  ],
  openGraph: {
    title: "KZExport — Импорт авто из США в Казахстан",
    description:
      "Каталог авто с аукционов, калькулятор «под ключ», отслеживание доставки.",
    type: "website",
    locale: "ru_KZ",
    siteName: "KZExport",
    url: BASE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "KZExport — Импорт авто из США в Казахстан",
    description:
      "Каталог авто с аукционов, калькулятор «под ключ», отслеживание доставки.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark">
      <body
        className={`${inter.variable} font-sans antialiased bg-slate-950 text-slate-100 min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MessengerWidget />
      </body>
    </html>
  );
}
