function PaperNote({ children, className = '' }) {
  return (
    <aside className={`paper-note ${className}`.trim()}>
      <span className="paper-note-tape" aria-hidden="true" />
      <p className="handwritten">{children}</p>
    </aside>
  )
}

export default PaperNote
