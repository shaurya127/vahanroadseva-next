import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "VahanRoadSeva",
    short_name: "VahanRoadSeva",
    description: "Verified mechanics, towing, cranes, tyre and battery shops within 15 km. One call, no middleman.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#1f6bff",
    lang: "gu-IN",
    icons: [
      { src: "/assets/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/assets/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
