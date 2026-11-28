import Link from "next/link";
import { AWARDS, SITE_CONFIG } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--rose-border)", background: "#040406", padding: "3.5rem 0 2.5rem" }}>
      <div className="container">
        <div className="grid-3" style={{ marginBottom: "2.5rem" }}>
          <div>
            <p style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", fontWeight: 800, color: "#FFF" }}>
              JACQUELINE BARRAZA
            </p>
            <p style={{ fontSize: "0.78rem", color: "var(--white-65)", marginTop: "0.4rem" }}>
              Master en Micropigmentación & Triple Royal Artist PhiAcademy. Campeona #1 WinArt y 2° Lugar WULOP Chile 2026.
            </p>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginTop: "1rem" }}>
              <a href={SITE_CONFIG.rrssHubUrl} target="_blank" rel="noopener noreferrer" className="pill-badge" style={{ textDecoration: "none" }}>
                Todas sus RRSS →
              </a>
              <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="pill-badge" style={{ textDecoration: "none" }}>
                Instagram
              </a>
              <a href={SITE_CONFIG.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="pill-badge" style={{ textDecoration: "none" }}>
                Google Maps 5.0 ★
              </a>
            </div>
          </div>

          <div>
            <p className="tag-luxury">Sedes & Servicios SEO</p>
            <ul style={{ listStyle: "none", fontSize: "0.82rem", color: "var(--white-65)", lineHeight: 2 }}>
              <li><Link href="/micropigmentacion-providencia">Micropigmentación Providencia</Link></li>
              <li><Link href="/micropigmentacion-santiago">Micropigmentación Santiago</Link></li>
              <li><Link href="/micropigmentacion-antofagasta">Micropigmentación Antofagasta</Link></li>
              <li><Link href="/servicios/hair-strokes">Hair Strokes (Actualización 2026)</Link></li>
              <li><Link href="/servicios/microlabial">Microlabial & Delineado de Ojos</Link></li>
            </ul>
          </div>

          <div>
            <p className="tag-luxury">Congresos & Avales Internacionales</p>
            <ul style={{ listStyle: "none", fontSize: "0.78rem", color: "var(--white-65)", lineHeight: 1.9 }}>
              {AWARDS.slice(0, 6).map((award) => (
                <li key={award.id}>
                  <a href={award.officialUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
                    {award.officialLabel}: {award.role}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "1.25rem", textAlign: "center", fontSize: "0.72rem", color: "var(--white-40)" }}>
          © {new Date().getFullYear()} Jacqueline Barraza Studio & Master Academy · Providencia, Santiago & Antofagasta · {SITE_CONFIG.phoneDisplay}
        </div>
      </div>
    </footer>
  );
}
