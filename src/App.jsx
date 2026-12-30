import { Routes, Route } from 'react-router-dom'
import BottomNavigation from './components/BottomNavigation'
import Welcome from './pages/Welcome'
import Home from './pages/Home'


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
      <Route path='/budget' element={<AppPage title='Your Budget' />} />
      <Route path='/cravings' element={<AppPage title='Cravings' />} />
      <Route path='/suggestions' element={<AppPage title='Meal Suggestions' />} />
      <Route path='/recipe/:id' element={<AppPage title='Recipe Details' />} />
      <Route path='/meal-plan' element={<AppPage title='Weekly Meal Plan' />} />
      <Route path='/saved' element={<AppPage title='Saved Recipes' />} />
      <Route path='/profile' element={<AppPage title='Profile' />} />
      <Route path='/goals' element={<AppPage title='My Goals' />} />
    </Routes>
  )
}

export default App