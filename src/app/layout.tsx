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
  title: "CSI - Comrade Support Initiative",
  description: "Building solidarity through mutual aid and community support. Together we create networks of care that strengthen our collective resilience.",
  keywords: ["mutual aid", "community support", "solidarity", "collective care", "social justice"],
  authors: [{ name: "Comrade Support Initiative" }],
  openGraph: {
    title: "CSI - Comrade Support Initiative",
    description: "Building solidarity through mutual aid and community support",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
