import type { Metadata, Viewport } from "next";
import { Inter, Yanone_Kaffeesatz } from "next/font/google";

import { Providers } from "@/app/providers";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Fonte de títulos do manual de marca (a mesma do "pass" da logo), como no front do Squad 23.
const yanone = Yanone_Kaffeesatz({
  subsets: ["latin"],
  variable: "--font-yanone",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "SAFEpass", template: "%s · SAFEpass" },
  description: "Plataforma SAFEpass de benefícios em saúde e bem-estar.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3f6886",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${yanone.variable}`}>
      <body>
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
