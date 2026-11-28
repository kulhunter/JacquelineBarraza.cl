import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-data";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.7rem" }}>
          <span className="brand-mono">JB</span>
          <div>
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "0.85rem",
                fontWeight: 800,
                color: "#FFF",
                display: "block",
                letterSpacing: "0.08em",
              }}
            >
              JACQUELINE BARRAZA
            </span>
            <span style={{ fontSize: "0.56rem", color: "var(--white-65)", display: "block", letterSpacing: "0.14em" }}>
              STUDIO & MASTER ACADEMY
            </span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Navegación principal">
          <Link href="/micropigmentacion-providencia">Providencia</Link>
          <Link href="/micropigmentacion-antofagasta">Antofagasta</Link>
          <Link href="/premios">Premios</Link>
          <Link href="/certificaciones">Certificaciones</Link>
          <Link href="/jb-academy">JB Academy</Link>
          <Link
            href="/academia"
            style={{
              color: "var(--rose-light)",
              fontWeight: 700,
              padding: "0.25rem 0.6rem",
              borderRadius: "0.35rem",
              background: "var(--rose-gold-subtle)",
              border: "1px solid var(--rose-border)",
            }}
          >
            🎓 Ingresar a Academia
          </Link>
          <Link
            href="/admin"
            style={{
              color: "var(--white-90)",
              fontWeight: 600,
              padding: "0.25rem 0.55rem",
              borderRadius: "0.35rem",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            ⚙️ Admin Panel
          </Link>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <a
            href={SITE_CONFIG.googleBusinessUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              textDecoration: "none",
              fontSize: "0.68rem",
              fontWeight: 600,
              color: "var(--rose-light)",
              background: "var(--rose-gold-subtle)",
              border: "1px solid var(--rose-border)",
              padding: "0.35rem 0.7rem",
              borderRadius: "999px",
            }}
          >
            5.0 ★ Google
          </a>
          <Link href="/agendar" className="btn-gold" style={{ padding: "0.55rem 1rem", fontSize: "0.7rem" }}>
            Agendar Hora
          </Link>
        </div>
      </div>
    </header>
  );
}
