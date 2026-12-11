import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { DashboardProvider } from './context/DashboardContext'
import App from './App.jsx'
import './index.css'
import './styles/dashboard.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <DashboardProvider>
        <App />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#10233c',
              color: '#e7eef8',
              border: '1px solid rgba(146, 176, 206, 0.28)',
            },
          }}
        />
      </DashboardProvider>
    </BrowserRouter>
  </StrictMode>,
)
