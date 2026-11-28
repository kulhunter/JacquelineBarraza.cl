import type { Metadata } from "next";
import { Suspense } from "react";
import BookingWizard from "@/components/BookingWizard";

export const metadata: Metadata = {
  title: "Agendar Hora | Providencia, Santiago y Antofagasta",
  description:
    "Agenda tu hora de Microblading, Hair Strokes, LatinBrows, Delineado de Ojos o Microlabial con Jacqueline Barraza. Envío directo por WhatsApp y confirmación automática.",
  alternates: { canonical: "/agendar" },
};

export default function AgendarPage() {
  return (
    <section className="section-padding" style={{ paddingTop: "3.5rem" }}>
      <div className="container">
        <div className="text-center" style={{ maxWidth: "700px", margin: "0 auto 2.5rem" }}>
          <span className="tag-luxury">Agenda Online + WhatsApp Directo</span>
          <h1 className="h1-hero">
            Agenda tu Hora con <span className="text-rose">Jacqueline Barraza</span>
          </h1>
          <p style={{ fontSize: "0.9rem", color: "var(--white-65)" }}>
            Elige tu sede, servicio, horario y sube una foto de referencia. Se generará tu mensaje de WhatsApp listo para revisión.
          </p>
        </div>

        <Suspense fallback={<div className="text-center text-dim">Cargando calendario...</div>}>
          <BookingWizard />
        </Suspense>
      </div>
    </section>
  );
}
