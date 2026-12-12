import { Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "../../context/auth-context.jsx"

/**
 * Protege las rutas /admin: sin sesión → login; con sesión sin rol admin →
 * mensaje de bloqueo (nunca estado de React como fuente del rol).
 * El AuthProvider vive acá para cubrir AdminGate + AdminLayout.
 */
export default function AdminGate({ children }) {
  return (
    <AuthProvider>
      <Gate>{children}</Gate>
    </AuthProvider>
  )
}

function Gate({ children }) {
  const { session, isAdmin, ready } = useAuth()

  if (!ready) {
    return (
      <div className="admin-loading" aria-live="polite">
        Cargando…
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />
  }

  if (!isAdmin) {
    return (
      <div className="admin-loading">
        <p>Esta cuenta no tiene permisos de administrador.</p>
        <p className="admin-loading__hint">El rol se asigna con app_metadata en Supabase.</p>
      </div>
    )
  }

  return children
}
