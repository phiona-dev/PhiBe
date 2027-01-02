import { Routes, Route } from 'react-router-dom'
import BottomNavigation from './components/BottomNavigation'
import Welcome from './pages/Welcome'
import Home from './pages/Home'
import Budget from './pages/Budget'
import Cravings from './pages/Cravings'
import MealSuggestions from './pages/MealSuggestions'
import SavedRecipes from './pages/SavedRecipes'
import RecipeDetails from './pages/RecipeDetails'


const AppPage = ({ title }) => {
  return (
    <div className='min-h-screen pb-24'>
      <h1 className='p-5 font-heading text-2xl text-brown'>
        {title}
      </h1>

      <BottomNavigation />
    </div>
  )
}

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Welcome/>} />

      <Route path='/home' element={<Home/>} />
      <Route path='/budget' element={<Budget />} />
      <Route path='/cravings' element={<Cravings />} />
      <Route path='/suggestions' element={<MealSuggestions />} />
      <Route path='/recipe/:id' element={<RecipeDetails />} />
      <Route path='/meal-plan' element={<AppPage title='Weekly Meal Plan' />} />
      <Route path='/saved' element={<SavedRecipes />} />
      <Route path='/profile' element={<AppPage title='Profile' />} />
      <Route path='/goals' element={<AppPage title='My Goals' />} />
    </Routes>
  )
}

export default App