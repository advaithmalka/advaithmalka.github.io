import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Advaith Malka's Portfolio",
  description: "Advaith Malka's Personal Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id="1af87f6f-ce38-4210-bf91-adda963f0f1c"
          data-domains="advaithmalka.com"
          data-exclude-hash="true"
        />
      </body>
    </html>
  );
}
