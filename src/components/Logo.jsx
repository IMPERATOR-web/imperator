import { Link } from 'react-router-dom'

export default function Logo({ light = false }) {
  return (
    <Link to="/" className={`logo ${light ? 'logo--light' : ''}`} aria-label="Trident Modular Housing">
      <svg width="40" height="26" viewBox="0 0 40 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M1 25V12L11 3l10 9v13" />
        <path d="M11 25V9l9-8 9 8 10 9v7" />
        <path d="M17 25v-8h6v8" />
      </svg>
      <span className="logo__text">
        <strong>TRIDENT</strong>
        <small>MODULAR HOUSING</small>
      </span>
    </Link>
  )
}
