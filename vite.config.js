import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    open: true,   // 👈 this makes Vite auto-open browser
    port: 5173,   // (optional) you can change the port if needed
  },
});
