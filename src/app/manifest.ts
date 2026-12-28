import type { MetadataRoute } from "next";
export default (): MetadataRoute.Manifest => ({ name: "Mindshift Counselling & Well-being", short_name: "Mindshift", start_url: "/", display: "browser", background_color: "#fcfbfd", theme_color: "#41625a", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] });
