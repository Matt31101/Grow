import { Link, NavLink, Outlet, useNavigate } from "react-router-dom"
import { AuthProvider, useAuth } from "../../context/auth-context.jsx"
import { siteConfig } from "../../lib/siteConfig"
import "./AdminLayout.css"

/** Layout del panel: sidebar sobrio, sin animaciones decorativas. */
export default function AdminLayout() {
  return (
    <AuthProvider>
      <AdminPanel />
    </AuthProvider>
  )
}

function AdminPanel() {
  const { signOut } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await signOut()
    navigate("/admin/login")
  }

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <p className="admin__brand">{siteConfig.brand} · Panel</p>
        <nav className="admin__nav" aria-label="Panel">
          <NavLink to="/admin" end>
            Productos
          </NavLink>
          <NavLink to="/admin/consultas">Consultas</NavLink>
          <NavLink to="/">Ver web</NavLink>
        </nav>
        <button type="button" className="admin__logout" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </aside>
      <main className="admin__main">
        <Outlet />
      </main>
    </div>
  )
}
