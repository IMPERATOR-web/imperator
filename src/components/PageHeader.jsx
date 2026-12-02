export default function PageHeader({ title, lead, image }) {
  return (
    <section className="page-header container">
      <div className="page-header__frame" style={image ? { backgroundImage: `url(${image})` } : undefined}>
        <div className="page-header__text">
          <h1>{title}</h1>
          {lead && <p>{lead}</p>}
        </div>
      </div>
    </section>
  )
}
