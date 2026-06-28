import type { Metadata, Viewport } from "next";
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
  title: "G & J.S. Mechanical Works | Precision Sewing Machine Manufacturing",
  description: "World-class manufacturers of high-performance industrial sewing machines, overlock machines, and precision spare parts under the Sellopal and Arjan brands. Precision-engineered for durability.",
  keywords: "industrial sewing machines, overlock machines, sewing machine spare parts, Sellopal, Arjan, G & J.S. Mechanical Works, precision engineering, manufacturing",
  authors: [{ name: "G & J.S. Mechanical Works" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#060709] text-[#F5F6F8]">
        {children}
      </body>
    </html>
  );
}
