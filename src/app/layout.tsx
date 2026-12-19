import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/dm-sans/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayam Geprek Abati | Gurihnya Dapat. Pedasnya Nampol.",
  description: "Kenalan dengan Ayam Geprek Abati, lihat menu ayam geprek, dan susun pesananmu.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
