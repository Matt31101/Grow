import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AuthProvider, useAuth } from "../../context/auth-context.jsx"
import "./AdminLoginPage.css"

export default function AdminLoginPage() {
  return (
    <AuthProvider>
      <LoginCard />
    </AuthProvider>
  )
}

function LoginCard() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: "", password: "" })
  const [error, setError] = useState(null)
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    if (sending) return
    setSending(true)
    setError(null)
    const { error: authError } = await signIn(form.email.trim(), form.password)
    if (authError) {
      setError("Email o contraseña incorrectos.")
      setSending(false)
      return
    }
    navigate("/admin")
  }

  return (
    <div className="admin-login">
      <form className="admin-login__card" onSubmit={handleSubmit}>
        <p className="eyebrow">Panel privado</p>
        <h1 className="admin-login__title">Ingresar</h1>

        <div className="admin-login__field">
          <label htmlFor="a-email">Email</label>
          <input
            id="a-email"
            type="email"
            autoComplete="username"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="admin-login__field">
          <label htmlFor="a-pass">Contraseña</label>
          <input
            id="a-pass"
            type="password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error ? (
          <p className="admin-login__error" role="alert">
            {error}
          </p>
        ) : null}

        <button className="admin-login__cta" type="submit" disabled={sending}>
          {sending ? "Ingresando…" : "Ingresar"}
        </button>
        <Link className="admin-login__back" to="/">
          Volver a la web
        </Link>
      </form>
    </div>
  )
}
