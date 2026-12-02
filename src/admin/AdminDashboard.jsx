import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useHouses } from '../context/HousesContext'
import { useLang } from '../context/LanguageContext'
import HouseFormModal from '../components/HouseFormModal'
import { Plus } from '../components/Icons'

export default function AdminDashboard() {
  const { houses, status, reload, addHouse } = useHouses()
  const { t } = useLang()
  const d = t.admin.dashboard
  const [adding, setAdding] = useState(false)

  const count = (cat) => houses.filter((h) => h.category === cat).length
  const stats = [
    { label: d.total, value: houses.length },
    { label: t.houses.tabs.garden, value: count('garden') },
    { label: t.houses.tabs.modular, value: count('modular') },
  ]
  const recent = [...houses].reverse().slice(0, 5)

  return (
    <>
      <div className="admin__head">
        <div>
          <h1>{d.title}</h1>
          <p>{d.lead}</p>
        </div>
        <button className="btn btn--navy admin__head-btn" onClick={() => setAdding(true)}>
          <Plus /> {t.crud.add}
        </button>
      </div>

      {status === 'error' ? (
        <div className="designs__empty" role="alert">
          <p>{t.crud.loadError}</p>
          <button className="btn btn--navy" onClick={reload}>{t.crud.retry}</button>
        </div>
      ) : (
        <>
          <div className="admin-stats">
            {stats.map((s) => (
              <div className="admin-stat" key={s.label}>
                <span>{s.label}</span>
                <strong>{status === 'loading' ? '–' : s.value}</strong>
              </div>
            ))}
          </div>

          <section className="admin-card">
            <div className="admin-card__head">
              <h2>{d.recent}</h2>
              <Link to="/admin/houses">{d.all} →</Link>
            </div>
            {status === 'loading' ? (
              <p className="admin-muted">{t.crud.loading}…</p>
            ) : recent.length === 0 ? (
              <p className="admin-muted">{d.empty}</p>
            ) : (
              <ul className="admin-recent">
                {recent.map((h) => (
                  <li key={h.id}>
                    <img src={h.image} alt="" />
                    <div>
                      <strong>{h.name}</strong>
                      <span>{h.desc}</span>
                    </div>
                    <span className={`badge badge--${h.category}`}>{t.houses.tabs[h.category]}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}

      {adding && (
        <HouseFormModal
          defaultCategory="garden"
          onSave={async (data) => {
            const ok = await addHouse(data)
            if (ok) setAdding(false)
            return ok
          }}
          onClose={() => setAdding(false)}
        />
      )}
    </>
  )
}
