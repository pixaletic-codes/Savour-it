import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import AnimatedCharacter from './AnimatedCharacter.jsx'
import maskingTape from '../assets/illustrations/decorations/masking-tape-1.webp'
import tornNotePaper from '../assets/illustrations/decorations/torn-note-paper.webp'

function IllustratedPage({
  eyebrow,
  title,
  description,
  image,
  hoverImage,
  altText,
  hoverAltText,
  animationStyle,
  note,
  action,
  decorations = [],
  celebrateOnInteract = false,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="illustrated-page page-shell" aria-labelledby="illustrated-page-title">
      <div className="illustrated-paper">
        <img className="illustrated-paper-art" src={tornNotePaper} alt="" aria-hidden="true" />
        <img className="illustrated-tape" src={maskingTape} alt="" aria-hidden="true" />
        <div className="illustrated-content">
          <div className="illustrated-copy">
            <p className="eyebrow"><span className="eyebrow-rule" /> {eyebrow}</p>
            <h1 id="illustrated-page-title">{title}</h1>
            <p className="illustrated-description">{description}</p>
            <p className="illustrated-status">{note}</p>
            {action && (
              <Link className="text-link" to={action.to}>
                {action.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </div>
          <div className="illustrated-character-stage">
            <AnimatedCharacter
              image={image}
              hoverImage={hoverImage}
              animationStyle={animationStyle}
              position="page"
              altText={altText}
              hoverAltText={hoverAltText}
              celebrateOnInteract={celebrateOnInteract}
            />
            {decorations.map(({ image: decoration, className, duration = 5, delay = 0 }) => (
              <motion.img
                className={`illustrated-decoration ${className}`.trim()}
                key={className}
                src={decoration}
                alt=""
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0], rotate: [-3, 2, -3] }}
                transition={{
                  duration: shouldReduceMotion ? 0 : duration,
                  delay: shouldReduceMotion ? 0 : delay,
                  ease: 'easeInOut',
                  repeat: shouldReduceMotion ? 0 : Infinity,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default IllustratedPage
