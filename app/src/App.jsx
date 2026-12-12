import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"
import HomePage from "./pages/HomePage"

const CatalogoPage = lazy(() => import("./pages/CatalogoPage"))
const ProductoPage = lazy(() => import("./pages/ProductoPage"))

export default function App() {
  return (
    <>
      <Header />
      <ScrollToTop />
      <main id="contenido">
        <Routes>
          <Route path="/" element={<HomePage />} />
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
      <Footer />
    </>
  )
}
