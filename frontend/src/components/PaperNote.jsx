import maskingTape from '../assets/illustrations/decorations/masking-tape-1.webp'

function PaperNote({ children, className = '' }) {
  return (
    <aside className={`paper-note ${className}`.trim()}>
      <img className="paper-note-tape" src={maskingTape} alt="" aria-hidden="true" />
      <p className="handwritten">{children}</p>
    </aside>
  )
}

export default PaperNote
