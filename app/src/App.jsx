import { lazy, Suspense } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"
import AdminGate from "./components/admin/AdminGate"
import AdminLayout from "./components/admin/AdminLayout"
import AdminLoginPage from "./pages/admin/AdminLoginPage"
import HomePage from "./pages/HomePage"

const CatalogoPage = lazy(() => import("./pages/CatalogoPage"))
const ProductoPage = lazy(() => import("./pages/ProductoPage"))
const AdminProductsPage = lazy(() => import("./pages/admin/AdminProductsPage"))
const AdminInquiriesPage = lazy(() => import("./pages/admin/AdminInquiriesPage"))

export default function App() {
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
