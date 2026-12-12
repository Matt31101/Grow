import { lazy, Suspense } from "react"
import { Route, Routes } from "react-router-dom"
import Header from "./components/Header"
import Footer from "./components/Footer"
import HomePage from "./pages/HomePage"

const CatalogoPage = lazy(() => import("./pages/CatalogoPage"))

export default function App() {
  return (
    <>
      <Header />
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
        </Routes>
      </main>
      <Footer />
    </>
  )
}
