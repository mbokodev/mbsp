import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./mbsp.css";

const inter = localFont({ src: [{ path: "./fonts/inter/normal-100-900.woff2", weight: "100 900", style: "normal" }], variable: "--font-sans", display: "swap" });
const cormorant = localFont({ src: [{ path: "./fonts/cormorantgaramond/normal-300-700.woff2", weight: "300 700", style: "normal" }], variable: "--font-display", display: "swap", adjustFontFallback: "Times New Roman" });

export const metadata: Metadata = {
 metadataBase: new URL("https://mbsp-sarl.com"),
 title: "MBSP SARL — Vos projets, nos solutions",
 description: "Mona Business & Service Provider : communication, équipements professionnels et prestations techniques à Douala, Cameroun.",
 robots: { index: false, follow: false },
 referrer: "strict-origin-when-cross-origin",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="fr" className={`${inter.variable} ${cormorant.variable}`}><body>{children}</body></html>;
}
