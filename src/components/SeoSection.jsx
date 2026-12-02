import { useState } from 'react'
import { useLang } from '../context/LanguageContext'

export default function SeoSection() {
  const { t } = useLang()
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="seo container">
      <h2 className="section-title">{t.seo.title}</h2>
      <h3 className="seo__subtitle">{t.seo.subtitle}</h3>
      <p>{t.seo.text}</p>
      {expanded && <p>{t.seo.more}</p>}
      <button className="seo__more" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>
        {expanded ? t.ui.hide : t.ui.readMore}
      </button>
    </section>
  )
}
