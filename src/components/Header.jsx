import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'
import LanguageSwitcher from './LanguageSwitcher'
import { ChevronDown } from './Icons'

export default function Header() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/styles', label: t.nav.styles, dropdown: t.styles.items },
    { to: '/interior', label: t.nav.interior },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo />

        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          <ul>
            {links.map((link) => (
              <li key={link.to} className={link.dropdown ? 'has-dropdown' : ''}>
                <NavLink to={link.to} end={link.end}>
                  {link.label}
                  {link.dropdown && <ChevronDown />}
                </NavLink>
                {link.dropdown && (
                  <ul className="dropdown">
                    {link.dropdown.map((s) => (
                      <li key={s.id}>
                        <Link to={`/styles#${s.id}`}>{s.name}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__tools">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            className={`burger ${open ? 'burger--open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label={t.ui.menu}
            aria-expanded={open}
          >
            <span /><span /><span />
          </button>
        </div>

        <Link to="/contact" className="order-btn">
          <strong>{t.nav.order}</strong>
          <span>{t.nav.catalogue}</span>
        </Link>
      </div>
    </header>
  )
}
