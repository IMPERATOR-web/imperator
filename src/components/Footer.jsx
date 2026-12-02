import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import Logo from './Logo'
import { Pin, Phone, Mail, Facebook, Instagram, Youtube } from './Icons'

export default function Footer() {
  const { t } = useLang()

  const navLinks = [
    { to: '/', label: t.nav.home },
    { to: '/about', label: t.nav.about },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/interior', label: t.nav.interior },
    { to: '/contact', label: t.nav.contact },
  ]

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Logo light />
          <ul className="footer__contacts">
            <li><Pin /> {t.footer.address}</li>
            <li><Phone /> <a href="tel:00546272444">0054-6272444</a></li>
            <li><Mail /> <a href="mailto:info@mail.com">info@mail.com</a></li>
          </ul>
        </div>

        <ul className="footer__col">
          {navLinks.map((l) => (
            <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
          ))}
        </ul>

        <ul className="footer__col">
          {t.footer.houses.map((h) => (
            <li key={h}><Link to="/gallery">{h}</Link></li>
          ))}
        </ul>

        <ul className="footer__col">
          {t.styles.items.map((s) => (
            <li key={s.id}><Link to={`/styles#${s.id}`}>{s.name}</Link></li>
          ))}
        </ul>
      </div>

      <div className="container footer__bottom">
        <div className="footer__legal">
          <span>© Trident {new Date().getFullYear()}</span>
          <a href="#privacy">{t.footer.privacy}</a>
          <Link to="/admin">{t.footer.admin}</Link>
        </div>
        <div className="footer__social">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube /></a>
        </div>
      </div>
    </footer>
  )
}
