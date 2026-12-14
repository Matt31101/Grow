import { copyFileSync, existsSync } from "node:fs"
import { resolve } from "node:path"
import { defineConfig, loadEnv } from "vite"
import react from "@vitejs/plugin-react"
import { products } from "./src/data/fallbackContent.js"

const PUBLIC_PATHS = [
  { path: "/", priority: "1.0" },
  { path: "/catalogo", priority: "0.9" },
  ...products.map((product) => ({
    path: `/catalogo/${product.slug}`,
    priority: "0.8",
  })),
  { path: "/contacto", priority: "0.7" },
]

function robotsFile(siteUrl) {
  return `User-agent: *
Allow: /
Disallow: /admin
Disallow: /admin/

Sitemap: ${siteUrl}/sitemap.xml
`
}

function sitemapFile(siteUrl) {
  const urls = PUBLIC_PATHS.map(
    ({ path, priority }) => `  <url>
    <loc>${siteUrl}${path}</loc>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`,
  ).join("\n")

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

/**
 * Genera robots.txt y sitemap.xml a partir de VITE_SITE_URL y reemplaza
 * el token __SITE_URL__ en index.html. Así el dominio se cambia en un solo
 * lugar (variable de entorno) y no queda hardcodeado en varios archivos.
 */
function seoFiles(siteUrl) {
  const files = {
    "robots.txt": robotsFile(siteUrl),
    "sitemap.xml": sitemapFile(siteUrl),
  }

  const middleware = (req, res, next) => {
    const path = req.url?.split("?")[0]
    const body = files[path?.replace(/^\//, "")]
    if (!body) {
      next()
      return
    }
    res.setHeader("Content-Type", path.endsWith(".xml") ? "application/xml" : "text/plain")
    res.end(body)
  }

  return {
    name: "grow-seo-files",
    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", siteUrl)
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: "asset", fileName, source })
      }
    },
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}

/**
 * GitHub Pages no reescribe rutas profundas a index.html. Copiar el index
 * a 404.html hace que la SPA resuelva /catalogo y /catalogo/:slug.
 */
function githubPages404() {
  return {
    name: "grow-github-pages-404",
    apply: "build",
    closeBundle() {
      const index = resolve("dist/index.html")
      if (existsSync(index)) {
        copyFileSync(index, resolve("dist/404.html"))
      }
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || "https://grow.uy").replace(/\/+$/, "")
  const base = (process.env.VITE_BASE_PATH || env.VITE_BASE_PATH || "/").replace(/\/?$/, "/")

  return {
    base,
    plugins: [react(), seoFiles(siteUrl), githubPages404()],
    server: {
      port: 5173,
    },
    build: {
      target: "es2020",
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return undefined
            if (id.includes("@supabase") || id.includes("postgrest") || id.includes("gotrue")) return "supabase"
            if (id.includes("react-router") || id.includes("/react/") || id.includes("react-dom")) {
              return "react"
            }
            return "vendor"
          },
        },
      },
    },
  }
})
