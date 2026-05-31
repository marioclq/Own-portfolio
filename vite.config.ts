import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// Project Pages serve under /<repo>/, so the production base must match the
// repository name. Dev stays at root for a clean localhost path.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/Own-portfolio/" : "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
