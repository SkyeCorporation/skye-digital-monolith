// Static export for any web host: `npm run build:web` writes the finished site to SkyeWeb/.
// vite.config.ts stays as it is for the Lovable editor.
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    tanstackStart({
      pages: [{ path: "/" }, { path: "/community" }, { path: "/contact" }],
      prerender: { enabled: true, crawlLinks: true },
    }),
    viteReact(),
  ],
});
