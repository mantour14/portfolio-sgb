import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // /api/... est redirigé vers Express (pas de souci de CORS en local)
    proxy: { "/api": "http://localhost:3000" },
  },
});
