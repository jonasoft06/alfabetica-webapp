import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // URLs de la página anterior (WordPress) que Google aún tiene registradas.
  async redirects() {
    return [
      { source: "/cotiza", destination: "/cotizador", permanent: true },
      { source: "/contacto", destination: "/#contacto", permanent: true },
    ];
  },
};

export default nextConfig;