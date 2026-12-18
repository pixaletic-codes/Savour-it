import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout.jsx'
import CreateRecipePage from './pages/CreateRecipePage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProcessingPage from './pages/ProcessingPage.jsx'
import RecipeDetailsPage from './pages/RecipeDetailsPage.jsx'
import RecipeLibraryPage from './pages/RecipeLibraryPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="create" element={<CreateRecipePage />} />
          <Route path="processing" element={<ProcessingPage />} />
          <Route path="recipes/:recipeId" element={<RecipeDetailsPage />} />
          <Route path="library" element={<RecipeLibraryPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
