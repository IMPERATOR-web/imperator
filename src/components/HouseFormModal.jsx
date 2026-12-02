import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { fileToDataUrl } from '../utils/image'
import Modal from './Modal'

/* Create + Update form. Pass `house` to edit, omit it to create. */
export default function HouseFormModal({ house, defaultCategory, onSave, onClose }) {
  const { t } = useLang()
  const c = t.crud

  const [form, setForm] = useState(() => ({
    category: house?.category ?? defaultCategory,
    image: house?.image ?? '',
    name: house?.name ?? '',
    desc: house?.desc ?? '',
  }))
  const [error, setError] = useState('')
  const [loadingImage, setLoadingImage] = useState(false)
  const [saving, setSaving] = useState(false)

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLoadingImage(true)
    try {
      const image = await fileToDataUrl(file)
      setForm((f) => ({ ...f, image }))
      setError('')
    } catch {
      setError(c.imageError)
    } finally {
      setLoadingImage(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = { ...form, name: form.name.trim(), desc: form.desc.trim(), image: form.image.trim() }
    if (!data.name || !data.image) {
      setError(c.required)
      return
    }
    setSaving(true)
    setError('')
    const ok = await onSave(data)
    if (!ok) {
      setError(c.saveError)
      setSaving(false)
    }
  }

  return (
    <Modal title={house ? c.editTitle : c.addTitle} onClose={onClose}>
      <form className="house-form" onSubmit={handleSubmit} noValidate>
        <fieldset className="house-form__group">
          <legend>{c.category}</legend>
          <div className="tabs">
            {['garden', 'modular'].map((cat) => (
              <button
                type="button"
                key={cat}
                className={`tab ${form.category === cat ? 'tab--active' : ''}`}
                aria-pressed={form.category === cat}
                onClick={() => setForm((f) => ({ ...f, category: cat }))}
              >
                {t.houses.tabs[cat]}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="house-form__group house-form__field">
          <span className="house-form__label">{c.name}</span>
          <input value={form.name} onChange={set('name')} maxLength={60} />
        </label>

        <label className="house-form__group house-form__field">
          <span className="house-form__label">{c.desc}</span>
          <textarea value={form.desc} onChange={set('desc')} maxLength={200} rows={3} />
        </label>

        <fieldset className="house-form__group">
          <legend>{c.image}</legend>
          <div className="house-form__image">
            <div className="house-form__preview">
              {form.image ? <img src={form.image} alt="" /> : <span>{loadingImage ? '…' : c.noImage}</span>}
            </div>
            <div className="house-form__image-inputs">
              <label className="btn btn--outline upload-btn">
                {c.upload}
                <input type="file" accept="image/*" onChange={handleFile} hidden />
              </label>
              <input
                type="url"
                placeholder={c.imageUrl}
                value={form.image.startsWith('data:') ? '' : form.image}
                onChange={set('image')}
              />
            </div>
          </div>
        </fieldset>

        {error && <p className="form-error" role="alert">{error}</p>}

        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>{c.cancel}</button>
          <button type="submit" className="btn btn--navy" disabled={loadingImage || saving}>
            {saving ? c.saving : c.save}
          </button>
        </div>
      </form>
    </Modal>
  )
}
