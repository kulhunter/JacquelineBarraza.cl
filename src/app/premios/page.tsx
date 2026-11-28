import type { Metadata } from "next";
import Link from "next/link";
import { AWARDS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Palmarés & Trayectoria Internacional 2026–2027 | Jacqueline Barraza",
  description:
    "Galería de galardones internacionales de Jacqueline Barraza: #1 WinArt Microblading, 2° Lugar WULOP Chile 2026, Jueza INkfluencer, Speaker WinArt 2027, Embajadora Symposiumlatam 2027, Etalon Costa Rica y actualización en Hair Strokes con Juan Cordero.",
  alternates: { canonical: "/premios" },
};

export default function PremiosPage() {
  return (
    <section className="section-padding" style={{ paddingTop: "4rem" }}>
      <div className="container">
        {/* ENCABEZADO EDITORIAL CON ARTE AGNES CECILE */}
        <div style={{ maxWidth: "760px", marginBottom: "4rem" }}>
          <span className="tag-luxury">Palmarés de Alta Competición</span>
          <h1 className="h1-hero">
            El trazo no se improvisa: <br />
            <span className="script-touch">se defiende en el escenario mundial.</span>
          </h1>
          <p style={{ fontSize: "0.98rem", color: "var(--white-90)", lineHeight: 1.8, marginBottom: "1rem" }}>
            En una disciplina donde abundan los títulos inventados, la autoridad de Jacqueline Barraza se forja ante jurados internacionales, en vivo y sobre piel real.
          </p>
          <div className="div-gold-line" style={{ margin: "1.5rem 0 0 0" }} />
        </div>

        {/* LISTADO TIPO EXHIBICIÓN DE GALERÍA EDITORIAL */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
          {AWARDS.map((award, index) => {
            const isHighlight = award.highlight;
            const numberFormatted = String(index + 1).padStart(2, "0");

            return (
              <article
                key={award.id}
                style={{
                  position: "relative",
                  borderLeft: isHighlight ? "2px solid var(--rose-gold)" : "1px solid rgba(255, 255, 255, 0.12)",
                  paddingLeft: "2.25rem",
                  paddingBottom: "1.5rem",
                  background: isHighlight
                    ? "linear-gradient(90deg, rgba(216, 155, 150, 0.05) 0%, transparent 80%)"
                    : "transparent",
                  borderRadius: "0 1rem 1rem 0",
                  transition: "border-color 0.25s ease",
                }}
              >
                {/* Gotita de tinta en la línea de tiempo */}
                <div
                  style={{
                    position: "absolute",
                    left: "-5px",
                    top: "0px",
                    width: "9px",
                    height: "9px",
                    borderRadius: "50%",
                    background: isHighlight ? "var(--rose-gold)" : "var(--rose-deep)",
                    boxShadow: isHighlight ? "0 0 12px var(--rose-gold)" : "none",
                  }}
                />

                <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto", gap: "2rem", alignItems: "start" }}>
                  {/* Número de Exhibición */}
                  <span
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "2.2rem",
                      fontWeight: 800,
                      color: isHighlight ? "var(--rose-light)" : "rgba(255, 255, 255, 0.15)",
                      lineHeight: 1,
                    }}
                  >
                    {numberFormatted}
                  </span>

                  {/* Cuerpo del Galardón */}
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.5rem" }}>
                      <span className="pill-badge" style={{ fontSize: "0.7rem", padding: "0.25rem 0.65rem" }}>
                        {award.badge}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--rose-light)", fontStyle: "italic", fontFamily: "var(--font-italic)" }}>
                        {award.event} · {award.year}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(1.2rem, 2.2vw, 1.6rem)",
                        fontWeight: 700,
                        color: "#FFF",
                        marginBottom: "0.6rem",
                        lineHeight: 1.25,
                      }}
                    >
                      {award.title}
                    </h2>

                    <p style={{ fontSize: "0.88rem", color: "var(--white-65)", lineHeight: 1.7, maxWidth: "780px" }}>
                      {award.description}
                    </p>
                  </div>

                  {/* Botón sutil de verificación */}
                  <div style={{ alignSelf: "center" }}>
                    <a
                      href={award.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-gold"
                      style={{
                        fontSize: "0.74rem",
                        padding: "0.55rem 1.1rem",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {award.officialLabel} ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* CITA DE AUTOR AL FINAL */}
        <div
          style={{
            marginTop: "5rem",
            padding: "3rem",
            borderRadius: "1.25rem",
            background: "radial-gradient(ellipse at 50% 50%, rgba(216, 155, 150, 0.08) 0%, rgba(14, 13, 16, 0.7) 100%)",
            border: "1px solid var(--rose-border)",
            textAlign: "center",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-italic)",
              fontSize: "clamp(1.15rem, 2.5vw, 1.5rem)",
              color: "var(--rose-light)",
              fontStyle: "italic",
              maxWidth: "720px",
              margin: "0 auto 1.5rem",
              lineHeight: 1.6,
            }}
          >
            “El verdadero hiperrealismo no es copiar una plantilla: es dialogar con los rasgos naturales de cada mujer con la precisión de un bisturí y la sensibilidad de un pincel.”
          </p>
          <p style={{ fontSize: "0.82rem", fontWeight: 700, color: "#FFF", letterSpacing: "0.08em" }}>
            JACQUELINE BARRAZA IBACACHE
          </p>
          <p style={{ fontSize: "0.72rem", color: "var(--white-65)", marginTop: "0.2rem" }}>
            Triple Royal Artist PhiAcademy · Campeona WinArt Microblading
          </p>

          <div style={{ marginTop: "2rem" }}>
            <Link href="/agendar" className="btn-gold">
              Agendar Cita con Jacqueline
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
