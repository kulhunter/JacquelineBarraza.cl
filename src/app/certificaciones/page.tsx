import type { Metadata } from "next";
import { CERTIFICATIONS } from "@/lib/site-data";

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
          <span className="text-rose">Triple Royal Artist</span>
        </h1>
        <p style={{ fontSize: "0.95rem", color: "var(--white-65)", maxWidth: "760px", marginBottom: "2.5rem", lineHeight: 1.75 }}>
          Cada diploma cuenta con código de autenticidad internacional y respaldo técnico, sumado a la actualización 2026 en técnica Hair Strokes con Juan Cordero.
        </p>

        <div className="grid-3">
          {CERTIFICATIONS.map((c) => (
            <article key={c.key} className="card-frosted">
              <span className="tag-luxury">{c.badge}</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", marginBottom: "0.4rem" }}>
                {c.title}
              </h2>
              <p style={{ fontSize: "0.74rem", color: "var(--champagne-gold)", marginBottom: "0.85rem" }}>
                Código: {c.code} · {c.date}
              </p>
              <img
                src={c.image}
                alt={`Certificado ${c.title} Jacqueline Barraza`}
                style={{ width: "100%", borderRadius: "0.5rem", marginBottom: "1rem" }}
              />
              <p style={{ fontSize: "0.82rem", color: "var(--white-90)", marginBottom: "0.5rem" }}>
                <strong>¿Qué es?</strong> {c.whatIs}
              </p>
              <p style={{ fontSize: "0.82rem", color: "var(--white-65)" }}>
                <strong>Beneficio clínico:</strong> {c.whyPro}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
