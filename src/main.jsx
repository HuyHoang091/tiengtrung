import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LearningProvider } from './context/LearningContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LearningProvider>
      <App />
    </LearningProvider>
  </StrictMode>,
)
