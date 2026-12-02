import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import { Arrow } from './Icons'
import { img } from '../utils/asset'

export default function InteriorPromo() {
  const { t } = useLang()

  return (
    <section className="promo container">
      <div className="promo__media">
        <img src={img('interior.jpg')} alt="" loading="lazy" />
      </div>
      <div className="promo__panel">
        <h2>{t.interiorPromo.title}</h2>
        <p>{t.interiorPromo.text}</p>
        <Link to="/interior" className="btn btn--yellow promo__btn">
          {t.ui.readMore} <Arrow />
        </Link>
      </div>
    </section>
  )
}
