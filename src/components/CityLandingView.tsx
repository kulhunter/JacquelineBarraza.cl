import Link from "next/link";
import InstagramShowcase from "@/components/InstagramShowcase";
import { AWARDS, SERVICES, SITE_CONFIG } from "@/lib/site-data";

interface CityLandingProps {
  cityName: string;
  titleTag: string;
  headline: string;
  subheadline: string;
  addressText: string;
  localPitch: string;
  sedeParam: "Providencia, Santiago" | "Antofagasta";
}

export default function CityLandingView({
  cityName,
  headline,
  subheadline,
  addressText,
  localPitch,
  sedeParam,
}: CityLandingProps) {
  const mainServices = SERVICES.filter((s) => !s.isSecondary);

  return (
    <>
      <section className="section-padding" style={{ paddingTop: "3.5rem" }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: "center", gap: "3rem" }}>
            <div>
              <span className="pill-badge" style={{ marginBottom: "1rem" }}>
                📍 {cityName} · Atención por Jacqueline Barraza
              </span>
              <h1 className="h1-hero">{headline}</h1>
              <p style={{ fontSize: "1rem", color: "var(--white-90)", marginBottom: "0.85rem" }}>
                {subheadline}
              </p>
              <p style={{ fontSize: "0.9rem", color: "var(--white-65)", lineHeight: 1.75, marginBottom: "1.75rem" }}>
                {localPitch}
              </p>

              <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
                <Link href={`/agendar?sede=${encodeURIComponent(sedeParam)}`} className="btn-gold">
                  Agendar Hora en {cityName}
                </Link>
                <a href={SITE_CONFIG.whatsappShort} target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
                  Evaluación por Foto Gratis
                </a>
              </div>
            </div>

            <div className="minimal-card">
              <span className="tag-luxury">Autoridad en {cityName}</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "0.75rem" }}>
                ¿Por qué Jacqueline Barraza?
              </h2>
              <p style={{ fontSize: "0.82rem", color: "var(--white-65)", marginBottom: "1rem" }}>
                Ubicación: <strong className="text-white">{addressText}</strong>
              </p>
              <ul style={{ listStyle: "none", fontSize: "0.84rem", color: "var(--white-90)", lineHeight: 1.95 }}>
                {AWARDS.slice(0, 6).map((a) => (
                  <li key={a.id}>
                    {a.badge} — <strong>{a.title}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <InstagramShowcase />

      <section className="section-padding">
        <div className="container">
          <div className="text-center" style={{ maxWidth: "640px", margin: "0 auto 2.5rem" }}>
            <span className="tag-luxury">Tratamientos Disponibles</span>
            <h2 className="h2-editorial">Servicios en {cityName}</h2>
          </div>

          <div className="grid-3">
            {mainServices.map((srv) => (
              <div key={srv.slug} className="minimal-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}>
                <div>
                  <span className="tag-luxury">{srv.category}</span>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", marginBottom: "0.45rem" }}>
                    {srv.name}
                  </h3>
                  <p style={{ fontSize: "0.83rem", color: "var(--white-65)", lineHeight: 1.65 }}>
                    {srv.description}
                  </p>
                </div>
                <div>
                  <p style={{ fontWeight: 700, marginBottom: "0.8rem" }}>{srv.priceClp}</p>
                  <Link
                    href={`/agendar?sede=${encodeURIComponent(sedeParam)}&servicio=${srv.slug}`}
                    className="btn-gold"
                    style={{ width: "100%" }}
                  >
                    Reservar en {cityName}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
