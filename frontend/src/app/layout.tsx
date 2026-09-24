import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 - Airbnb Clone",
  description:
    "Book this romantic 1BHK serviced apartment in Candolim, Goa featuring a private jacuzzi, pool access, and luxury amenities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className={`${inter.className} min-h-screen bg-white text-[#222222] font-sans selection:bg-[#FF385C]/20 selection:text-[#FF385C]`}>
        {children}
      </body>
    </html>
  );
}
