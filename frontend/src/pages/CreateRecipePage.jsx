import IllustratedPage from '../components/IllustratedPage.jsx'
import characterListening from '../assets/characters/cookbook_character_listening to you.png'

function CreateRecipePage() {
  return (
    <IllustratedPage
      eyebrow="The voice behind the recipe"
      title="Tell it the way you remember."
      description="The recording experience is planned for a later phase. For now, meet the companion who will help keep your family stories close."
      image={characterListening}
      altText="Savour-it's kitchen companion listens with an open family recipe book."
      animationStyle="breathe"
      note="No audio is being recorded yet."
      action={{ to: '/library', label: 'Visit the family cookbook' }}
    />
  )
}

export default CreateRecipePage
