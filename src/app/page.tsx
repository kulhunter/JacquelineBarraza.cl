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
      <section className="section-padding watercolor-bleed" style={{ paddingTop: "3.5rem", paddingBottom: "4.5rem" }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="grid-2" style={{ alignItems: "center", gap: "3.5rem" }}>
            <div className="reveal-up">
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
              <div className="portrait-canvas-wrapper" style={{ position: "relative" }}>
                <img
                  src="/images/jacqueline-barraza-master.png"
                  alt="Jacqueline Barraza especialista en microblading y micropigmentación en Providencia Santiago y Antofagasta"
                  style={{
                    width: "100%",
                    maxWidth: "390px",
                    height: "auto",
                    borderRadius: "1.25rem",
                    display: "block",
                    margin: "0 auto",
                    border: "1px solid var(--rose-border)",
                    boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
                  }}
                />
                <div
                  className="pill-badge"
                  style={{
                    position: "absolute",
                    top: "1rem",
                    left: "-0.75rem",
                    zIndex: 2,
                    background: "rgba(8,8,10,0.88)",
                    backdropFilter: "blur(10px)",
                    borderColor: "var(--rose-gold)",
                  }}
                >
                  🏆 #1 WinArt 2026
                </div>
                <div
                  className="pill-badge"
                  style={{
                    position: "absolute",
                    bottom: "1.25rem",
                    right: "-0.75rem",
                    zIndex: 2,
                    background: "rgba(8,8,10,0.88)",
                    backdropFilter: "blur(10px)",
                    borderColor: "var(--rose-gold)",
                  }}
                >
                  ⭐ 5.0 Google · Triple Royal Artist
                </div>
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

      {/* EL MÉTODO CLÍNICO JACQUELINE BARRAZA (4 PASOS) */}
      <section className="section-padding bg-surface-dark watercolor-bleed">
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ maxWidth: "680px", margin: "0 auto 3.5rem", textAlign: "center" }}>
            <span className="tag-luxury">Protocolo Exclusivo</span>
            <h2 className="h2-editorial">El Método Clínico Jacqueline Barraza</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--white-65)", marginTop: "0.6rem", lineHeight: 1.7 }}>
              Cuatro etapas diseñadas para garantizar simetría anatómica, estabilidad cromática y una cicatrización impecable.
            </p>
            <div className="div-gold-line" />
          </div>

          <div className="grid-4">
            {[
              {
                step: "01",
                title: "Visagismo & Compás Áureo",
                desc: "Medición facial milimétrica con proporción Phi (1.618). Dibujamos el diseño previo a lápiz y no tocamos la piel hasta que apruebes el resultado frente al espejo.",
              },
              {
                step: "02",
                title: "Colorimetría Biocompatible",
                desc: "Diagnóstico de subtono (frío, neutro o cálido) y fototipo de piel. Formulamos pigmentos certificados libres de metales pesados para evitar virajes a rojo o gris.",
              },
              {
                step: "03",
                title: "Micro-trazo Nanométrico",
                desc: "Implantación superficial en epidermis/dermis papilar con presión controlada y material 100% estéril descartable, respetando la dirección real de tu vello.",
              },
              {
                step: "04",
                title: "Aftercare & Retoque Programado",
                desc: "Te entregamos tu kit de cuidados post-tratamiento, seguimiento directo por WhatsApp y agendamiento automático de tu retoque entre el día 30 y 45.",
              },
            ].map((item) => (
              <article key={item.step} className="minimal-card" style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "var(--rose-light)",
                    opacity: 0.85,
                    lineHeight: 1,
                  }}
                >
                  {item.step}
                </span>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.02rem", color: "#FFF" }}>{item.title}</h3>
                <p style={{ fontSize: "0.82rem", color: "var(--white-65)", lineHeight: 1.7 }}>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ¿ERES CANDIDATA IDEAL? VS CONTRAINDICACIONES */}
      <section className="section-padding">
        <div className="container">
          <div style={{ maxWidth: "680px", margin: "0 auto 3rem", textAlign: "center" }}>
            <span className="tag-luxury">Seguridad Médica &amp; Transparencia</span>
            <h2 className="h2-editorial">¿Eres Candidata Ideal?</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--white-65)", marginTop: "0.6rem" }}>
              La excelencia clínica también significa saber cuándo recomendar esperar o derivar a evaluación previa.
            </p>
            <div className="div-gold-line" />
          </div>

          <div className="grid-2">
            <div className="card-frosted" style={{ borderColor: "rgba(130, 214, 165, 0.25)" }}>
              <span className="tag-luxury" style={{ color: "#82d6a5" }}>✔ Candidata Ideal</span>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", marginBottom: "1rem" }}>
                Tu piel está lista para el tratamiento si:
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem", fontSize: "0.85rem", color: "var(--white-90)" }}>
                <li>✔ Buscas corregir asimetrías, calvas o pérdida de densidad por depilación excesiva o alopecia.</li>
                <li>✔ Deseas despertar con cejas, ojos o labios definidos con acabado natural y sin maquillaje diario.</li>
                <li>✔ No tienes procedimientos recientes o enviaste tu foto previa para evaluar si es posible cubrir o neutralizar.</li>
                <li>✔ Puedes cumplir 7 días de cuidados post-tratamiento (evitar piscina, sauna, sol directo y maquillaje en la zona).</li>
              </ul>
            </div>

            <div className="card-frosted" style={{ borderColor: "rgba(216, 155, 150, 0.35)" }}>
              <span className="tag-luxury" style={{ color: "var(--rose-gold)" }}>✕ Contraindicaciones Temporales o Médicas</span>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", marginBottom: "1rem" }}>
                Debes postergar o consultar antes si presentas:
              </h3>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.7rem", fontSize: "0.85rem", color: "var(--white-65)" }}>
                <li>✕ Embarazo o lactancia exclusiva (se recomienda esperar por cambios hormonales y retención de pigmento).</li>
                <li>✕ Uso reciente de Isotretinoína (Roaccutan) en los últimos 6 meses o ácidos/retinoides activos en la zona.</li>
                <li>✕ Diabetes descompensada, trastornos de coagulación, uso de anticoagulantes o tendencia severa a queloides.</li>
                <li>✕ Dermatitis activa, heridas abiertas, herpes labial activo (en el caso de Microlabial) o quimioterapia en curso.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GUÍA DE CICATRIZACIÓN DÍAS 1–30 */}
      <section className="section-padding bg-surface-dark">
        <div className="container">
          <div style={{ maxWidth: "680px", margin: "0 auto 3rem", textAlign: "center" }}>
            <span className="tag-luxury">Proceso Real Post-Sesión</span>
            <h2 className="h2-editorial">Guía de Cicatrización: Días 1 al 30</h2>
            <p style={{ fontSize: "0.9rem", color: "var(--white-65)", marginTop: "0.6rem" }}>
              Conocer cada etapa evita sustos innecesarios y asegura que el pigmento fije en su tono exacto.
            </p>
            <div className="div-gold-line" />
          </div>

          <div className="grid-4">
            {[
              {
                days: "Días 1 – 3",
                phase: "Oxidación Inicial",
                desc: "El tono se ve un 30% a 40% más intenso y definido por la oxidación superficial y leve inflamación. Es completamente normal.",
              },
              {
                days: "Días 4 – 7",
                phase: "Micro-descamación",
                desc: "La piel comienza a regenerarse formando una película muy fina. Regla de oro: NO rascar ni retirar las cascaritas manualmente.",
              },
              {
                days: "Días 8 – 14",
                phase: "Efecto Fantasma",
                desc: "La capa nueva de piel cubre el pigmento y puede parecer que se aclaró demasiado. Ten paciencia: el color está aflorando.",
              },
              {
                days: "Días 15 – 30",
                phase: "Tono Real & Retoque",
                desc: "El pigmento estabiliza su color y suavidad definitiva. Entre el día 30 y 45 realizamos el retoque de perfeccionamiento.",
              },
            ].map((stage) => (
              <div key={stage.days} className="minimal-card" style={{ borderTop: "2px solid var(--rose-gold)" }}>
                <span className="pill-badge" style={{ marginBottom: "0.75rem" }}>{stage.days}</span>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", color: "#FFF", marginBottom: "0.5rem" }}>
                  {stage.phase}
                </h3>
                <p style={{ fontSize: "0.82rem", color: "var(--white-65)", lineHeight: 1.7 }}>{stage.desc}</p>
              </div>
            ))}
          </div>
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

          {/* Top 3 — Cards de campeona en grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
              marginBottom: "3rem",
            }}
          >
            {AWARDS.filter((a) => a.highlight).map((a, i) => (
              <div
                key={a.id}
                style={{
                  borderRadius: "1.25rem",
                  padding: "1.75rem 1.5rem",
                  background:
                    i === 0
                      ? "linear-gradient(135deg, rgba(216,155,150,0.16) 0%, rgba(14,13,16,0.9) 70%)"
                      : "linear-gradient(135deg, rgba(183,110,121,0.09) 0%, rgba(14,13,16,0.85) 70%)",
                  border: i === 0 ? "1.5px solid var(--rose-gold)" : "1px solid var(--rose-border)",
                  boxShadow:
                    i === 0
                      ? "0 20px 50px rgba(216,155,150,0.14)"
                      : "0 8px 32px rgba(0,0,0,0.35)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Número fantasma de fondo */}
                <span
                  aria-hidden
                  style={{
                    position: "absolute",
                    bottom: "0.75rem",
                    right: "1rem",
                    fontFamily: "var(--font-serif)",
                    fontSize: "5rem",
                    fontWeight: 900,
                    color: i === 0 ? "rgba(216,155,150,0.09)" : "rgba(255,255,255,0.04)",
                    lineHeight: 1,
                    pointerEvents: "none",
                    userSelect: "none",
                  }}
                >
                  {["I", "II", "III"][i]}
                </span>

                <span className="pill-badge" style={{ fontSize: "0.65rem", padding: "0.2rem 0.65rem", marginBottom: "1rem", display: "inline-block" }}>
                  {a.badge}
                </span>
                <p style={{ fontSize: "0.7rem", color: "var(--rose-light)", fontStyle: "italic", fontFamily: "var(--font-italic)", marginBottom: "0.5rem" }}>
                  {a.event} · {a.year}
                </p>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", fontWeight: 700, color: "#FFF", lineHeight: 1.3, marginBottom: "0.75rem" }}>
                  {a.title}
                </h3>
                <div style={{ height: "1px", background: "linear-gradient(90deg, var(--rose-gold), transparent)", marginBottom: "0.9rem", opacity: i === 0 ? 1 : 0.5 }} />
                <a
                  href={a.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                  style={{ fontSize: "0.68rem", padding: "0.4rem 0.85rem" }}
                >
                  {a.officialLabel} ↗
                </a>
              </div>
            ))}
          </div>

          {/* Resto en timeline compacto */}
          <div
            style={{
              borderLeft: "1px solid rgba(216,155,150,0.2)",
              paddingLeft: "1.75rem",
              display: "flex",
              flexDirection: "column",
              gap: "0",
              maxWidth: "760px",
              margin: "0 auto",
            }}
          >
            {AWARDS.filter((a) => !a.highlight).map((a, i) => (
              <div
                key={a.id}
                style={{
                  position: "relative",
                  paddingBottom: "1.75rem",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: "1.5rem",
                  alignItems: "flex-start",
                }}
              >
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    left: "calc(-1.75rem - 4px)",
                    top: "5px",
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "var(--rose-deep)",
                    border: "2px solid var(--rose-border)",
                  }}
                />
                <div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center", marginBottom: "0.3rem" }}>
                    <span className="pill-badge" style={{ fontSize: "0.62rem", padding: "0.18rem 0.55rem" }}>{a.badge}</span>
                    <span style={{ fontSize: "0.7rem", color: "var(--rose-light)", fontStyle: "italic", fontFamily: "var(--font-italic)" }}>
                      {a.event} · {a.year}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "0.98rem", fontWeight: 700, color: "#FFF", lineHeight: 1.3 }}>
                    {a.title}
                  </h3>
                </div>
                <a
                  href={a.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold"
                  style={{ fontSize: "0.66rem", padding: "0.35rem 0.75rem", whiteSpace: "nowrap" }}
                >
                  {a.officialLabel} ↗
                </a>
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
