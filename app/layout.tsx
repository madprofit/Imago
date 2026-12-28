import type { Metadata } from "next";
import { Source_Serif_4 } from "next/font/google";
import "./globals.css";

// Stand-in for the logo typeface: hero wordmark and section headings (R2, R12).
const logoFont = Source_Serif_4({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-logo",
  display: "swap"
});

const title = "IMAGO Marketing | Marketing & Public Relations Firm";
const description =
  "IMAGO Marketing provides marketing and public relations direction and support: strategy, branding, websites, SEO, paid media, content, social, email, PR and analytics.";

export const metadata: Metadata = {
  metadataBase: new URL("https://imagomarketing.com"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "IMAGO Marketing",
    type: "website"
  },
  twitter: {
    card: "summary",
    title,
    description
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={logoFont.variable}>
      <body>{children}</body>
    </html>
  );
}
