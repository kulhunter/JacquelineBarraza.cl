import Link from "next/link";
import InstagramShowcase from "@/components/InstagramShowcase";
import { AWARDS, FAQS, SERVICES, SITE_CONFIG } from "@/lib/site-data";

export default function HomePage() {
  const mainServices = SERVICES.filter((s) => !s.isSecondary);
  const secondaryServices = SERVICES.filter((s) => s.isSecondary);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* HERO MINIMALISTA CON TOQUE ARTÍSTICO (AGNES CECILE) */}
      <section className="section-padding" style={{ paddingTop: "3.5rem", paddingBottom: "4rem" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "3.5rem" }}>
            <div>
              <p className="tag-luxury">Providencia, Santiago · Jornadas en Antofagasta</p>
              <h1 className="h1-hero">
                La alta costura de la mirada, <br />
                <span className="script-touch">trazada como arte vivo.</span>
              </h1>
              <p style={{ fontSize: "1rem", color: "var(--white-90)", lineHeight: 1.75, marginBottom: "1rem" }}>
                Soy <strong>Jacqueline Barraza</strong>, Master en micropigmentación con más de 15 años de trayectoria, Campeona #1 en WinArt y 2° Lugar en WULOP Chile 2026.
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--white-65)", lineHeight: 1.75, marginBottom: "2rem" }}>
                El microblading bien hecho no es un tatuaje rígido: es visagismo hiperrealista, donde cada trazo nace con la sutileza de una pincelada para fundirse de forma imperceptible con tu piel.
              </p>

              <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", marginBottom: "2rem" }}>
                <Link href="/agendar" className="btn-gold">
                  Agendar Hora
                </Link>
                <a href={SITE_CONFIG.whatsappShort} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
                  Evaluación por Foto Gratis
                </a>
              </div>

              <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", fontSize: "0.78rem", color: "var(--white-65)" }}>
                <span>🏆 #1 WinArt Microblading</span>
                <span>🥈 2° Lugar WULOP Chile 2026</span>
                <span>⭐ 5.0 en Google</span>
              </div>
            </div>

            <div className="text-center">
              <div className="portrait-canvas-wrapper">
                <img
                  src="/images/jacqueline-barraza-master.png"
                  alt="Jacqueline Barraza especialista en microblading y micropigmentación en Providencia Santiago y Antofagasta"
                  style={{
                    width: "100%",
                    maxWidth: "380px",
                    height: "auto",
                    borderRadius: "1rem",
                    display: "block",
                    margin: "0 auto",
                    border: "1px solid var(--rose-border)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCACIÓN CLARA: MICROBLADING SIN MITOS */}
      <section className="section-padding" style={{ borderTop: "1px solid var(--rose-border)" }}>
        <div className="container">
          <div style={{ maxWidth: "680px", marginBottom: "2.5rem" }}>
            <span className="tag-luxury">Guía Clara para Principiantes</span>
            <h2 className="h2-editorial">¿Por qué hay tantos mitos sobre el Microblading?</h2>
            <p style={{ fontSize: "0.92rem", color: "var(--white-65)", marginTop: "0.75rem", lineHeight: 1.75 }}>
              Si nunca te has hecho micropigmentación, es normal tener dudas. En el mercado circulan muchos prejuicios y nombres comerciales confusos. Aquí te lo explicamos simple:
            </p>
          </div>

          <div className="grid-3">
            <div className="minimal-card">
              <span className="tag-luxury">Mito 1 · “Es una técnica antigua”</span>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem" }}>
                Muchas “técnicas nuevas” son Microblading bien hecho
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--white-65)", lineHeight: 1.7 }}>
                Hoy se inventan nombres nuevos por marketing, pero el secreto real no está en el nombre: está en la profundidad exacta, el ángulo del trazo y la calidad del pigmento. Un microblading ejecutado por una Master sigue siendo el estándar de oro.
              </p>
            </div>

            <div className="minimal-card">
              <span className="tag-luxury">Mito 2 · “Se ve falso o tatuado”</span>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem" }}>
                El miedo #1: que no sea natural
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--white-65)", lineHeight: 1.7 }}>
                Cuando ves cejas marcadas o artificiales, fue un mal diseño o demasiada profundidad. Con compás áureo dibujamos vello por vello siguiendo tu dirección natural de crecimiento, logrando un resultado imperceptible.
              </p>
            </div>

            <div className="minimal-card">
              <span className="tag-luxury">Mito 3 · “Se pone rojo o gris”</span>
              <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.6rem" }}>
                Pigmentos estables sin virajes
              </h3>
              <p style={{ fontSize: "0.85rem", color: "var(--white-65)", lineHeight: 1.7 }}>
                Usamos pigmentos biocompatibles libres de metales pesados y trabajamos en la capa superficial correcta. Así el color se atenúa suavemente con los meses sin tornarse rojo, azul ni gris.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM SHOWCASE CON LOS 2 VIDEOS REALES */}
      <InstagramShowcase />

      {/* SERVICIOS MINIMALISTAS */}
      <section id="servicios" className="section-padding">
        <div className="container">
          <div style={{ maxWidth: "640px", margin: "0 auto 3rem", textAlign: "center" }}>
            <span className="tag-luxury">Especialidades</span>
            <h2 className="h2-editorial">¿Qué tratamiento necesitas?</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--white-65)", marginTop: "0.6rem" }}>
              En tu evaluación previa te recomendamos la técnica ideal según tu tipo de piel y objetivo.
            </p>
          </div>

          <div className="grid-3">
            {mainServices.map((srv) => (
              <article
                key={srv.slug}
                className="minimal-card"
                style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1.25rem" }}
              >
                <div>
                  <span className="tag-luxury">{srv.category}</span>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", color: "#FFF", marginBottom: "0.45rem" }}>
                    {srv.name}
                  </h3>
                  <p style={{ fontSize: "0.84rem", color: "var(--white-65)", lineHeight: 1.65, marginBottom: "0.85rem" }}>
                    {srv.description}
                  </p>
                  <p style={{ fontSize: "0.76rem", color: "var(--rose-light)" }}>
                    Ideal para: {srv.idealFor}
                  </p>
                </div>

                <div style={{ borderTop: "1px solid var(--rose-border)", paddingTop: "1rem" }}>
                  <p style={{ fontSize: "1.05rem", fontWeight: 700, color: "#FFF", marginBottom: "0.85rem" }}>
                    {srv.priceClp}{" "}
                    <span style={{ fontSize: "0.72rem", fontWeight: 400, color: "var(--white-65)" }}>
                      · Retoque día {srv.retouchDays}
                    </span>
                  </p>
                  <div style={{ display: "flex", gap: "0.6rem" }}>
                    <Link href={`/agendar?servicio=${srv.slug}`} className="btn-gold" style={{ flex: 1, padding: "0.65rem 1rem" }}>
                      Agendar
                    </Link>
                    <Link href={`/servicios/${srv.slug}`} className="btn-outline-gold" style={{ padding: "0.65rem 1rem" }}>
                      Ver más
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {secondaryServices.map((spa) => (
            <div
              key={spa.slug}
              className="minimal-card"
              style={{
                marginTop: "2rem",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div style={{ maxWidth: "660px" }}>
                <span className="tag-luxury" style={{ color: "var(--white-65)" }}>Servicio Complementario</span>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700 }}>{spa.name} · {spa.priceClp}</h3>
                <p style={{ fontSize: "0.83rem", color: "var(--white-65)", marginTop: "0.25rem" }}>{spa.description}</p>
              </div>
              <Link href={`/agendar?servicio=${spa.slug}`} className="btn-outline-gold">
                Reservar Spa de Cejas
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* POR QUÉ JACQUELINE: TRAYECTORIA EDITORIAL ESTILO GALERÍA */}
      <section className="section-padding bg-surface-dark">
        <div className="container">
          <div style={{ maxWidth: "680px", margin: "0 auto 3.5rem", textAlign: "center" }}>
            <span className="tag-luxury">Autoridad & Reconocimientos</span>
            <h2 className="h2-editorial">El rigor detrás de cada mirada</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--white-65)", marginTop: "0.6rem", lineHeight: 1.7 }}>
              Cada trazo está respaldado por victorias en los escenarios de PMU más exigentes del continente.
            </p>
            <div className="div-gold-line" />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem", maxWidth: "900px", margin: "0 auto" }}>
            {AWARDS.slice(0, 5).map((a, i) => (
              <div
                key={a.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "50px 1fr auto",
                  gap: "1.5rem",
                  alignItems: "center",
                  paddingBottom: "1.5rem",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
                }}
              >
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", fontWeight: 700, color: "var(--rose-light)", opacity: 0.7 }}>
                  0{i + 1}
                </span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.2rem" }}>
                    <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--rose-gold)" }}>{a.badge}</span>
                    <span style={{ fontSize: "0.74rem", color: "var(--white-40)" }}>· {a.year}</span>
                  </div>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#FFF", marginBottom: "0.25rem" }}>
                    {a.title}
                  </h3>
                  <p style={{ fontSize: "0.82rem", color: "var(--white-65)" }}>
                    {a.event} — {a.role}
                  </p>
                </div>
                <div>
                  <a
                    href={a.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-gold"
                    style={{ fontSize: "0.72rem", padding: "0.45rem 0.9rem" }}
                  >
                    Verificar ↗
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: "3rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/premios" className="btn-gold">Ver Palmarés Completo</Link>
            <Link href="/certificaciones" className="btn-outline-gold">Ver Certificaciones PhiAcademy</Link>
          </div>
        </div>
      </section>

      {/* SEDES Y FAQ */}
      <section className="section-padding">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: "4rem" }}>
            <div className="minimal-card">
              <span className="tag-luxury">Sede Principal</span>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", marginBottom: "0.4rem" }}>Providencia</h3>
              <p style={{ fontSize: "0.83rem", color: "var(--white-65)", marginBottom: "1rem" }}>
                A pasos del Metro Pedro de Valdivia. Atención continua.
              </p>
              <Link href="/micropigmentacion-providencia" className="btn-outline-gold" style={{ width: "100%" }}>
                Ver Sede Providencia
              </Link>
            </div>

            <div className="minimal-card">
              <span className="tag-luxury">Región Metropolitana</span>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", marginBottom: "0.4rem" }}>Santiago</h3>
              <p style={{ fontSize: "0.83rem", color: "var(--white-65)", marginBottom: "1rem" }}>
                Conectividad directa desde todo Santiago para tratamientos de autor.
              </p>
              <Link href="/micropigmentacion-santiago" className="btn-outline-gold" style={{ width: "100%" }}>
                Ver Micropigmentación Santiago
              </Link>
            </div>

            <div className="minimal-card">
              <span className="tag-luxury">Norte de Chile</span>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.15rem", marginBottom: "0.4rem" }}>Antofagasta</h3>
              <p style={{ fontSize: "0.83rem", color: "var(--white-65)", marginBottom: "1rem" }}>
                Jornadas periódicas con cupos limitados y reserva anticipada.
              </p>
              <Link href="/micropigmentacion-antofagasta" className="btn-outline-gold" style={{ width: "100%" }}>
                Ver Jornadas Antofagasta
              </Link>
            </div>
          </div>

          <div style={{ maxWidth: "780px", margin: "0 auto" }}>
            <h2 className="h2-editorial text-center" style={{ marginBottom: "2rem" }}>Preguntas Frecuentes</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {FAQS.map((faq) => (
                <details key={faq.q} className="minimal-card" style={{ padding: "1.25rem 1.5rem", cursor: "pointer" }}>
                  <summary style={{ fontWeight: 600, fontSize: "0.92rem", color: "#FFF" }}>{faq.q}</summary>
                  <p style={{ fontSize: "0.85rem", color: "var(--white-65)", marginTop: "0.75rem", lineHeight: 1.7 }}>
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
