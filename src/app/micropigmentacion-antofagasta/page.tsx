import type { Metadata } from "next";
import CityLandingView from "@/components/CityLandingView";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Micropigmentación Antofagasta & Microblading | Jacqueline Barraza",
  description:
    "Jornadas exclusivas de micropigmentación y microblading en Antofagasta con Jacqueline Barraza (#1 WinArt, 2° WULOP Chile 2026). Reserva tu cupo online.",
  alternates: { canonical: "/micropigmentacion-antofagasta" },
};

export default function AntofagastaPage() {
  return (
    <CityLandingView
      cityName="Antofagasta"
      titleTag="Micropigmentación Antofagasta"
      headline="Micropigmentación & Microblading en Antofagasta"
      subheadline="Jornadas periódicas de atención exclusiva en Antofagasta por Jacqueline Barraza."
      addressText={SITE_CONFIG.antofagastaAddress}
      localPitch="Jacqueline Barraza viaja periódicamente a Antofagasta para atender con cupos limitados en Microblading, Hair Strokes (actualización 2026), LatinBrows, Delineado de Ojos y Microlabial. Agenda tu evaluación previa con foto de referencia para asegurar tu hora."
      sedeParam="Antofagasta"
    />
  );
}
