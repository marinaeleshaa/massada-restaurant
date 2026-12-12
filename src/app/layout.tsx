import type { Metadata } from "next";
import { Cairo, Cormorant_Garamond, Source_Sans_3 } from "next/font/google";
import "./globals.css";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} ${arabicFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
