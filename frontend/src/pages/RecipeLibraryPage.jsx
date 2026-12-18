import PagePlaceholder from '../components/PagePlaceholder.jsx'

function RecipeLibraryPage() {
  return (
    <PagePlaceholder
      eyebrow="Your family cookbook"
      title="A little book of keepers."
      description="Your saved family recipes will find a home here. This placeholder is ready for the recipe scrapbook."
      note="Every recipe has a story worth telling."
      action={{ to: '/create', label: 'Add a family recipe' }}
    />
  )
}

export default RecipeLibraryPage
