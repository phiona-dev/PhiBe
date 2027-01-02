import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { SavedMealsProvider } from './context/SavedMealsContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SavedMealsProvider>
        <App />
      </SavedMealsProvider>
    </BrowserRouter>
  </StrictMode>,
)