import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LanguageContext'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { Arrow } from '../components/Icons'

export default function AdminLogin() {
  const { isAdmin, login } = useAuth()
  const { t } = useLang()
  const a = t.admin.login
  const navigate = useNavigate()
  const location = useLocation()
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [busy, setBusy] = useState(false)

  const target = location.state?.from || '/admin'
  if (isAdmin) return <Navigate to={target} replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setBusy(true)
    const ok = await login(password)
    setBusy(false)
    if (ok) navigate(target, { replace: true })
    else setError(true)
  }

  return (
    <div className="admin-login">
      <div className="admin-login__tools">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>

      <form className="admin-login__card" onSubmit={handleSubmit}>
        <Logo />
        <h1>{a.title}</h1>
        <p>{a.lead}</p>

        <label className="house-form__field">
          <span className="house-form__label">{a.password}</span>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(false)
            }}
            autoFocus
            autoComplete="current-password"
          />
        </label>

        {error && <p className="form-error" role="alert">{a.error}</p>}

        <button className="btn btn--navy" type="submit" disabled={busy || !password}>
          {a.submit} <Arrow />
        </button>

        <Link to="/" className="admin-login__back">← {a.back}</Link>
      </form>
    </div>
  )
}
