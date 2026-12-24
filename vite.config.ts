import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { seoPlugin } from "./seo-plugin.ts";

// Set SITE_URL to override; on Vercel the production domain is picked up automatically.
const domain = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
const siteUrl = domain && `https://${domain.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

export default defineConfig({
  plugins: [react(), tsconfigPaths(), tailwindcss(), seoPlugin(siteUrl)],
  define: { __SITE_URL__: JSON.stringify(siteUrl) },
  server: {
    host: true,
  },
});
