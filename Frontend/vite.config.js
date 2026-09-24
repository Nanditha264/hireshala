import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],

  // Allow Cloudflare Tunnel URLs for testing
  server: {
    allowedHosts: true,
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (
              id.includes("react-dom") ||
              id.includes("react-router-dom") ||
              id.includes("react/")
            ) {
              return "vendor-react";
            }

            if (
              id.includes("lucide-react") ||
              id.includes("react-icons")
            ) {
              return "vendor-icons";
            }

            if (id.includes("gsap")) {
              return "vendor-gsap";
            }

            if (
              id.includes("axios") ||
              id.includes("zod") ||
              id.includes("react-hook-form")
            ) {
              return "vendor-utils";
            }

            return "vendor-others";
          }
        },
      },
    },
  },
});