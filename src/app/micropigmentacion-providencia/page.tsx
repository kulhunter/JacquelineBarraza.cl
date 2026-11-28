import type { Metadata } from "next";
import CityLandingView from "@/components/CityLandingView";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Micropigmentación Providencia & Microblading | Jacqueline Barraza",
  description:
    "Micropigmentación y Microblading en Providencia, Santiago a pasos del Metro Pedro de Valdivia. Jacqueline Barraza: #1 WinArt, 2° Lugar WULOP Chile 2026 y Triple Royal Artist PhiAcademy.",
  alternates: { canonical: "/micropigmentacion-providencia" },
};

export default function ProvidenciaPage() {
  return (
    <CityLandingView
      cityName="Providencia"
      titleTag="Micropigmentación Providencia"
      headline="Micropigmentación & Microblading en Providencia"
      subheadline="Estudio principal de Jacqueline Barraza a pasos del Metro Pedro de Valdivia."
      addressText={SITE_CONFIG.providenciaAddress}
      localPitch="Si buscas micropigmentación en Providencia, atiende directamente Jacqueline Barraza: Campeona #1 en WinArt, 2do lugar WULOP Chile 2026, Triple Royal Artist PhiAcademy y actualizada 2026 en Hair Strokes con Juan Cordero. Resultados hiperrealistas sin virajes a rojo ni gris."
      sedeParam="Providencia, Santiago"
    />
  );
}
