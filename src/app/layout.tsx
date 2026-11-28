import type { Metadata } from "next";
import { Cinzel, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AWARDS, SITE_CONFIG } from "@/lib/site-data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-cinzel",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Jacqueline Barraza | Micropigmentación & Microblading Providencia, Santiago y Antofagasta",
    template: "%s | Jacqueline Barraza",
  },
  description:
    "Estudio oficial de Jacqueline Barraza: #1 WinArt Microblading, 2° lugar WULOP Chile 2026, Triple Royal Artist PhiAcademy, Speaker WinArt 2027, Embajadora Symposiumlatam 2027. Microblading, Hair Strokes, Latinbrows, Delineado y Microlabial en Providencia y Antofagasta.",
  keywords: [
    "micropigmentacion providencia",
    "micropigmentacion santiago",
    "micropigmentacion antofagasta",
    "microblading providencia",
    "hair strokes santiago",
    "latinbrows chile",
    "microlabial providencia",
    "Jacqueline Barraza",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: SITE_CONFIG.domain,
    siteName: "Jacqueline Barraza - Studio & Master Academy",
    title: "Jacqueline Barraza | Alta Costura en Micropigmentación y Microblading",
    description:
      "Campeona #1 WinArt, 2° Lugar WULOP Chile 2026 y Triple Royal Artist PhiAcademy. Agenda tu hora en Providencia, Santiago o Antofagasta.",
    images: ["/images/jacqueline-barraza-master.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BeautySalon",
        "@id": `${SITE_CONFIG.domain}/#beautySalon`,
        name: "Jacqueline Barraza - Studio & Master Academy",
        url: SITE_CONFIG.domain,
        logo: `${SITE_CONFIG.domain}/images/jacqueline-barraza-master.png`,
        image: `${SITE_CONFIG.domain}/images/jacqueline-barraza-master.png`,
        description:
          "Estudio de Jacqueline Barraza, Campeona #1 WinArt, 2do lugar WULOP 2026 Chile y Triple Royal Artist PhiAcademy. Especialista en Microblading, Hair Strokes, Latinbrows, Delineado de Ojos y Microlabial en Providencia, Santiago y Antofagasta.",
        telephone: `+${SITE_CONFIG.phoneRaw}`,
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Av. Pedro de Valdivia, Providencia",
          addressLocality: "Providencia, Santiago",
          addressRegion: "Región Metropolitana",
          addressCountry: "CL",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -33.4245,
          longitude: -70.6175,
        },
        areaServed: [
          { "@type": "City", name: "Providencia" },
          { "@type": "City", name: "Santiago" },
          { "@type": "City", name: "Antofagasta" },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE_CONFIG.ratingValue,
          reviewCount: SITE_CONFIG.reviewCount,
        },
        sameAs: [
          SITE_CONFIG.wikidataUrl,
          SITE_CONFIG.instagramUrl,
          SITE_CONFIG.googleBusinessUrl,
          SITE_CONFIG.rrssHubUrl,
        ],
      },
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/#person`,
        name: "Jacqueline Barraza Ibacache",
        url: SITE_CONFIG.domain,
        image: `${SITE_CONFIG.domain}/images/jacqueline-barraza-master.png`,
        jobTitle: "Master & Triple Royal Artist en Micropigmentación",
        knowsAbout: [
          "Microblading",
          "Hair Strokes",
          "LatinBrows",
          "Delineado de Ojos",
          "Micropigmentación Labial",
          "Spa de Cejas",
        ],
        award: AWARDS.map((a) => a.title),
        sameAs: [
          SITE_CONFIG.wikidataUrl,
          SITE_CONFIG.instagramUrl,
          SITE_CONFIG.rrssHubUrl,
        ],
      },
    ],
  };

  return (
    <html lang="es" className={`${cinzel.variable} ${montserrat.variable} ${playfair.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main style={{ paddingTop: "4.6rem", minHeight: "85vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
