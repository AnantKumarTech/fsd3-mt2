import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: process.env.VITE_BACKEND_URL || "http://localhost:5000",
        changeOrigin: true,
        configure(proxy) {
          // Strip browser Origin on same-origin dev proxy requests so Express CORS
          // doesn't reject http://127.0.0.1:5173 or fallback ports like :5174.
          proxy.on("proxyReq", proxyReq => {
            proxyReq.removeHeader("origin");
          });
        }
      }
    }
  }
});
