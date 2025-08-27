import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
import { SessionProvider } from "@/app/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TONIFY",
  description: "Make your Wallet Cry.",
  icons: {
    icon: "/favicon.ico", // ✅ works from /app OR /public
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
        <Navbar/>
          <SessionProvider>
        <main className="min-w-[300px]  max-w-7xl mx-auto px-4 md:px-16 mt-2">

        {children}
        </main>
        <Footer/>
          </SessionProvider>

      </body>
    </html>
  );
}
