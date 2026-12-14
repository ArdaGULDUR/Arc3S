import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ARC'3S Archery — Çok Yakında",
  description:
    "Stability · Strength · Stamina. ARC'3S Archery çok yakında sizinle.",
  openGraph: {
    title: "ARC'3S Archery — Çok Yakında",
    description: "Stability · Strength · Stamina.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
