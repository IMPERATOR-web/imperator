import { useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import { img } from '../utils/asset'

const images = [
  img('house1.jpg'),
  img('house2.jpg'),
  img('house3.jpg'),
  img('gallery1.jpg'),
  img('gallery2.jpg'),
  img('gallery3.jpg'),
  img('hero.jpg'),
  img('feature.jpg'),
  img('interior.jpg'),
]

export default function Gallery() {
  const { t } = useLang()
  const p = t.pages.gallery
  const names = [...t.houses.items, ...t.pages.interior.items]
  const [active, setActive] = useState(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <>
      <PageHeader title={p.title} lead={p.lead} />

      <section className="container gallery-grid">
        {images.map((src, i) => (
          <button className="gallery-item" key={src} onClick={() => setActive(i)}>
            <img src={src} alt={names[i]} loading="lazy" />
            <span>{names[i]}</span>
          </button>
        ))}
      </section>

      {active !== null && (
        <div className="lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <img src={images[active]} alt={names[active]} />
        </div>
      )}
    </>
  )
}
