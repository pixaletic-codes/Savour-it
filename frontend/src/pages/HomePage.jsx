import { ArrowRight, BookOpen, Heart } from 'lucide-react'
import { Link } from 'react-router-dom'
import PaperNote from '../components/PaperNote.jsx'

function HomePage() {
  return (
    <section className="home-page page-shell">
      <div className="home-copy">
        <p className="eyebrow"><span className="eyebrow-rule" /> A home for family recipes</p>
        <h1>
          Some flavours
          <br />
          deserve to <em>live forever.</em>
        </h1>
        <p className="home-description">
          The recipes we carry with us are more than ingredients. They are the
          stories, voices, and little moments that make a family.
        </p>
        <div className="home-actions">
          <Link className="button button-primary" to="/create">
            Save a recipe <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link className="button button-quiet" to="/library">
            <BookOpen size={17} aria-hidden="true" /> Open the recipe book
          </Link>
        </div>
        <PaperNote className="home-note">A little pinch of nostalgia.</PaperNote>
      </div>

      <div className="home-art" aria-label="Illustration placeholder">
        <div className="art-frame">
          <div className="art-window" aria-hidden="true">
            <span className="window-pane window-pane-one" />
            <span className="window-pane window-pane-two" />
          </div>
          <div className="art-shelf" aria-hidden="true" />
          <div className="art-label">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            <span>your kitchen companion</span>
          </div>
          <div className="art-placeholder">
            <span className="placeholder-sun" aria-hidden="true" />
            <div className="placeholder-apron" aria-hidden="true">
              <span className="apron-strap" />
              <span className="apron-body" />
            </div>
            <p>Companion illustration<br />coming soon</p>
          </div>
          <span className="art-caption handwritten">Every recipe has a story worth telling.</span>
        </div>
        <span className="art-sparkle sparkle-one" aria-hidden="true">✳</span>
        <span className="art-sparkle sparkle-two" aria-hidden="true">✳</span>
      </div>
    </section>
  )
}

export default HomePage
