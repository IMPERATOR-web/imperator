import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext'
import SliderArrow from './SliderArrow'
import { Arrow } from './Icons'
import { img } from '../utils/asset'

const images = [img('hero.jpg'), img('gallery2.jpg'), img('feature.jpg')]

export default function Hero() {
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  const count = images.length

  const go = useCallback((step) => setIndex((i) => (i + step + count) % count), [count])

  useEffect(() => {
    const id = setInterval(() => go(1), 6000)
    return () => clearInterval(id)
  }, [index, go])

  return (
    <section className="hero container">
      <div className="hero__frame">
        {images.map((src, i) => (
          <div
            key={src}
            className={`hero__slide ${i === index ? 'is-active' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
            aria-hidden={i !== index}
          >
            <h1 className="hero__title">{t.hero[i]}</h1>
          </div>
        ))}

        <SliderArrow dir="prev" onClick={() => go(-1)} className="hero__arrow" />
        <SliderArrow dir="next" onClick={() => go(1)} className="hero__arrow" />

        <div className="hero__dots">
          {images.map((src, i) => (
            <button key={src} className={i === index ? 'active' : ''} onClick={() => setIndex(i)} aria-label={`${i + 1}`} />
          ))}
        </div>
      </div>

      <Link to="/about" className="btn btn--navy hero__btn">
        {t.ui.readMore} <Arrow />
      </Link>
    </section>
  )
}
