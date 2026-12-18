import { ArrowUpRight, BookHeart } from 'lucide-react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-shell">
        <Link className="footer-brand" to="/">
          <BookHeart size={18} strokeWidth={1.6} aria-hidden="true" />
          <span>Savour-it</span>
        </Link>
        <p>Some flavours deserve to live forever.</p>
        <span className="footer-note handwritten">Made with love, served with memories.</span>
        <Link className="footer-top" to="/" aria-label="Back to home">
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  )
}

export default Footer
