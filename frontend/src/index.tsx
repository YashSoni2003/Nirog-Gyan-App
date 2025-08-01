import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { DoctorsProvider } from './context/DoctorsContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DoctorsProvider>
      <App />
    </DoctorsProvider>
  </React.StrictMode>
)
