import type { Metadata } from "next";
import Link from "next/link";
import { ACADEMY_COURSES, ACADEMY_HEADER_YOUTUBE_ID } from "@/lib/academy-data";
import { SITE_CONFIG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "JB Academy | Escuela Online de Microblading & Micropigmentación",
  description:
    "Cursos online certificados por Jacqueline Barraza ($100.000 a $490.000 CLP): Visagismo, Colorimetría, Látex, Microblading WinArt, Microlabial y Hair Strokes 2026 con videos paso a paso, PDF y examen online.",
  alternates: { canonical: "/jb-academy" },
};

export default function AcademyPage() {
  return (
    <>
      {/* HEADER CON VIDEO DE JACQUELINE */}
      <section className="section-padding" style={{ paddingTop: "3.5rem" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "3rem" }}>
            <div>
              <span className="tag-luxury">Escuela Online Certificada · JB Academy</span>
              <h1 className="h1-hero">
                Aprende PMU paso a paso con <span className="text-rose">Jacqueline Barraza</span>
              </h1>
              <p style={{ fontSize: "0.95rem", color: "var(--white-90)", lineHeight: 1.75, marginBottom: "1rem" }}>
                Cursos cortos y especializados desde <strong>$100.000 CLP</strong> con acceso privado mediante clave personal, videos paso a paso, material de estudio en PDF y evaluación online.
              </p>
              <p style={{ fontSize: "0.86rem", color: "var(--white-65)", lineHeight: 1.7, marginBottom: "1.75rem" }}>
                Al completar las clases y aprobar el test final, la plataforma emite automáticamente tu <strong>Certificado Oficial de Aprobación</strong> con código verificable.
              </p>
              <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                <Link href="/academia" className="btn-gold">
                  Ingresar al Portal de Alumnas
                </Link>
                <a href="#cursos" className="btn-outline-gold">
                  Ver Catálogo de Cursos
                </a>
              </div>
            </div>

            <div className="minimal-card" style={{ padding: "0.75rem", borderColor: "var(--rose-border)" }}>
              <div style={{ position: "relative", paddingBottom: "56.25%", height: 0, borderRadius: "0.6rem", overflow: "hidden" }}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${ACADEMY_HEADER_YOUTUBE_ID}?rel=0`}
                  title="Bienvenida JB Academy - Jacqueline Barraza"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TALLERES PRESENCIALES Y MENTORÍA VIP */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--rose-border)" }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: "660px", margin: "0 auto 2.75rem" }}>
            <span className="tag-luxury">Formación Presencial · Santiago &amp; Regiones</span>
            <h2 className="h2-editorial">Talleres Presenciales &amp; Mentoría VIP</h2>
            <p style={{ fontSize: "0.88rem", color: "var(--white-65)", marginTop: "0.6rem" }}>
              Entrena mano a mano con la Campeona #1 de WinArt en sesiones prácticas intensivas sobre látex o modelo real.
            </p>
            <div className="div-gold-line" />
          </div>

          <div className="grid-2">
            <article className="card-frosted" style={{ borderColor: "var(--rose-gold)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.25rem" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <span className="pill-badge">🔥 Promo Lanzamiento</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--white-65)" }}>8 Horas Intensivas</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", color: "#FFF", marginBottom: "0.5rem" }}>
                  Latex Day Presencial 8H
                </h3>
                <p style={{ fontSize: "0.86rem", color: "var(--white-65)", lineHeight: 1.7, marginBottom: "1rem" }}>
                  Jornada práctica intensiva enfocada en profundidad exacta, ángulo de la pluma/dermógrafo, conexión de vellos y trazos hiperrealistas en látex de alta densidad con corrección en vivo de Jacqueline.
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.8rem", color: "var(--white-90)" }}>
                  <li>✔ Materiales de práctica e insumos incluidos durante la jornada</li>
                  <li>✔ Corrección postural, presión y diseño de arquitectura Phi</li>
                  <li>✔ Diploma de participación JB Academy</li>
                </ul>
              </div>
              <div style={{ borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", marginBottom: "0.9rem" }}>
                  <span style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--rose-light)" }}>$39.990 CLP</span>
                  <span style={{ fontSize: "0.85rem", color: "var(--white-40)", textDecoration: "line-through" }}>$120.000 CLP</span>
                </div>
                <a
                  href={`${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent("Hola Jacqueline ✨ Quiero reservar cupo en el Latex Day Presencial 8H ($39.990 promo) de JB Academy.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                  style={{ width: "100%" }}
                >
                  Reservar Cupo Presencial
                </a>
              </div>
            </article>

            <article className="card-frosted" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.25rem" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                  <span className="pill-badge">👑 1 a 1 Exclusivo</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--white-65)" }}>Modelo Real</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.35rem", color: "#FFF", marginBottom: "0.5rem" }}>
                  Mentoría VIP 1 a 1 en Modelo Real
                </h3>
                <p style={{ fontSize: "0.86rem", color: "var(--white-65)", lineHeight: 1.7, marginBottom: "1rem" }}>
                  Perfeccionamiento personalizado junto a Jacqueline Barraza en su estudio de Providencia. Eliges la técnica (Microblading WinArt, Hair Strokes 2026 o Microlabial) y trabajas paso a paso sobre paciente real bajo supervisión clínica directa.
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.8rem", color: "var(--white-90)" }}>
                  <li>✔ Diagnóstico de tus trabajos previos y corrección de vicios técnicos</li>
                  <li>✔ Práctica guiada completa en modelo real + fotografía de portafolio</li>
                  <li>✔ Seguimiento post-mentoría por 30 días vía WhatsApp directo</li>
                </ul>
              </div>
              <div style={{ borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
                <p style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--rose-light)", marginBottom: "0.9rem" }}>
                  Programa Personalizado · Consultar Cupos
                </p>
                <a
                  href={`${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent("Hola Jacqueline ✨ Me interesa la Mentoría VIP 1 a 1 en modelo real. Quisiera consultar fechas y valores.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                  style={{ width: "100%" }}
                >
                  Consultar Disponibilidad VIP
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CATÁLOGO DE 6 CURSOS */}
      <section id="cursos" className="section-padding bg-surface-dark">
        <div className="container">
          <div className="text-center" style={{ maxWidth: "660px", margin: "0 auto 3rem" }}>
            <span className="tag-luxury">Programas Online · Acceso Privado</span>
            <h2 className="h2-editorial">Cursos Especializados ($100.000 – $490.000 CLP)</h2>
            <p style={{ fontSize: "0.88rem", color: "var(--white-65)", marginTop: "0.6rem" }}>
              Elige tu especialidad. Cada curso incluye múltiples clases en video, guías PDF protegidas, seguimiento de avance y certificación al aprobar.
            </p>
          </div>

          <div className="grid-3">
            {ACADEMY_COURSES.map((course) => {
              const waText = `Hola Jacqueline ✨ Quiero inscribirme en el curso online "${course.title}" (${course.priceClp}) de JB Academy y recibir mi clave de acceso.`;
              const waUrl = `${SITE_CONFIG.whatsappBase}?text=${encodeURIComponent(waText)}`;
              return (
                <article
                  key={course.slug}
                  className="minimal-card"
                  style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.25rem" }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span className="tag-luxury" style={{ marginBottom: 0 }}>{course.level}</span>
                      <span style={{ fontSize: "0.72rem", color: "var(--white-65)" }}>{course.lessons.length} videos</span>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.12rem", color: "#FFF", marginBottom: "0.4rem" }}>
                      {course.title}
                    </h3>
                    <p style={{ fontSize: "0.78rem", color: "var(--rose-light)", fontWeight: 600, marginBottom: "0.65rem" }}>
                      {course.subtitle}
                    </p>
                    <p style={{ fontSize: "0.83rem", color: "var(--white-65)", lineHeight: 1.65 }}>
                      {course.description}
                    </p>
                  </div>

                  <div style={{ borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
                    <p style={{ fontSize: "0.74rem", color: "var(--white-65)", marginBottom: "0.4rem" }}>
                      ✔ {course.durationLabel} · Test + Certificado
                    </p>
                    <p style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--rose-light)", marginBottom: "0.85rem" }}>
                      {course.priceClp}
                    </p>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ width: "100%" }}>
                      Inscribirme y Pedir Clave
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
