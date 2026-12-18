import PagePlaceholder from '../components/PagePlaceholder.jsx'

function ProcessingPage() {
  return (
    <PagePlaceholder
      eyebrow="A moment in the kitchen"
      title="Gathering the details."
      description="The recipe-processing status and cooking companion will appear here once the backend is connected."
      note="Good things take a little time."
      action={{ to: '/create', label: 'Back to your recipe' }}
    />
  )
}

export default ProcessingPage
