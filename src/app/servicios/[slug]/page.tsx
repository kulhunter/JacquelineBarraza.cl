import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES } from "@/lib/site-data";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const srv = SERVICES.find((s) => s.slug === slug);
  if (!srv) return {};
  return {
    title: `${srv.name} en Providencia, Santiago y Antofagasta`,
    description: `${srv.description} Retoque programado al día ${srv.retouchDays}.`,
    alternates: { canonical: `/servicios/${srv.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const srv = SERVICES.find((s) => s.slug === slug);
  if (!srv) notFound();

  const reminderDay = Math.max(1, srv.retouchDays - srv.reminderLeadDays);

  return (
    <section className="section-padding" style={{ paddingTop: "3.5rem" }}>
      <div className="container">
        <Link href="/#servicios" style={{ fontSize: "0.8rem", color: "var(--rose-light)", textDecoration: "none" }}>
          ← Volver a Servicios
        </Link>

        <div className="grid-2" style={{ marginTop: "1.5rem", alignItems: "center" }}>
          <div>
            <span className="pill-badge" style={{ marginBottom: "0.9rem" }}>
              {srv.category} · {srv.tagline}
            </span>
            <h1 className="h1-hero">{srv.name}</h1>
            <p style={{ fontSize: "0.95rem", color: "var(--white-90)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
              {srv.description}
            </p>

            <div className="card-frosted" style={{ marginBottom: "1.5rem" }}>
              <p className="tag-luxury">Beneficios &amp; Seguimiento Clínico</p>
              <ul style={{ listStyle: "none", fontSize: "0.86rem", color: "var(--white-90)", lineHeight: 2 }}>
                {srv.benefits.map((b) => (
                  <li key={b}>✔ {b}</li>
                ))}
                <li>
                  📅 <strong>Retoque calculado:</strong> Día {srv.retouchDays} (recordatorio automático el día {reminderDay}).
                </li>
                <li>⏱️ <strong>Duración de sesión:</strong> {srv.durationMinutes} minutos</li>
                <li>✨ <strong>Ideal para:</strong> {srv.idealFor}</li>
              </ul>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <p style={{ fontSize: "1.4rem", fontWeight: 900, color: "var(--champagne-gold)" }}>{srv.priceClp}</p>
                <p style={{ fontSize: "0.75rem", color: "var(--white-65)" }}>
                  Abono de reserva: ${new Intl.NumberFormat("es-CL").format(srv.depositClp)} CLP
                </p>
              </div>
              <Link href={`/agendar?servicio=${srv.slug}`} className="btn-gold">
                Agendar {srv.shortName}
              </Link>
            </div>
          </div>

          <div
            style={{
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid var(--rose-border)",
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            <img
              src={srv.image}
              alt={`${srv.name} por Jacqueline Barraza`}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
