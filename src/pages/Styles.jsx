import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import { Arrow } from '../components/Icons'
import { img } from '../utils/asset'

const images = {
  barn: img('gallery1.jpg'),
  modern: img('hero.jpg'),
  scandinavian: img('gallery3.jpg'),
  minimal: img('house3.jpg'),
}

export default function Styles() {
  const { t } = useLang()
  const p = t.pages.styles

  return (
    <>
      <PageHeader title={p.title} lead={p.lead} />

      <section className="container style-list">
        {t.styles.items.map((s, i) => (
          <article id={s.id} className={`style-row ${i % 2 ? 'style-row--reverse' : ''}`} key={s.id}>
            <img src={images[s.id]} alt={s.name} loading="lazy" />
            <div className="style-row__text">
              <span className="style-row__num">0{i + 1}</span>
              <h2>{s.name}</h2>
              <p>{s.text}</p>
              <Link to="/contact" className="btn btn--navy">
                {t.ui.readMore} <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  )
}
