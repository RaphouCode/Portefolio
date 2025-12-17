import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/i18n";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Raphaël Boullard | Développeur & Créateur Digital",
  description: "Développeur Multidisciplinaire & Créateur Digital spécialisé en Développement Web & Mobile, Marketing & Design, et 3D & Visuels.",
  keywords: ["développeur", "portfolio", "développement web", "développement mobile", "UI/UX", "3D", "créateur digital"],
  authors: [{ name: "Raphaël Boullard" }],
  openGraph: {
    title: "Raphaël Boullard | Développeur & Créateur Digital",
    description: "Développeur Multidisciplinaire & Créateur Digital",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={`${inter.variable} antialiased`}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  );
}
