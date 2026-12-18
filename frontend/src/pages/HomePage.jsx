import { useState } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import AnimatedCharacter from '../components/AnimatedCharacter.jsx'
import PaperNote from '../components/PaperNote.jsx'
import characterWelcome from '../assets/characters/Illustrating_cookbook_character_…_4976ea48.png'
import characterListening from '../assets/characters/cookbook_character_listening to you.png'
import characterGesturing from '../assets/characters/character-gesturing.png'
import characterPresenting from '../assets/characters/character-presenting.png'
import characterInviting from '../assets/characters/character-inviting.png'
import characterLibrary from '../assets/characters/character reading memories.png'
import carrots from '../assets/illustrations/ingredients/carrots.webp'
import butter from '../assets/illustrations/ingredients/butter.webp'
import starAnise from '../assets/illustrations/ingredients/star-anise.webp'
import cinnamon from '../assets/illustrations/ingredients/cinnamon-sticks.webp'
import woodenSpoon from '../assets/illustrations/utensils/wooden-spoon.webp'
import whisk from '../assets/illustrations/utensils/whisk.webp'
import glassBowls from '../assets/illustrations/utensils/glass-ingredient-bowls.webp'
import recipeIndexCard from '../assets/illustrations/decorations/recipe-index-card.webp'
import tornRecipePaper from '../assets/illustrations/decorations/torn-recipe-paper.webp'
import tornNotePaper from '../assets/illustrations/decorations/torn-note-paper.webp'
import maskingTape from '../assets/illustrations/decorations/masking-tape-1.webp'
import pressedFlower from '../assets/illustrations/decorations/pressed-yellow-flower-1.webp'
import ribbon from '../assets/illustrations/decorations/blue-ribbon.webp'
import botanicalCorner from '../assets/illustrations/decorations/botanical-corner-bottom.webp'
import sparkle from '../assets/illustrations/decorations/sparkle-large.webp'
import heart from '../assets/illustrations/decorations/heart-blue-outline.webp'
import gajarHalwa from '../assets/illustrations/winter-recipes/gajar-ka-halwa.webp'
import tilGudLadoo from '../assets/illustrations/winter-recipes/til-gud-ladoo.webp'
import sarsonSaag from '../assets/illustrations/winter-recipes/sarson-ka-saag-makki-roti.webp'
import masalaChai from '../assets/illustrations/winter-recipes/masala-chai.webp'
import riceKheer from '../assets/illustrations/winter-recipes/rice-kheer.webp'
import festiveCookies from '../assets/illustrations/winter-recipes/festive-cookies.webp'

const storySteps = [
  {
    number: '01',
    title: 'Record the way you tell it',
    description: 'Share the recipe aloud: the handfuls, the small adjustments, and the story beside the stove.',
    character: characterListening,
    alt: 'Savour-it’s kitchen companion listens while a family recipe is shared.',
    animation: 'breathe',
    prop: woodenSpoon,
    propAlt: '',
    note: 'First, the story',
  },
  {
    number: '02',
    title: 'Let AI shape the recipe',
    description: 'AI will organize the story into clear ingredients and steps, ready for you to review.',
    character: characterGesturing,
    alt: 'Savour-it’s kitchen companion gestures toward a recipe being organized.',
    animation: 'float',
    prop: glassBowls,
    propAlt: '',
    note: 'A little structure',
  },
  {
    number: '03',
    title: 'Keep it close, pass it on',
    description: 'Gather the recipe and its memories into a family cookbook made to revisit and share.',
    character: characterPresenting,
    alt: 'Savour-it’s kitchen companion presents a family recipe to keep.',
    animation: 'breathe',
    prop: recipeIndexCard,
    propAlt: '',
    note: 'A story to keep',
  },
]

const winterRecipes = [
  { name: 'Gajar ka Halwa', image: gajarHalwa, alt: 'Illustration of Gajar ka Halwa' },
  { name: 'Til Gud Ladoo', image: tilGudLadoo, alt: 'Illustration of Til Gud Ladoo' },
  { name: 'Sarson ka Saag', image: sarsonSaag, alt: 'Illustration of Sarson ka Saag with makki roti' },
  { name: 'Masala Chai', image: masalaChai, alt: 'Illustration of a cup of Masala Chai' },
  { name: 'Rice Kheer', image: riceKheer, alt: 'Illustration of Rice Kheer' },
  { name: 'Festive Cookies', image: festiveCookies, alt: 'Illustration of festive cookies' },
]

