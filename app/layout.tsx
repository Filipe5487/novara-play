import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOVARA PLAY — Joga. Evolui. Conquista.",
  description: "Descobre jogos, supera desafios e sobe no ranking. A plataforma de jogos da NOVARA ANGOLA.",
  applicationName: "NOVARA PLAY",
  appleWebApp: { capable: true, title: "NOVARA PLAY", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}