import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ID Card Digital — Identificação Fácil e Segura",
    template: "%s | ID Card",
  },
  description:
    "Cartões de identificação digital para crianças, idosos, pets e profissionais. Seguro, acessível e sempre atualizado.",
  keywords: ["id card", "identificação digital", "cartão pet", "criança", "idoso"],
  authors: [{ name: "Rafael" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "ID Card Digital",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
