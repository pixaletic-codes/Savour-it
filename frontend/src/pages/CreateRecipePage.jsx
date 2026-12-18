import PagePlaceholder from '../components/PagePlaceholder.jsx'

function CreateRecipePage() {
  return (
    <PagePlaceholder
      eyebrow="Start a new page"
      title="Tell me how it’s made."
      description="The recording and recipe-upload experience will live here. For now, this is a quiet place-holder for your next family story."
      note="Take your time, I'm listening."
      action={{ to: '/library', label: 'Visit the recipe library' }}
    />
  )
}

export default CreateRecipePage
