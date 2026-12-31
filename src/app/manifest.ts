import type { MetadataRoute } from "next";
import { clinic } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: clinic.name, short_name: "Mahaveer Dental", start_url: "/", display: "browser",
    background_color: "#f8f4eb", theme_color: "#0a1a38",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  };
}
