import IllustratedPage from '../components/IllustratedPage.jsx'
import characterHappy from '../assets/characters/cookbook_character_showing_cookbook.png'
import characterInviting from '../assets/characters/character-inviting.png'
import heart from '../assets/illustrations/decorations/heart-blue-filled.webp'
import sparkle from '../assets/illustrations/decorations/sparkle-large.webp'
import sparkleSmall from '../assets/illustrations/decorations/sparkle-small-top.webp'

function RecipeDetailsPage() {
  return (
    <IllustratedPage
      eyebrow="A recipe to keep"
      title="A story ready for its next chapter."
      description="This is where a completed recipe will live. The saving flow is not connected yet, so no recipe has been created or stored."
      image={characterHappy}
      hoverImage={characterInviting}
      altText="Savour-it's kitchen companion happily presents a family cookbook."
      hoverAltText="Savour-it's kitchen companion invites you to keep a family recipe."
      animationStyle="breathe"
      note="Made to be remembered, when the time is right."
      action={{ to: '/library', label: 'Back to the family cookbook' }}
      celebrateOnInteract
      decorations={[
        { image: heart, className: 'decoration-heart', duration: 5.2 },
        { image: sparkle, className: 'decoration-sparkle', duration: 4.5, delay: 0.2 },
        { image: sparkleSmall, className: 'decoration-sparkle-small', duration: 5.7, delay: 0.5 },
      ]}
    />
  )
}

export default RecipeDetailsPage
