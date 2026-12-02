import { useEffect, useRef } from 'react'
import { useLang } from '../context/LanguageContext'
import { Close } from './Icons'

export default function Modal({ title, onClose, children, size = 'md' }) {
  const { t } = useLang()
  const boxRef = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    boxRef.current?.querySelector('input, textarea, button:not(.modal__close)')?.focus()
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal__box modal__box--${size}`} role="dialog" aria-modal="true" aria-labelledby="modal-title" ref={boxRef}>
        <div className="modal__head">
          <h2 id="modal-title">{title}</h2>
          <button className="modal__close" onClick={onClose} aria-label={t.crud.cancel}>
            <Close />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
