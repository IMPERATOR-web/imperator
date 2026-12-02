import { useEffect, useState } from 'react'
import { useLang } from '../context/LanguageContext'
import { useHouses } from '../context/HousesContext'
import { useAuth } from '../context/AuthContext'
import SliderArrow from './SliderArrow'
import HouseFormModal from './HouseFormModal'
import Modal from './Modal'
import { Plus, Edit, Trash } from './Icons'

const CATEGORIES = ['garden', 'modular']

function useVisibleCount() {
  const get = () => (window.innerWidth < 640 ? 1 : window.innerWidth < 960 ? 2 : 3)
  const [visible, setVisible] = useState(get)
  useEffect(() => {
    const onResize = () => setVisible(get())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return visible
}

export default function HouseDesigns() {
  const { t } = useLang()
  const c = t.crud
  const { houses, status, reload, addHouse, editHouse, removeHouse } = useHouses()
  // Add / edit / delete are shown only to the site owner after logging in at /admin/login.
  const { isAdmin } = useAuth()
  const [deleteBusy, setDeleteBusy] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const visible = useVisibleCount()

  // null = the visitor has not picked a tab yet: open the first tab that has designs
  const [picked, setPicked] = useState(null)
  const [index, setIndex] = useState(0)
  const [editing, setEditing] = useState(null) // null | 'new' | house object
  const [deleting, setDeleting] = useState(null) // null | house object

  const countOf = (cat) => houses.filter((h) => h.category === cat).length
  const category = picked ?? CATEGORIES.find((cat) => countOf(cat) > 0) ?? CATEGORIES[0]
  const setCategory = setPicked
  const otherCategory = CATEGORIES.find((cat) => cat !== category && countOf(cat) > 0)

  const items = houses.filter((h) => h.category === category)
  const max = Math.max(0, items.length - visible)
  const current = Math.min(index, max)
  const prev = () => setIndex(current <= 0 ? max : current - 1)
  const next = () => setIndex(current >= max ? 0 : current + 1)

  const switchCategory = (cat) => {
    setCategory(cat)
    setIndex(0)
  }

  const handleSave = async (data) => {
    const ok = editing === 'new' ? await addHouse(data) : await editHouse(editing.id, data)
    if (ok) {
      // Show the saved item: switch to its tab and scroll to the end if it is new
      setCategory(data.category)
      if (editing === 'new') setIndex(Number.MAX_SAFE_INTEGER)
      setEditing(null)
    }
    return ok
  }

  const openDelete = (house) => {
    setDeleteError('')
    setDeleting(house)
  }

  const handleDelete = async () => {
    setDeleteBusy(true)
    const ok = await removeHouse(deleting.id)
    setDeleteBusy(false)
    if (ok) setDeleting(null)
    else setDeleteError(c.saveError)
  }

  return (
    <section className="designs container">
      <h2 className="section-title">{t.houses.title}</h2>

      <div className="designs__bar">
        <div className="tabs" role="tablist">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={category === cat}
              className={`tab ${category === cat ? 'tab--active' : ''}`}
              onClick={() => switchCategory(cat)}
            >
              {t.houses.tabs[cat]}
            </button>
          ))}
        </div>
        {isAdmin && (
          <button className="add-btn" onClick={() => setEditing('new')}>
            <Plus /> {c.add}
          </button>
        )}
      </div>

      {status === 'loading' ? (
        <div className="designs__skeleton" aria-busy="true" aria-label={c.loading}>
          {Array.from({ length: visible }, (_, i) => (
            <div key={i} className="skeleton-card">
              <div className="skeleton skeleton--img" />
              <div className="skeleton skeleton--title" />
              <div className="skeleton skeleton--text" />
            </div>
          ))}
        </div>
      ) : status === 'error' ? (
        <div className="designs__empty" role="alert">
          <p>{c.loadError}</p>
          <button className="btn btn--navy" onClick={reload}>{c.retry}</button>
        </div>
      ) : items.length === 0 ? (
        <div className="designs__empty">
          <p>{c.empty}</p>
          {otherCategory && (
            <button className="btn btn--yellow" onClick={() => switchCategory(otherCategory)}>
              {t.houses.tabs[otherCategory]} ({countOf(otherCategory)}) →
            </button>
          )}
          {isAdmin && (
            <button className="btn btn--navy" onClick={() => setEditing('new')}>
              <Plus /> {c.add}
            </button>
          )}
        </div>
      ) : (
        <div className="carousel">
          <div className="carousel__viewport">
            <div className="carousel__track" style={{ '--i': current, '--v': visible }}>
              {items.map((house) => {
                const name = house.name
                return (
                  <article className="house-card" key={house.id}>
                    <div className="house-card__img">
                      <img src={house.image} alt={name} loading="lazy" />
                      {isAdmin && (
                        <div className="house-card__actions">
                          <button onClick={() => setEditing(house)} aria-label={`${c.edit}: ${name}`} title={c.edit}>
                            <Edit />
                          </button>
                          <button
                            className="danger"
                            onClick={() => openDelete(house)}
                            aria-label={`${c.delete}: ${name}`}
                            title={c.delete}
                          >
                            <Trash />
                          </button>
                        </div>
                      )}
                    </div>
                    <h3>{name}</h3>
                    <p>{house.desc}</p>
                  </article>
                )
              })}
            </div>
          </div>
          {items.length > visible && (
            <>
              <SliderArrow dir="prev" onClick={prev} className="carousel__arrow" />
              <SliderArrow dir="next" onClick={next} className="carousel__arrow" />
            </>
          )}
        </div>
      )}

      {editing && (
        <HouseFormModal
          house={editing === 'new' ? null : editing}
          defaultCategory={category}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}

      {deleting && (
        <Modal title={c.confirmTitle} onClose={() => setDeleting(null)} size="sm">
          <p className="confirm-text">{c.confirmText.replace('{name}', deleting.name)}</p>
          {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
          <div className="modal__actions">
            <button className="btn btn--ghost" onClick={() => setDeleting(null)}>{c.cancel}</button>
            <button className="btn btn--danger" onClick={handleDelete} disabled={deleteBusy}>
              {deleteBusy ? c.saving : c.delete}
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
