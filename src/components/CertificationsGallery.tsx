"use client";

import { useState } from "react";
import Link from "next/link";
import { CERTIFICATIONS } from "@/lib/site-data";

type CertItem = (typeof CERTIFICATIONS)[number];

export default function CertificationsGallery() {
  const [selected, setSelected] = useState<CertItem | null>(null);

  return (
    <>
      <div className="grid-3">
        {CERTIFICATIONS.map((c) => (
          <article
            key={c.key}
            className="card-frosted"
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "1rem" }}
          >
            <div>
              <span className="tag-luxury">{c.badge}</span>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", marginBottom: "0.4rem" }}>
                {c.title}
              </h2>
              <p style={{ fontSize: "0.74rem", color: "var(--rose-light)", marginBottom: "0.85rem" }}>
                Código: {c.code} · {c.date}
              </p>
              <button
                type="button"
                onClick={() => setSelected(c)}
                style={{
                  display: "block",
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  marginBottom: "1rem",
                }}
                aria-label={`Ampliar certificado ${c.title}`}
              >
                <img
                  src={c.image}
                  alt={`Certificado ${c.title} Jacqueline Barraza`}
                  style={{
                    width: "100%",
                    borderRadius: "0.6rem",
                    border: "1px solid var(--rose-border)",
                    display: "block",
                  }}
                />
              </button>
              <p style={{ fontSize: "0.82rem", color: "var(--white-90)", marginBottom: "0.5rem" }}>
                <strong>¿Qué es?</strong> {c.whatIs}
              </p>
              <p style={{ fontSize: "0.82rem", color: "var(--white-65)" }}>
                <strong>Beneficio clínico:</strong> {c.whyPro}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelected(c)}
              className="btn-outline-gold"
              style={{ width: "100%", fontSize: "0.75rem", padding: "0.55rem 1rem" }}
            >
              Ver Diploma y Detalles ↗
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(8, 8, 10, 0.88)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="card-frosted"
            style={{
              maxWidth: "740px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              borderColor: "var(--rose-gold)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", marginBottom: "1rem" }}>
              <div>
                <span className="tag-luxury">{selected.badge}</span>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.45rem", color: "#FFF" }}>
                  {selected.title}
                </h3>
                <p style={{ fontSize: "0.78rem", color: "var(--rose-light)" }}>
                  Código verificable: {selected.code} · {selected.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="btn-outline-gold"
                style={{ padding: "0.4rem 0.8rem", fontSize: "0.75rem" }}
              >
                ✕ Cerrar
              </button>
            </div>

            <img
              src={selected.image}
              alt={`Diploma ampliado ${selected.title}`}
              style={{
                width: "100%",
                borderRadius: "0.75rem",
                border: "1px solid var(--rose-border)",
                marginBottom: "1.25rem",
              }}
            />

            <p style={{ fontSize: "0.88rem", color: "var(--white-90)", lineHeight: 1.7, marginBottom: "0.75rem" }}>
              <strong>Respaldo Técnico:</strong> {selected.whatIs}
            </p>
            <p style={{ fontSize: "0.88rem", color: "var(--white-65)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              <strong>Beneficio para ti:</strong> {selected.whyPro}
            </p>

            <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap" }}>
              <Link href="/agendar" className="btn-gold">
                Agendar con Especialista Certificada
              </Link>
              <button type="button" onClick={() => setSelected(null)} className="btn-outline-gold">
                Volver a Certificaciones
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
