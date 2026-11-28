import type { Metadata } from "next";
import Link from "next/link";
import { AWARDS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Palmarés & Trayectoria Internacional 2026–2027 | Jacqueline Barraza",
  description:
    "Galería de galardones internacionales de Jacqueline Barraza: #1 WinArt Microblading, 2° Lugar WULOP Chile 2026, Jueza INkfluencer, Speaker WinArt 2027, Embajadora Symposiumlatam 2027, Etalon Costa Rica y actualización en Hair Strokes con Juan Cordero.",
  alternates: { canonical: "/premios" },
};

const MEDAL_ICONS: Record<string, string> = {
  "winart-1": "I",
  "wulop-2026": "II",
  "winart-2027": "III",
  "symposium-2027": "IV",
  "etalon-2026": "V",
  inkfluencer: "VI",
  "hennas-day-2026": "VII",
  "juan-cordero-2026": "VIII",
};

export default function PremiosPage() {
  const highlights = AWARDS.filter((a) => a.highlight);
  const others = AWARDS.filter((a) => !a.highlight);

  return (
    <>
      {/* ══════════════ HERO EDITORIAL ══════════════ */}
      <section
        style={{
          position: "relative",
          overflow: "hidden",
          paddingTop: "7rem",
          paddingBottom: "5rem",
          background: "var(--obsidian)",
        }}
      >
        {/* Halo acuarela de fondo */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 60% at 80% 50%, rgba(216,155,150,0.11) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 20% 80%, rgba(183,110,121,0.07) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        <div className="container" style={{ position: "relative" }}>
          <div style={{ maxWidth: "760px" }}>
            <span className="tag-luxury">Palmarés de Alta Competición</span>
            <h1 className="h1-hero" style={{ marginTop: "1rem", marginBottom: "1.25rem" }}>
              El trazo no se improvisa:
              <br />
              <span className="script-touch">se defiende en el escenario mundial.</span>
            </h1>
            <p
              style={{
                fontSize: "1rem",
                color: "var(--white-65)",
                lineHeight: 1.85,
                maxWidth: "620px",
              }}
            >
              En una disciplina donde abundan los títulos inventados, la autoridad de Jacqueline
              Barraza se forja ante jurados internacionales, en vivo y sobre piel real.
            </p>
          </div>

          {/* Contador de logros */}
          <div
            style={{
              display: "flex",
              gap: "3rem",
              marginTop: "3rem",
              flexWrap: "wrap",
            }}
          >
            {[
              { n: "#1", label: "WinArt Microblading" },
              { n: "3×", label: "Royal Artist PhiAcademy" },
              { n: "8", label: "Galardones Internacionales" },
            ].map(({ n, label }) => (
              <div key={label}>
                <div
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(2rem, 5vw, 3.5rem)",
                    fontWeight: 800,
                    color: "var(--rose-light)",
                    lineHeight: 1,
                  }}
                >
                  {n}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--white-40)",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginTop: "0.3rem",
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CHAMPIONS PODIO — las 3 grandes ══════════════ */}
      <section
        style={{
          padding: "5rem 0 3rem",
          background:
            "linear-gradient(180deg, var(--obsidian) 0%, rgba(10,9,12,1) 100%)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {highlights.map((award, i) => (
              <article
                key={award.id}
                style={{
                  position: "relative",
                  borderRadius: "1.5rem",
                  overflow: "hidden",
                  padding: "2.5rem 2rem 2rem",
                  background:
                    i === 0
                      ? "linear-gradient(135deg, rgba(216,155,150,0.18) 0%, rgba(14,13,16,0.9) 60%)"
                      : "linear-gradient(135deg, rgba(183,110,121,0.1) 0%, rgba(14,13,16,0.85) 60%)",
                  border: i === 0 ? "1.5px solid var(--rose-gold)" : "1px solid var(--rose-border)",
                  boxShadow:
                    i === 0
                      ? "0 24px 60px rgba(216,155,150,0.15), inset 0 1px 0 rgba(255,255,255,0.08)"
                      : "0 12px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                className="award-hero-card"
              >
                {/* Número ordinal tipo escultura */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    top: "1.25rem",
                    right: "1.5rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "5rem",
                    fontWeight: 900,
                    color:
                      i === 0 ? "rgba(216,155,150,0.12)" : "rgba(255,255,255,0.05)",
                    lineHeight: 1,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  {MEDAL_ICONS[award.id]}
                </div>

                {/* Badge */}
                <span
                  className="pill-badge"
                  style={{ fontSize: "0.68rem", padding: "0.25rem 0.7rem", marginBottom: "1.25rem", display: "inline-block" }}
                >
                  {award.badge}
                </span>

                {/* Evento y año */}
                <p
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--rose-light)",
                    fontFamily: "var(--font-italic)",
                    fontStyle: "italic",
                    marginBottom: "0.6rem",
                  }}
                >
                  {award.event} · {award.year}
                </p>

                {/* Título */}
                <h2
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                    fontWeight: 700,
                    color: "#FFF",
                    lineHeight: 1.3,
                    marginBottom: "0.9rem",
                  }}
                >
                  {award.title}
                </h2>

                {/* Descripción */}
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--white-65)",
                    lineHeight: 1.75,
                    marginBottom: "1.5rem",
                  }}
                >
                  {award.description}
                </p>

                {/* Separador Rose Gold */}
                <div
                  style={{
                    height: "1px",
                    background:
                      "linear-gradient(90deg, var(--rose-gold), transparent)",
                    marginBottom: "1.25rem",
                    opacity: i === 0 ? 1 : 0.5,
                  }}
                />

                {/* CTA */}
                <a
                  href={award.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                  style={{
                    fontSize: "0.74rem",
                    padding: "0.55rem 1.25rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  {award.officialLabel}
                  <span style={{ fontSize: "0.9em" }}>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ LÍNEA DE TIEMPO — otros galardones ══════════════ */}
      <section style={{ padding: "3rem 0 6rem" }}>
        <div className="container">
          {/* Encabezado de sección */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1.25rem",
              marginBottom: "3rem",
            }}
          >
            <div
              style={{
                height: "1px",
                background: "linear-gradient(90deg, transparent, var(--rose-gold))",
                flex: 1,
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-italic)",
                fontSize: "0.85rem",
                fontStyle: "italic",
                color: "var(--rose-light)",
                whiteSpace: "nowrap",
              }}
            >
              Trayectoria Completa
            </span>
            <div
              style={{
                height: "1px",
                background: "linear-gradient(90deg, var(--rose-gold), transparent)",
                flex: 1,
              }}
            />
          </div>

          {/* Timeline vertical */}
          <div
            style={{
              position: "relative",
              paddingLeft: "2rem",
              borderLeft: "1px solid rgba(216,155,150,0.2)",
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            {others.map((award, i) => (
              <article
                key={award.id}
                style={{
                  position: "relative",
                  paddingBottom: "2.75rem",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "2rem",
                  alignItems: "start",
                }}
              >
                {/* Punto de timeline */}
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: "calc(-2rem - 4px)",
                    top: "4px",
                    width: "9px",
                    height: "9px",
                    borderRadius: "50%",
                    background: "var(--rose-deep)",
                    border: "2px solid var(--rose-border)",
                    boxShadow: "0 0 0 3px rgba(183,110,121,0.12)",
                  }}
                />

                {/* Número y contenido */}
                <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                  <span
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "1.75rem",
                      fontWeight: 800,
                      color: "rgba(255,255,255,0.1)",
                      lineHeight: 1,
                      flexShrink: 0,
                      marginTop: "0.1rem",
                    }}
                  >
                    {String(highlights.length + i + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.5rem",
                        alignItems: "center",
                        marginBottom: "0.4rem",
                      }}
                    >
                      <span
                        className="pill-badge"
                        style={{ fontSize: "0.65rem", padding: "0.2rem 0.6rem" }}
                      >
                        {award.badge}
                      </span>
                      <span
                        style={{
                          fontSize: "0.72rem",
                          color: "var(--rose-light)",
                          fontStyle: "italic",
                          fontFamily: "var(--font-italic)",
                        }}
                      >
                        {award.event} · {award.year}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
                        fontWeight: 700,
                        color: "#FFF",
                        marginBottom: "0.4rem",
                        lineHeight: 1.3,
                      }}
                    >
                      {award.title}
                    </h3>
                    <p style={{ fontSize: "0.84rem", color: "var(--white-65)", lineHeight: 1.7 }}>
                      {award.description}
                    </p>
                  </div>
                </div>

                {/* Verificar */}
                <a
                  href={award.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                  style={{
                    fontSize: "0.7rem",
                    padding: "0.45rem 0.9rem",
                    whiteSpace: "nowrap",
                    alignSelf: "flex-start",
                    marginTop: "0.25rem",
                  }}
                >
                  {award.officialLabel} ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CITA EDITORIAL FINAL ══════════════ */}
      <section style={{ paddingBottom: "6rem" }}>
        <div className="container">
          <div
            style={{
              position: "relative",
              borderRadius: "2rem",
              overflow: "hidden",
              padding: "4rem 3rem",
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(216,155,150,0.12) 0%, rgba(10,9,12,0.95) 70%)",
              border: "1px solid var(--rose-border)",
              textAlign: "center",
            }}
          >
            {/* Comillas decorativas */}
            <div
              aria-hidden
              style={{
                fontFamily: "Georgia, serif",
                fontSize: "10rem",
                lineHeight: 0.7,
                color: "rgba(216,155,150,0.07)",
                position: "absolute",
                top: "2rem",
                left: "2rem",
                pointerEvents: "none",
                userSelect: "none",
              }}
            >
              "
            </div>

            <p
              style={{
                fontFamily: "var(--font-italic)",
                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                color: "var(--rose-light)",
                fontStyle: "italic",
                maxWidth: "720px",
                margin: "0 auto 1.5rem",
                lineHeight: 1.65,
                position: "relative",
              }}
            >
              El verdadero hiperrealismo no es copiar una plantilla: es dialogar con los rasgos
              naturales de cada mujer con la precisión de un bisturí y la sensibilidad de un pincel.
            </p>
            <div
              style={{
                width: "48px",
                height: "1px",
                background: "var(--rose-gold)",
                margin: "0 auto 1.25rem",
              }}
            />
            <p
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "#FFF",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              Jacqueline Barraza Ibacache
            </p>
            <p
              style={{
                fontSize: "0.72rem",
                color: "var(--white-40)",
                marginTop: "0.3rem",
                letterSpacing: "0.06em",
              }}
            >
              Triple Royal Artist PhiAcademy · Campeona WinArt Microblading
            </p>

            <div
              style={{
                marginTop: "2.5rem",
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <Link href="/agendar" className="btn-gold">
                Agendar Cita con Jacqueline
              </Link>
              <Link href="/certificaciones" className="btn-outline-gold">
                Ver Certificaciones PhiAcademy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CSS hover effect inline */}
      <style>{`
        .award-hero-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 32px 72px rgba(216,155,150,0.2) !important;
        }
      `}</style>
    </>
  );
}
