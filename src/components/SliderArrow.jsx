import { useLang } from '../context/LanguageContext'
import { ChevronLeft, ChevronRight } from './Icons'

/* Navy square on the left, yellow square on the right – as in the design */
export default function SliderArrow({ dir, onClick, className = '' }) {
  const { t } = useLang()
  const isPrev = dir === 'prev'
  return (
    <button
      className={`slider-arrow slider-arrow--${dir} ${className}`}
      onClick={onClick}
      aria-label={isPrev ? t.ui.prev : t.ui.next}
    >
      {isPrev ? <ChevronLeft /> : <ChevronRight />}
    </button>
  )
}
