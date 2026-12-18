import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import PaperNote from './PaperNote.jsx'

function PagePlaceholder({ eyebrow, title, description, note, action }) {
  return (
    <section className="placeholder-page page-shell">
      <div className="placeholder-card">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="placeholder-description">{description}</p>
        {action && (
          <Link className="text-link" to={action.to}>
            {action.label}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
        {note && <PaperNote className="placeholder-note">{note}</PaperNote>}
        <span className="placeholder-seal" aria-hidden="true">
          <span>kept</span>
          <span>with love</span>
        </span>
      </div>
    </section>
  )
}

export default PagePlaceholder
