import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLang } from '../context/LanguageContext'
import Logo from '../components/Logo'
import ThemeToggle from '../components/ThemeToggle'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { DashboardIcon, HomeIcon, ExternalIcon, LogoutIcon } from '../components/Icons'

/* Shell for every /admin page: guards the route, sidebar + top bar */
export default function AdminLayout() {
  const { isAdmin, logout } = useAuth()
  const { t } = useLang()
  const n = t.admin.nav
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [location.pathname])

  if (!isAdmin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />

  return (
    <div className={`admin ${open ? 'admin--menu-open' : ''}`}>
      <aside className="admin__sidebar">
        <div className="admin__brand">
          <Logo light />
          <span className="admin__badge">Admin</span>
        </div>
        <nav className="admin__nav">
          <NavLink to="/admin" end>
            <DashboardIcon /> {n.dashboard}
          </NavLink>
          <NavLink to="/admin/houses">
            <HomeIcon /> {n.houses}
          </NavLink>
        </nav>
        <div className="admin__nav admin__nav--bottom">
          <Link to="/" target="_blank" rel="noreferrer">
            <ExternalIcon /> {n.viewSite}
          </Link>
          <button onClick={logout}>
            <LogoutIcon /> {n.logout}
          </button>
        </div>
      </aside>

      <div className="admin__backdrop" onClick={() => setOpen(false)} />

      <div className="admin__main">
        <header className="admin__topbar">
          <button
            className={`burger ${open ? 'burger--open' : ''} admin__burger`}
            onClick={() => setOpen(!open)}
            aria-label={t.ui.menu}
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
          <span className="admin__title">{t.admin.title}</span>
          <div className="admin__tools">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </header>
        <main className="admin__content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
