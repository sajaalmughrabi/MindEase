import type { MetadataRoute } from "next";

/**
 * Web app manifest, served at /manifest.webmanifest.
 *
 * start_url is "/" on purpose: the proxy sends it to the visitor's saved language (NEXT_LOCALE
 * cookie) or their browser language, so the installed app opens in Arabic or English as chosen.
 * The brand name is Latin in both languages, as in the site header.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "MindEase",
    short_name: "MindEase",
    description:
      "Digital psychological first aid and mental wellness for university students. منصة رقمية للإسعافات النفسية الأولية والعافية النفسية لطلبة الجامعات.",
    lang: "en",
    dir: "auto",
    start_url: "/",
    scope: "/",
    display: "standalone",
    // Warm Cream: matches the header and the page background, so launch and status bar feel seamless.
    background_color: "#F7F5EF",
    theme_color: "#F7F5EF",
    categories: ["health", "education", "lifestyle"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "SOS Relief · الدعم الفوري",
        short_name: "SOS",
        url: "/sos",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
