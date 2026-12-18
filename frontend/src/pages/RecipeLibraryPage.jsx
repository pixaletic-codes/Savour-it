import IllustratedPage from '../components/IllustratedPage.jsx'
import characterLibrary from '../assets/characters/character reading memories.png'

function RecipeLibraryPage() {
  return (
    <IllustratedPage
      eyebrow="Your family cookbook"
      title="A little book of keepers."
      description="Your saved family recipes will find a home here once saving is available. This is an illustrated preview; no recipes are currently stored."
      image={characterLibrary}
      altText="Savour-it's kitchen companion reads an open family cookbook beside handwritten recipe notes."
      animationStyle="float"
      note="Every recipe has a story worth telling."
      action={{ to: '/create', label: 'Start a family recipe' }}
    />
  )
}

export default RecipeLibraryPage
