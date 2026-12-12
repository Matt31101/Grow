import { lazy, Suspense } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"
import HomePage from "./pages/HomePage"

const CatalogoPage = lazy(() => import("./pages/CatalogoPage"))
const ProductoPage = lazy(() => import("./pages/ProductoPage"))
const AdminGate = lazy(() => import("./components/admin/AdminGate"))
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"))
const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"))
const AdminProductsPage = lazy(() => import("./pages/admin/AdminProductsPage"))
const AdminInquiriesPage = lazy(() => import("./pages/admin/AdminInquiriesPage"))

/** Subruta del hosting (GitHub Pages: "/Grow/") como basename del router. */
const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/"

function AppShell() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith("/admin")

  return (
    <>
      {isAdminRoute ? null : <Header />}
      <ScrollToTop />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin"
            element={
              <AdminGate>
                <AdminLayout />
              </AdminGate>
            }
          >
            <Route
              index
              element={
                <Suspense fallback={<div className="page-loading" aria-live="polite">Cargando…</div>}>
                  <AdminProductsPage />
                </Suspense>
              }
            />
            <Route
              path="consultas"
              element={
                <Suspense fallback={<div className="page-loading" aria-live="polite">Cargando…</div>}>
                  <AdminInquiriesPage />
                </Suspense>
              }
            />
          </Route>
          <Route
            path="/catalogo"
            element={
              <Suspense fallback={<div className="page-loading" aria-live="polite">Cargando…</div>}>
                <CatalogoPage />
              </Suspense>
            }
          />
          <Route
            path="/catalogo/:slug"
            element={
              <Suspense fallback={<div className="page-loading" aria-live="polite">Cargando…</div>}>
                <ProductoPage />
              </Suspense>
            }
          />
        </Routes>
      </main>
      {isAdminRoute ? null : <Footer />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <AppShell />
    </BrowserRouter>
  )
}
