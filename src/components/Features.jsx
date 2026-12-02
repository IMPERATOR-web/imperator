import { useLang } from '../context/LanguageContext'
import { QualityIcon, DesignIcon, PriceIcon, ChoiceIcon } from './Icons'
import { img } from '../utils/asset'

const icons = [QualityIcon, DesignIcon, PriceIcon, ChoiceIcon]

export default function Features({ showImage = true }) {
  const { t } = useLang()

  return (
    <section className={`features container ${showImage ? '' : 'features--wide'}`}>
      <div className="features__content">
        <h2 className="features__headline">{t.features.headline}</h2>
        <div className="features__grid">
          {t.features.items.map((item, i) => {
            const Icon = icons[i]
            return (
              <div className="feature" key={item.title}>
                <span className="feature__icon"><Icon /></span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      {showImage && (
        <div className="features__media">
          <img src={img('feature.jpg')} alt="" loading="lazy" />
        </div>
      )}
    </section>
  )
}
