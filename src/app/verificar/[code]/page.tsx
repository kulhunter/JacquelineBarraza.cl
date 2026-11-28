import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findCertificateByCode } from "@/lib/academy-store";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const cert = findCertificateByCode(code);
  if (!cert) return { title: "Certificado no encontrado" };
  return {
    title: `Certificado Oficial ${cert.code} | Jacqueline Barraza Academy`,
    description: `Acreditación oficial emitida a ${cert.studentName} por aprobación del curso ${cert.courseTitle}.`,
  };
}

export default async function CertificateVerificationPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const cert = findCertificateByCode(code);
  if (!cert) notFound();

  return (
    <section className="section-padding" style={{ paddingTop: "3rem", minHeight: "85vh" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <Link href="/academia" className="btn-outline-gold" style={{ fontSize: "0.75rem", padding: "0.45rem 1rem" }}>
            ← Volver al Portal de Alumnas
          </Link>
          <button
            onClick={() => {}}
            className="btn-gold"
            style={{ fontSize: "0.75rem", padding: "0.45rem 1.25rem" }}
          >
            Imprimir / Guardar en PDF
          </button>
        </div>

        {/* DIPLOMA CON MARCO DE ALTA COSTURA */}
        <div
          style={{
            background: "#0d0a0d",
            border: "3px double var(--rose-gold)",
            borderRadius: "1rem",
            padding: "3.5rem 3rem",
            textAlign: "center",
            position: "relative",
            boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          }}
        >
          {/* Sello de Autenticidad */}
          <div
            style={{
              position: "absolute",
              top: "1.75rem",
              right: "2rem",
              border: "1px solid var(--rose-border)",
              borderRadius: "50%",
              width: "72px",
              height: "72px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              fontSize: "0.55rem",
              color: "var(--rose-light)",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              background: "var(--rose-gold-subtle)",
            }}
          >
            <span>JB</span>
            <span style={{ fontWeight: 800 }}>VERIFIED</span>
          </div>

          <span className="tag-luxury" style={{ letterSpacing: "0.22em", marginBottom: "0.8rem" }}>
            JB ACADEMY · SANTIAGO, CHILE
          </span>

          <h1
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 800,
              color: "#FFF",
              letterSpacing: "0.08em",
              marginBottom: "1rem",
            }}
          >
            CERTIFICADO DE APROBACIÓN
          </h1>

          <p style={{ fontSize: "0.9rem", color: "var(--white-65)", fontStyle: "italic", marginBottom: "1.75rem" }}>
            Se hace constar con rigor técnico y excelencia profesional que:
          </p>

          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
              fontWeight: 800,
              color: "var(--rose-light)",
              borderBottom: "1px solid var(--rose-border)",
              display: "inline-block",
              paddingBottom: "0.5rem",
              marginBottom: "1.75rem",
            }}
          >
            {cert.studentName}
          </p>

          <p style={{ fontSize: "0.9rem", color: "var(--white-90)", maxWidth: "620px", margin: "0 auto 2rem", lineHeight: 1.8 }}>
            Ha completado exitosamente la totalidad del plan de estudios y aprobado con un puntaje de <strong>{cert.score}%</strong> el programa de perfeccionamiento:
          </p>

          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.3rem",
              fontWeight: 700,
              color: "#FFF",
              marginBottom: "2.5rem",
            }}
          >
            {cert.courseTitle}
          </p>

          {/* FIRMA Y VALIDEZ */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "2rem",
              marginTop: "2rem",
              borderTop: "1px solid var(--rose-border)",
              paddingTop: "2rem",
              alignItems: "end",
            }}
          >
            <div>
              <p style={{ fontFamily: "var(--font-italic)", fontSize: "1.4rem", color: "var(--rose-gold)", marginBottom: "0.2rem" }}>
                Jacqueline Barraza I.
              </p>
              <div style={{ width: "160px", height: "1px", background: "var(--rose-border)", margin: "0.4rem auto" }} />
              <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#FFF" }}>Jacqueline Barraza</p>
              <p style={{ fontSize: "0.68rem", color: "var(--white-65)" }}>
                Master & Triple Royal Artist PhiAcademy<br />
                Campeona #1 WinArt · Directora JB Academy
              </p>
            </div>

            <div style={{ textAlign: "center" }}>
              <p style={{ fontSize: "0.75rem", color: "var(--white-65)", marginBottom: "0.3rem" }}>
                Fecha de Emisión: <strong>{cert.issuedAt}</strong>
              </p>
              <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--rose-light)", letterSpacing: "0.06em" }}>
                CÓDIGO ÚNICO: {cert.code}
              </p>
              <p style={{ fontSize: "0.68rem", color: "var(--white-40)", marginTop: "0.2rem" }}>
                Documento verificable en línea en jacquelinebarraza.cl/verificar/{cert.code}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
