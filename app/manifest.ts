import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vorexa",
    short_name: "Vorexa",
    description:
      "AI project delivery studio for commercial property and operations teams.",
    start_url: "/",
    display: "standalone",
    background_color: "#090e1a",
    theme_color: "#090e1a",
    icons: [{ src: "/brand/studio-mark.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
