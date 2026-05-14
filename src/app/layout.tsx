import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "The Sunday Coffee | Premium Brew Experience",
  description: "Experience the perfect brew in a modern, esthetic atmosphere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${outfit.variable} font-sans antialiased bg-coffee-900 text-cream-100 relative`}>
        {/* Global Background Textures */}
        <div className="fixed inset-0 z-[-2] bg-noise" />
        <div className="fixed inset-0 z-[-2] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-coffee-800/40 via-transparent to-transparent" />
        <div className="fixed inset-0 z-[-2] bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-coffee-800/30 via-transparent to-transparent" />
        
        <div className="relative z-0 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
