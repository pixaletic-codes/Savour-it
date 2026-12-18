import IllustratedPage from '../components/IllustratedPage.jsx'
import characterCooking from '../assets/characters/character-cooking.png'
import woodenSpoon from '../assets/illustrations/utensils/wooden-spoon.webp'
import whisk from '../assets/illustrations/utensils/whisk.webp'
import cinnamon from '../assets/illustrations/ingredients/cinnamon-sticks.webp'
import butter from '../assets/illustrations/ingredients/butter.webp'

function ProcessingPage() {
  return (
    <IllustratedPage
      eyebrow="A moment in the kitchen"
      title="A good recipe takes shape."
      description="AI recipe structuring is planned for a later phase. This page is an illustrated preview; no recipe is being processed."
      image={characterCooking}
      altText="Savour-it's kitchen companion stirs a mixing bowl at the kitchen table."
      animationStyle="rock"
      note="Nothing is cooking in the background yet."
      action={{ to: '/create', label: 'Return to your recipe' }}
      decorations={[
        { image: woodenSpoon, className: 'decoration-spoon', duration: 5.4 },
        { image: whisk, className: 'decoration-whisk', duration: 4.7, delay: 0.3 },
        { image: cinnamon, className: 'decoration-cinnamon', duration: 6.1, delay: 0.6 },
        { image: butter, className: 'decoration-butter', duration: 5.1, delay: 0.2 },
      ]}
    />
  )
}

export default ProcessingPage
