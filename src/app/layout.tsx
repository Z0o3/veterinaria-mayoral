import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { site } from "@/data/site-content";
import "./globals.css";

const display = Fredoka({ subsets: ["latin"], variable: "--font-fredoka", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });

export const viewport: Viewport = { themeColor: "#264B5F", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.titleDefault, template: `%s | ${site.name}` },
  description: site.seo.description,
  applicationName: site.name,
  creator: site.name,
  publisher: site.name,

  verification: {
    google: "pAywpyQcGqVXNUao7eYu1Nv0rS02axGwpk00z5x0dHo",
  },

  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "/",
    siteName: site.name,
    title: site.seo.titleDefault,
    description: site.seo.description,
    images: [{ url: site.seo.ogImage, width: site.assets.hero.width, height: site.assets.hero.height, alt: site.assets.hero.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.titleDefault,
    description: site.seo.description,
    images: [site.seo.ogImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-sun focus:px-4 focus:py-2 focus:font-bold"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