const entrance = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}

function HomePage() {
  const shouldReduceMotion = useReducedMotion()
  const initial = shouldReduceMotion ? false : 'hidden'
  const [companionEngaged, setCompanionEngaged] = useState(false)

  return (
    <>
      <section className="home-hero page-shell" aria-labelledby="home-heading">
        <motion.div
          className="home-copy"
          initial={initial}
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 } },
          }}
        >
          <motion.p className="eyebrow" variants={entrance}>
            <span className="eyebrow-rule" /> A home for family recipes
          </motion.p>
          <motion.h1 id="home-heading" variants={entrance}>
            Some flavours
            <br />
            deserve to <em>live forever.</em>
          </motion.h1>
          <motion.p className="home-description" variants={entrance}>
            The recipes we carry with us are more than ingredients. They are the
            stories, voices, and little moments that make a family.
          </motion.p>
          <motion.div className="home-actions" variants={entrance}>
            <Link className="button button-primary" to="/create">
              Save a recipe <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="button button-quiet" to="/library">
              <BookOpen size={17} aria-hidden="true" /> Open the recipe book
            </Link>
          </motion.div>
          <motion.div
            className="home-note-motion"
            initial={shouldReduceMotion ? false : { opacity: 0, rotate: 3, y: 8 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: shouldReduceMotion ? 0 : 0.52 }}
          >
            <PaperNote className="home-note">A little pinch of nostalgia.</PaperNote>
          </motion.div>
        </motion.div>

        <div className="home-art-stage" role="group" aria-label="Savour-it kitchen companion">
          <img className="hero-paper" src={tornNotePaper} alt="" aria-hidden="true" />
          <AnimatedCharacter
            image={characterWelcome}
            hoverImage={characterInviting}
            animationStyle="float"
            position="hero"
            altText="Savour-it’s kitchen companion welcomes you with a freshly prepared recipe."
            hoverAltText="Savour-it’s kitchen companion invites you to share a family recipe."
            onInteractionChange={setCompanionEngaged}
            loading="eager"
          />
          <motion.img
            className="floating-ingredient ingredient-carrots"
            src={carrots}
            alt=""
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: [0, -9, 0], rotate: [-3, 1, -3] }}
            transition={{ duration: 5.7, repeat: shouldReduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            className="floating-ingredient ingredient-butter"
            src={butter}
            alt=""
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: [0, 7, 0], rotate: [4, -2, 4] }}
            transition={{ duration: 4.8, repeat: shouldReduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            className="floating-ingredient ingredient-star-anise"
            src={starAnise}
            alt=""
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 6.2, repeat: shouldReduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
          />
          <motion.img
            className="floating-ingredient ingredient-cinnamon"
            src={cinnamon}
            alt=""
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: [0, 8, 0], rotate: [-4, 3, -4] }}
            transition={{ duration: 5.3, repeat: shouldReduceMotion ? 0 : Infinity, ease: 'easeInOut' }}
          />
          <img className="hero-pressed-flower" src={pressedFlower} alt="" aria-hidden="true" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              className="hero-handwritten handwritten"
              key={companionEngaged ? 'engaged' : 'resting'}
              aria-live="polite"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            >
              {companionEngaged ? (
                <>Shall we cook up<br />a family memory?</>
              ) : (
                <>A well-loved recipe<br />always has a story.</>
              )}
            </motion.p>
          </AnimatePresence>
        </div>
      </section>

      <section className="how-section" aria-labelledby="how-heading">
        <div className="how-inner page-shell">
          <motion.div
            className="section-heading"
            initial={initial}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={entrance}
          >
            <p className="eyebrow"><span className="eyebrow-rule" /> A recipe box for today</p>
            <h2 id="how-heading">From a voice in the kitchen<br />to a story kept for good.</h2>
            <p className="section-intro">
              The best recipes are remembered together. Savour-it is being made
              to help keep those memories in the family.
            </p>
            <img className="how-sparkle" src={sparkle} alt="" aria-hidden="true" />
          </motion.div>

          <div className="story-steps">
            {storySteps.map(({ number, title, description, character, alt, animation, prop, note }, index) => (
              <motion.article
                className={`story-step${index % 2 ? ' story-step-reverse' : ''}`}
                key={number}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.18 }}
                variants={entrance}
              >
                <div className="story-art">
                  <motion.img
                    className="story-paper"
                    src={tornRecipePaper}
                    alt=""
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : { opacity: 0, scaleY: 0.92, rotate: -4 }}
                    whileInView={{ opacity: 0.58, scaleY: 1, rotate: -2 }}
                    viewport={{ once: true, amount: 0.22 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.7, ease: 'easeOut' }}
                  />
                  <img className="story-tape" src={maskingTape} alt="" aria-hidden="true" />
                  <AnimatedCharacter
                    image={character}
                    animationStyle={animation}
                    position="step"
                    altText={alt}
                  />
                  <img className="story-prop" src={prop} alt="" aria-hidden="true" />
                  {index === 0 && (
                    <img className="story-extra story-whisk" src={whisk} alt="" aria-hidden="true" />
                  )}
                  {index === 1 && (
                    <img className="story-extra story-cinnamon" src={cinnamon} alt="" aria-hidden="true" />
                  )}
                  {index === 2 && (
                    <img className="story-extra story-heart" src={heart} alt="" aria-hidden="true" />
                  )}
                  <motion.span
                    className="story-art-note handwritten"
                    initial={shouldReduceMotion ? false : { opacity: 0, rotate: -9, y: 7 }}
                    whileInView={{ opacity: 1, rotate: -5, y: 0 }}
                    viewport={{ once: true, amount: 0.22 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.55, delay: shouldReduceMotion ? 0 : 0.2 }}
                  >
                    {note}
                  </motion.span>
                </div>
                <div className="story-step-copy">
                  <span className="story-number handwritten">{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {index === 2 && (
                    <Link className="text-link" to="/library">
                      Visit the family cookbook <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
          <p className="future-note">
            Recording and AI recipe structuring are planned for a later phase; no recordings or recipes are stored yet.
          </p>
        </div>
      </section>

      <section className="winter-section" aria-labelledby="winter-heading">
        <div className="winter-inner page-shell">
          <div className="winter-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-rule" /> Gathered around the winter table</p>
              <h2 id="winter-heading">A little taste of<br /><em>winter warmth.</em></h2>
              <p className="winter-intro">
                Familiar favourites, illustrated with a little extra love.
                These are examples, not saved family recipes.
              </p>
            </div>
            <img className="winter-ribbon" src={ribbon} alt="" aria-hidden="true" />
          </div>

          <div className="recipe-grid">
            {winterRecipes.map(({ name, image, alt }, index) => (
              <motion.article
                className="recipe-card"
                key={name}
                initial={initial}
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: shouldReduceMotion ? 0 : index % 3 * 0.08, duration: shouldReduceMotion ? 0 : 0.55 },
                  },
                }}
              >
                <img className="recipe-card-paper" src={tornNotePaper} alt="" aria-hidden="true" />
                <img className="recipe-art" src={image} alt={alt} loading="lazy" decoding="async" />
                <span className="recipe-example">Example recipe</span>
                <h3>{name}</h3>
              </motion.article>
            ))}
          </div>

          <div className="winter-invitation">
            <AnimatedCharacter
              image={characterInviting}
              animationStyle="float"
              position="invitation"
              altText="Savour-it’s kitchen companion welcomes you to the winter table."
            />
            <motion.div
              className="invitation-note-motion"
              initial={shouldReduceMotion ? false : { opacity: 0, rotate: 3, y: 8 }}
              whileInView={{ opacity: 1, rotate: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
            >
              <PaperNote className="invitation-note">Pull up a chair. There’s always room for one more.</PaperNote>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="closing-section page-shell" aria-labelledby="closing-heading">
        <img className="closing-botanical" src={botanicalCorner} alt="" aria-hidden="true" />
        <img className="closing-heart" src={heart} alt="" aria-hidden="true" />
        <motion.div
          className="closing-copy"
          initial={initial}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={entrance}
        >
          <p className="eyebrow"><span className="eyebrow-rule" /> Keep a place at the table</p>
          <h2 id="closing-heading">The best recipes are<br /><em>never just recipes.</em></h2>
          <p className="closing-description">
            They are a little piece of home, ready for the next pair of hands.
          </p>
          <Link className="button button-primary" to="/library">
            Open the family cookbook <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <p className="closing-handwritten handwritten">Made with love, served with memories.</p>
        </motion.div>
        <AnimatedCharacter
          image={characterLibrary}
          animationStyle="breathe"
          position="closing"
          altText="Savour-it’s kitchen companion sits with an open family cookbook and treasured recipe notes."
        />
      </section>
    </>
  )
}

export default HomePage
