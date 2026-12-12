import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vorexa",
    short_name: "Vorexa",
    description:
      "AI project delivery studio for commercial property and operations teams.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f3eb",
    theme_color: "#192e25",
    icons: [{ src: "/brand/studio-mark.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
