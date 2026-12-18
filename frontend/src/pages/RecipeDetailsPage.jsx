import PagePlaceholder from '../components/PagePlaceholder.jsx'

function RecipeDetailsPage() {
  return (
    <PagePlaceholder
      eyebrow="A recipe to keep"
      title="The details, just as remembered."
      description="Ingredients, instructions, and clarification questions will be gathered on this recipe page."
      note="Made with love, served with memories."
      action={{ to: '/library', label: 'Back to the recipe library' }}
    />
  )
}

export default RecipeDetailsPage
