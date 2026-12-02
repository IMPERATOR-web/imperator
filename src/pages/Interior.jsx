import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import InteriorPromo from '../components/InteriorPromo'
import { img } from '../utils/asset'

const images = [img('interior.jpg'), img('house2.jpg'), img('house3.jpg'), img('feature.jpg')]

export default function Interior() {
  const { t } = useLang()
  const p = t.pages.interior

  return (
    <>
      <PageHeader title={p.title} lead={p.lead} image={img('interior.jpg')} />

      <section className="container interior-grid">
        {p.items.map((name, i) => (
          <figure className="interior-card" key={name}>
            <img src={images[i]} alt={name} loading="lazy" />
            <figcaption>{name}</figcaption>
          </figure>
        ))}
      </section>

      <InteriorPromo />
    </>
  )
}
