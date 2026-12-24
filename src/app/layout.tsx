import type { Metadata } from "next";
import "./globals.css";
import { PlatformProvider } from "@/context/PlatformContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "ArkaSemi — Semiconductor Engineering Academy & Live VLSI Interviews",
  description:
    "Master RTL Design, SystemVerilog, Physical Design, STA, UVM Verification, Analog CMOS, and Semiconductor Fabrication with India's silicon engineering academy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased flex flex-col">
        <PlatformProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </PlatformProvider>
      </body>
    </html>
  );
}
