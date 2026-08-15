import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BioClass",
    short_name: "BioClass",
    description: "Asisten mengajar Biologi untuk guru dan siswa",
    start_url: "/",
    display: "standalone",
    background_color: "#f4faf7",
    theme_color: "#0f6b4c",
    icons: [
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
