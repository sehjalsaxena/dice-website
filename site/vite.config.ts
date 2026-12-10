import { copyFileSync, existsSync } from "node:fs"
import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

function spaFallback404Plugin(): Plugin {
  return {
    name: "spa-fallback-404",
    closeBundle() {
      const distDir = resolve(import.meta.dirname, "./dist")
      const indexHtml = resolve(distDir, "index.html")
      const notFoundHtml = resolve(distDir, "404.html")
      if (existsSync(indexHtml)) {
        copyFileSync(indexHtml, notFoundHtml)
      }
    },
  }
}

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), spaFallback404Plugin()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/motion")) return "vendor-motion"
          if (id.includes("node_modules/radix-ui")) return "vendor-radix"
          if (
            id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom") ||
            id.includes("node_modules/react-router")
          ) {
            return "vendor-react"
          }
          if (id.includes("node_modules/lucide-react")) return "vendor-icons"
          return undefined
        },
      },
    },
  },
})
