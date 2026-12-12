import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dr Mahmoud Qalalwa — Orthodontiste Tunis",
    short_name: "Dr Qalalwa Ortho",
    description:
      "Cabinet d'orthodontie et orthopédie dento-faciale à Aïn Zaghouan Nord, Tunis (en face Hôpital Mongi Slim). Aligneurs invisibles et bagues.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0e63f3",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
