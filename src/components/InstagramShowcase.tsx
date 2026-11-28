"use client";

import { useEffect } from "react";
import { SITE_CONFIG } from "@/lib/site-data";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

const FEATURED_POSTS = [
  {
    url: "https://www.instagram.com/p/DcbzvhVJcIH/",
    tag: "Resultado Natural",
    title: "“Mi mayor miedo era que no se viera natural”",
    desc: "Mira cómo el trazo pelo a pelo se funde con la ceja real, sin efecto tatuaje ni bordes rígidos.",
  },
  {
    url: "https://www.instagram.com/p/DPHPDwXDZAq/",
    tag: "Caso Real · Alopecia",
    title: "Reconstrucción total en caso de alopecia",
    desc: "Cuando no hay vello natural, la precisión del diseño y el compás áureo devuelven expresión y seguridad al rostro.",
  },
];

export default function InstagramShowcase() {
  useEffect(() => {
    const existing = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = () => window.instgrm?.Embeds.process();
      document.body.appendChild(script);
    } else {
      window.instgrm?.Embeds.process();
    }
  }, []);

  return (
    <section className="section-padding bg-surface-dark">
      <div className="container">
        <div style={{ maxWidth: "640px", margin: "0 auto 3rem", textAlign: "center" }}>
          <span className="tag-luxury">Casos Reales en Video · {SITE_CONFIG.instagramHandle}</span>
          <h2 className="h2-editorial">Resultados reales, sin filtros ni trucos</h2>
          <p style={{ fontSize: "0.92rem", color: "var(--white-65)", marginTop: "0.75rem", lineHeight: 1.7 }}>
            El mayor temor al hacerse microblading es terminar con cejas artificiales. Mira estos casos reales directamente desde el Instagram de Jacqueline.
          </p>
        </div>

        <div className="grid-2" style={{ gap: "2rem", alignItems: "start" }}>
          {FEATURED_POSTS.map((post) => (
            <div key={post.url} className="minimal-card" style={{ padding: "1.5rem" }}>
              <span className="tag-luxury" style={{ marginBottom: "0.35rem" }}>
                {post.tag}
              </span>
              <h3 style={{ fontSize: "1.08rem", fontWeight: 700, color: "#FFF", marginBottom: "0.4rem" }}>
                {post.title}
              </h3>
              <p style={{ fontSize: "0.84rem", color: "var(--white-65)", marginBottom: "1.25rem", lineHeight: 1.6 }}>
                {post.desc}
              </p>

              <div
                style={{
                  borderRadius: "0.65rem",
                  overflow: "hidden",
                  background: "#ffffff",
                  minHeight: "420px",
                }}
              >
                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={`${post.url}?utm_source=ig_embed`}
                  data-instgrm-version="14"
                  style={{
                    background: "#FFF",
                    border: 0,
                    margin: "0 auto",
                    maxWidth: "540px",
                    width: "100%",
                  }}
                >
                  <a href={post.url} target="_blank" rel="noopener noreferrer">
                    Ver publicación en Instagram
                  </a>
                </blockquote>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: "2.5rem" }}>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline-gold"
          >
            Ver más resultados en Instagram ({SITE_CONFIG.instagramHandle}) ↗
          </a>
        </div>
      </div>
    </section>
  );
}
