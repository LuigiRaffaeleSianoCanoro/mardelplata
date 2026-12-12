import type { NextConfig } from "next";

// CSP compatible con el sitio estático: scripts inline del boot de tema y de
// Next, estilos de Tailwind, tiles de OSM, Supabase, Analytics y el iframe de huevsite.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://huevsite.io https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://tile.openstreetmap.org https://*.openstreetmap.org https://vitals.vercel-insights.com",
  "frame-src 'self' https://huevsite.io",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(self), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Vercel auto-optimiza (AVIF/WebP, sizes responsive). El flag estaba
    // forzando que se sirvan los originales y eso dolia en mobile.
    formats: ["image/avif", "image/webp"],
    // Default deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840].
    // Agregamos 1440 para que iPhones DPR 3 con viewport ~400-480 caigan
    // ahi en vez de saltar al 1920 (~138KB para un hero mobile).
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
};

export default nextConfig;
