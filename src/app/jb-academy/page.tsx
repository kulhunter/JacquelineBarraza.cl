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
