import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import Features from '../components/Features'
import CatalogueBanner from '../components/CatalogueBanner'
import { img } from '../utils/asset'

export default function About() {
  const { t } = useLang()
  const p = t.pages.about

  return (
    <>
      <PageHeader title={p.title} lead={p.lead} image={img('hero.jpg')} />

      <section className="container about">
        <div className="about__text">
          {p.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <img className="about__img" src={img('house3.jpg')} alt="" loading="lazy" />
      </section>

      <section className="container stats">
        {p.stats.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      <Features />
      <CatalogueBanner />
    </>
  )
}
