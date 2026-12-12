import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vorexa",
    short_name: "Vorexa",
    description:
      "AI project delivery studio for commercial property and operations teams.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b131e",
    theme_color: "#0b131e",
    icons: [{ src: "/brand/studio-v.png", sizes: "384x384", type: "image/png" }],
  };
}
