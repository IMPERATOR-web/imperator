import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { Arrow } from './Icons'
import { img } from '../utils/asset'

export default function CatalogueBanner() {
  const { t } = useLang()

  return (
    <section className="container">
      <div className="catalogue">
        <div className="catalogue__content">
          <h2>{t.catalogue.title}</h2>
          <p>{t.catalogue.text}</p>
          <Link to="/contact" className="btn btn--navy">
            {t.catalogue.button} <Arrow />
          </Link>
        </div>
        <div className="catalogue__media">
          <img src={img('catalogue.jpg')} alt="" loading="lazy" />
        </div>
      </div>
    </section>
  )
}
