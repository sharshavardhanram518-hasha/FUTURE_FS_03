import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "Adidas Neo Motion | AI-Powered Website Redesign",
  description:
    "A modern AI-powered concept redesign of the Adidas sportswear website built using Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* NAVBAR */}
        <nav className="flex items-center justify-between px-10 py-4 border-b bg-white sticky top-0 z-50">
  <div className="text-xl font-bold tracking-wide">
    adidas<span className="text-green-500">Neo</span>
  </div>

  <div className="flex gap-6 text-sm font-medium">
    <Link href="/" className="hover:text-green-500 transition">
      Home
    </Link>
    <Link href="/products" className="hover:text-green-500 transition">
      Products
    </Link>
    <Link href="/collection" className="hover:text-green-500 transition">
      My Collection
    </Link>
    <Link href="/orders" className="hover:text-green-500 transition">
      Orders
    </Link>
  </div>
</nav>


        {/* PAGE CONTENT */}
        <main>{children}</main>
      </body>
    </html>
  );
}
