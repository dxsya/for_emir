import type { Metadata } from "next";
import "./globals.css";
import StoreProvider from "@/components/StoreProvider";

export const metadata: Metadata = {
  title: "The Artisan Kiln — Ceramic Tile Order",
  description: "Handcrafted ceramic tile order form",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-cream font-sans">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
