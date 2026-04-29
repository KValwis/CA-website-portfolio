import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CA Firm | Tax & Compliance for E-commerce and Distribution Businesses",
  description: "Professional GST filing, income tax, audit, and business advisory services for e-commerce, distribution, and manufacturing businesses across India.",
  openGraph: {
    title: "CA Firm | Tax & Compliance for E-commerce and Distribution Businesses",
    description: "Professional GST filing, income tax, audit, and business advisory services for e-commerce, distribution, and manufacturing businesses across India.",
    url: "https://ca-website-portfolio.vercel.app",
    images: ["/business-person-calculating-gst-tax-600nw-2750859497.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
