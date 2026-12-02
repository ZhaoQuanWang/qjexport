import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// 沙箱/托管平台通过 PORT 注入端口，默认 3000
const port = Number(process.env.PORT) || 3000

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: '0.0.0.0',
    port,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port,
    allowedHosts: true,
  },
});
