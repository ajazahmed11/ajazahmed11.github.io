import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Configured for GitHub Pages user site (https://ajazahmed11.github.io).
// If hosted under a project subpath instead, update `base` to "/<repo-name>/".
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
});
