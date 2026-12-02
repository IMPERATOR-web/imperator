import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'

export default function NotFound() {
  const { t } = useLang()
  return (
    <section className="container not-found">
      <h1>404</h1>
      <p>{t.pages.notFound.title}</p>
      <Link to="/" className="btn btn--navy">{t.pages.notFound.back}</Link>
    </section>
  )
}
