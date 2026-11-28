import type { Metadata } from "next";
import CityLandingView from "@/components/CityLandingView";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Micropigmentación Santiago & Microblading de Autor | Jacqueline Barraza",
  description:
    "Especialista en micropigmentación en Santiago: Microblading, Hair Strokes 2026, LatinBrows, Delineado de Ojos y Microlabial por Jacqueline Barraza en Providencia, Región Metropolitana.",
  alternates: { canonical: "/micropigmentacion-santiago" },
};

export default function SantiagoPage() {
  return (
    <CityLandingView
      cityName="Santiago"
      titleTag="Micropigmentación Santiago"
      headline="Micropigmentación en Santiago de Alta Costura"
      subheadline="Microblading, Hair Strokes, LatinBrows, Delineado de Ojos y Microlabial en el corazón de Providencia."
      addressText={SITE_CONFIG.providenciaAddress}
      localPitch="Clientas de todo Santiago (Las Condes, Vitacura, Providencia, Ñuñoa y Santiago Centro) eligen el estudio de Jacqueline Barraza por su precisión clínica, calificación perfecta de 5.0 estrellas en Google y trayectoria internacional en WinArt, WULOP y PhiAcademy."
      sedeParam="Providencia, Santiago"
    />
  );
}
