import { useState } from 'react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import { Pin, Phone, Mail, Arrow } from '../components/Icons'
import { img } from '../utils/asset'

export default function Contact() {
  const { t } = useLang()
  const p = t.pages.contact
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    e.target.reset()
  }

  return (
    <>
      <PageHeader title={p.title} lead={p.lead} />

      <section className="container contact">
        <form className="contact__form" onSubmit={handleSubmit}>
          <label>
            {p.name}
            <input name="name" required />
          </label>
          <div className="contact__row">
            <label>
              {p.email}
              <input name="email" type="email" required />
            </label>
            <label>
              {p.phone}
              <input name="phone" type="tel" />
            </label>
          </div>
          <label>
            {p.message}
            <textarea name="message" rows="5" />
          </label>
          <button className="btn btn--navy" type="submit">
            {p.send} <Arrow />
          </button>
          {sent && <p className="contact__success" role="status">{p.success}</p>}
        </form>

        <aside className="contact__info">
          <h2>{p.info}</h2>
          <ul>
            <li><Pin /> {t.footer.address}</li>
            <li><Phone /> <a href="tel:00546272444">0054-6272444</a></li>
            <li><Mail /> <a href="mailto:info@mail.com">info@mail.com</a></li>
          </ul>
          <img src={img('catalogue.jpg')} alt="" loading="lazy" />
        </aside>
      </section>
    </>
  )
}
