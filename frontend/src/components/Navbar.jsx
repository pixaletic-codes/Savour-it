import { BookHeart, BookOpen, House, Plus } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/create', label: 'Create recipe', icon: Plus },
  { to: '/library', label: 'Recipe library', icon: BookOpen },
]

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar page-shell" aria-label="Main navigation">
        <NavLink className="brand" to="/" aria-label="Savour-it home">
          <span className="brand-mark" aria-hidden="true">
            <BookHeart size={20} strokeWidth={1.6} />
          </span>
          <span className="brand-name">Savour-it<span>.</span></span>
        </NavLink>

        <div className="nav-links">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              to={to}
              end={end}
            >
              <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
