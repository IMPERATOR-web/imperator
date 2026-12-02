import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import { HousesProvider } from './context/HousesContext'
import { AuthProvider } from './context/AuthContext'
import App from './App'
import './styles/global.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/pages.css'
import './styles/admin.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <HousesProvider>
              <App />
            </HousesProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)
