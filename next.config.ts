import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Proyectos que no son del reto 2026: sus fichas se retiraron de esta web por ahora (se añadirán más adelante).
  // Redirección temporal (307) a cada app para no dejar 404 en Google ni en los enlaces ya compartidos.
  redirects: async () => [
    { source: "/projects/lavatype", destination: "https://lavalamp-typo.vercel.app", permanent: false },
    { source: "/projects/llavero", destination: "https://llavero-two.vercel.app", permanent: false },
    { source: "/projects/destinos-docentes", destination: "https://destinos-docentes.vercel.app", permanent: false },
    { source: "/projects/puntitos", destination: "https://puntitos-puce.vercel.app", permanent: false },
    { source: "/projects/parle-et-joue", destination: "https://frances-voz.vercel.app", permanent: false },
  ],
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
};

export default nextConfig;
