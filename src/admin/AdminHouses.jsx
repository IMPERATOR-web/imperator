import { useState } from 'react'
import { useHouses } from '../context/HousesContext'
import { useLang } from '../context/LanguageContext'
import HouseFormModal from '../components/HouseFormModal'
import Modal from '../components/Modal'
import { Plus, Edit, Trash } from '../components/Icons'

/* Full CRUD table for the "Our house designs" data */
export default function AdminHouses() {
  const { houses, status, reload, addHouse, editHouse, removeHouse } = useHouses()
  const { t } = useLang()
  const c = t.crud
  const h = t.admin.houses

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [editing, setEditing] = useState(null) // null | 'new' | house
  const [deleting, setDeleting] = useState(null)
  const [deleteBusy, setDeleteBusy] = useState(false)
  const [deleteError, setDeleteError] = useState('')

  const q = query.trim().toLowerCase()
  const rows = houses.filter(
    (x) =>
      (category === 'all' || x.category === category) &&
      (!q || x.name.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q)),
  )

  const handleSave = async (data) => {
    const ok = editing === 'new' ? await addHouse(data) : await editHouse(editing.id, data)
    if (ok) setEditing(null)
    return ok
  }

  const handleDelete = async () => {
    setDeleteBusy(true)
    const ok = await removeHouse(deleting.id)
    setDeleteBusy(false)
    if (ok) setDeleting(null)
    else setDeleteError(c.saveError)
  }

  return (
    <>
      <div className="admin__head">
        <div>
          <h1>{h.title}</h1>
          <p>{h.count.replace('{n}', houses.length)}</p>
        </div>
        <button className="btn btn--navy admin__head-btn" onClick={() => setEditing('new')}>
          <Plus /> {c.add}
        </button>
      </div>

      <div className="admin-toolbar">
        <input
          type="search"
          placeholder={h.search}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={h.search}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label={c.category}>
          <option value="all">{h.all}</option>
          <option value="garden">{t.houses.tabs.garden}</option>
          <option value="modular">{t.houses.tabs.modular}</option>
        </select>
      </div>

      {status === 'error' ? (
        <div className="designs__empty" role="alert">
          <p>{c.loadError}</p>
          <button className="btn btn--navy" onClick={reload}>{c.retry}</button>
        </div>
      ) : (
        <div className="admin-card admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>{c.image}</th>
                <th>{c.name}</th>
                <th>{c.desc}</th>
                <th>{c.category}</th>
                <th className="admin-table__actions">{h.actions}</th>
              </tr>
            </thead>
            <tbody>
              {status === 'loading' ? (
                <tr><td colSpan="5" className="admin-muted">{c.loading}…</td></tr>
              ) : rows.length === 0 ? (
                <tr><td colSpan="5" className="admin-muted">{h.noResults}</td></tr>
              ) : (
                rows.map((x) => (
                  <tr key={x.id}>
                    <td data-label={c.image}><img src={x.image} alt="" /></td>
                    <td data-label={c.name}><strong>{x.name}</strong></td>
                    <td data-label={c.desc} className="admin-table__desc">{x.desc}</td>
                    <td data-label={c.category}>
                      <span className={`badge badge--${x.category}`}>{t.houses.tabs[x.category]}</span>
                    </td>
                    <td className="admin-table__actions">
                      <button className="icon-btn" onClick={() => setEditing(x)} aria-label={`${c.edit}: ${x.name}`} title={c.edit}>
                        <Edit />
                      </button>
                      <button
                        className="icon-btn icon-btn--danger"
                        onClick={() => {
                          setDeleteError('')
                          setDeleting(x)
                        }}
                        aria-label={`${c.delete}: ${x.name}`}
                        title={c.delete}
                      >
                        <Trash />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {editing && (
        <HouseFormModal
          house={editing === 'new' ? null : editing}
          defaultCategory={category === 'modular' ? 'modular' : 'garden'}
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
    </>
  )
}
