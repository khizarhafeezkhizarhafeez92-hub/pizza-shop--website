import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pizza Shop",
  description: "Fresh. Tasty. Delivered.",
  icons: {
    icon: "/favicon.svg",
  },
};

import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden bg-background text-foreground transition-colors duration-300`}
      >
        <ThemeProvider>
          <CartProvider>
            <div className="flex min-h-screen w-full min-w-0">
              <Sidebar className="hidden md:flex" />
              <div className="flex min-w-0 flex-1 flex-col">
                <Header />
                <main className="flex-1">{children}</main>
                <Footer />
              </div>
            </div>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
