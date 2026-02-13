import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Taxidrift",
    short_name: "Taxidrift",
    description:
      "Taxidrift digitaliserar taxi- och åkeribolag med tidsrapportering, schemaläggning och fordonshantering.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#0b1220",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
    ],
  };
}
