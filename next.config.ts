import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/microblading-providencia.html", destination: "/micropigmentacion-providencia", permanent: true },
      { source: "/premios.html", destination: "/premios", permanent: true },
      { source: "/certificaciones.html", destination: "/certificaciones", permanent: true },
      { source: "/jb-academy.html", destination: "/jb-academy", permanent: true },
    ];
  },
};

export default nextConfig;
