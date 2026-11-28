import type { Metadata } from "next";
import CertificationsGallery from "@/components/CertificationsGallery";

export const metadata: Metadata = {
  title: "Certificaciones Oficiales PhiAcademy & Hair Strokes 2026",
  description:
    "Certificaciones verificables de Jacqueline Barraza: Triple Royal Artist PhiAcademy (PhiBrows, BoldBrows, LatinBrows), PhiContour, Microneedling y actualización 2026 en Hair Strokes con Juan Cordero.",
  alternates: { canonical: "/certificaciones" },
};

export default function CertificacionesPage() {
  return (
    <section className="section-padding" style={{ paddingTop: "3.5rem" }}>
      <div className="container">
        <span className="tag-luxury">Rigor Clínico &amp; Verificabilidad</span>
        <h1 className="h1-hero">
          Certificaciones Internacionales <br />
          <span className="script-touch">Triple Royal Artist</span>
        </h1>
        <p style={{ fontSize: "0.95rem", color: "var(--white-65)", maxWidth: "760px", marginBottom: "2.5rem", lineHeight: 1.75 }}>
          Cada diploma cuenta con código de autenticidad internacional y respaldo técnico, sumado a la actualización 2026 en técnica Hair Strokes con Juan Cordero. Haz clic en cualquier certificado para ampliarlo.
        </p>

        <CertificationsGallery />
      </div>
    </section>
  );
}
