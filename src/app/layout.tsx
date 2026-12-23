import type { Metadata } from "next";
import { Public_Sans } from "next/font/google";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amarnath B — Design Leader, Product and UX Design",
  description:
    "Portfolio of Amarnath B, Product and UX Design Leader with 17+ years in digital banking, wealth management, and e-commerce. Ex-JPMorgan Chase VP and Co-Founder of Bentotss.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={publicSans.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
